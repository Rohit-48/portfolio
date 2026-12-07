/**
 * Tiny retro sound effects, synthesised with the Web Audio API (no audio
 * files). Browsers only allow audio after a user gesture, so the context is
 * created on the first pointer/key press; until then every call is a no-op.
 * The on/off preference is stored in localStorage.
 */

export type SoundName =
  | 'hover'
  | 'click'
  | 'pop'
  | 'boing'
  | 'open'
  | 'close'
  | 'toggle'

type Tone = {
  type: OscillatorType
  /** start → end frequency in Hz (exponential glide) */
  from: number
  to: number
  /** seconds */
  duration: number
  gain: number
  /** seconds after the sound starts */
  at?: number
}

/** Each sound is one or more short oscillator blips. */
export const SOUNDS: Record<SoundName, Tone[]> = {
  hover: [
    { type: 'triangle', from: 1500, to: 1900, duration: 0.035, gain: 0.025 },
  ],
  click: [{ type: 'square', from: 520, to: 240, duration: 0.08, gain: 0.05 }],
  pop: [{ type: 'sine', from: 600, to: 1400, duration: 0.06, gain: 0.07 }],
  boing: [
    { type: 'sine', from: 260, to: 520, duration: 0.09, gain: 0.07 },
    { type: 'sine', from: 520, to: 340, duration: 0.12, gain: 0.05, at: 0.07 },
  ],
  open: [
    { type: 'triangle', from: 320, to: 960, duration: 0.16, gain: 0.06 },
    { type: 'sine', from: 960, to: 1280, duration: 0.08, gain: 0.04, at: 0.12 },
  ],
  close: [{ type: 'triangle', from: 900, to: 280, duration: 0.14, gain: 0.05 }],
  toggle: [
    { type: 'square', from: 660, to: 660, duration: 0.06, gain: 0.04 },
    {
      type: 'square',
      from: 990,
      to: 990,
      duration: 0.08,
      gain: 0.04,
      at: 0.07,
    },
  ],
}

export const STORAGE_KEY = 'sfx'

/** Sound is on unless the visitor turned it off. */
export const parsePreference = (stored: string | null) => stored !== 'off'

/** Drops calls that come faster than `ms` apart (per sound name). */
export function createThrottle(ms: number, now: () => number = Date.now) {
  const last = new Map<string, number>()
  return (key: string) => {
    const t = now()
    if (t - (last.get(key) ?? -Infinity) < ms) return false
    last.set(key, t)
    return true
  }
}

let ctx: AudioContext | null = null
let enabled = true
let loaded = false
const listeners = new Set<() => void>()
const allow = createThrottle(45)

function load() {
  if (loaded || typeof window === 'undefined') return
  loaded = true
  try {
    enabled = parsePreference(localStorage.getItem(STORAGE_KEY))
  } catch {
    enabled = true
  }
}

/** Call from a user gesture: creates/resumes the AudioContext. */
export function unlockAudio() {
  if (typeof window === 'undefined') return
  const AC =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext
  if (!AC) return
  ctx ??= new AC()
  if (ctx.state === 'suspended') void ctx.resume()
}

export function playSound(name: SoundName) {
  load()
  if (!enabled || !ctx || ctx.state !== 'running' || !allow(name)) return
  const start = ctx.currentTime
  for (const tone of SOUNDS[name]) {
    const t0 = start + (tone.at ?? 0)
    const osc = ctx.createOscillator()
    const amp = ctx.createGain()
    osc.type = tone.type
    osc.frequency.setValueAtTime(tone.from, t0)
    osc.frequency.exponentialRampToValueAtTime(tone.to, t0 + tone.duration)
    amp.gain.setValueAtTime(0.0001, t0)
    amp.gain.exponentialRampToValueAtTime(tone.gain, t0 + 0.005)
    amp.gain.exponentialRampToValueAtTime(0.0001, t0 + tone.duration)
    osc.connect(amp).connect(ctx.destination)
    osc.start(t0)
    osc.stop(t0 + tone.duration + 0.02)
  }
}

export function isSoundEnabled() {
  load()
  return enabled
}

export function setSoundEnabled(on: boolean) {
  load()
  enabled = on
  try {
    localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off')
  } catch {}
  listeners.forEach((l) => l())
  if (on) {
    unlockAudio()
    playSound('toggle')
  }
}

/** For useSyncExternalStore. */
export function subscribeSound(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
