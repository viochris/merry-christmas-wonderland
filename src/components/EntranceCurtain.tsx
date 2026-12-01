import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { publicAsset } from '../utils/assets'

interface EntranceCurtainProps {
  readonly recipientName: string
  readonly senderName: string
  readonly reducedMotion: boolean
  readonly onStartAudioImmediate: (withMusic: boolean) => void
  readonly onFinishOpen: () => void
}

export function EntranceCurtain({
  recipientName,
  senderName,
  reducedMotion,
  onStartAudioImmediate,
  onFinishOpen,
}: EntranceCurtainProps) {
  const curtainRef = useRef<HTMLDivElement | null>(null)
  const parcelRef = useRef<HTMLDivElement | null>(null)
  const sealRef = useRef<HTMLButtonElement | null>(null)
  const [opening, setOpening] = useState(false)

  const { contextSafe } = useGSAP({ scope: curtainRef })

  const handleUnseal = contextSafe((withMusic: boolean) => {
    if (opening) return
    setOpening(true)

    // Unlock Web Audio & start music synchronously inside the click gesture
    onStartAudioImmediate(withMusic)

    if (reducedMotion || !curtainRef.current || !parcelRef.current) {
      onFinishOpen()
      return
    }

    const tl = gsap.timeline({
      onComplete: () => onFinishOpen(),
    })

    if (sealRef.current) {
      tl.to(
        sealRef.current,
        { scale: 1.14, rotation: 8, duration: 0.14, ease: 'back.out(2)' },
        0,
      )
    }

    tl.to(
      parcelRef.current,
      { y: -16, scale: 1.03, opacity: 0, duration: 0.28, ease: 'power2.in' },
      0.08,
    ).to(
      curtainRef.current,
      { opacity: 0, duration: 0.24, ease: 'power2.out' },
      0.14,
    )
  })

  return (
    <div
      ref={curtainRef}
      className={`entrance-curtain-backdrop ${opening ? 'is-unsealing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="entrance-parcel-heading"
    >
      <div ref={parcelRef} className="entrance-velvet-parcel">
        {/* Decorative Satin Ribbon Crossbars */}
        <div className="parcel-ribbon-vertical" aria-hidden="true" />
        <div className="parcel-ribbon-horizontal" aria-hidden="true" />

        <div className="parcel-inner-card">
          <div className="parcel-santa-crest">
            <span className="seamless-circle-avatar parcel-crest-circle">
              <img
                src={publicAsset('media/char-santa.webp')}
                alt="Jolly Santa Claus waving hello"
                width={84}
                height={84}
                loading="eager"
                decoding="sync"
              />
            </span>
          </div>

          <p className="parcel-postmark">CHRISTMAS DELIVERY · DECEMBER 25</p>

          <h1 id="entrance-parcel-heading" className="parcel-title">
            Merry Christmas, <span>{recipientName}</span>!
          </h1>

          <p className="parcel-from-line">
            A special holiday card sent to you by <strong>{senderName}</strong>
          </p>

          {/* Interactive Embossed Crimson & Gold Wax Seal */}
          <button
            ref={sealRef}
            type="button"
            className="parcel-wax-seal-btn"
            onClick={() => handleUnseal(true)}
            aria-label={`Open Christmas card for ${recipientName} and start music`}
          >
            <span className="wax-seal-medallion" aria-hidden="true">
              <svg width="56" height="56" viewBox="0 0 56 56">
                <circle
                  cx="28"
                  cy="28"
                  r="25"
                  fill="none"
                  stroke="#FFE28A"
                  strokeWidth="1.8"
                  strokeDasharray="3 3"
                />
                <path
                  d="M28 11l4.8 10.2 11.2 1.4-8.2 7.8 2 11.1L28 36.2 18.2 41.5l2-11.1-8.2-7.8 11.2-1.4L28 11z"
                  fill="#FFE28A"
                />
              </svg>
            </span>
            <span className="wax-seal-cta-label">
              <img
                src={publicAsset('media/anim-sparkles.webp')}
                alt=""
                width={22}
                height={22}
                className="inline-anim-sticker"
              />
              Tap Seal to Open Card &amp; Play Music
              <img
                src={publicAsset('media/anim-sparkles.webp')}
                alt=""
                width={22}
                height={22}
                className="inline-anim-sticker"
              />
            </span>
          </button>

          <div className="parcel-quiet-row">
            <button
              type="button"
              className="parcel-quiet-btn"
              onClick={() => handleUnseal(false)}
            >
              Open Without Music
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
