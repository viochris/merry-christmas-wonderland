import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { MUSIC_TRACKS, soundEngine, type MusicTrackId } from './audio/soundEngine'
import {
  DEFAULT_LETTER_PARAGRAPHS,
  type CalligraphyFontId,
  type ChristmasCardConfig,
  type PaperStyleId,
  type WaxSealEmblemId,
} from './data/christmasJourneyData'
import { EntranceCurtain } from './components/EntranceCurtain'
import { FestiveFrameDecor } from './components/FestiveFrameDecor'
import { PersonalizeStudioModal } from './components/PersonalizeStudioModal'
import { RealisticSnowCanvas, type SnowIntensity } from './components/RealisticSnowCanvas'
import { TopFairyLights } from './components/TopFairyLights'
import { MomentFiresideCard } from './components/moments/MomentFiresideCard'
import {
  MomentFrostWindow,
  type FrostWindowProgress,
} from './components/moments/MomentFrostWindow'
import {
  MomentGlobeStockings,
  type GlobeMantelProgress,
} from './components/moments/MomentGlobeStockings'
import {
  INITIAL_TREE_ORNAMENTS,
  MomentTrimTree,
  type HungOrnament,
} from './components/moments/MomentTrimTree'

const COTTAGE_ROOMS = [
  { id: 'window', label: 'Snow Window' },
  { id: 'tree', label: 'Christmas Tree' },
  { id: 'globe', label: 'Snow Globe' },
  { id: 'hearth', label: 'Greeting Card' },
] as const

function parseInitialConfig(): ChristmasCardConfig {
  if (typeof window === 'undefined') {
    return {
      to: 'Maya & Family',
      from: 'Silvio Christian',
      paragraphs: DEFAULT_LETTER_PARAGRAPHS,
      paper: 'candy',
      font: 'caveat',
      seal: 'star',
      includeSeal: true,
    }
  }

  const params = new URLSearchParams(window.location.search)
  const to = params.get('to')?.trim() || 'Maya & Family'
  const from = params.get('from')?.trim() || 'Silvio Christian'
  const rawMsg = params.get('msg')?.trim()
  const paragraphs = rawMsg
    ? rawMsg
        .split(/\n\s*\n/)
        .map((s) => s.trim())
        .filter(Boolean)
    : DEFAULT_LETTER_PARAGRAPHS

  const rawPaper = params.get('paper')
  const paper: PaperStyleId =
    rawPaper === 'evergreen' ||
    rawPaper === 'candy' ||
    rawPaper === 'midnight' ||
    rawPaper === 'parchment'
      ? rawPaper
      : 'candy'

  const rawFont = params.get('font')
  const font: CalligraphyFontId =
    rawFont === 'caveat' ||
    rawFont === 'greatvibes' ||
    rawFont === 'playfair' ||
    rawFont === 'swash' ||
    rawFont === 'dancing'
      ? rawFont
      : 'caveat'

  const rawSeal = params.get('seal')
  const seal: WaxSealEmblemId =
    rawSeal === 'reindeer' || rawSeal === 'pine' || rawSeal === 'bell' || rawSeal === 'star'
      ? rawSeal
      : 'star'

  const includeSeal = params.get('noseal') !== '1'

  return {
    to,
    from,
    paragraphs: paragraphs.length > 0 ? paragraphs : DEFAULT_LETTER_PARAGRAPHS,
    paper,
    font,
    seal,
    includeSeal,
  }
}

