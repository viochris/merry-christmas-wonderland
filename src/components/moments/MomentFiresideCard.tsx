import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { soundEngine } from '../../audio/soundEngine'
import {
  CALLIGRAPHY_FONT_OPTIONS,
  HOLIDAY_QUOTES,
  PAPER_STYLE_OPTIONS,
  type CalligraphyFontId,
  type ChristmasCardConfig,
  type PaperStyleId,
  type WaxSealEmblemId,
} from '../../data/christmasJourneyData'
import { publicAsset } from '../../utils/assets'
import { downloadLetterAsPng } from '../../utils/exportLetterPng'
import { buildWhatsAppShareUrl } from '../../utils/shareCard'

const SEAL_ORDER: readonly WaxSealEmblemId[] = ['star', 'reindeer', 'pine', 'bell']

function WaxSealBadge({
  seal,
  size = 58,
}: {
  readonly seal: WaxSealEmblemId
  readonly size?: number
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <circle cx="28" cy="28" r="25" fill="#B81D1D" stroke="#F4C95D" strokeWidth="2.5" />
      <circle
        cx="28"
        cy="28"
        r="20"
        fill="none"
        stroke="rgba(244,201,93,0.48)"
        strokeDasharray="3 3"
      />
      {seal === 'star' && (
        <path
          d="M28 12l4.2 8.8 9.6 1.3-7 6.8 1.7 9.6L28 34l-8.5 4.5 1.7-9.6-7-6.8 9.6-1.3L28 12z"
          fill="#F4C95D"
        />
      )}
      {seal === 'pine' && (
        <path d="M28 12L16 27h7.5l-5.5 12h20l-5.5-12H40L28 12z" fill="#F4C95D" />
      )}
      {seal === 'bell' && (
        <>
          <path
            d="M28 14c-5.5 0-8.5 4.5-8.5 11l-3 6.5h23l-3-6.5c0-6.5-3-11-8.5-11z"
            fill="#F4C95D"
          />
          <circle cx="28" cy="35.5" r="3.2" fill="#FFF9F0" />
        </>
      )}
      {seal === 'reindeer' && (
        <>
          <circle cx="28" cy="30" r="8.5" fill="#F4C95D" />
          <circle cx="28" cy="32" r="3.2" fill="#D62828" />
          <path
            d="M21 22l-5-7.5m21 7.5l5-7.5"
            stroke="#F4C95D"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  )
}

export function WhatsAppGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.18-4.94-4.37-.15-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36.19 0 .39.01.56.01.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.15.48.22.56.34.07.12.07.7-.17 1.38z" />
    </svg>
  )
}

interface MomentFiresideCardProps {
  readonly config: ChristmasCardConfig
  readonly shareUrl: string
  readonly reducedMotion: boolean
  readonly onUpdateConfig: (patch: Partial<ChristmasCardConfig>) => void
  readonly onOpenStudioModal: () => void
  readonly onTriggerConfetti: () => void
  readonly onReplayStart: () => void
}

