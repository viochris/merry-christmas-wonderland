import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { soundEngine } from '../../audio/soundEngine'
import { publicAsset } from '../../utils/assets'
import {
  TREE_ORNAMENT_PALETTE,
  type TreeOrnamentItem,
} from '../../data/christmasJourneyData'

export interface HungOrnament {
  readonly uid: number
  readonly xPct: number
  readonly yPct: number
  readonly item: TreeOrnamentItem
}

export const INITIAL_TREE_ORNAMENTS: readonly HungOrnament[] = [
  { uid: 1, xPct: 42, yPct: 40, item: TREE_ORNAMENT_PALETTE[0]! },
  { uid: 2, xPct: 58, yPct: 48, item: TREE_ORNAMENT_PALETTE[1]! },
  { uid: 3, xPct: 47, yPct: 65, item: TREE_ORNAMENT_PALETTE[2]! },
]

// Balanced full-tree ornament preset across top, middle, and lower evergreen boughs
const FULL_TREE_ORNAMENT_LAYOUT: readonly { xPct: number; yPct: number; paletteIdx: number }[] = [
  { xPct: 49, yPct: 28, paletteIdx: 5 },
  { xPct: 41, yPct: 37, paletteIdx: 0 },
  { xPct: 58, yPct: 38, paletteIdx: 1 },
  { xPct: 35, yPct: 50, paletteIdx: 4 },
  { xPct: 50, yPct: 49, paletteIdx: 2 },
  { xPct: 64, yPct: 51, paletteIdx: 3 },
  { xPct: 29, yPct: 64, paletteIdx: 1 },
  { xPct: 43, yPct: 62, paletteIdx: 0 },
  { xPct: 56, yPct: 63, paletteIdx: 5 },
  { xPct: 70, yPct: 65, paletteIdx: 4 },
  { xPct: 26, yPct: 77, paletteIdx: 3 },
  { xPct: 39, yPct: 79, paletteIdx: 2 },
  { xPct: 52, yPct: 78, paletteIdx: 0 },
  { xPct: 64, yPct: 80, paletteIdx: 1 },
  { xPct: 74, yPct: 76, paletteIdx: 5 },
]

export function OrnamentIcon({
  item,
  size = 32,
}: {
  readonly item: TreeOrnamentItem
  readonly size?: number
}) {
  switch (item.kind) {
    case 'bell':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <path
            d="M18 6c-6 0-9 5-9 12l-3 6h24l-3-6c0-7-3-12-9-12z"
            fill={item.color}
            stroke="#78350F"
            strokeWidth="1.5"
          />
          <circle cx="18" cy="26.5" r="3.5" fill={item.accent} />
        </svg>
      )
    case 'candy':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <path
            d="M14 29V13a5.5 5.5 0 0 1 11 0v2"
            fill="none"
            stroke={item.color}
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            d="M14 27v-3m0-6v-5a5.5 5.5 0 0 1 9.5-3.6"
            fill="none"
            stroke={item.accent}
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeDasharray="4 6"
          />
        </svg>
      )
    case 'ginger':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <circle cx="18" cy="11" r="6" fill={item.color} />
          <path
            d="M9 17h18M18 16v10m-5 6l5-6 5 6"
            stroke={item.color}
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <circle cx="16" cy="10" r="1.2" fill={item.accent} />
          <circle cx="20" cy="10" r="1.2" fill={item.accent} />
        </svg>
      )
    case 'flake':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <path
            d="M18 4v28M4 18h28M8 8l20 20M28 8L8 28"
            stroke={item.color}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="18" cy="18" r="3.5" fill={item.accent} />
        </svg>
      )
    case 'star':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <path
            d="M18 3l4.3 9.1 10 1.3-7.3 7 1.8 9.9L18 25.5 9.2 30.3l1.8-9.9-7.3-7 10-1.3L18 3z"
            fill={item.color}
            stroke={item.accent}
            strokeWidth="1.8"
          />
        </svg>
      )
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
          <rect x="14" y="3" width="8" height="5" rx="1.5" fill="#F4C95D" />
          <circle cx="18" cy="20" r="12" fill={item.color} />
          <path
            d="M7 20 Q18 14 29 20"
            fill="none"
            stroke={item.accent}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="13" cy="15" r="2.5" fill="rgba(255,255,255,0.55)" />
        </svg>
      )
  }
}

interface MomentTrimTreeProps {
  readonly reducedMotion: boolean
  readonly hungList: readonly HungOrnament[]
  readonly topperLit: boolean
  readonly onChangeHungList: (next: readonly HungOrnament[]) => void
  readonly onToggleTopper: () => void
  readonly onSetTopperLit: (lit: boolean) => void
  readonly onTriggerConfetti: () => void
  readonly onContinue: () => void
}

