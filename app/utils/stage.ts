/**
 * The little drawing kit behind the story cartoons (scenes.ts draws with it, trip/Stage.vue shows it).
 * Everything is a function of one clock, so a scene can be paused, replayed and tested.
 */
import type { TripFriend } from './trip'

/** Stage 480 × 270, the ground at y = 205 */
export const STAGE = { width: 480, height: 270, ground: 205, from: 150, to: 330, top: 100 } as const
/** Every cartoon lasts this long: four lines of the story, four seconds each */
export const STORY_SECONDS = 16
export const LINE_SECONDS = 4

/* ---------- Shapes ---------- */

export interface Shape {
  d?: string
  /** Fill; 'glow' = a soft yellow light */
  f?: string
  stroke?: string
  w?: number
  o?: number
  /** Words or a sign instead of a path */
  text?: string
  x?: number
  y?: number
  size?: number
}
export interface Item {
  /** Words somebody says: half of their width. A run keeps them inside the screen (`said`) */
  words?: number
  art?: Shape[]
  /** A ready house of the town instead of shapes */
  house?: 'ant' | TripFriend
  x?: number
  y?: number
  s?: number
  /** Degrees */
  r?: number
  o?: number
  /** Looks to the left */
  flip?: boolean
}

export const fill = (d: string, f: string, o?: number): Shape => ({ d, f, o })
export const line = (d: string, stroke: string, w = 3, o?: number): Shape => ({ d, stroke, w, o })
export const both = (d: string, f: string, stroke: string, w = 2): Shape => ({ d, f, stroke, w })
export const oval = (x: number, y: number, rx: number, ry = rx) =>
  `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`
export const box = (x: number, y: number, w: number, h: number, r = 0) =>
  `M${x + r} ${y}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} ${-r} ${r}h${-(w - 2 * r)}q${-r} 0 ${-r} ${-r}v${-(h - 2 * r)}q0 ${-r} ${r} ${-r}Z`

/** Two decimals are plenty; the last digits of a sine differ between the server and the browser and break hydration */
export const tidy = (svg: string) => svg.replace(/-?\d+\.\d{3,}(?:e-?\d+)?/g, number => String(Math.round(Number(number) * 100) / 100 || 0))

/* ---------- Movement ---------- */

export interface Pose { x: number, y: number, s: number, r: number, o: number, face: 1 | -1, moving: boolean }
interface KeyExtra {
  s?: number
  r?: number
  o?: number
  /** Jump this high on the way here, in `hops` jumps */
  hop?: number
  hops?: number
  face?: 1 | -1
}
/** [second, x, y, extras]; the actor is there at that second */
export type Key = [t: number, x: number, y?: number, extra?: KeyExtra]
export type Track = Key[] | ((t: number) => Partial<Pose> & { x: number, y: number })

const mix = (a: number, b: number, k: number) => a + (b - a) * k
/** 0 → 1 between two seconds, softly */
export function ramp(t: number, from: number, to: number): number {
  const k = Math.min(1, Math.max(0, (t - from) / (to - from)))
  return k * k * (3 - 2 * k)
}

export function poseAt(track: Track, t: number): Pose {
  if (typeof track === 'function') return { s: 1, r: 0, o: 1, face: 1, moving: true, ...track(t) }
  let face: 1 | -1 = 1
  let next = track.length
  for (let i = 0; i < track.length; i++) {
    const key = track[i]!
    const before = track[i - 1]
    if (key[0] > t) {
      next = i
      if (before && key[1] !== before[1]) face = key[1] < before[1] ? -1 : 1
      break
    }
    if (before && key[1] !== before[1]) face = key[1] < before[1] ? -1 : 1
    face = key[3]?.face ?? face
  }
  const b = track[Math.min(next, track.length - 1)]!
  const a = next === track.length ? b : track[next - 1] ?? b
  const k = a === b ? 1 : ramp(t, a[0], b[0])
  const ea = a[3] ?? {}
  const eb = b[3] ?? {}
  const jump = eb.hop && a !== b ? Math.abs(Math.sin(k * Math.PI * (eb.hops ?? 1))) * eb.hop : 0
  return {
    x: mix(a[1], b[1], k),
    y: mix(a[2] ?? 0, b[2] ?? 0, k) - jump,
    s: mix(ea.s ?? 1, eb.s ?? 1, k),
    r: mix(ea.r ?? 0, eb.r ?? 0, k),
    o: mix(ea.o ?? 1, eb.o ?? 1, k),
    face,
    moving: a !== b && a[1] !== b[1] && k > 0.01 && k < 0.99,
  }
}

/** Centre of piece `i` of `n` across the gap */
export function pieceX(i: number, n: number, from: number = STAGE.from, to: number = STAGE.to): number {
  return from + ((i + 0.5) * (to - from)) / n
}

/** How high above the ground (negative = up) somebody at `x` is when stones or steps are hopped one by one */
export function stageLift(kind: 'stones' | 'steps', n: number, x: number): number {
  const high = kind === 'steps' ? STAGE.top : 0
  const points = [
    { x: STAGE.from - 22, y: 0 },
    ...Array.from({ length: n }, (_, i) => ({ x: pieceX(i, n), y: (high * (i + 1)) / n })),
    { x: STAGE.to + 22, y: high },
  ]
  if (x <= points[0]!.x) return 0
  if (x >= points.at(-1)!.x) return -high || 0
  const j = points.findIndex(p => p.x > x)
  const a = points[j - 1]!
  const b = points[j]!
  const k = (x - a.x) / (b.x - a.x)
  return -(mix(a.y, b.y, k) + Math.sin(k * Math.PI) * 12)
}

/* ---------- A scene ---------- */

export interface Actor {
  who: 'ant' | TripFriend
  track: Track
  /** Hops over the stones / climbs the steps the child has built */
  lift?: 'stones' | 'steps'
  /** The snail without its skateboard, until this second */
  footUntil?: number
  /** The ladybug flutters on the spot between these seconds (in the air it always does) */
  wings?: [number, number]
  /** Smiling eyes from this second on */
  happy?: number
  /** Signs over the head: [from, to, sign] */
  says?: [number, number, string][]
}
export interface Moment { n: number, built: number, live: boolean }
export type Layer = (t: number, m: Moment) => Item[]

export interface Scene {
  place: 'meadow' | 'forest' | 'swamp'
  ground?: 'flat' | 'pond' | 'ravine' | 'lake'
  /** No sun of its own in the sky */
  noSun?: boolean
  /** How dark it is, 0–1 */
  night?: (t: number, m: Moment) => number
  /** Where the camera looks: x, y and zoom `s` */
  cam?: Key[]
  /** Pencilled in while the lesson goes on */
  back?: Layer
  /** Already there before the child starts, behind the pieces */
  mid?: Layer
  /** In front of everybody */
  front?: Layer
  /** One piece of what is missing, drawn around its own 0,0 */
  piece: (i: number, n: number) => Item & { art: Shape[] }
  /** Pieces are in the way and go away instead of appearing */
  clears?: boolean
  /** Where a piece goes once the story comes alive */
  move?: (i: number, n: number, t: number) => Partial<Item>
  cast: Actor[]
}
