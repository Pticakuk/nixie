/**
 * The words of the sound language: every sound is a list of voices, and useSounds.ts plays them with Web Audio.
 * Only data here, no browser. Places speak with them in forest-sounds.ts.
 */

/** A soft tone, or (with `noise`) a breath of filtered noise: wind, water, leaves */
export interface Voice {
  /** Pitch of the tone, or the middle of the noise band */
  freq: number
  /** seconds after the sound starts */
  at?: number
  /** seconds */
  length: number
  type?: OscillatorType
  /** 0–1, before the master volume */
  volume?: number
  /** slide to this frequency */
  to?: number
  /** seconds until it is loud; without it the sound starts at once */
  attack?: number
  noise?: boolean
  /** How narrow the band of the noise is */
  q?: number
  /** Trembles so many times a second, by this share of the pitch */
  wobble?: [rate: number, depth: number]
}
export type Sound = Voice[]
/** [second of the obstacle or of the finale, what is heard] */
export type Cue = [number, Sound]

/** What is heard while the child thinks: a bed that never stops and somebody calling now and then */
export interface Ambience {
  bed: { freq: number, q?: number, volume: number, /** The wind comes and goes: times a second */ breath?: number }[]
  /** One of `sounds` every `every` seconds (from, to) */
  calls: { every: [number, number], sounds: Sound[] }[]
}
export interface Soundscape {
  ambience: Ambience
  /** For each of the eight obstacles, in their order */
  obstacles: Cue[][]
  finale: Cue[]
}

const tone = (freq: number, length: number, more: Partial<Voice> = {}): Voice => ({ freq, length, ...more })
const noise = (freq: number, length: number, more: Partial<Voice> = {}): Voice => ({ freq, length, noise: true, ...more })

export const later = (at: number, sound: Sound): Sound => sound.map(v => ({ ...v, at: (v.at ?? 0) + at }))
export const quiet = (k: number, sound: Sound): Sound => sound.map(v => ({ ...v, volume: (v.volume ?? 1) * k }))
/** The same thing several times, every `step` seconds */
export const times = (n: number, step: number, sound: (i: number) => Sound): Sound => Array.from({ length: n }, (_, i) => later(i * step, sound(i))).flat()

// notes
export const C5 = 523
export const D5 = 587
export const E5 = 659
export const G5 = 784
export const A5 = 880
export const C6 = 1047
export const D6 = 1175
export const E6 = 1319
export const G6 = 1568

