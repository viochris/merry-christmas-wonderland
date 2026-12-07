import { spawn, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const BASE_URL = process.env.APP_URL || 'http://localhost:5173/'
const OUT_DIR = path.resolve('docs/screenshots')

const SHOTS = [
  { file: '00-entrance-parcel.png', query: '?room=1&curtain=1&to=Maya+%26+Family&from=Silvio+Christian&staticshot=1' },
  { file: '01-frosted-window.png', query: '?room=1&to=Maya+%26+Family&from=Silvio+Christian&staticshot=1' },
  { file: '02-musical-tree-parlor.png', query: '?room=2&to=Maya+%26+Family&from=Silvio+Christian&staticshot=1' },
  { file: '03-snowglobe-and-stockings.png', query: '?room=3&to=Maya+%26+Family&from=Silvio+Christian&staticshot=1' },
  { file: '04-fireside-christmas-card.png', query: '?room=4&to=Maya+%26+Family&from=Silvio+Christian&staticshot=1' },
]

function killTree(pid) {
  if (!pid) return
  try {
    spawnSync('taskkill', ['/F', '/T', '/PID', String(pid)], { stdio: 'ignore' })
  } catch {
    // ignore
  }
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true })
  const filterArg = process.argv[2]
  const expected = new Set(SHOTS.map((s) => s.file))
  for (const existing of fs.readdirSync(OUT_DIR)) {
    if (!expected.has(existing)) {
      fs.unlinkSync(path.join(OUT_DIR, existing))
    }
  }
  const list = filterArg ? SHOTS.filter((s) => s.file.includes(filterArg)) : SHOTS

  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'xmas-hd-cdp-'))
  const proc = spawn(
    CHROME_PATH,
    [
      '--headless=new',
      `--user-data-dir=${profileDir}`,
      '--remote-debugging-port=0',
      '--window-size=1920,1080',
      '--disable-extensions',
      '--mute-audio',
      '--no-first-run',
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] },
  )

  const wsUrl = await new Promise((resolve, reject) => {
    let buf = ''
    const t = setTimeout(() => reject(new Error(`CDP startup timeout: ${buf}`)), 12000)
    proc.stderr.on('data', (chunk) => {
      buf += chunk.toString()
      const m = buf.match(/DevTools listening on (ws:\/\/[^\s]+)/)
      if (m) {
        clearTimeout(t)
        resolve(m[1])
      }
    })
  })

  const targetsRes = await fetch(
    wsUrl.replace('ws://', 'http://').replace(/\/devtools\/browser\/.*/, '/json/list'),
  )
  const targets = await targetsRes.json()
  const pageWsUrl = targets.find((t) => t.type === 'page')?.webSocketDebuggerUrl
  if (!pageWsUrl) throw new Error('No DevTools page target found')

  const ws = new WebSocket(pageWsUrl)
  await new Promise((r) => ws.addEventListener('open', r, { once: true }))

  let msgId = 0
  const pending = new Map()
  ws.addEventListener('message', (ev) => {
    const data = JSON.parse(ev.data)
    if (data.id && pending.has(data.id)) {
      const { resolve, reject } = pending.get(data.id)
      pending.delete(data.id)
      if (data.error) reject(new Error(data.error.message))
      else resolve(data.result)
    }
  })

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++msgId
      pending.set(id, { resolve, reject })
      ws.send(JSON.stringify({ id, method, params }))
    })

  await send('Page.enable')

  try {
    for (const shot of list) {
      console.log(`Capturing ${shot.file}...`)
      const targetUrl = `${BASE_URL.replace(/\/$/, '')}/${shot.query}`
      await send('Page.navigate', { url: targetUrl })
      for (let attempt = 0; attempt < 24; attempt++) {
        await new Promise((r) => setTimeout(r, 250))
        const ready = await send('Runtime.evaluate', {
          expression: `document.readyState === 'complete' && Boolean(document.querySelector('.moment-stage-wrap')) && Array.from(document.images).every((i) => i.complete && i.naturalWidth > 0)`,
          returnByValue: true,
        })
        if (ready?.result?.value) break
      }
      await new Promise((r) => setTimeout(r, 450))

      const res = await send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true })
      const fullOut = path.join(OUT_DIR, shot.file)
      fs.writeFileSync(fullOut, Buffer.from(res.data, 'base64'))

      if (fs.statSync(fullOut).size > 4.6 * 1024 * 1024) {
        const tmpOut = `${fullOut}.qhd.png`
        spawnSync(
          'ffmpeg',
          ['-nostdin', '-y', '-i', fullOut, '-vf', 'scale=2560:1440:flags=lanczos', '-compression_level', '9', tmpOut],
          { stdio: 'ignore' },
        )
        if (fs.existsSync(tmpOut) && fs.statSync(tmpOut).size > 50000) {
          fs.renameSync(tmpOut, fullOut)
        }
      }

      const kb = Math.round(fs.statSync(fullOut).size / 1024)
      console.log(`Saved ${shot.file} (${kb} KB)`)
    }
  } finally {
    ws.close()
    killTree(proc.pid)
    try {
      fs.rmSync(profileDir, { recursive: true, force: true })
    } catch {
      // ignore
    }
  }
  process.exit(0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
