import { soundEngine } from '../audio/soundEngine'
import { publicAsset } from '../utils/assets'

const BUNTING_FLAGS = [
  '#D62828',
  '#F4C95D',
  '#1F7A4C',
  '#D62828',
  '#FFF9F0',
  '#1F7A4C',
  '#F4C95D',
  '#D62828',
  '#1F7A4C',
] as const

const BOTTOM_PINES = [
  { x: 26, scale: 1.02, tone: '#0c2b21' },
  { x: 64, scale: 1.18, tone: '#0f3629' },
  { x: 112, scale: 0.92, tone: '#144533' },
  { x: 152, scale: 1.14, tone: '#0c2b21' },
  { x: 214, scale: 0.82, tone: '#164d39' },
  { x: 1212, scale: 0.84, tone: '#164d39' },
  { x: 1280, scale: 1.18, tone: '#0c2b21' },
  { x: 1332, scale: 0.9, tone: '#144533' },
  { x: 1378, scale: 1.12, tone: '#0f3629' },
  { x: 1418, scale: 0.98, tone: '#0c2b21' },
] as const

function DetailedSnowPine({ x, scale, tone }: { readonly x: number; readonly scale: number; readonly tone: string }) {
  return (
    <g transform={`translate(${x}, 136) scale(${scale})`}>
      {/* Timber trunk */}
      <rect x="-4" y="-16" width="8" height="18" fill="#3b2316" />
      {/* 4 layered evergreen bough tiers */}
      <path d="M0,-88 C-8,-72 -18,-62 -24,-55 Q0,-49 24,-55 C18,-62 8,-72 0,-88 Z" fill={tone} />
      <path d="M0,-70 C-10,-52 -22,-42 -31,-34 Q0,-27 31,-34 C22,-42 10,-52 0,-70 Z" fill={tone} />
      <path d="M0,-50 C-12,-32 -26,-22 -37,-14 Q0,-6 37,-14 C26,-22 12,-32 0,-50 Z" fill={tone} />
      {/* Fresh moonlit snow frosting resting on bough tips */}
      <path
        d="M0,-88 C-6,-77 -12,-71 -16,-67 Q-4,-63 0,-66 Q5,-63 16,-67 C12,-71 6,-77 0,-88 Z"
        fill="#e6f1fa"
        opacity="0.92"
      />
      <path
        d="M-21,-45 Q-9,-39 0,-43 Q9,-39 21,-45 Q12,-49 0,-52 Q-12,-49 -21,-45 Z"
        fill="#dcebf7"
        opacity="0.86"
      />
      <path
        d="M-29,-24 Q-12,-17 0,-21 Q12,-17 29,-24 Q17,-29 0,-31 Q-17,-29 -29,-24 Z"
        fill="#d1e4f4"
        opacity="0.78"
      />
    </g>
  )
}

function DistantCottage({ x, y }: { readonly x: number; readonly y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Warm amber window aura & snow reflection */}
      <ellipse cx="16" cy="18" rx="30" ry="15" fill="rgba(255, 209, 102, 0.28)" />
      {/* Cozy chimney & curling smoke */}
      <rect x="22" y="-8" width="6" height="11" fill="#4a2c1d" />
      <path
        d="M25,-11 Q21,-17 26,-22 Q30,-27 25,-32"
        fill="none"
        stroke="rgba(230, 241, 250, 0.45)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Cabin wall & snow-laden gable roof */}
      <rect x="2" y="4" width="28" height="19" rx="1.8" fill="#593220" />
      <polygon points="-3,6 16,-8 35,6" fill="#eef6fc" />
      <polygon points="1,6 16,-4 31,6" fill="#9c2b23" opacity="0.22" />
      {/* Glowing arched door & warm paned windows */}
      <rect x="13" y="12" width="6" height="11" rx="3" fill="#7c3e26" />
      <rect x="5" y="9" width="6" height="6" rx="1" fill="#ffd166" />
      <rect x="21" y="9" width="6" height="6" rx="1" fill="#ffe28a" />
    </g>
  )
}

