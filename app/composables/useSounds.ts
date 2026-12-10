/**
 * Quiet game sounds, made with Web Audio on the fly: no sound files, no packages.
 * A child who barely reads yet follows sound; parents should not be annoyed by it, so everything is short and soft,
 * a mistake gets a neutral «tuk» (never a «boo»), and one switch turns them off (remembered on the device).
 * The spoken English words and the cartoon are lesson content, not effects: the switch does not touch them.
 */

export type SoundName = 'correct' | 'wrong' | 'tap' | 'piece' | 'win'

/** One soft tone: a note that starts at once and fades out */
interface Tone {
  freq: number
  /** seconds after the sound starts */
  at: number
  /** seconds */
  length: number
  type?: OscillatorType
  /** 0–1, before the master volume */
  volume?: number
  /** slide to this frequency (a «pop» / «tuk») */
  to?: number
}

// C6, E6, G6, C7: a bright major chime
const C6 = 1046.5
const E6 = 1318.5
const G6 = 1568
const C7 = 2093

const SOUNDS: Record<SoundName, Tone[]> = {
  /** Right answer: a two-note bell */
  correct: [
    { freq: E6, at: 0, length: 0.35 },
    { freq: C7, at: 0.09, length: 0.5 },
  ],
  /** Mistake: a short low wooden «tuk», neutral */
  wrong: [{ freq: 330, to: 220, at: 0, length: 0.16, type: 'triangle', volume: 0.8 }],
  /** A syllable taken (building a word): a tiny tick */
  tap: [{ freq: G6, at: 0, length: 0.08, volume: 0.5 }],
  /** A puzzle piece flies off: a soft «pop» upwards */
  piece: [{ freq: 520, to: 900, at: 0, length: 0.12, type: 'triangle', volume: 0.6 }],
  /** The puzzle is solved: a little rising arpeggio */
  win: [
    { freq: C6, at: 0, length: 0.3 },
    { freq: E6, at: 0.12, length: 0.3 },
    { freq: G6, at: 0.24, length: 0.3 },
    { freq: C7, at: 0.36, length: 0.7 },
  ],
}

/** Master volume: quiet on purpose */
const VOLUME = 0.12
const STORAGE_KEY = 'nixie-sounds'

const muted = ref(false)
let loaded = false
let context: AudioContext | undefined

function audio(): AudioContext | undefined {
  if (context) return context
  if (typeof window === 'undefined' || !window.AudioContext) return undefined
  // Safari: «ambient» follows the silent switch and mixes with other audio instead of stopping it
  const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession
  if (session) session.type = 'ambient'
  context = new AudioContext()
  return context
}

function playTone(ctx: AudioContext, tone: Tone) {
  const start = ctx.currentTime + tone.at
  const end = start + tone.length
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = tone.type ?? 'sine'
  osc.frequency.setValueAtTime(tone.freq, start)
  if (tone.to) osc.frequency.exponentialRampToValueAtTime(tone.to, end)
  // a quick fade in (no click) and a smooth fade out
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(VOLUME * (tone.volume ?? 1), start + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, end)
  osc.connect(gain).connect(ctx.destination)
  osc.start(start)
  osc.stop(end + 0.02)
}

export function useSounds() {
  onMounted(() => {
    if (loaded) return
    loaded = true
    try {
      muted.value = localStorage.getItem(STORAGE_KEY) === 'off'
    }
    catch {
      // storage blocked: sounds stay on for this visit
    }
  })

  /** Sounds play only after a tap (browsers keep audio locked until then), which is always the case in a game */
  function play(name: SoundName, delayMs = 0) {
    if (muted.value) return
    const ctx = audio()
    if (!ctx) return
    if (ctx.state === 'suspended') ctx.resume().catch(() => {})
    const run = () => SOUNDS[name].forEach(tone => playTone(ctx, tone))
    if (delayMs) setTimeout(run, delayMs)
    else run()
  }

  function toggle() {
    muted.value = !muted.value
    try {
      localStorage.setItem(STORAGE_KEY, muted.value ? 'off' : 'on')
    }
    catch {
      // keep it for this visit only
    }
    // a soft tick says «sounds are on»
    if (!muted.value) play('tap')
  }

  return { muted: readonly(muted), play, toggle }
}