export function MomentTrimTree({
  reducedMotion,
  hungList,
  topperLit,
  onChangeHungList,
  onToggleTopper,
  onSetTopperLit,
  onTriggerConfetti,
  onContinue,
}: MomentTrimTreeProps) {
  const stageRef = useRef<HTMLElement | null>(null)
  const treeBoxRef = useRef<HTMLDivElement | null>(null)

  const [selectedOrnament, setSelectedOrnament] = useState<TreeOrnamentItem>(
    TREE_ORNAMENT_PALETTE[0]!,
  )
  const [helperSpeech, setHelperSpeech] = useState(
    'Click "Decorate All" to trim the whole tree, or pick an ornament and click the branches.',
  )

  const isStaticShot =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('staticshot') === '1'

  const { contextSafe } = useGSAP(
    () => {
      if (reducedMotion || isStaticShot) return
      gsap.from('.parlor-side-tray, .interactive-pine-canvas-box', {
        y: 20,
        opacity: 0,
        scale: 0.97,
        duration: 0.48,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      })
    },
    { scope: stageRef },
  )

  const handleHangOnBoughs = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const xPct = Math.max(23, Math.min(77, ((e.clientX - rect.left) / rect.width) * 100))
    const yPct = Math.max(19, Math.min(82, ((e.clientY - rect.top) / rect.height) * 100))

    soundEngine.playBulbChime(selectedOrnament.chimeNote)
    const nextList = [
      ...hungList.slice(-17),
      { uid: Date.now() + Math.random(), xPct, yPct, item: selectedOrnament },
    ]
    onChangeHungList(nextList)
    setHelperSpeech(`Added ${selectedOrnament.name}! (${nextList.length} ornaments on tree)`)
  }

  const handleAutoDecorateAll = contextSafe(() => {
    const baseUid = Date.now()
    const fullSet: HungOrnament[] = FULL_TREE_ORNAMENT_LAYOUT.map((slot, idx) => ({
      uid: baseUid + idx,
      xPct: slot.xPct,
      yPct: slot.yPct,
      item: TREE_ORNAMENT_PALETTE[slot.paletteIdx] ?? TREE_ORNAMENT_PALETTE[0]!,
    }))
    onSetTopperLit(true)
    onChangeHungList(fullSet)
    soundEngine.playUnwrapFanfare()
    onTriggerConfetti()
    setHelperSpeech('Done! All 15 ornaments are now shining on the Christmas tree.')

    if (!reducedMotion && treeBoxRef.current) {
      gsap.fromTo(
        treeBoxRef.current,
        { scale: 0.97 },
        { scale: 1, duration: 0.45, ease: 'elastic.out(1.2, 0.35)' },
      )
    }
  })

  return (
    <section ref={stageRef} className="moment-stage-wrap" aria-labelledby="trim-tree-title">
      <p className="moment-hand-kicker">Christmas Living Room</p>
      <h2 id="trim-tree-title" className="moment-swash-h2">
        Decorate the Christmas Tree
      </h2>
      <p className="moment-whisper-sub" aria-live="polite">
        {helperSpeech}
      </p>

      <div className="tree-parlor-workbench">
        {/* Left: Focused One-Click Auto-Decorate Button + 6 Ornament Pickers */}
        <div className="parlor-side-tray">
          <div>
            <span className="tray-label">1. Quick Decorate</span>
            <button
              type="button"
              className="auto-decorate-tree-btn"
              onClick={handleAutoDecorateAll}
            >
              Decorate All Ornaments
            </button>
          </div>

          <div>
            <span className="tray-label">2. Or Pick One by One</span>
            <div className="ornament-tray-grid" role="radiogroup" aria-label="Christmas Ornaments">
              {TREE_ORNAMENT_PALETTE.map((orn) => {
                const active = selectedOrnament.id === orn.id
                return (
                  <button
                    key={orn.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    className={`ornament-slot-btn ${active ? 'is-picked' : ''}`}
                    onClick={() => {
                      soundEngine.playBulbChime(orn.chimeNote)
                      setSelectedOrnament(orn)
                    }}
                  >
                    <OrnamentIcon item={orn} size={26} />
                    <span>{orn.name}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <p className="parlor-tip-note">
            Tip: Click an ornament on the tree to play a sound, or double-click to remove it.
          </p>
        </div>

        {/* Right: Click-Anywhere Evergreen Tree Canvas */}
        <div ref={treeBoxRef} className="interactive-pine-canvas-box">
          <div className="pine-top-status-bar" role="status">
            {hungList.length >= 12 ? (
              <span className="pine-status-celebrate">
                <img
                  src={publicAsset('media/anim-party.webp')}
                  alt=""
                  width={22}
                  height={22}
                  className="inline-anim-sticker"
                />
                All Decorated! {hungList.length} Ornaments Shining
              </span>
            ) : (
              'Click Decorate All or tap the tree branches'
            )}
          </div>

          <div className="pine-svg-stage">
            <svg
              viewBox="0 0 320 350"
              className="pine-tree-hit-svg"
              onClick={handleHangOnBoughs}
              role="img"
              aria-label="Evergreen Christmas Tree. Use Auto-Decorate or click green branches to hang musical ornaments."
            >
              <ellipse cx="160" cy="332" rx="105" ry="13" fill="rgba(6, 15, 26, 0.45)" />

              {/* Ambient parlor starlight twinkles */}
              <g fill="rgba(255, 243, 176, 0.55)">
                <circle cx="48" cy="64" r="2.2" />
                <circle cx="274" cy="58" r="2.4" />
                <circle cx="38" cy="148" r="2" />
                <circle cx="282" cy="154" r="2.2" />
                <circle cx="62" cy="98" r="1.8" />
                <circle cx="256" cy="104" r="1.8" />
              </g>

              <rect x="142" y="286" width="36" height="42" rx="6" fill="#6F4518" />
              <ellipse cx="160" cy="326" rx="68" ry="12" fill="#C81E1E" stroke="#F4C95D" strokeWidth="1.5" />

              {/* Cozy wrapped gift boxes nestled on the tree skirt */}
              <g>
                <rect x="94" y="302" width="30" height="24" rx="4" fill="#155337" stroke="#F4C95D" strokeWidth="1.5" />
                <rect x="107" y="302" width="4" height="24" fill="#F4C95D" />
                <rect x="94" y="312" width="30" height="4" fill="#F4C95D" />
                <rect x="196" y="305" width="28" height="22" rx="4" fill="#9E1B1B" stroke="#FFE066" strokeWidth="1.5" />
                <rect x="208" y="305" width="4" height="22" fill="#FFE066" />
                <rect x="196" y="314" width="28" height="4" fill="#FFE066" />
              </g>

              <polygon points="160,152 28,298 292,298" fill="#0F3D28" />
              <polygon points="160,94 52,226 268,226" fill="#155337" />
              <polygon points="160,40 80,150 240,150" fill="#1D6E49" />

              {/* Warm Twinkling Garland */}
              <path
                d="M94,138 Q160,168 226,138 M68,214 Q160,248 252,214 M46,282 Q160,316 274,282"
                fill="none"
                stroke={topperLit ? '#FFE28A' : 'rgba(255,255,255,0.22)'}
                strokeWidth="3.2"
                strokeDasharray="5 7"
              />
              {topperLit && (
                <g fill="#FFF3B0">
                  <circle cx="114" cy="146" r="4.5" />
                  <circle cx="160" cy="152" r="4.5" />
                  <circle cx="206" cy="145" r="4.5" />
                  <circle cx="92" cy="222" r="4.5" />
                  <circle cx="160" cy="232" r="5" />
                  <circle cx="228" cy="222" r="4.5" />
                  <circle cx="76" cy="292" r="4.5" />
                  <circle cx="160" cy="300" r="5" />
                  <circle cx="244" cy="290" r="4.5" />
                </g>
              )}
            </svg>

            {/* Crown Star Topper Button */}
            <button
              type="button"
              className={`crown-star-topper ${topperLit ? 'is-lit' : ''}`}
              onClick={() => {
                soundEngine.playUnwrapFanfare()
                onToggleTopper()
              }}
              aria-pressed={topperLit}
              aria-label="Toggle Golden Tree Topper Star and fairy garland"
              title="Tap Star to Toggle Fairy Lights"
            >
              <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
                <path
                  d="M24 2l6 13 14 1.8-10.3 9.8 2.6 14.2L24 34l-12.3 6.8 2.6-14.2L4 16.8 18 15 24 2z"
                  fill={topperLit ? '#FFE066' : '#94A3B8'}
                  stroke="#C81E1E"
                  strokeWidth="2.2"
                />
              </svg>
            </button>

            {/* Hung Pendulum Ornaments */}
            {hungList.map((h) => (
              <button
                key={h.uid}
                type="button"
                className="hung-pendulum-btn"
                style={{ left: `${h.xPct}%`, top: `${h.yPct}%` }}
                onClick={(e) => {
                  e.stopPropagation()
                  soundEngine.playBulbChime(h.item.chimeNote)
                }}
                onDoubleClick={(e) => {
                  e.stopPropagation()
                  soundEngine.playPop()
                  onChangeHungList(hungList.filter((o) => o.uid !== h.uid))
                }}
                aria-label={`${h.item.name} on tree. Click to chime, double-click to remove.`}
              >
                <span className="pendulum-sway">
                  <OrnamentIcon item={h.item} size={32} />
                </span>
              </button>
            ))}
          </div>

          <div className="pine-stage-foot">
            <span>{hungList.length} ornaments on tree</span>
            {hungList.length > 0 && (
              <button
                type="button"
                className="clear-tree-link"
                onClick={() => {
                  soundEngine.playPop()
                  onChangeHungList([])
                }}
              >
                Clear All
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="moment-cta-bar">
        <button
          type="button"
          className="btn-hearth-crimson"
          onClick={() => {
            soundEngine.playPop()
            onContinue()
          }}
        >
          <span>Next: Snow Globe &amp; Socks</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  )
}