function WinterLampPost({ x, y }: { readonly x: number; readonly y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle cx="0" cy="-26" r="14" fill="rgba(255, 214, 112, 0.28)" />
      {/* Tiny stars glowing beside the street lamp lantern */}
      <polygon points="-14,-39 -12.6,-35.8 -9.2,-35.3 -11.7,-33 -11,-29.6 -14,-31.4 -17,-29.6 -16.3,-33 -18.8,-35.3 -15.4,-35.8" fill="#ffe28a" />
      <polygon points="14,-41 15,-38.8 17.4,-38.4 15.6,-36.8 16.1,-34.4 14,-35.7 11.9,-34.4 12.4,-36.8 10.6,-38.4 13,-38.8" fill="#fff3b0" />
      <path d="M17,-25 L17.8,-22.2 L20.5,-21.4 L17.8,-20.6 L17,-17.8 L16.2,-20.6 L13.5,-21.4 L16.2,-22.2 Z" fill="#ffe28a" />
      <rect x="-1.5" y="-22" width="3" height="24" fill="#1b2a36" />
      <rect x="-4" y="0" width="8" height="3" rx="1" fill="#1b2a36" />
      <polygon points="-5,-22 5,-22 3.5,-30 -3.5,-30" fill="#ffe28a" stroke="#1b2a36" strokeWidth="1.2" />
      <polygon points="-6,-30 6,-30 0,-34" fill="#1b2a36" />
    </g>
  )
}

function SnowbankGiftStack({ x, y }: { readonly x: number; readonly y: number }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="-10" y="-8" width="12" height="10" rx="1.5" fill="#d62828" />
      <rect x="-5" y="-8" width="2.2" height="10" fill="#f4c95d" />
      <rect x="-10" y="-4" width="12" height="2.2" fill="#f4c95d" />
      <rect x="4" y="-5" width="9" height="7" rx="1.2" fill="#1b6b45" />
      <rect x="7.5" y="-5" width="2" height="7" fill="#ffe28a" />
    </g>
  )
}

function CornerPineGarland({ side }: { readonly side: 'left' | 'right' }) {
  return (
    <div className={`bg-corner-garland corner-${side}`}>
      <svg viewBox="0 0 260 170" fill="none">
        {/* Soft glowing aura behind corner garland */}
        <ellipse cx="95" cy="52" rx="95" ry="42" fill="rgba(244, 201, 93, 0.1)" />
        {/* Layered fluffy pine bough clusters sweeping out from corner */}
        <path
          d="M-8,12 C34,6 64,22 96,26 C126,30 156,46 186,70 C206,86 220,98 238,116 C210,108 188,98 164,84 C140,70 112,62 80,54 C48,46 18,46 -8,52 Z"
          fill="#0f3d2b"
        />
        <path
          d="M-8,4 C28,10 62,14 96,28 C128,42 154,54 198,84 C216,96 226,104 240,114 C216,100 194,86 168,74 C138,60 108,46 76,38 C44,30 14,28 -8,28 Z"
          fill="#18573d"
        />
        <path
          d="M-4,34 C24,42 52,58 76,78 C100,98 122,120 144,148 C118,130 98,110 74,90 C50,70 22,58 -4,56 Z"
          fill="#124732"
        />
        {/* Crisp pine-needle tips & frost highlights */}
        <path
          d="M18,22 L30,10 M38,26 L52,14 M64,30 L78,18 M92,38 L108,26 M124,52 L142,40 M158,68 L174,56 M188,88 L204,76 M42,58 L58,50 M72,82 L88,74 M102,108 L118,100"
          stroke="#2d7a58"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Glossy holly berry clusters & glowing warm fairy bulbs */}
        <circle cx="52" cy="34" r="5" fill="#d62828" />
        <circle cx="62" cy="40" r="4.5" fill="#b81d1d" />
        <circle cx="118" cy="52" r="5" fill="#d62828" />
        <circle cx="127" cy="46" r="4" fill="#ef4444" />
        <circle cx="176" cy="84" r="4.5" fill="#d62828" />
        <circle cx="92" cy="88" r="4.5" fill="#d62828" />
        <circle cx="88" cy="34" r="5.5" fill="#ffe28a" />
        <circle cx="152" cy="64" r="5.5" fill="#ff9e6d" />
        <circle cx="206" cy="96" r="5" fill="#ffe28a" />
        <circle cx="118" cy="116" r="5" fill="#8ee3f5" />
        {/* Velvet crimson ribbon bow */}
        <path
          d="M36,44 C20,30 20,58 36,48 M44,44 C60,30 60,58 44,48"
          fill="#d62828"
          stroke="#f4c95d"
          strokeWidth="1.8"
        />
        <path d="M36,48 L29,64 M44,48 L51,64" stroke="#b81d1d" strokeWidth="3" strokeLinecap="round" />
        <circle cx="40" cy="46" r="4.8" fill="#f4c95d" />
      </svg>
    </div>
  )
}