export function App() {
  const urlParams = useMemo(
    () =>
      typeof window !== 'undefined'
        ? new URLSearchParams(window.location.search)
        : new URLSearchParams(),
    [],
  )
  const isStaticShot = urlParams.get('staticshot') === '1'
  const initialRoomParam = Number(urlParams.get('room') ?? '1')
  const initialRoom =
    initialRoomParam >= 1 && initialRoomParam <= 4 ? initialRoomParam - 1 : 0

  const roomHostRef = useRef<HTMLDivElement | null>(null)

  const [config, setConfig] = useState<ChristmasCardConfig>(() => parseInitialConfig())
  const [curtainOpen, setCurtainOpen] = useState<boolean>(() => {
    if (isStaticShot && urlParams.has('room') && urlParams.get('curtain') !== '1') {
      return false
    }
    return urlParams.get('skipcurtain') !== '1'
  })
  const [roomIndex, setRoomIndex] = useState<number>(initialRoom)
  const [studioOpen, setStudioOpen] = useState<boolean>(urlParams.get('studio') === '1')

  const [confettiTick, setConfettiTick] = useState(0)
  const [snowIntensity, setSnowIntensity] = useState<SnowIntensity>('cozy')

  const [windowFrost, setWindowFrost] = useState<FrostWindowProgress>({
    clearedPct: 5,
    isMelted: false,
    maskDataUrl: null,
  })
  const [treeOrnaments, setTreeOrnaments] = useState<readonly HungOrnament[]>(INITIAL_TREE_ORNAMENTS)
  const [treeTopperLit, setTreeTopperLit] = useState(true)
  const [globeProgress, setGlobeProgress] = useState<GlobeMantelProgress>({
    sceneIdx: 0,
    shakeCount: 0,
    activeStockingId: 'stocking-crimson',
    openedStockings: { 'stocking-crimson': true },
  })

  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTrack, setCurrentTrack] = useState<MusicTrackId>('festive-mp3')

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    if (isStaticShot) return true
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useGSAP(
    () => {
      if (reducedMotion || isStaticShot || !roomHostRef.current) return
      gsap.fromTo(
        roomHostRef.current,
        { y: 12, opacity: 0.35 },
        { y: 0, opacity: 1, duration: 0.28, ease: 'power2.out', clearProps: 'transform,opacity' },
      )
    },
    { dependencies: [roomIndex, reducedMotion] },
  )

  const triggerConfetti = useCallback(() => {
    setConfettiTick((t) => t + 1)
  }, [])

  const buildShareUrlFor = useCallback((cfg: ChristmasCardConfig): string => {
    if (typeof window === 'undefined') return ''
    const url = new URL(window.location.href)
    url.searchParams.delete('room')
    url.searchParams.delete('studio')
    url.searchParams.delete('staticshot')
    url.searchParams.delete('skipcurtain')
    url.searchParams.delete('curtain')
    url.searchParams.set('to', cfg.to)
    url.searchParams.set('from', cfg.from)
    if (cfg.paper !== 'candy') {
      url.searchParams.set('paper', cfg.paper)
    } else {
      url.searchParams.delete('paper')
    }
    if (cfg.font !== 'caveat') {
      url.searchParams.set('font', cfg.font)
    } else {
      url.searchParams.delete('font')
    }
    if (cfg.seal !== 'star') {
      url.searchParams.set('seal', cfg.seal)
    } else {
      url.searchParams.delete('seal')
    }
    if (!cfg.includeSeal) {
      url.searchParams.set('noseal', '1')
    } else {
      url.searchParams.delete('noseal')
    }
    const joinedMsg = cfg.paragraphs.join('\n\n')
    if (joinedMsg !== DEFAULT_LETTER_PARAGRAPHS.join('\n\n')) {
      url.searchParams.set('msg', joinedMsg)
    } else {
      url.searchParams.delete('msg')
    }
    return url.toString()
  }, [])

  const applyConfigAndSyncUrl = useCallback(
    (next: ChristmasCardConfig) => {
      setConfig(next)
      const nextUrl = buildShareUrlFor(next)
      if (nextUrl) window.history.replaceState({}, '', nextUrl)
    },
    [buildShareUrlFor],
  )

  const handleUpdateConfigPatch = useCallback(
    (patch: Partial<ChristmasCardConfig>) => {
      setConfig((prev) => {
        const merged = { ...prev, ...patch }
        const nextUrl = buildShareUrlFor(merged)
        if (nextUrl) window.history.replaceState({}, '', nextUrl)
        return merged
      })
    },
    [buildShareUrlFor],
  )

  const goToRoom = useCallback((idx: number) => {
    setRoomIndex(idx)
    if (typeof window !== 'undefined' && window.location.search.includes('room=')) {
      const u = new URL(window.location.href)
      u.searchParams.delete('room')
      window.history.replaceState({}, '', u.toString())
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleToggleMusic = useCallback(() => {
    const next = !isPlaying
    if (next && isMuted) {
      setIsMuted(false)
      soundEngine.setMuted(false)
    }
    setIsPlaying(next)
    void soundEngine.setPlaying(next).then(() => {
      const st = soundEngine.getState()
      setCurrentTrack(st.currentTrack)
    })
  }, [isPlaying, isMuted])

  const handleCycleTrack = useCallback(() => {
    const idx = MUSIC_TRACKS.findIndex((t) => t.id === currentTrack)
    const nextTrack = MUSIC_TRACKS[(idx + 1) % MUSIC_TRACKS.length]?.id ?? 'festive-mp3'
    setCurrentTrack(nextTrack)
    soundEngine.playPop()
    void soundEngine.setTrack(nextTrack).then(() => {
      const st = soundEngine.getState()
      setCurrentTrack(st.currentTrack)
    })
  }, [currentTrack])

  const handleToggleMute = useCallback(() => {
    const next = !isMuted
    setIsMuted(next)
    soundEngine.setMuted(next)
  }, [isMuted])

  const activeTrackMeta =
    MUSIC_TRACKS.find((t) => t.id === currentTrack) ?? MUSIC_TRACKS[0]!

  return (
    <div className={`christmas-cottage-shell ${reducedMotion ? 'is-reduced-motion' : ''}`}>
      <RealisticSnowCanvas
        intensity={snowIntensity}
        celebrationBurstTick={confettiTick}
        reducedMotion={reducedMotion}
      />

      <FestiveFrameDecor />

      <TopFairyLights reducedMotion={reducedMotion} />

      {curtainOpen && (
        <EntranceCurtain
          recipientName={config.to}
          senderName={config.from}
          reducedMotion={reducedMotion}
          onStartAudioImmediate={(withMusic) => {
            triggerConfetti()
            if (withMusic) {
              setIsMuted(false)
              soundEngine.setMuted(false)
              setIsPlaying(true)
              soundEngine.playUnwrapFanfare()
              void soundEngine.unlockAndPlay('festive-mp3').then(() => {
                const st = soundEngine.getState()
                setIsPlaying(st.isPlaying)
                setCurrentTrack(st.currentTrack)
              })
            } else {
              setIsMuted(true)
              setIsPlaying(false)
              soundEngine.setMuted(true)
            }
          }}
          onFinishOpen={() => setCurtainOpen(false)}
        />
      )}

      {/* Distinctive Brass Sleigh Ribbon Bar (4 Named Holiday Stops + Compact Music/Card Controls) */}
      <div className="sleigh-ribbon-bar" role="navigation" aria-label="Christmas Cottage Stops">
        <div className="cottage-stops-track" role="tablist" aria-label="Holiday Card Moments">
          {COTTAGE_ROOMS.map((room, idx) => {
            const active = idx === roomIndex
            return (
              <button
                key={room.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`cottage-stop-tab ${active ? 'is-current' : ''}`}
                onClick={() => {
                  soundEngine.playPop()
                  goToRoom(idx)
                }}
              >
                <span className="stop-num">{idx + 1}</span>
                <span className="stop-title">{room.label}</span>
              </button>
            )
          })}
        </div>

        <div className="cottage-sound-cluster">
          <button
            type="button"
            className="brass-pill-btn"
            onClick={() => {
              soundEngine.playPop()
              setStudioOpen(true)
            }}
          >
            Edit Card
          </button>

          <button
            type="button"
            className={`brass-pill-btn ${isPlaying && !isMuted ? 'is-playing' : ''}`}
            onClick={handleToggleMusic}
          >
            {isPlaying && !isMuted ? '♪ Playing' : '♪ Music'}
          </button>

          <button
            type="button"
            className="brass-round-btn"
            onClick={handleCycleTrack}
            aria-label={`Next holiday melody. Current: ${activeTrackMeta.title}`}
            title={`Switch Melody: ${activeTrackMeta.title}`}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
            </svg>
          </button>

          <button
            type="button"
            className={`brass-round-btn ${snowIntensity === 'blizzard' ? 'is-playing' : ''}`}
            onClick={() => {
              soundEngine.playSleighBellShimmer(0.08)
              setSnowIntensity((s) => (s === 'cozy' ? 'blizzard' : 'cozy'))
            }}
            aria-pressed={snowIntensity === 'blizzard'}
            aria-label="Toggle snowfall flurry intensity"
            title={snowIntensity === 'blizzard' ? 'Snow: Flurry' : 'Snow: Gentle'}
          >
            ❄
          </button>

          <button
            type="button"
            className={`brass-round-btn ${isMuted ? 'is-muted' : ''}`}
            onClick={handleToggleMute}
            aria-pressed={isMuted}
            aria-label={isMuted ? 'Unmute sound' : 'Mute sound'}
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? '✕' : '🔊'}
          </button>
        </div>
      </div>

      {/* Active Christmas Moment */}
      <main id="cottage-keepsake-main" className="cottage-stage-main">
        <div ref={roomHostRef} className="moment-host">
          {roomIndex === 0 && (
            <MomentFrostWindow
              recipientName={config.to}
              senderName={config.from}
              reducedMotion={reducedMotion}
              frostState={windowFrost}
              onChangeFrostState={setWindowFrost}
              onStepInside={() => {
                if (!isPlaying && !isMuted) {
                  void soundEngine.unlockAndPlay('festive-mp3').then(() => {
                    const st = soundEngine.getState()
                    setIsPlaying(st.isPlaying)
                    setCurrentTrack(st.currentTrack)
                  })
                }
                soundEngine.playUnwrapFanfare()
                triggerConfetti()
                goToRoom(1)
              }}
            />
          )}

          {roomIndex === 1 && (
            <MomentTrimTree
              reducedMotion={reducedMotion}
              hungList={treeOrnaments}
              topperLit={treeTopperLit}
              onChangeHungList={setTreeOrnaments}
              onToggleTopper={() => setTreeTopperLit((v) => !v)}
              onSetTopperLit={setTreeTopperLit}
              onTriggerConfetti={triggerConfetti}
              onContinue={() => goToRoom(2)}
            />
          )}

          {roomIndex === 2 && (
            <MomentGlobeStockings
              reducedMotion={reducedMotion}
              progress={globeProgress}
              onUpdateProgress={(patch) =>
                setGlobeProgress((prev) => ({ ...prev, ...patch }))
              }
              onTriggerConfetti={triggerConfetti}
              onContinueToCard={() => goToRoom(3)}
            />
          )}

          {roomIndex === 3 && (
            <MomentFiresideCard
              config={config}
              shareUrl={buildShareUrlFor(config)}
              reducedMotion={reducedMotion}
              onUpdateConfig={handleUpdateConfigPatch}
              onOpenStudioModal={() => setStudioOpen(true)}
              onTriggerConfetti={triggerConfetti}
              onReplayStart={() => goToRoom(0)}
            />
          )}
        </div>
      </main>

      <PersonalizeStudioModal
        isOpen={studioOpen}
        config={config}
        buildShareUrlFor={buildShareUrlFor}
        onApply={applyConfigAndSyncUrl}
        onClose={() => setStudioOpen(false)}
        onTriggerConfetti={triggerConfetti}
      />
    </div>
  )
}
