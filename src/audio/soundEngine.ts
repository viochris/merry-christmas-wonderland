import { publicAsset } from '../utils/assets'

export type MusicTrackId = 'festive-mp3' | 'celesta-jingle' | 'celesta-wish'

export interface TrackInfo {
  readonly id: MusicTrackId
  readonly title: string
  readonly subtitle: string
}

export const MUSIC_TRACKS: readonly TrackInfo[] = [
  {
    id: 'festive-mp3',
    title: 'Jingle Bells Brass & Sleigh',
    subtitle: 'Kevin MacLeod (Bundled Audio)',
  },
  {
    id: 'celesta-jingle',
    title: 'Workshop Music Box: Jingle Bells',
    subtitle: 'Live Web Audio Celesta + Sleigh Bells',
  },
  {
    id: 'celesta-wish',
    title: 'Starlight Celesta: We Wish You',
    subtitle: 'Live Web Audio Celesta + Chimes',
  },
] as const

interface MelodyStep {
  readonly freq: number
  readonly beats: number
}

// Frequencies in Hz (C5 = 523.25, D5 = 587.33, E5 = 659.25, F5 = 698.46, G5 = 783.99, A5 = 880)
const JINGLE_BELLS_MELODY: readonly MelodyStep[] = [
  { freq: 659.25, beats: 1 },
  { freq: 659.25, beats: 1 },
  { freq: 659.25, beats: 2 },
  { freq: 659.25, beats: 1 },
  { freq: 659.25, beats: 1 },
  { freq: 659.25, beats: 2 },
  { freq: 659.25, beats: 1 },
  { freq: 783.99, beats: 1 },
  { freq: 523.25, beats: 1.5 },
  { freq: 587.33, beats: 0.5 },
  { freq: 659.25, beats: 4 },
  { freq: 698.46, beats: 1 },
  { freq: 698.46, beats: 1 },
  { freq: 698.46, beats: 1.5 },
  { freq: 698.46, beats: 0.5 },
  { freq: 698.46, beats: 1 },
  { freq: 659.25, beats: 1 },
  { freq: 659.25, beats: 1 },
  { freq: 659.25, beats: 0.5 },
  { freq: 659.25, beats: 0.5 },
  { freq: 659.25, beats: 1 },
  { freq: 587.33, beats: 1 },
  { freq: 587.33, beats: 1 },
  { freq: 659.25, beats: 1 },
  { freq: 587.33, beats: 2 },
  { freq: 783.99, beats: 2 },
]

const WE_WISH_MELODY: readonly MelodyStep[] = [
  { freq: 523.25, beats: 1 },
  { freq: 698.46, beats: 1 },
  { freq: 698.46, beats: 0.5 },
  { freq: 783.99, beats: 0.5 },
  { freq: 698.46, beats: 0.5 },
  { freq: 659.25, beats: 0.5 },
  { freq: 587.33, beats: 1 },
  { freq: 587.33, beats: 1 },
  { freq: 587.33, beats: 1 },
  { freq: 783.99, beats: 1 },
  { freq: 783.99, beats: 0.5 },
  { freq: 880.0, beats: 0.5 },
  { freq: 783.99, beats: 0.5 },
  { freq: 698.46, beats: 0.5 },
  { freq: 659.25, beats: 1 },
  { freq: 523.25, beats: 1 },
  { freq: 523.25, beats: 1 },
  { freq: 880.0, beats: 1 },
  { freq: 880.0, beats: 0.5 },
  { freq: 932.33, beats: 0.5 },
  { freq: 880.0, beats: 0.5 },
  { freq: 783.99, beats: 0.5 },
  { freq: 698.46, beats: 1 },
  { freq: 587.33, beats: 1 },
  { freq: 523.25, beats: 0.5 },
  { freq: 523.25, beats: 0.5 },
  { freq: 587.33, beats: 1 },
  { freq: 783.99, beats: 1 },
  { freq: 659.25, beats: 1 },
  { freq: 698.46, beats: 2.5 },
]

const BULB_SCALE_HZ = [523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 987.77, 1046.5] as const

