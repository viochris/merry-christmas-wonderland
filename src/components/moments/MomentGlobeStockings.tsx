import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { soundEngine } from '../../audio/soundEngine'
import {
  GLOBE_DIORAMAS,
  STOCKING_SURPRISES,
  type GlobeDioramaScene,
  type StockingSurprise,
} from '../../data/christmasJourneyData'
import { publicAsset } from '../../utils/assets'

interface SwirlSparkle {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  gold: boolean
}

interface SockShadePalette {
  readonly knitLight: string
  readonly knitMid: string
  readonly knitDark: string
  readonly cuffTop: string
  readonly cuffBottom: string
  readonly patchLight: string
  readonly patchDark: string
}

const SOCK_SHADE_PALETTES: Readonly<Record<string, SockShadePalette>> = {
  'stocking-crimson': {
    knitLight: '#e03535',
    knitMid: '#b91c1c',
    knitDark: '#6b0f13',
    cuffTop: '#fffdf8',
    cuffBottom: '#ddd2c0',
    patchLight: '#f8d46e',
    patchDark: '#b87c16',
  },
  'stocking-pine': {
    knitLight: '#287a52',
    knitMid: '#165b3c',
    knitDark: '#0b2f1f',
    cuffTop: '#fbe08c',
    cuffBottom: '#bf8720',
    patchLight: '#d83131',
    patchDark: '#7a1010',
  },
  'stocking-gold': {
    knitLight: '#f0b949',
    knitMid: '#c9881a',
    knitDark: '#784a08',
    cuffTop: '#e02f2f',
    cuffBottom: '#821010',
    patchLight: '#fffdf7',
    patchDark: '#d6c9b5',
  },
}

