import { useCallback, useEffect, useRef, useState } from 'react'
import { soundEngine } from '../../audio/soundEngine'
import { publicAsset } from '../../utils/assets'

interface CountdownParts {
  readonly days: number
  readonly hours: number
  readonly minutes: number
  readonly seconds: number
  readonly isChristmasDay: boolean
}

function getChristmasCountdown(now: Date): CountdownParts {
  const y = now.getFullYear()
  const m = now.getMonth()
  const d = now.getDate()
  if (m === 11 && d === 25) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isChristmasDay: true }
  }
  const targetYear = m === 11 && d > 25 ? y + 1 : y
  const sec = Math.floor(
    Math.max(0, new Date(targetYear, 11, 25, 0, 0, 0, 0).getTime() - now.getTime()) / 1000,
  )
  return {
    days: Math.floor(sec / 86400),
    hours: Math.floor((sec % 86400) / 3600),
    minutes: Math.floor((sec % 3600) / 60),
    seconds: sec % 60,
    isChristmasDay: false,
  }
}

const pad = (n: number) => String(n).padStart(2, '0')

// Auto-finish only when almost all frost is gone (>= 86% truly wiped, <= 14% left in corners)
const AUTO_FINISH_CLEAR_PCT = 86

export interface FrostWindowProgress {
  readonly clearedPct: number
  readonly isMelted: boolean
  readonly maskDataUrl: string | null
}

interface MomentFrostWindowProps {
  readonly recipientName: string
  readonly senderName: string
  readonly reducedMotion: boolean
  readonly frostState: FrostWindowProgress
  readonly onChangeFrostState: (next: FrostWindowProgress) => void
  readonly onStepInside: () => void
}

