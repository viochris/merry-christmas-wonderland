import { useEffect, useRef } from 'react'

export type SnowIntensity = 'cozy' | 'blizzard'

interface SnowParticle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  alpha: number
  layer: 'far' | 'mid-crystal' | 'near-bokeh' | 'gold-dust'
  angle: number
  spin: number
  phase: number
}

interface ConfettiPiece {
  x: number
  y: number
  vx: number
  vy: number
  w: number
  h: number
  rot: number
  vRot: number
  color: string
  life: number
}

interface RealisticSnowCanvasProps {
  readonly intensity: SnowIntensity
  readonly celebrationBurstTick: number
  readonly reducedMotion: boolean
}

function createDendriteSprite(): HTMLCanvasElement {
  const c = document.createElement('canvas')
  c.width = 64
  c.height = 64
  const ctx = c.getContext('2d')
  if (!ctx) return c

  ctx.translate(32, 32)
  const glow = ctx.createRadialGradient(0, 0, 1.5, 0, 0, 27)
  glow.addColorStop(0, 'rgba(255, 255, 255, 0.42)')
  glow.addColorStop(0.55, 'rgba(215, 238, 255, 0.14)')
  glow.addColorStop(1, 'rgba(215, 238, 255, 0)')
  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.arc(0, 0, 27, 0, Math.PI * 2)
  ctx.fill()

  ctx.strokeStyle = 'rgba(255, 253, 250, 0.96)'
  ctx.lineCap = 'round'
  for (let i = 0; i < 6; i++) {
    ctx.save()
    ctx.rotate((i * Math.PI) / 3)
    ctx.lineWidth = 1.9
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(0, -22.5)
    ctx.stroke()

    ctx.lineWidth = 1.45
    for (const d of [9, 16]) {
      ctx.beginPath()
      ctx.moveTo(0, -d)
      ctx.lineTo(-5.2, -d - 4.8)
      ctx.moveTo(0, -d)
      ctx.lineTo(5.2, -d - 4.8)
      ctx.stroke()
    }
    ctx.restore()
  }
  return c
}

function createSoftFlakeSprite(tintInner: string, tintMid: string): HTMLCanvasElement {
  const c = document.createElement('canvas')
  c.width = 48
  c.height = 48
  const ctx = c.getContext('2d')
  if (!ctx) return c

  const g = ctx.createRadialGradient(24, 24, 1, 24, 24, 22)
  g.addColorStop(0, tintInner)
  g.addColorStop(0.45, tintMid)
  g.addColorStop(1, 'rgba(255, 255, 255, 0)')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(24, 24, 22, 0, Math.PI * 2)
  ctx.fill()
  return c
}

