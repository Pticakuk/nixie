import type { Ambience, Sound, Voice } from '~/utils/voices'

/**
 * Quiet game sounds, made with Web Audio on the fly: no sound files, no packages.
 * A child who barely reads yet follows sound; parents should not be annoyed by it, so everything is short and soft,
 * a mistake gets a neutral «tuk» (never a «boo»), and one switch turns them off (remembered on the device).
 * The spoken English words and the cartoon are lesson content, not effects: the switch does not touch them.
 */

export type SoundName = 'correct' | 'wrong' | 'tap' | 'piece' | 'win'

// C6, E6, G6, C7: a bright major chime
const C6 = 1046.5
const E6 = 1318.5
const G6 = 1568
const C7 = 2093

const SOUNDS: Record<SoundName, Sound> = {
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

/** Two seconds of hiss, the stuff that wind, water and leaves are made of */
let hiss: AudioBuffer | undefined
function noiseSource(ctx: AudioContext) {
  if (!hiss) {
    hiss = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
    const data = hiss.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  }
  const source = ctx.createBufferSource()
  source.buffer = hiss
  source.loop = true
  return source
}

function playVoice(ctx: AudioContext, voice: Voice, out: AudioNode = ctx.destination) {
  const start = ctx.currentTime + (voice.at ?? 0)
  const end = start + voice.length
  const gain = ctx.createGain()
  let source: OscillatorNode | AudioBufferSourceNode
  let pitch: AudioParam
  if (voice.noise) {
    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.Q.value = voice.q ?? 1
    pitch = filter.frequency
    source = noiseSource(ctx)
    source.connect(filter).connect(gain)
  }
  else {
    const osc = ctx.createOscillator()
    osc.type = voice.type ?? 'sine'
    pitch = osc.frequency
    source = osc
    source.connect(gain)
  }
  pitch.setValueAtTime(voice.freq, start)
  if (voice.to) pitch.exponentialRampToValueAtTime(voice.to, end)
  if (voice.wobble) {
    const [rate, depth] = voice.wobble
    const lfo = ctx.createOscillator()
    const amount = ctx.createGain()
    lfo.frequency.value = rate
    amount.gain.value = voice.freq * depth
    lfo.connect(amount).connect(pitch)
    lfo.start(start)
    lfo.stop(end + 0.02)
  }
  // a quick fade in (no click) and a smooth fade out
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(VOLUME * (voice.volume ?? 1), start + Math.min(voice.attack ?? 0.01, voice.length * 0.8))
  gain.gain.exponentialRampToValueAtTime(0.0001, end)
  gain.connect(out)
  source.start(start)
  source.stop(end + 0.02)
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
    const run = () => SOUNDS[name].forEach(voice => playVoice(ctx, voice))
    if (delayMs) setTimeout(run, delayMs)
    else run()
  }

  /** What happens on the stage, a little quieter than the answers of the game */
  function playSound(sound: Sound) {
    const ctx = muted.value ? undefined : audio()
    if (ctx?.state === 'running') sound.forEach(voice => playVoice(ctx, { ...voice, volume: (voice.volume ?? 1) * 0.7 }))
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

  return { muted: readonly(muted), play, playSound, toggle }
}

/**
 * The quiet life of a place for as long as its lesson is on the screen. Browsers let nothing sound before the first tap,
 * so it waits for one; it is silent when the sounds are off and while the page is hidden.
 */
export function useAmbience(place: () => Ambience | undefined) {
  const { muted } = useSounds()
  let stop: (() => void) | undefined

  function start(ctx: AudioContext, { bed, calls }: Ambience) {
    const out = ctx.createGain()
    out.gain.setValueAtTime(0, ctx.currentTime)
    out.gain.linearRampToValueAtTime(1, ctx.currentTime + 2)
    out.connect(ctx.destination)
    const sources: AudioScheduledSourceNode[] = []
    for (const { freq, q = 0.5, volume, breath } of bed) {
      const source = noiseSource(ctx)
      const filter = ctx.createBiquadFilter()
      const gain = ctx.createGain()
      filter.type = 'bandpass'
      filter.frequency.value = freq
      filter.Q.value = q
      gain.gain.value = volume * VOLUME * 4
      source.connect(filter).connect(gain).connect(out)
      source.start()
      sources.push(source)
      if (breath) {
        const lfo = ctx.createOscillator()
        const amount = ctx.createGain()
        lfo.frequency.value = breath
        amount.gain.value = volume * VOLUME * 2
        lfo.connect(amount).connect(gain.gain)
        lfo.start()
        sources.push(lfo)
      }
    }
    const timers = new Set<ReturnType<typeof setTimeout>>()
    for (const { every: [from, to], sounds } of calls) {
      const next = () => {
        const timer = setTimeout(() => {
          timers.delete(timer)
          sounds[Math.floor(Math.random() * sounds.length)]!.forEach(voice => playVoice(ctx, { ...voice, volume: (voice.volume ?? 1) * 0.6 }, out))
          next()
        }, (from + Math.random() * (to - from)) * 1000)
        timers.add(timer)
      }
      next()
    }
    return () => {
      timers.forEach(clearTimeout)
      out.gain.cancelScheduledValues(ctx.currentTime)
      out.gain.setTargetAtTime(0, ctx.currentTime, 0.12)
      setTimeout(() => {
        sources.forEach(source => source.stop())
        out.disconnect()
      }, 700)
    }
  }

  let alive = false
  function update() {
    const now = place()
    // only a tap may create or wake the audio; here it is used when it already runs
    const on = alive && now && !muted.value && !document.hidden && context?.state === 'running'
    if (on && !stop) stop = start(context!, now)
    else if (!on && stop) {
      stop()
      stop = undefined
    }
  }
  function onTap() {
    if (muted.value || !place()) return
    const ctx = audio()
    if (ctx?.state === 'suspended') ctx.resume().then(update).catch(() => {})
    else update()
  }
  onMounted(() => {
    alive = true
    document.addEventListener('click', onTap)
    document.addEventListener('visibilitychange', update)
    update()
  })
  onBeforeUnmount(() => {
    alive = false
    update()
    document.removeEventListener('click', onTap)
    document.removeEventListener('visibilitychange', update)
  })
  watch(muted, update)
  watch(place, () => {
    stop?.()
    stop = undefined
    if (alive) update()
  })
}