/** Textured 3D-shaded knitted wool Christmas stocking hanging from a brass mantel peg. */
function RealisticChristmasSock({ sock }: { readonly sock: StockingSurprise }) {
  const uid = sock.id
  const pal = SOCK_SHADE_PALETTES[uid] ?? SOCK_SHADE_PALETTES['stocking-crimson']!

  return (
    <svg viewBox="0 0 132 162" width="114" height="140" className="realistic-sock-svg" aria-hidden="true">
      <defs>
        <linearGradient id={`wool-${uid}`} x1="12%" y1="10%" x2="92%" y2="85%">
          <stop offset="0%" stopColor={pal.knitLight} />
          <stop offset="52%" stopColor={pal.knitMid} />
          <stop offset="100%" stopColor={pal.knitDark} />
        </linearGradient>

        <linearGradient id={`cuff-${uid}`} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor={pal.cuffTop} />
          <stop offset="68%" stopColor={pal.cuffTop} stopOpacity="0.92" />
          <stop offset="100%" stopColor={pal.cuffBottom} />
        </linearGradient>

        <linearGradient id={`patch-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={pal.patchLight} />
          <stop offset="100%" stopColor={pal.patchDark} />
        </linearGradient>

        <pattern id={`knit-tex-${uid}`} width="10" height="8" patternUnits="userSpaceOnUse">
          <path
            d="M1 1 L5 5.5 L9 1 M1 5 L5 9.5 L9 5"
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1.05"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M0 4 L5 8 L10 4"
            fill="none"
            stroke="rgba(0,0,0,0.18)"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </pattern>

        <radialGradient id={`brass-${uid}`} cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#fff4bd" />
          <stop offset="55%" stopColor="#e3ab42" />
          <stop offset="100%" stopColor="#7a510c" />
        </radialGradient>

        <clipPath id={`body-clip-${uid}`}>
          <path d="M36 42 C36 42 84 40 86 42 L84 95 C84 106 104 111 112 124 C118 135 109 149 91 151 L52 153 C32 154 22 142 23 128 C23 116 34 109 36 95 Z" />
        </clipPath>
      </defs>

      {/* Wall contact cast shadow under sock */}
      <path
        d="M42 46 L90 46 L88 99 C88 110 108 115 116 128 C122 139 112 153 95 155 L56 157 C36 158 26 146 27 132 C27 120 38 113 40 99 Z"
        fill="rgba(4, 9, 18, 0.44)"
      />

      {/* Twined braided hanging yarn cord hooking onto brass mantel peg */}
      <path
        d="M40 34 C34 14 48 9 50 12 C53 16 49 26 48 34"
        fill="none"
        stroke="#e8c166"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M40 34 C34 14 48 9 50 12"
        fill="none"
        stroke="#fff6d6"
        strokeWidth="1.6"
        strokeDasharray="2.5 3"
        strokeLinecap="round"
      />

      {/* Forged Brass Mantel Hook Pin */}
      <circle cx="44" cy="11" r="6" fill={`url(#brass-${uid})`} stroke="#4f3305" strokeWidth="1.2" />
      <circle cx="42.5" cy="9.5" r="1.8" fill="rgba(255,255,255,0.65)" />

      {/* Organic Plump Knitted Sock Body */}
      <g clipPath={`url(#body-clip-${uid})`}>
        <rect x="18" y="38" width="104" height="120" fill={`url(#wool-${uid})`} />
        <rect x="18" y="38" width="104" height="120" fill={`url(#knit-tex-${uid})`} />

        {/* Fair Isle embroidered zig-zag knit band */}
        <g opacity="0.88">
          <path d="M32 76 H90" stroke={pal.patchLight} strokeWidth="2.2" strokeDasharray="4 3" />
          <path d="M32 88 H90" stroke={pal.patchLight} strokeWidth="2.2" strokeDasharray="4 3" />
          <path
            d="M40 82 L45 78 L50 82 L55 78 L60 82 L65 78 L70 82 L75 78 L80 82 L85 78"
            fill="none"
            stroke="#fff9ef"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </g>

        {/* Contrasting Knitted Heel Cap */}
        <path d="M23 102 C43 100 50 121 31 135 L18 132 Z" fill={`url(#patch-${uid})`} />
        <path
          d="M28 104 C44 103 48 119 32 132"
          fill="none"
          stroke="rgba(255,255,255,0.42)"
          strokeWidth="1.4"
          strokeDasharray="3 2.5"
        />

        {/* Contrasting Knitted Toe Cap */}
        <path d="M90 113 C112 114 122 134 109 152 L85 154 C80 138 82 122 90 113 Z" fill={`url(#patch-${uid})`} />
        <path
          d="M90 115 C84 126 83 139 87 151"
          fill="none"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.5"
          strokeDasharray="3 2.5"
        />

        {/* Cuff shadow & subtle ankle fold crease */}
        <path d="M32 54 Q61 61 90 54 L90 62 Q61 69 32 62 Z" fill="rgba(10, 6, 4, 0.34)" />
        <path d="M72 103 Q80 112 89 114" fill="none" stroke="rgba(0,0,0,0.22)" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Warm edge highlight */}
      <path
        d="M36 42 L86 42 L84 95 C84 106 104 111 112 124 C118 135 109 149 91 151 L52 153 C32 154 22 142 23 128 C23 116 34 109 36 95 Z"
        fill="none"
        stroke="rgba(255, 248, 232, 0.28)"
        strokeWidth="1.4"
      />

      {/* Plush Ribbed Overhanging Sherpa Wool Cuff */}
      <path
        d="M27 30 Q61 24 95 30 C99 35 100 47 95 55 Q61 60 27 55 C22 47 23 35 27 30 Z"
        fill={`url(#cuff-${uid})`}
        stroke="rgba(255,255,255,0.52)"
        strokeWidth="1.2"
      />
      <path
        d="M35 31 V54 M44 30 V55 M53 29 V56 M62 29 V56 M71 29 V56 M80 30 V55 M88 31 V54"
        fill="none"
        stroke="rgba(120, 90, 60, 0.22)"
        strokeWidth="1.3"
        strokeLinecap="round"
      />

      {/* Festive Charm Detail per Sock */}
      {uid === 'stocking-crimson' && (
        <g transform="translate(80, 46)">
          <ellipse cx="-6" cy="2" rx="7" ry="3.5" transform="rotate(-28)" fill="#166534" />
          <ellipse cx="6" cy="2" rx="7" ry="3.5" transform="rotate(28)" fill="#15803d" />
          <circle cx="0" cy="0" r="3.4" fill="#dc2626" />
          <circle cx="-4" cy="4" r="3" fill="#b91c1c" />
          <circle cx="4" cy="4" r="3" fill="#ef4444" />
        </g>
      )}
      {uid === 'stocking-pine' && (
        <g transform="translate(62, 114)">
          <polygon
            points="0,-10 3,-3 10,-2 4.5,3 6,10 0,6.5 -6,10 -4.5,3 -10,-2 -3,-3"
            fill="#ffe28a"
            stroke="#9a6b16"
            strokeWidth="1"
          />
        </g>
      )}
      {uid === 'stocking-gold' && (
        <g transform="translate(76, 46)">
          <path d="M-9,-3 C-14,-9 -14,3 -3,1 M9,-3 C14,-9 14,3 3,1" fill="#166534" />
          <circle cx="0" cy="3" r="5.5" fill="#facc15" stroke="#854d0e" strokeWidth="1" />
          <circle cx="0" cy="4" r="1.5" fill="#854d0e" />
        </g>
      )}
    </svg>
  )
}

export interface GlobeMantelProgress {
  readonly sceneIdx: number
  readonly shakeCount: number
  readonly activeStockingId: string
  readonly openedStockings: Readonly<Record<string, boolean>>
}

interface MomentGlobeStockingsProps {
  readonly reducedMotion: boolean
  readonly progress: GlobeMantelProgress
  readonly onUpdateProgress: (patch: Partial<GlobeMantelProgress>) => void
  readonly onTriggerConfetti: () => void
  readonly onContinueToCard: () => void
}

export function MomentGlobeStockings({
  reducedMotion,
  progress,
  onUpdateProgress,
  onTriggerConfetti,
  onContinueToCard,
}: MomentGlobeStockingsProps) {
  const wrapRef = useRef<HTMLElement | null>(null)
  const globeDomeRef = useRef<HTMLDivElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const swirlCanvasRef = useRef<HTMLCanvasElement | null>(null)
  const swirlEnergyRef = useRef<number>(0)
  const lastSwipeRef = useRef<{ x: number; y: number; at: number }>({ x: 132, y: 132, at: 0 })

  const { sceneIdx, shakeCount, activeStockingId, openedStockings } = progress
  const activeStocking: StockingSurprise =
    STOCKING_SURPRISES.find((s) => s.id === activeStockingId) ?? STOCKING_SURPRISES[0]!

  const currentScene: GlobeDioramaScene =
    GLOBE_DIORAMAS[sceneIdx % GLOBE_DIORAMAS.length] ?? GLOBE_DIORAMAS[0]!

  const isStaticShot =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('staticshot') === '1'

  const { contextSafe } = useGSAP(
    () => {
      if (reducedMotion || isStaticShot) return
      gsap.from('.crystal-globe-panel, .holly-mantel-panel', {
        y: 20,
        opacity: 0,
        scale: 0.97,
        duration: 0.48,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      })
    },
    { scope: wrapRef },
  )

  // Ensure smooth autoplay whenever switching real video scenes
  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return
    if (reducedMotion) {
      vid.pause()
    } else {
      void vid.play().catch(() => {
        // Muted inline video fallback uses poster cleanly
      })
    }
  }, [currentScene.id, reducedMotion])

  const triggerGlobeJiggle = contextSafe((nextIdx?: number) => {
    swirlEnergyRef.current = 1.0
    const resolvedNext =
      typeof nextIdx === 'number' ? nextIdx : (sceneIdx + 1) % GLOBE_DIORAMAS.length
    onUpdateProgress({
      shakeCount: shakeCount + 1,
      sceneIdx: resolvedNext,
    })
    soundEngine.playSleighBellShimmer(0.12)
    soundEngine.playBulbChime((resolvedNext + 2) % 8)

    if (!reducedMotion && globeDomeRef.current) {
      gsap.killTweensOf(globeDomeRef.current)
      gsap.fromTo(
        globeDomeRef.current,
        { rotation: -9, x: -7, scale: 1.03 },
        {
          keyframes: [
            { rotation: 8, x: 7, duration: 0.1 },
            { rotation: -5, x: -4, duration: 0.1 },
            { rotation: 0, x: 0, scale: 1, duration: 0.42, ease: 'elastic.out(1.2, 0.3)' },
          ],
        },
      )
    }
  })

  // Interactive Shake/Swipe Sparkle Vortex Overlay (fades cleanly to 0 when calm; true circular bounce so zero rim clumping!)
  useEffect(() => {
    const canvas = swirlCanvasRef.current
    if (!canvas || reducedMotion) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const isStaticShot =
      new URLSearchParams(window.location.search).get('staticshot') === '1'
    if (isStaticShot) return

    const size = 264
    const cx = size / 2
    const cy = size / 2
    const maxR = 122

    const sparkles: SwirlSparkle[] = Array.from({ length: 56 }, (_, i) => {
      const a = Math.random() * Math.PI * 2
      const d = Math.sqrt(Math.random()) * (maxR - 14)
      return {
        x: cx + Math.cos(a) * d,
        y: cy + Math.sin(a) * d,
        vx: (Math.random() - 0.5) * 2.2,
        vy: (Math.random() - 0.5) * 2.2,
        r: 1.5 + Math.random() * 2.3,
        gold: i % 3 === 0,
      }
    })

    let rafId = 0

    const renderSwirl = () => {
      ctx.clearRect(0, 0, size, size)
      const energy = swirlEnergyRef.current

      if (energy > 0.025) {
        swirlEnergyRef.current *= 0.972

        ctx.save()
        ctx.beginPath()
        ctx.arc(cx, cy, maxR, 0, Math.PI * 2)
        ctx.clip()

        for (const p of sparkles) {
          const dx = p.x - cx
          const dy = p.y - cy
          // Smooth vortex tangential impulse around center
          p.vx += (-dy * 0.0042 + (Math.random() - 0.5) * 0.55) * energy
          p.vy += (dx * 0.0042 + 0.06 + (Math.random() - 0.5) * 0.55) * energy
          p.vx *= 0.96
          p.vy *= 0.96
          p.x += p.vx
          p.y += p.vy

          // Proper inward vector reflection off curved glass wall (never clumps!)
          const ndx = p.x - cx
          const ndy = p.y - cy
          const dist = Math.hypot(ndx, ndy)
          if (dist > maxR - p.r - 4 && dist > 0) {
            const nx = ndx / dist
            const ny = ndy / dist
            p.x = cx + nx * (maxR - p.r - 5)
            p.y = cy + ny * (maxR - p.r - 5)
            const dot = p.vx * nx + p.vy * ny
            if (dot > 0) {
              p.vx -= 1.75 * dot * nx
              p.vy -= 1.75 * dot * ny
            }
          }

          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fillStyle = p.gold ? '#FFE28A' : '#FFFFFF'
          ctx.globalAlpha = Math.min(0.92, energy * 1.15)
          ctx.fill()
        }

        ctx.restore()
      } else {
        swirlEnergyRef.current = 0
      }

      rafId = window.requestAnimationFrame(renderSwirl)
    }

    renderSwirl()
    return () => window.cancelAnimationFrame(rafId)
  }, [reducedMotion])

  const handleTapStocking = contextSafe((st: StockingSurprise, el: HTMLButtonElement) => {
    const first = !openedStockings[st.id]
    onUpdateProgress({
      activeStockingId: st.id,
      openedStockings: { ...openedStockings, [st.id]: true },
    })
    soundEngine.playUnwrapFanfare()
    if (first) onTriggerConfetti()

    if (!reducedMotion) {
      gsap.fromTo(
        el,
        { rotation: -12, y: -8 },
        { rotation: 0, y: 0, duration: 0.7, ease: 'elastic.out(1.3, 0.28)' },
      )
    }
  })

  return (
    <section ref={wrapRef} className="moment-stage-wrap" aria-labelledby="globe-stocking-title">
      <p className="moment-hand-kicker">Christmas Shelf · Snow Globe &amp; Socks</p>
      <h2 id="globe-stocking-title" className="moment-swash-h2">
        Snow Globe &amp; Christmas Socks
      </h2>
      <p className="moment-whisper-sub">
        Tap the snow globe to switch scenes, then tap each Christmas sock to open a surprise!
      </p>

      <div className="globe-and-mantel-grid">
        {/* Left: Real HD Video Crystal Snow Globe */}
        <div className="crystal-globe-panel">
          <div className="mantel-panel-header globe-panel-header">
            <span className="mantel-panel-title">1. Shake Snow Globe</span>
            <span className="mantel-count-chip">4 Video Scenes</span>
          </div>

          <div
            ref={globeDomeRef}
            className="globe-touch-target"
            role="button"
            tabIndex={0}
            aria-label={`Crystal Snow Globe playing ${currentScene.title}. Tap or press Enter to shake and switch holiday animation.`}
            onClick={() => triggerGlobeJiggle()}
            onPointerMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              const x = e.clientX - rect.left
              const y = e.clientY - rect.top
              const v = Math.hypot(x - lastSwipeRef.current.x, y - lastSwipeRef.current.y)
              lastSwipeRef.current.x = x
              lastSwipeRef.current.y = y
              if (v > 10) {
                swirlEnergyRef.current = Math.min(1, Math.max(swirlEnergyRef.current, v * 0.022))
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                triggerGlobeJiggle()
              }
            }}
          >
            <div className="crystal-video-dome">
              <video
                ref={videoRef}
                key={currentScene.id}
                src={publicAsset(currentScene.videoSrc)}
                poster={publicAsset(currentScene.posterSrc)}
                autoPlay={!reducedMotion}
                loop
                muted
                playsInline
                preload="auto"
                className="globe-real-video"
              />
              <canvas
                ref={swirlCanvasRef}
                width={264}
                height={264}
                className="globe-swirl-canvas"
                aria-hidden="true"
              />
              <div className="globe-glass-specular" aria-hidden="true" />
            </div>

            <div className="globe-wood-base">
              <strong>{currentScene.title}</strong>
              <span>Tap Globe to Shake &amp; Switch · Shaken {shakeCount}x</span>
            </div>
          </div>

          <div className="globe-diorama-pills" role="tablist" aria-label="Animated Snow Globe Scenes">
            {GLOBE_DIORAMAS.map((sc, idx) => {
              const active = idx === sceneIdx % GLOBE_DIORAMAS.length
              return (
                <button
                  key={sc.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`diorama-pill-btn ${active ? 'is-active' : ''}`}
                  onClick={() => triggerGlobeJiggle(idx)}
                >
                  {sc.pillLabel}
                </button>
              )
            })}
          </div>

          <p className="globe-scene-whisper" aria-live="polite">
            {currentScene.whisper}
          </p>
        </div>

        {/* Right: 3 Hanging Knitted Christmas Socks on a Holly Mantel */}
        <div className="holly-mantel-panel">
          <div className="mantel-hanging-assembly">
            <div className="mantel-panel-header">
              <span className="mantel-panel-title">2. Tap a Christmas Sock</span>
              <span className="mantel-count-chip">
                {Object.keys(openedStockings).length}/{STOCKING_SURPRISES.length} Opened
              </span>
            </div>
            <div className="mantel-timber-beam" aria-hidden="true" />

            <div className="hanging-stockings-row">
              {STOCKING_SURPRISES.map((st) => {
                const isSelected = activeStocking.id === st.id
                return (
                  <button
                    key={st.id}
                    type="button"
                    className={`knitted-stocking-btn ${isSelected ? 'is-selected' : ''}`}
                    onClick={(e) => handleTapStocking(st, e.currentTarget)}
                    aria-pressed={isSelected}
                  >
                    <RealisticChristmasSock sock={st} />
                    <span className="stocking-tag-name">{st.title}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Revealed Stocking Blessing Card */}
          <div className="stocking-treasure-card" role="status" aria-live="polite">
            <div className="seamless-circle-avatar treasure-avatar">
              <img
                src={publicAsset(activeStocking.stickerImg)}
                alt={activeStocking.giftTitle}
                width={84}
                height={84}
              />
            </div>
            <div className="treasure-copy">
              <span className="treasure-kicker">Surprise Inside: {activeStocking.giftTitle}</span>
              <p>“{activeStocking.blessing}”</p>
            </div>
          </div>
        </div>
      </div>

      <div className="moment-cta-bar">
        <button
          type="button"
          className="btn-hearth-crimson"
          onClick={() => {
            soundEngine.playUnwrapFanfare()
            onTriggerConfetti()
            onContinueToCard()
          }}
        >
          <span>Next: Open Greeting Card</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  )
}
