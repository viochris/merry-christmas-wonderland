import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { soundEngine } from '../audio/soundEngine'

const GARLAND_COLORS = [
  '#D62828',
  '#F4C95D',
  '#52B788',
  '#FFF9F0',
  '#FF6B6B',
  '#F4C95D',
  '#2EC4B6',
  '#D62828',
  '#FFF9F0',
  '#52B788',
  '#F4C95D',
  '#D62828',
] as const

export function TopFairyLights({ reducedMotion }: { readonly reducedMotion: boolean }) {
  const strandRef = useRef<HTMLDivElement | null>(null)
  const bulbRefs = useRef<(HTMLButtonElement | null)[]>([])

  const { contextSafe } = useGSAP({ scope: strandRef })

  const chimeBulb = contextSafe((idx: number) => {
    soundEngine.playBulbChime(idx)
    const node = bulbRefs.current[idx]
    if (!node || reducedMotion) return
    gsap.killTweensOf(node)
    gsap.fromTo(
      node,
      { rotation: idx % 2 === 0 ? -22 : 22, scale: 1.18 },
      {
        rotation: 0,
        scale: 1,
        duration: 1.05,
        ease: 'elastic.out(1.2, 0.32)',
        transformOrigin: '50% 0%',
      },
    )
  })

  return (
    <div
      ref={strandRef}
      className="fairy-eaves-garland"
      role="group"
      aria-label="Twinkling Christmas string lights"
    >
      <svg
        className="fairy-wire-svg"
        viewBox="0 0 1440 38"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,4 Q120,30 240,8 T480,10 T720,8 T960,10 T1200,8 T1440,6"
          fill="none"
          stroke="rgba(31, 99, 68, 0.85)"
          strokeWidth="3.5"
        />
        {/* Crisp golden stars dangling lightly beside the fairy string lights */}
        {[
          { x: 185, y: 24, r: 1 },
          { x: 420, y: 21, r: 0.85 },
          { x: 660, y: 24, r: 1.05 },
          { x: 900, y: 21, r: 0.9 },
          { x: 1140, y: 24, r: 1 },
          { x: 1335, y: 20, r: 0.85 },
        ].map((s, i) => (
          <g key={i} transform={`translate(${s.x}, ${s.y}) scale(${s.r})`}>
            <polygon
              points="0,-7 1.9,-2.2 7,-1.5 3.1,2 4.1,7 0,4.5 -4.1,7 -3.1,2 -7,-1.5 -1.9,-2.2"
              fill="#ffe28a"
              stroke="#fff9ef"
              strokeWidth="0.6"
            />
          </g>
        ))}
      </svg>

      <div className="fairy-bulbs-row">
        {GARLAND_COLORS.map((color, idx) => (
          <button
            key={idx}
            ref={(el) => {
              bulbRefs.current[idx] = el
            }}
            type="button"
            className={`light-bulb-btn bulb-twinkle-${idx % 4}`}
            style={{ '--bulb-color': color } as React.CSSProperties}
            onMouseEnter={() => chimeBulb(idx)}
            onClick={() => chimeBulb(idx)}
            aria-label={`Chime holiday light ${idx + 1}`}
          >
            <span className="bulb-socket" aria-hidden="true" />
            <span className="bulb-glass" aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  )
}