export function MomentFiresideCard({
  config,
  shareUrl,
  reducedMotion,
  onUpdateConfig,
  onOpenStudioModal,
  onTriggerConfetti,
  onReplayStart,
}: MomentFiresideCardProps) {
  const isStaticShot =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('staticshot') === '1'

  const sectionRef = useRef<HTMLElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [fireFlare, setFireFlare] = useState(false)
  const [isReadingAloud, setIsReadingAloud] = useState(false)
  const [quoteIdx, setQuoteIdx] = useState(0)
  const [toast, setToast] = useState<string | null>(null)

  useGSAP(
    () => {
      if (reducedMotion || isStaticShot) return
      gsap.from('.hearth-side-column, .fireside-greeting-sheet', {
        y: 20,
        opacity: 0,
        scale: 0.97,
        duration: 0.5,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      })
    },
    { scope: sectionRef },
  )

  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return
    if (reducedMotion || isStaticShot) {
      vid.pause()
    } else {
      vid.play().catch(() => {
        // Poster shown gracefully if blocked
      })
    }
  }, [reducedMotion, isStaticShot])

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  const fontMeta =
    CALLIGRAPHY_FONT_OPTIONS.find((f) => f.id === config.font) ?? CALLIGRAPHY_FONT_OPTIONS[0]!

  const whatsAppHref = buildWhatsAppShareUrl(config, shareUrl)

  const showNotice = (msg: string) => {
    setToast(msg)
    window.setTimeout(() => setToast(null), 3400)
  }

  const handleTapHearth = () => {
    soundEngine.playSleighBellShimmer(0.1)
    soundEngine.playBulbChime(6)
    setFireFlare(true)
    window.setTimeout(() => setFireFlare(false), 850)
  }

  const handleReadAloud = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      showNotice('Voice narration is not available in this browser.')
      return
    }
    if (isReadingAloud) {
      window.speechSynthesis.cancel()
      setIsReadingAloud(false)
      return
    }
    const text = `Merry Christmas, Dear ${config.to}. ${config.paragraphs.join(' ')} Warmest wishes, ${config.from}.`
    const u = new SpeechSynthesisUtterance(text)
    u.rate = 0.94
    u.onend = () => setIsReadingAloud(false)
    u.onerror = () => setIsReadingAloud(false)
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(u)
    setIsReadingAloud(true)
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      soundEngine.playUnwrapFanfare()
      onTriggerConfetti()
      showNotice('Personalized Christmas Card link copied to clipboard!')
    } catch {
      showNotice('Shareable link updated in your address bar!')
    }
  }

  const handleDownloadCard = async () => {
    soundEngine.playUnwrapFanfare()
    await downloadLetterAsPng(config)
    showNotice('High-resolution Christmas Card PNG downloaded!')
  }

  return (
    <section ref={sectionRef} className="moment-stage-wrap moment-wide" aria-labelledby="fireside-card-title">
      <p className="moment-hand-kicker">Fireplace &amp; Greeting Card · Share &amp; Save</p>
      <h2 id="fireside-card-title" className="moment-swash-h2">
        Christmas Card for {config.to}
      </h2>
      <p className="moment-whisper-sub">
        Pick a card style and font below, then share directly on WhatsApp or download as PNG!
      </p>

      {/* Symmetrical Side-by-Side Fireside Hearth & Wax-Sealed Christmas Card */}
      <div className="fireside-spread-layout">
        {/* Left: Crackling Stone Fireplace + Tidy 2x2 Stationery & Script Grids */}
        <div className="hearth-side-column">
          <div className={`hearth-frame-box ${fireFlare ? 'is-flaring' : ''}`}>
            {isStaticShot ? (
              <img
                src={publicAsset('media/cozy-hearth-scene.webp')}
                alt="Crackling stone Christmas fireplace decked with pine garland and knitted stockings"
                width={720}
                height={540}
                className="hearth-media-el"
              />
            ) : (
              <video
                ref={videoRef}
                src={publicAsset('media/cozy-hearth-loop.mp4')}
                poster={publicAsset('media/cozy-hearth-scene.webp')}
                width={720}
                height={540}
                loop
                muted
                playsInline
                autoPlay={!reducedMotion}
                onClick={handleTapHearth}
                className="hearth-media-el"
                aria-label="Crackling Christmas fireplace. Tap flames to toss warm sparks!"
              />
            )}
            <button
              type="button"
              className="hearth-spark-pill"
              onClick={handleTapHearth}
            >
              <img
                src={publicAsset('media/anim-fire.webp')}
                alt=""
                width={20}
                height={20}
                className="inline-anim-sticker"
              />
              Tap Fire for Sparks
            </button>
          </div>

          {/* Symmetrical Theme & Script Pickers */}
          <div className="hearth-style-controls">
            <div className="mini-control-block">
              <span>1. Card Style</span>
              <div className="mini-grid-two-col">
                {PAPER_STYLE_OPTIONS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`wood-chip-btn ${config.paper === p.id ? 'is-on' : ''}`}
                    onClick={() => {
                      soundEngine.playBulbChime(2)
                      onUpdateConfig({ paper: p.id as PaperStyleId })
                    }}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="mini-control-block">
              <span>2. Font Style</span>
              <div className="mini-grid-fonts">
                {CALLIGRAPHY_FONT_OPTIONS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className={`wood-chip-btn ${config.font === f.id ? 'is-on' : ''}`}
                    onClick={() => {
                      soundEngine.playPop()
                      onUpdateConfig({ font: f.id as CalligraphyFontId })
                    }}
                  >
                    {f.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="fireside-quote-card">
              <div className="quote-card-head">
                <span className="quote-card-kicker">
                  <img
                    src={publicAsset('media/anim-heart.webp')}
                    alt=""
                    width={18}
                    height={18}
                    className="inline-anim-sticker"
                  />
                  Warm Christmas Quote ({quoteIdx + 1}/{HOLIDAY_QUOTES.length})
                </span>
                <button
                  type="button"
                  className="quote-cycle-btn"
                  onClick={() => {
                    soundEngine.playPop()
                    setQuoteIdx((idx) => (idx + 1) % HOLIDAY_QUOTES.length)
                  }}
                >
                  Next Quote ↻
                </button>
              </div>
              <p className="quote-card-body">“{HOLIDAY_QUOTES[quoteIdx]}”</p>
            </div>
          </div>
        </div>

        {/* Right: Authentic Wax-Sealed Christmas Greeting Card */}
        <article
          className={`fireside-greeting-sheet paper-${config.paper}`}
          style={
            {
              '--calligraphy-font': fontMeta.cssFamily,
              '--calligraphy-body-size': fontMeta.bodySize,
              '--calligraphy-body-leading': fontMeta.bodyLineHeight,
              '--calligraphy-body-style': fontMeta.bodyStyle,
            } as React.CSSProperties
          }
        >
          <div className="postmark-header-row">
            <span className="northpole-ink-postmark">
              MERRY CHRISTMAS · DEC 25
            </span>

            <div className="card-header-right">
              <button
                type="button"
                className={`voice-narrate-btn ${isReadingAloud ? 'is-speaking' : ''}`}
                onClick={handleReadAloud}
              >
                {isReadingAloud ? 'Stop Voice' : 'Read Aloud'}
              </button>
              <img
                src={publicAsset(
                  isStaticShot ? 'media/cozy-hearth-scene.webp' : 'media/snowfall-loop.gif',
                )}
                alt="Holly snowfall stamp"
                width={50}
                height={50}
                className="postage-stamp-thumb"
              />
            </div>
          </div>

          <h3 className="card-salutation-script">
            Dear {config.to},
          </h3>

          <div className="card-body-paragraphs">
            {config.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="card-signature-footer">
            <div>
              <span className="warmly-sub">Warmest wishes,</span>
              <strong className="card-signature-script">{config.from}</strong>
            </div>

            {config.includeSeal && (
              <button
                type="button"
                className="wax-seal-stamp-btn"
                onClick={() => {
                  soundEngine.playPop()
                  const next = SEAL_ORDER[(SEAL_ORDER.indexOf(config.seal) + 1) % SEAL_ORDER.length] ?? 'star'
                  onUpdateConfig({ seal: next })
                }}
                aria-label={`Wax seal emblem: ${config.seal}. Tap seal to cycle North Pole crest.`}
                title="Tap Wax Seal to Cycle Crest"
              >
                <WaxSealBadge seal={config.seal} size={60} />
              </button>
            )}
          </div>
        </article>
      </div>

      {toast && (
        <p className="hearth-toast-banner" role="status" aria-live="polite">
          {toast}
        </p>
      )}

      {/* Symmetrical 4-Button Primary Action Bar + Subtle Replay Link */}
      <div className="fireside-actions-grid">
        <a
          href={whatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-pine-emerald whatsapp-direct-link"
          onClick={() => {
            soundEngine.playUnwrapFanfare()
            onTriggerConfetti()
            showNotice('Opening WhatsApp with your Christmas card!')
          }}
        >
          <WhatsAppGlyph />
          <span>Share via WhatsApp</span>
        </a>

        <button
          type="button"
          className="btn-hearth-crimson"
          onClick={() => void handleDownloadCard()}
        >
          Download Card PNG
        </button>

        <button
          type="button"
          className="btn-ivory-brass"
          onClick={() => void handleCopyLink()}
        >
          Copy Share Link
        </button>

        <button
          type="button"
          className="btn-ivory-brass"
          onClick={() => {
            soundEngine.playPop()
            onOpenStudioModal()
          }}
        >
          Edit Card &amp; Names
        </button>
      </div>

      <div className="fireside-replay-row">
        <button
          type="button"
          className="replay-cottage-link"
          onClick={() => {
            soundEngine.playPop()
            onReplayStart()
          }}
        >
          ← Back to Snow Window
        </button>
      </div>
    </section>
  )
}