export const bell = (f: number, length = 0.6): Sound => [tone(f, length, { volume: 0.6 }), tone(f * 2.01, length * 0.6, { volume: 0.18 })]
export const tune = (notes: number[], step = 0.13, length = 0.4): Sound => times(notes.length, step, i => bell(notes[i]!, i === notes.length - 1 ? length * 1.8 : length))
export const pop = (f = 480): Sound => [tone(f, 0.1, { to: f * 1.9, type: 'triangle', volume: 0.6 })]
export const hop = (f = 300): Sound => [tone(f, 0.16, { to: f * 1.7, type: 'triangle', volume: 0.45 })]
export const boing = (f = 220): Sound => [tone(f, 0.45, { to: f * 2.3, type: 'triangle', volume: 0.6, wobble: [17, 0.09] })]
export const drip = (f = 900): Sound => [tone(f, 0.09, { to: f * 1.8, volume: 0.5 })]
export const splash = (k = 1): Sound => [noise(1500, 0.5, { to: 500, q: 0.7, volume: 0.9 * k }), tone(400, 0.16, { to: 150, volume: 0.6 * k }), ...later(0.12, quiet(k * 0.7, drip(700))), ...later(0.2, quiet(k * 0.6, drip(1000)))]
export const rustle = (length = 0.4, f = 3600): Sound => [noise(f, length, { q: 0.8, volume: 0.6, attack: length * 0.3, wobble: [11, 0.35] })]
export const whoosh = (length = 0.5, from = 450, to = 1500): Sound => [noise(from, length, { to, q: 1.4, volume: 0.9, attack: length * 0.45 })]
export const knock = (f = 420): Sound => [tone(f, 0.09, { to: f * 0.65, type: 'triangle', volume: 0.8 }), noise(f * 3, 0.04, { volume: 0.4 })]
export const thud = (k = 1): Sound => [tone(190, 0.24, { to: 75, type: 'triangle', volume: k }), noise(500, 0.16, { to: 200, volume: 0.5 * k })]
export const creak = (from: number, to: number, length = 0.6): Sound => [tone(from, length, { to, type: 'sawtooth', volume: 0.13, wobble: [26, 0.07], attack: 0.06 })]
export const slide = (from: number, to: number, length = 0.6): Sound => [tone(from, length, { to, volume: 0.5, attack: 0.04, wobble: [7, 0.02] })]
export const snore = (): Sound => [noise(320, 0.7, { to: 560, q: 4, volume: 0.9, attack: 0.35 }), noise(700, 0.6, { at: 0.85, to: 380, q: 3, volume: 0.5, attack: 0.1 })]
export const buzz = (length = 0.6, f = 210): Sound => [tone(f, length, { type: 'sawtooth', volume: 0.14, wobble: [13, 0.08], attack: length * 0.3 })]
export const squeak = (f = 1300): Sound => [tone(f, 0.1, { to: f * 1.35, volume: 0.35 })]
export const giggle = (f = 900): Sound => times(4, 0.1, i => [tone(f * (1 - i * 0.07), 0.08, { to: f * (1.16 - i * 0.07), type: 'triangle', volume: 0.35 })])
export const squish = (f = 260): Sound => [tone(f, 0.13, { to: f * 2, volume: 0.5 }), noise(900, 0.1, { volume: 0.5 })]
export const shimmer = (f = C6): Sound => times(6, 0.07, i => [tone(f * [1, 1.125, 1.25, 1.5, 1.68, 2][i]!, 0.5, { volume: 0.25 })])
export const tada = (): Sound => [...later(0, bell(G5, 0.18)), ...later(0.14, [...bell(C6, 0.7), ...quiet(0.6, bell(E6, 0.7))])]
export const steps = (n = 4, step = 0.11, f = 330): Sound => times(n, step, i => quiet(0.45, knock(f * (i % 2 ? 1.12 : 1))))
export const peck = (n = 5): Sound => times(n, 0.08, () => quiet(0.8, knock(640)))
export const hoot = (f = 400): Sound => [tone(f, 0.18, { volume: 0.5, attack: 0.04 }), tone(f * 0.9, 0.45, { at: 0.26, to: f * 0.82, volume: 0.55, attack: 0.06 })]
/** Somebody says something short: the melody of a word without the word */
export const say = (f: number, syllables: number[]): Sound => times(syllables.length, 0.15, i => [tone(f * syllables[i]!, 0.15, { to: f * syllables[i]! * 1.06, type: 'triangle', volume: 0.42, attack: 0.02 })])
export const gasp = (f = 620): Sound => [tone(f, 0.22, { to: f * 1.6, type: 'triangle', volume: 0.4, attack: 0.03 })]
export const sigh = (f = 480): Sound => [tone(f, 0.55, { to: f * 0.6, volume: 0.4, attack: 0.08 })]
export const chirp = (f = 2600, n = 3): Sound => times(n, 0.11, i => [tone(f * (1 + (i % 2) * 0.12), 0.07, { to: f * 1.25, volume: 0.3 })])
export const cricket = (f = 4200): Sound => times(4, 0.055, () => [tone(f, 0.035, { volume: 0.16 })])
export const frog = (f = 230): Sound => times(2, 0.2, () => [tone(f, 0.13, { to: f * 1.15, type: 'sawtooth', volume: 0.13, wobble: [38, 0.12] })])
export const chew = (n = 3): Sound => times(n, 0.15, i => [noise(1500 + (i % 2) * 500, 0.07, { volume: 0.7 })])
/** A fiddle: a long bowed note */
export const bow = (f: number, length = 0.5, k = 1): Sound => [tone(f, length, { type: 'sawtooth', volume: 0.12 * k, attack: 0.07, wobble: [6, 0.012] }), tone(f, length, { volume: 0.22 * k, attack: 0.07 })]