class HolidaySoundEngine {
  private ctx: AudioContext | null = null
  private bgAudio: HTMLAudioElement | null = null
  private santaAudio: HTMLAudioElement | null = null
  private isPlaying = false
  private isMuted = false
  private currentTrack: MusicTrackId = 'festive-mp3'
  private synthTimer: number | null = null
  private noteIndex = 0

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }
    return this.ctx
  }

  private ensureMediaElements(): void {
    if (typeof window === 'undefined') return
    if (!this.bgAudio) {
      const audio = new Audio(publicAsset('audio/jingle-bells-festive.mp3'))
      audio.loop = true
      audio.volume = 0.42
      audio.preload = 'auto'
      this.bgAudio = audio
    }
    if (!this.santaAudio) {
      const santa = new Audio(publicAsset('audio/santa-hohoho.mp3'))
      santa.volume = 0.88
      santa.preload = 'auto'
      this.santaAudio = santa
    }
  }

  public async unlockAndPlay(track?: MusicTrackId): Promise<void> {
    this.ensureContext()
    this.ensureMediaElements()
    if (track) {
      this.currentTrack = track
    }
    this.isPlaying = true
    await this.syncMusicPlayback()
  }

  public async setPlaying(playing: boolean): Promise<void> {
    this.ensureContext()
    this.ensureMediaElements()
    this.isPlaying = playing
    await this.syncMusicPlayback()
  }

  public async setTrack(track: MusicTrackId): Promise<void> {
    this.currentTrack = track
    this.noteIndex = 0
    if (this.isPlaying) {
      await this.syncMusicPlayback()
    }
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted
    if (this.bgAudio) {
      this.bgAudio.muted = muted
    }
    if (this.santaAudio) {
      this.santaAudio.muted = muted
    }
    if (muted) {
      this.stopSynthLoop()
      this.santaAudio?.pause()
    } else if (this.isPlaying && this.currentTrack !== 'festive-mp3') {
      this.startSynthLoop()
    }
  }

  public getState(): { isPlaying: boolean; isMuted: boolean; currentTrack: MusicTrackId } {
    return {
      isPlaying: this.isPlaying,
      isMuted: this.isMuted,
      currentTrack: this.currentTrack,
    }
  }

  private stopSynthLoop(): void {
    if (this.synthTimer !== null) {
      window.clearTimeout(this.synthTimer)
      this.synthTimer = null
    }
  }

  private async syncMusicPlayback(): Promise<void> {
    this.stopSynthLoop()
    if (!this.isPlaying || this.isMuted) {
      this.bgAudio?.pause()
      return
    }

    if (this.currentTrack === 'festive-mp3' && this.bgAudio) {
      try {
        this.bgAudio.volume = 0.42
        await this.bgAudio.play()
        return
      } catch {
        // Fallback seamlessly to Web Audio Music Box if HTMLAudioElement is blocked
        this.currentTrack = 'celesta-jingle'
      }
    } else {
      this.bgAudio?.pause()
    }

    this.startSynthLoop()
  }

  private startSynthLoop(): void {
    this.stopSynthLoop()
    if (!this.isPlaying || this.isMuted) return

    const melody = this.currentTrack === 'celesta-wish' ? WE_WISH_MELODY : JINGLE_BELLS_MELODY
    const step = melody[this.noteIndex % melody.length] ?? { freq: 659.25, beats: 1 }
    const beatMs = this.currentTrack === 'celesta-wish' ? 310 : 260

    this.playCelestaNote(step.freq, (step.beats * beatMs) / 1000, 0.12)
    if (this.noteIndex % 2 === 0) {
      this.playSleighBellShimmer(0.035)
    }

    this.noteIndex = (this.noteIndex + 1) % melody.length
    this.synthTimer = window.setTimeout(() => {
      this.startSynthLoop()
    }, Math.max(120, step.beats * beatMs))
  }

  private playCelestaNote(freq: number, durationSec: number, gainPeak = 0.14): void {
    if (this.isMuted) return
    const ctx = this.ensureContext()
    if (!ctx) return

    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const overtone = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now)

    overtone.type = 'triangle'
    overtone.frequency.setValueAtTime(freq * 2, now)

    const overtoneGain = ctx.createGain()
    overtoneGain.gain.setValueAtTime(gainPeak * 0.28, now)
    overtoneGain.gain.exponentialRampToValueAtTime(0.0008, now + durationSec * 0.65)

    gain.gain.setValueAtTime(0.001, now)
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.012)
    gain.gain.exponentialRampToValueAtTime(0.0008, now + Math.max(0.18, durationSec))

    osc.connect(gain)
    overtone.connect(overtoneGain)
    overtoneGain.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    overtone.start(now)
    osc.stop(now + durationSec + 0.05)
    overtone.stop(now + durationSec + 0.05)
  }

  public playSleighBellShimmer(volume = 0.07): void {
    if (this.isMuted) return
    const ctx = this.ensureContext()
    if (!ctx) return

    const now = ctx.currentTime
    const bufferSize = Math.floor(ctx.sampleRate * 0.14)
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.035))
    }

    const noise = ctx.createBufferSource()
    noise.buffer = buffer

    const bandpass = ctx.createBiquadFilter()
    bandpass.type = 'bandpass'
    bandpass.frequency.setValueAtTime(5600, now)
    bandpass.Q.setValueAtTime(3.2, now)

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(volume, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14)

    noise.connect(bandpass)
    bandpass.connect(gain)
    gain.connect(ctx.destination)
    noise.start(now)

    // Tiny metallic bell partials
    this.playCelestaNote(2637, 0.12, volume * 0.45)
    this.playCelestaNote(3136, 0.1, volume * 0.35)
  }

  public playSantaHoHoHo(): void {
    if (this.isMuted) return
    this.ensureContext()
    this.ensureMediaElements()
    this.playSleighBellShimmer(0.09)

    if (this.santaAudio) {
      this.santaAudio.currentTime = 0
      this.santaAudio.play().catch(() => {
        this.playSantaFallbackVoice()
      })
      return
    }
    this.playSantaFallbackVoice()
  }

  private playSantaFallbackVoice(): void {
    if (this.isMuted || typeof window === 'undefined') return
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utter = new SpeechSynthesisUtterance('Ho, ho, ho! Merry Christmas!')
      utter.pitch = 0.55
      utter.rate = 0.88
      utter.volume = 0.9
      window.speechSynthesis.speak(utter)
    }
    // Warm baritone laugh chord pulses
    ;[146.83, 130.81, 110.0].forEach((hz, idx) => {
      window.setTimeout(() => this.playCelestaNote(hz, 0.24, 0.16), idx * 210)
    })
  }

  public playBulbChime(index: number): void {
    const hz = BULB_SCALE_HZ[Math.abs(index) % BULB_SCALE_HZ.length] ?? 659.25
    this.playCelestaNote(hz, 0.38, 0.13)
  }

  public playPop(): void {
    if (this.isMuted) return
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(320, now)
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.08)
    gain.gain.setValueAtTime(0.14, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.11)
  }

  public playBoing(): void {
    if (this.isMuted) return
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(190, now)
    osc.frequency.exponentialRampToValueAtTime(540, now + 0.16)
    osc.frequency.exponentialRampToValueAtTime(280, now + 0.32)
    gain.gain.setValueAtTime(0.16, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.35)
  }

  public playSnowballSplat(): void {
    if (this.isMuted) return
    const ctx = this.ensureContext()
    if (!ctx) return
    const now = ctx.currentTime
    const bufferSize = Math.floor(ctx.sampleRate * 0.16)
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.045))
    }
    const src = ctx.createBufferSource()
    src.buffer = buffer
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(1200, now)
    filter.frequency.exponentialRampToValueAtTime(260, now + 0.15)
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.22, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16)
    src.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)
    src.start(now)
  }

  public playUnwrapFanfare(): void {
    if (this.isMuted) return
    this.playSleighBellShimmer(0.08)
    const chord = [523.25, 659.25, 783.99, 1046.5]
    chord.forEach((hz, idx) => {
      window.setTimeout(() => {
        this.playCelestaNote(hz, 0.45, 0.13)
      }, idx * 70)
    })
  }

  public playScannerBeep(stepIndex: number): void {
    const freqs = [440, 554.37, 659.25, 880]
    const hz = freqs[stepIndex % freqs.length] ?? 554.37
    this.playCelestaNote(hz, 0.12, 0.08)
  }
}

export const soundEngine = new HolidaySoundEngine()