export function MomentFrostWindow({
  recipientName,
  senderName,
  reducedMotion,
  frostState,
  onChangeFrostState,
  onStepInside,
}: MomentFrostWindowProps) {
  const frostCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const lastChimeAtRef = useRef<number>(0)
  const lastMeasureAtRef = useRef<number>(0)
  const lastPointRef = useRef<{ x: number; y: number } | null>(null)
  const finishingRef = useRef<boolean>(false)

  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    getChristmasCountdown(new Date()),
  )
  const [clearedPct, setClearedPct] = useState(frostState.clearedPct)
  const [isMeltingTail, setIsMeltingTail] = useState(false)
  const [frostMelted, setFrostMelted] = useState(frostState.isMelted)
  const [frostEpoch, setFrostEpoch] = useState(0)

  const latestProgressRef = useRef<{ clearedPct: number; isMelted: boolean }>({
    clearedPct: frostState.clearedPct,
    isMelted: frostState.isMelted,
  })
  latestProgressRef.current = { clearedPct, isMelted: frostMelted }
  const initialMaskUrlRef = useRef<string | null>(frostState.maskDataUrl)
  const onChangeRef = useRef(onChangeFrostState)
  onChangeRef.current = onChangeFrostState

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('staticshot') === '1') return
    const timer = window.setInterval(
      () => setCountdown(getChristmasCountdown(new Date())),
      1000,
    )
    return () => window.clearInterval(timer)
  }, [])

  const paintFreshFrost = useCallback(() => {
    const canvas = frostCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return

    const w = 640
    const h = 380
    canvas.width = w
    canvas.height = h

    // Restore user's previously wiped glass bitmap if switching back from another tab
    const savedMask = initialMaskUrlRef.current
    if (savedMask) {
      initialMaskUrlRef.current = null
      const img = new Image()
      img.onload = () => {
        ctx.globalCompositeOperation = 'source-over'
        ctx.clearRect(0, 0, w, h)
        ctx.drawImage(img, 0, 0, w, h)
      }
      img.src = savedMask
      return
    }

    ctx.globalCompositeOperation = 'source-over'
    ctx.clearRect(0, 0, w, h)

    // Thick crystalline winter frost across all 4 cottage panes
    const frostGrad = ctx.createRadialGradient(w * 0.5, h * 0.5, 24, w * 0.5, h * 0.5, w * 0.65)
    frostGrad.addColorStop(0, 'rgba(218, 236, 250, 0.84)')
    frostGrad.addColorStop(0.55, 'rgba(228, 242, 253, 0.92)')
    frostGrad.addColorStop(1, 'rgba(240, 248, 255, 0.97)')
    ctx.fillStyle = frostGrad
    ctx.fillRect(0, 0, w, h)

    // Delicate frost fern crystal textures
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)'
    ctx.lineWidth = 1.4
    for (let i = 0; i < 68; i++) {
      const fx = (i * 97) % w
      const fy = (i * 61) % h
      ctx.beginPath()
      for (let arm = 0; arm < 6; arm++) {
        const ang = (arm * Math.PI) / 3
        ctx.moveTo(fx, fy)
        ctx.lineTo(fx + Math.cos(ang) * 11, fy + Math.sin(ang) * 11)
      }
      ctx.stroke()
    }

    // Small warm lantern peekhole over Santa's moonlit sleigh (~5% of pane)
    ctx.save()
    ctx.globalCompositeOperation = 'destination-out'
    const peek = ctx.createRadialGradient(248, 98, 12, 248, 98, 52)
    peek.addColorStop(0, 'rgba(0, 0, 0, 0.92)')
    peek.addColorStop(0.6, 'rgba(0, 0, 0, 0.45)')
    peek.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = peek
    ctx.beginPath()
    ctx.arc(248, 98, 52, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }, [])

  useEffect(() => {
    if (!frostMelted) {
      finishingRef.current = false
      paintFreshFrost()
    }
  }, [frostMelted, frostEpoch, paintFreshFrost])

  const persistCanvasSnapshot = useCallback((pct: number, melted: boolean) => {
    if (melted) {
      onChangeRef.current({ clearedPct: 100, isMelted: true, maskDataUrl: null })
      return
    }
    const canvas = frostCanvasRef.current
    const dataUrl = canvas ? canvas.toDataURL('image/png') : null
    onChangeRef.current({ clearedPct: pct, isMelted: false, maskDataUrl: dataUrl })
  }, [])

  // Persist exact frost progress if the visitor switches rooms mid-wipe or after clearing
  useEffect(() => {
    return () => {
      const { clearedPct: pct, isMelted } = latestProgressRef.current
      if (isMelted) {
        onChangeRef.current({ clearedPct: 100, isMelted: true, maskDataUrl: null })
      } else if (pct > 5 && frostCanvasRef.current) {
        onChangeRef.current({
          clearedPct: pct,
          isMelted: false,
          maskDataUrl: frostCanvasRef.current.toDataURL('image/png'),
        })
      }
    }
  }, [])

  const measureRealClearedPercent = (ctx: CanvasRenderingContext2D, w: number, h: number): number => {
    const img = ctx.getImageData(0, 0, w, h).data
    const step = 16
    let total = 0
    let cleared = 0
    for (let y = 8; y < h; y += step) {
      for (let x = 8; x < w; x += step) {
        total++
        const alpha = img[(y * w + x) * 4 + 3] ?? 255
        if (alpha < 95) {
          cleared++
        }
      }
    }
    return total > 0 ? Math.round((cleared / total) * 100) : 0
  }

  const triggerFinalMelt = () => {
    if (finishingRef.current) return
    finishingRef.current = true
    setClearedPct(100)
    soundEngine.playUnwrapFanfare()
    if (reducedMotion) {
      soundEngine.playSantaHoHoHo()
      setFrostMelted(true)
      onChangeRef.current({ clearedPct: 100, isMelted: true, maskDataUrl: null })
      return
    }
    setIsMeltingTail(true)
    window.setTimeout(() => {
      setIsMeltingTail(false)
      setFrostMelted(true)
      onChangeRef.current({ clearedPct: 100, isMelted: true, maskDataUrl: null })
      soundEngine.playSantaHoHoHo()
    }, 420)
  }

  const wipeAtClientPoint = (clientX: number, clientY: number, isFreshPress = false) => {
    if (frostMelted || finishingRef.current) return
    const canvas = frostCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return
    const x = ((clientX - rect.left) / rect.width) * canvas.width
    const y = ((clientY - rect.top) / rect.height) * canvas.height
    const radius = reducedMotion ? 64 : 38

    ctx.save()
    ctx.globalCompositeOperation = 'destination-out'

    // Connect continuous stroke when rubbing rapidly across panes
    const prev = isFreshPress ? null : lastPointRef.current
    if (prev && Math.hypot(x - prev.x, y - prev.y) < 150) {
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.86)'
      ctx.lineWidth = radius * 1.65
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(prev.x, prev.y)
      ctx.lineTo(x, y)
      ctx.stroke()
    }
    lastPointRef.current = { x, y }

    const brush = ctx.createRadialGradient(x, y, radius * 0.25, x, y, radius)
    brush.addColorStop(0, 'rgba(0, 0, 0, 0.96)')
    brush.addColorStop(0.65, 'rgba(0, 0, 0, 0.65)')
    brush.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = brush
    ctx.beginPath()
    ctx.arc(x, y, radius, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    const now = Date.now()
    if (now - lastChimeAtRef.current > 260) {
      lastChimeAtRef.current = now
      soundEngine.playSleighBellShimmer(0.05)
    }

    if (isFreshPress || now - lastMeasureAtRef.current > 85) {
      lastMeasureAtRef.current = now
      const pct = measureRealClearedPercent(ctx, canvas.width, canvas.height)
      setClearedPct(pct)
      if (pct >= AUTO_FINISH_CLEAR_PCT) {
        triggerFinalMelt()
      }
    }
  }

  const handleRefrostWindow = () => {
    soundEngine.playSleighBellShimmer(0.08)
    lastPointRef.current = null
    initialMaskUrlRef.current = null
    setIsMeltingTail(false)
    setFrostMelted(false)
    setClearedPct(5)
    setFrostEpoch((n) => n + 1)
    onChangeRef.current({ clearedPct: 5, isMelted: false, maskDataUrl: null })
  }

  return (
    <section className="moment-stage-wrap" aria-labelledby="frost-window-title">
      <p className="moment-hand-kicker">
        Warm Christmas Wishes · From {senderName}
      </p>

      <h1 id="frost-window-title" className="moment-swash-h1">
        Merry Christmas, <span>{recipientName}</span>
      </h1>

      {/* Handcrafted Timber Cottage Window Frame with Wipeable Frost Glass */}
      <div className={`cottage-window-frame ${frostMelted ? 'is-melted' : ''}`}>
        <div className="window-garland-arch" aria-hidden="true">
          <span className="holly-berry-cluster">
            <i />
            <i />
            <i />
          </span>
        </div>

        <div className="window-casement-grid">
          <img
            src={publicAsset('media/card-cover-sleigh.webp')}
            alt="Moonlit snowy Christmas village with Santa's sleigh soaring across emerald aurora skies"
            width={960}
            height={540}
            fetchPriority="high"
            className="window-village-painting"
          />

          {/* Wooden Window Mullion Crossbars */}
          <div className="window-mullion-cross" aria-hidden="true" />

          {!frostMelted && (
            <canvas
              ref={frostCanvasRef}
              className={`window-frost-canvas ${isMeltingTail ? 'is-melting-tail' : ''}`}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture?.(e.pointerId)
                wipeAtClientPoint(e.clientX, e.clientY, true)
              }}
              onPointerMove={(e) => {
                if (e.buttons > 0 || e.pointerType === 'mouse') {
                  wipeAtClientPoint(e.clientX, e.clientY, false)
                }
              }}
              onPointerUp={() => {
                lastPointRef.current = null
                persistCanvasSnapshot(latestProgressRef.current.clearedPct, latestProgressRef.current.isMelted)
              }}
              onPointerLeave={() => {
                lastPointRef.current = null
                persistCanvasSnapshot(latestProgressRef.current.clearedPct, latestProgressRef.current.isMelted)
              }}
              aria-label="Frosted cottage windowpane. Rub or swipe across all four panes until almost clear to melt the remaining winter frost."
            />
          )}
        </div>

        {/* Carved Mahogany Windowsill with Brass December 25 Countdown Plaque */}
        <div className="wooden-windowsill-bar">
          <div className="sill-brass-plaque" aria-label="Live Christmas Countdown">
            {countdown.isChristmasDay ? (
              <span className="plaque-xmas-now">MERRY CHRISTMAS! IT IS DEC 25!</span>
            ) : (
              <>
                <span className="plaque-caption">COUNTDOWN TO DEC 25</span>
                <span className="plaque-digits">
                  {pad(countdown.days)}d : {pad(countdown.hours)}h : {pad(countdown.minutes)}m :{' '}
                  {pad(countdown.seconds)}s
                </span>
              </>
            )}
          </div>

          {!frostMelted ? (
            <button
              type="button"
              className="melt-frost-link"
              onClick={triggerFinalMelt}
            >
              Clear Window
            </button>
          ) : (
            <button
              type="button"
              className="melt-frost-link"
              onClick={handleRefrostWindow}
            >
              Snow Window Again
            </button>
          )}
        </div>
      </div>

      {/* Frost Progress & Prompt Displayed Cleanly BELOW the Window Frame (Never Covering Glass!) */}
      <p className="frost-below-status" role="status" aria-live="polite">
        {frostMelted ? (
          <strong>Window Clear! Santa is flying over the snow village!</strong>
        ) : (
          <>
            <span>Rub the snowy window to look outside</span>
            <span className="frost-pct-badge">{clearedPct}% clear</span>
          </>
        )}
      </p>

      <p className="moment-whisper-sub">
        Step inside for the Christmas tree, snow globe, and your greeting card!
      </p>

      <div className="moment-cta-bar">
        <button
          type="button"
          className="btn-hearth-crimson"
          onClick={onStepInside}
        >
          <span>Open Christmas Tree</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  )
}
