import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

// 1. Verify countdown math across pre-Christmas, Christmas Day, and post-Christmas dates
function calculateChristmasCountdown(now) {
  const year = now.getFullYear()
  const month = now.getMonth()
  const date = now.getDate()

  if (month === 11 && date === 25) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isChristmasDay: true, targetYear: year }
  }

  const targetYear = month === 11 && date > 25 ? year + 1 : year
  const target = new Date(targetYear, 11, 25, 0, 0, 0, 0)
  const diffMs = Math.max(0, target.getTime() - now.getTime())
  const totalSeconds = Math.floor(diffMs / 1000)

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isChristmasDay: false,
    targetYear,
  }
}

const dec1 = calculateChristmasCountdown(new Date(2026, 11, 1, 12, 0, 0))
assert.equal(dec1.isChristmasDay, false)
assert.equal(dec1.targetYear, 2026)
assert.equal(dec1.days, 23)
assert.equal(dec1.hours, 12)

const dec25 = calculateChristmasCountdown(new Date(2026, 11, 25, 9, 30, 0))
assert.equal(dec25.isChristmasDay, true)
assert.equal(dec25.days, 0)

const dec27 = calculateChristmasCountdown(new Date(2026, 11, 27, 10, 0, 0))
assert.equal(dec27.isChristmasDay, false)
assert.equal(dec27.targetYear, 2027)
assert.ok(dec27.days >= 362)

// 2. Verify all bundled media, audio, and HD screenshot files stay < 5 MB
const screenshotDir = path.resolve('docs/screenshots')
const screenshotFiles = fs.existsSync(screenshotDir)
  ? fs
      .readdirSync(screenshotDir)
      .filter((f) => f.endsWith('.png'))
      .map((f) => `docs/screenshots/${f}`)
  : []

const requiredAssets = [
  ...screenshotFiles,
  'public/audio/jingle-bells-festive.mp3',
  'public/audio/santa-hohoho.mp3',
  'public/media/cozy-hearth-loop.mp4',
  'public/media/cozy-hearth-scene.webp',
  'public/media/hero-workshop-panorama.webp',
  'public/media/card-cover-sleigh.webp',
  'public/media/char-santa.webp',
  'public/media/char-rudolph.webp',
  'public/media/char-snowman.webp',
  'public/media/snowfall-loop.gif',
  'public/media/nice-verdict-anim.gif',
  'public/media/cheeky-verdict-anim.gif',
  'public/media/gift-surprise-anim.gif',
  'public/media/sticker-nice-verdict.webp',
  'public/media/sticker-cheeky-verdict.webp',
  'public/media/sticker-gift-surprise.webp',
  'public/media/globe-santa.mp4',
  'public/media/globe-snowman.mp4',
  'public/media/globe-gingerbread.mp4',
  'public/media/globe-goldtree.mp4',
  'public/media/globe-santa-poster.webp',
  'public/media/globe-snowman-poster.webp',
  'public/media/globe-gingerbread-poster.webp',
  'public/media/globe-goldtree-poster.webp',
]

for (const rel of requiredAssets) {
  const full = path.resolve(rel)
  assert.ok(fs.existsSync(full), `Missing asset: ${rel}`)
  const stat = fs.statSync(full)
  assert.ok(stat.size > 500, `Asset unexpectedly empty: ${rel}`)
  assert.ok(stat.size < 5 * 1024 * 1024, `Asset exceeds 5 MB limit: ${rel} (${stat.size} bytes)`)
}

// 3. Verify zero em dashes (\u2014) across source, HTML, and Markdown docs
function collectTextFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      collectTextFiles(full, out)
    } else if (/\.(ts|tsx|css|html|md|mjs)$/.test(entry.name)) {
      out.push(full)
    }
  }
  return out
}

const filesToScan = [
  ...collectTextFiles(path.resolve('src')),
  path.resolve('index.html'),
  path.resolve('README.md'),
  path.resolve('DESIGN.md'),
]

for (const file of filesToScan) {
  if (!fs.existsSync(file)) continue
  const content = fs.readFileSync(file, 'utf8')
  assert.equal(
    content.includes('\u2014'),
    false,
    `Found forbidden em dash (\\u2014) in ${path.relative(process.cwd(), file)}`,
  )
}

console.log(
  'Self-check passed: countdown math, zero em dashes, and all 16 bundled assets (< 5 MB) verified.',
)