export function FestiveFrameDecor() {
  return (
    <div className="festive-frame-decor" aria-hidden="true">
      {/* Warm Ambient Aurora & Lantern Glows */}
      <div className="aurora-orb orb-crimson" />
      <div className="aurora-orb orb-gold" />
      <div className="aurora-orb orb-emerald" />
      <div className="aurora-ribbon" />

      {/* Festive Top Corner Pine & Berry Swags */}
      <CornerPineGarland side="left" />
      <CornerPineGarland side="right" />

      {/* Left Side Floating Christmas Ornaments */}
      <div className="edge-bauble bauble-left-top">
        <span className="bauble-string" />
        <svg width="58" height="72" viewBox="0 0 58 72" fill="none">
          <rect x="23" y="4" width="12" height="8" rx="2" fill="#F4C95D" />
          <circle cx="29" cy="40" r="26" fill="url(#rubyBauble)" />
          <path
            d="M7 40 Q29 29 51 40"
            stroke="#F4C95D"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="20" cy="29" r="5" fill="rgba(255,255,255,0.48)" />
          <defs>
            <radialGradient id="rubyBauble" cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#FF5C5C" />
              <stop offset="65%" stopColor="#C81E1E" />
              <stop offset="100%" stopColor="#6E0B0B" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      <div className="edge-bauble bauble-left-mid">
        <svg width="46" height="58" viewBox="0 0 46 58" fill="none">
          <path
            d="M17 48V18a9 9 0 0 1 18 0v4"
            stroke="#FFF9F0"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M17 44v-6m0-10v-8a9 9 0 0 1 15.5-6"
            stroke="#D62828"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="6 9"
          />
        </svg>
      </div>

      <div className="edge-bauble bauble-left-low">
        <span className="bauble-string" />
        <svg width="50" height="62" viewBox="0 0 50 62" fill="none">
          <rect x="20" y="3" width="10" height="7" rx="2" fill="#F4C95D" />
          <circle cx="25" cy="34" r="22" fill="url(#goldBauble)" />
          <circle cx="18" cy="25" r="4.5" fill="rgba(255,255,255,0.6)" />
          <defs>
            <radialGradient id="goldBauble" cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#FFF3B0" />
              <stop offset="65%" stopColor="#E9B44C" />
              <stop offset="100%" stopColor="#9A6B16" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      {/* Inner Left Decorative Wreath & Ribbon Gift (shown cleanly on wide viewports) */}
      <div className="edge-bauble bauble-inner-ring bauble-inner-left-upper">
        <span className="bauble-string bauble-string-short" />
        <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
          <circle cx="28" cy="29" r="18" stroke="#1b5e42" strokeWidth="10" />
          <circle cx="28" cy="29" r="18" stroke="#2d7a58" strokeWidth="5" strokeDasharray="5 7" />
          <circle cx="17" cy="22" r="2.8" fill="#D62828" />
          <circle cx="39" cy="24" r="2.8" fill="#D62828" />
          <circle cx="28" cy="46" r="2.8" fill="#D62828" />
          <path d="M22 12 L28 16 L34 12 L31 7 L25 7 Z" fill="#D62828" stroke="#F4C95D" strokeWidth="1.4" />
        </svg>
      </div>

      <div className="edge-bauble bauble-inner-ring bauble-inner-left-lower">
        <span className="bauble-string bauble-string-short" />
        <img
          src={publicAsset('media/anim-gift.webp')}
          alt=""
          width={56}
          height={56}
          className="bg-google-anim-icon"
          loading="eager"
        />
      </div>

      {/* Right Side Floating Christmas Ornaments */}
      <div className="edge-bauble bauble-right-top">
        <span className="bauble-string" />
        <svg width="56" height="70" viewBox="0 0 56 70" fill="none">
          <rect x="22" y="4" width="12" height="8" rx="2" fill="#F4C95D" />
          <circle cx="28" cy="39" r="25" fill="url(#pineBauble)" />
          <path
            d="M7 39 L18 32 L28 39 L38 32 L49 39"
            stroke="#FFF9F0"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="19" cy="28" r="5" fill="rgba(255,255,255,0.45)" />
          <defs>
            <radialGradient id="pineBauble" cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#40916C" />
              <stop offset="70%" stopColor="#1B4332" />
              <stop offset="100%" stopColor="#0B2218" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      <div className="edge-bauble bauble-right-mid">
        <img
          src={publicAsset('media/anim-star.webp')}
          alt=""
          width={56}
          height={56}
          className="bg-google-anim-icon"
          loading="eager"
        />
      </div>

      <div className="edge-bauble bauble-right-low">
        <img
          src={publicAsset('media/anim-bell.webp')}
          alt=""
          width={56}
          height={56}
          className="bg-google-anim-icon"
          loading="eager"
        />
      </div>

      {/* Inner Right Decorative Crescent Moon & Google Snowflake Crystal (wide viewports) */}
      <div className="edge-bauble bauble-inner-ring bauble-inner-right-upper">
        <svg width="54" height="54" viewBox="0 0 54 54" fill="none">
          <path
            d="M34 10 C22 12 16 23 19 34 C22 44 33 48 42 43 C32 45 25 36 26 25 C27 17 30 13 34 10 Z"
            fill="#FFE28A"
            stroke="#F4C95D"
            strokeWidth="1.6"
          />
          <circle cx="38" cy="20" r="2.6" fill="#FFF9F0" />
        </svg>
      </div>

      <div className="edge-bauble bauble-inner-ring bauble-inner-right-lower">
        <span className="bauble-string bauble-string-short" />
        <img
          src={publicAsset('media/anim-snowflake.webp')}
          alt=""
          width={52}
          height={52}
          className="bg-google-anim-icon"
          loading="eager"
        />
      </div>

      {/* Twinkling Star Sparkles Scattered Across Outer Night Sky */}
      <span className="twinkle-diamond td-1">✦</span>
      <span className="twinkle-diamond td-2">✦</span>
      <span className="twinkle-diamond td-3">✦</span>
      <span className="twinkle-diamond td-4">✦</span>
      <span className="twinkle-diamond td-5">✦</span>
      <span className="twinkle-diamond td-6">✦</span>
      <span className="twinkle-diamond td-7">✧</span>
      <span className="twinkle-diamond td-8">✦</span>
      <span className="twinkle-diamond td-9">✧</span>
      <span className="twinkle-diamond td-10">✦</span>
      <span className="twinkle-diamond td-11">✧</span>
      <span className="twinkle-diamond td-12">✦</span>
      <span className="twinkle-diamond td-lamp-1">✦</span>
      <span className="twinkle-diamond td-lamp-2">★</span>
      <span className="twinkle-diamond td-lamp-3">✧</span>
      <span className="twinkle-diamond td-lamp-4">✧</span>
      <span className="twinkle-diamond td-lamp-5">★</span>
      <span className="twinkle-diamond td-lamp-6">✦</span>

      {/* Rich Moonlit Alpine Snowdrifts, Glowing Cottages, Lamp Posts, Snowman & Pine Groves */}
      <div className="bottom-snowdrift-horizon">
        <svg viewBox="0 0 1440 172" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="farSnowHill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b3c4b" />
              <stop offset="100%" stopColor="#0f2533" />
            </linearGradient>
            <linearGradient id="midSnowDrift" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#35586c" />
              <stop offset="100%" stopColor="#1a3444" />
            </linearGradient>
            <linearGradient id="nearSnowBank" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#cfe2f2" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#7fa3bf" stopOpacity="0.34" />
            </linearGradient>
          </defs>

          {/* Distant rolling mountain snow ridge */}
          <path
            d="M0,118 C210,84 420,112 710,96 C980,82 1220,110 1440,88 L1440,172 L0,172 Z"
            fill="url(#farSnowHill)"
          />

          {/* Multi-tiered snow-capped evergreen pine groves */}
          {BOTTOM_PINES.map((tree) => (
            <DetailedSnowPine key={tree.x} x={tree.x} scale={tree.scale} tone={tree.tone} />
          ))}

          {/* Glowing mountain cottages + vintage street lamps nestled beside outer groves */}
          <DistantCottage x={238} y={102} />
          <WinterLampPost x={282} y={125} />

          <DistantCottage x={1156} y={100} />
          <WinterLampPost x={1142} y={124} />

          {/* Midground moonlit snow slope */}
          <path
            d="M0,132 C270,106 540,150 820,124 C1080,100 1270,142 1440,120 L1440,172 L0,172 Z"
            fill="url(#midSnowDrift)"
          />

          {/* Christmas Gifts nestled along right snowdrift */}
          <SnowbankGiftStack x={1108} y={140} />

          {/* Foreground frosted powder snowbank */}
          <path
            d="M0,148 C320,126 640,162 960,138 C1190,122 1335,152 1440,142 L1440,172 L0,172 Z"
            fill="url(#nearSnowBank)"
          />
        </svg>

        {/* Google Animated Snowman & Sparkles perched cleanly on left & right clearings */}
        <img
          src={publicAsset('media/anim-snowman.webp')}
          alt=""
          width={58}
          height={58}
          className="horizon-google-snowman"
          loading="eager"
        />
        <img
          src={publicAsset('media/anim-sparkles.webp')}
          alt=""
          width={48}
          height={48}
          className="horizon-google-sparkles"
          loading="eager"
        />
      </div>
    </div>
  )
}

export function HolidayPennantBunting() {
  return (
    <div className="holiday-bunting-wrap" role="group" aria-label="Festive Christmas bunting">
      <svg
        className="bunting-cord-svg"
        viewBox="0 0 360 44"
        aria-hidden="true"
      >
        <path
          d="M8,6 Q180,22 352,6"
          fill="none"
          stroke="#F4C95D"
          strokeWidth="2.2"
        />
        {BUNTING_FLAGS.map((fill, idx) => {
          const x = 18 + idx * 36
          const y = 8 + Math.sin((idx / (BUNTING_FLAGS.length - 1)) * Math.PI) * 7
          return (
            <polygon
              key={idx}
              points={`${x},${y} ${x + 28},${y} ${x + 14},${y + 28}`}
              fill={fill}
              stroke="rgba(255,249,240,0.65)"
              strokeWidth="1.2"
              className="bunting-flag-poly"
              onClick={() => soundEngine.playBulbChime(idx % 8)}
            />
          )
        })}
      </svg>
    </div>
  )
}