export function RealisticSnowCanvas({
  intensity,
  celebrationBurstTick,
  reducedMotion,
}: RealisticSnowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const confettiRef = useRef<ConfettiPiece[]>([])
  const intensityRef = useRef<SnowIntensity>(intensity)

  useEffect(() => {
    intensityRef.current = intensity
  }, [intensity])

  useEffect(() => {
    if (celebrationBurstTick === 0 || reducedMotion) return
    const palette = ['#D62828', '#F4C95D', '#1F7A4C', '#FFF9F0', '#FF758F', '#64DFDF']
    const w = window.innerWidth
    const h = window.innerHeight
    const pieces: ConfettiPiece[] = Array.from({ length: 84 }, (_, idx) => {
      const originX = idx % 2 === 0 ? w * 0.25 : w * 0.75
      return {
        x: originX + (Math.random() - 0.5) * 200,
        y: h * 0.42 + (Math.random() - 0.5) * 90,
        vx: (Math.random() - 0.5) * 14,
        vy: -7.5 - Math.random() * 9.5,
        w: 7 + Math.random() * 6,
        h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.28,
        color: palette[idx % palette.length] ?? '#F4C95D',
        life: 1,
      }
    })
    confettiRef.current.push(...pieces)
  }, [celebrationBurstTick, reducedMotion])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const isStaticShot =
      new URLSearchParams(window.location.search).get('staticshot') === '1'

    const dendriteSprite = createDendriteSprite()
    const bokehSprite = createSoftFlakeSprite(
      'rgba(255, 255, 255, 0.85)',
      'rgba(222, 240, 255, 0.36)',
    )
    const powderSprite = createSoftFlakeSprite(
      'rgba(255, 255, 255, 0.92)',
      'rgba(235, 246, 255, 0.45)',
    )
    const goldSprite = createSoftFlakeSprite(
      'rgba(255, 232, 156, 0.92)',
      'rgba(244, 201, 93, 0.32)',
    )

    let width = window.innerWidth
    let height = window.innerHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    // +25% richer winter snowfield (shaped snowflake crystals + clean white dots)
    const totalCount = width < 640 ? 275 : 475
    const particles: SnowParticle[] = Array.from({ length: totalCount }, (_, i) => {
      const roll = i % 20
      const layer: SnowParticle['layer'] =
        roll === 0 || roll === 12
          ? 'near-bokeh'
          : roll === 6 || roll === 16
            ? 'gold-dust'
            : roll % 3 === 1
              ? 'mid-crystal'
              : 'far'

      const size =
        layer === 'near-bokeh'
          ? 16 + Math.random() * 11
          : layer === 'mid-crystal'
            ? 11 + Math.random() * 9.5
            : layer === 'gold-dust'
              ? 6.5 + Math.random() * 4.5
              : 3.5 + Math.random() * 5.4

      const vy =
        layer === 'near-bokeh'
          ? 1.18 + Math.random() * 0.72
          : layer === 'mid-crystal'
            ? 0.72 + Math.random() * 0.54
            : 0.4 + Math.random() * 0.48

      const alpha =
        layer === 'near-bokeh'
          ? 0.24 + Math.random() * 0.16
          : layer === 'mid-crystal'
            ? 0.58 + Math.random() * 0.3
            : layer === 'gold-dust'
              ? 0.48 + Math.random() * 0.32
              : 0.36 + Math.random() * 0.42

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy,
        size,
        alpha,
        layer,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.022,
        phase: Math.random() * Math.PI * 2,
      }
    })

    const pointer = { x: -999, y: -999, vx: 0, vy: 0 }
    const onPointerMove = (e: PointerEvent) => {
      pointer.vx = Math.max(-14, Math.min(14, e.clientX - pointer.x))
      pointer.vy = Math.max(-14, Math.min(14, e.clientY - pointer.y))
      pointer.x = e.clientX
      pointer.y = e.clientY
    }

    const onResize = () => {
      resize()
      if (isStaticShot || reducedMotion) {
        renderFrame()
      }
    }

    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })

    let rafId = 0
    let tick = 0

    const renderFrame = () => {
      tick += 1
      ctx.clearRect(0, 0, width, height)

      const isBlizzard = intensityRef.current === 'blizzard'
      const speedMult = isBlizzard ? 2.1 : 1
      const globalGust =
        Math.sin(tick * 0.007) * (isBlizzard ? 1.85 : 0.45) + (isBlizzard ? 1.2 : 0.12)

      for (const p of particles) {
        if (!reducedMotion && !isStaticShot) {
          const localBreeze =
            Math.sin(tick * 0.014 + p.phase + p.y * 0.004) *
            (p.layer === 'near-bokeh' ? 0.55 : 0.35)

          // Subtle pointer wake swirl
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const distSq = dx * dx + dy * dy
          if (distSq < 13500 && distSq > 4) {
            const push = (1 - distSq / 13500) * 0.22
            p.vx += pointer.vx * push * 0.08 + (dx / Math.sqrt(distSq)) * push
            p.vy += pointer.vy * push * 0.05
          }

          p.vx *= 0.96
          const baseVy =
            p.layer === 'near-bokeh' ? 1.6 : p.layer === 'mid-crystal' ? 0.95 : 0.52
          p.vy += (baseVy * speedMult - p.vy) * 0.03

          p.x += p.vx + localBreeze + globalGust * (p.layer === 'far' ? 0.5 : 1)
          p.y += p.vy
          p.angle += p.spin * speedMult

          if (p.y > height + 28) {
            p.y = -24
            p.x = Math.random() * width
          }
          if (p.x > width + 28) p.x = -24
          if (p.x < -28) p.x = width + 24
        }

        ctx.save()
        ctx.globalAlpha = p.alpha
        ctx.translate(p.x, p.y)

        if (p.layer === 'mid-crystal') {
          const flutter = 0.72 + Math.abs(Math.cos(tick * 0.018 + p.phase)) * 0.28
          ctx.rotate(p.angle)
          ctx.scale(flutter, 1)
          ctx.drawImage(dendriteSprite, -p.size / 2, -p.size / 2, p.size, p.size)
        } else if (p.layer === 'near-bokeh') {
          ctx.drawImage(bokehSprite, -p.size / 2, -p.size / 2, p.size, p.size)
        } else if (p.layer === 'gold-dust') {
          const twinkle = 0.55 + Math.sin(tick * 0.05 + p.phase) * 0.45
          ctx.globalAlpha = p.alpha * twinkle
          ctx.drawImage(goldSprite, -p.size / 2, -p.size / 2, p.size, p.size)
        } else {
          ctx.drawImage(powderSprite, -p.size / 2, -p.size / 2, p.size, p.size)
        }

        ctx.restore()
      }

      // Celebratory confetti shower
      if (confettiRef.current.length > 0) {
        for (let i = confettiRef.current.length - 1; i >= 0; i--) {
          const c = confettiRef.current[i]!
          c.x += c.vx
          c.y += c.vy
          c.vy += 0.26
          c.vx *= 0.985
          c.rot += c.vRot
          c.life -= 0.011

          if (c.life <= 0 || c.y > height + 40) {
            confettiRef.current.splice(i, 1)
            continue
          }

          ctx.save()
          ctx.globalAlpha = Math.max(0, c.life)
          ctx.translate(c.x, c.y)
          ctx.rotate(c.rot)
          ctx.fillStyle = c.color
          ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h)
          ctx.restore()
        }
      }

      pointer.vx *= 0.85
      pointer.vy *= 0.85

      if (isStaticShot) return
      rafId = window.requestAnimationFrame(renderFrame)
    }

    renderFrame()

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [reducedMotion])

  return <canvas ref={canvasRef} className="realistic-snow-canvas" aria-hidden="true" />
}
