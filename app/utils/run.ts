import type { Item, Key, Shape, Track } from './stage'
import type { TripFriend } from './trip'

/**
 * A run: a lesson as a level of a side-scrolling game. The hero waits in front of an obstacle; every right answer
 * lets them through it (about two seconds), the last one leads into the finale. Nothing is ever lost.
 * trip/Run.vue plays it; the places with their obstacles are in their own files (meadow.ts, forest.ts, desert.ts, house.ts, sky.ts).
 */

/** Every obstacle takes one slot of the road; the hero waits at WAIT and ends at WAIT of the next slot */
export const SLOT = 320
export const WAIT = 40
/** A friend who travels along waits half a step behind */
export const FOLLOW = WAIT - 56
/** The third one in the line (Кумка) waits behind Тихон */
export const TAIL = FOLLOW - 40
/** The hero stands this far from the left edge of the picture while running */
export const LEAD = 130
/** The obstacles go 10% slower than they are written, so the moves do not flicker (owner, 2026-12-21); the finale keeps its time */
export const RUN_TEMPO = 1 / 1.1
export const FINALE_SECONDS = 11

/** x inside the slot (0–320), y on the stage (the ground at 205); `t` — seconds since the right answer */
export interface Obstacle {
  seconds: number
  /** The hero's way, y from the ground; from [0, WAIT] to [seconds, WAIT + SLOT] */
  hero: Track
  /** Where the camera looks, when it should not follow every step of the hero: [second, x] */
  look?: Key[]
  /** The hero is carried, the legs rest */
  still?: [number, number]
  /** `w` is a slow clock that never stops: the quiet life of what waits for the hero */
  back: (t: number, w: number) => Item[]
  front?: (t: number, w: number) => Item[]
  /** Who goes through it together with the hero: from [0, FOLLOW] to [seconds, FOLLOW + SLOT]; whoever rides on them goes along */
  friend?: FinaleFriend | FinaleFriend[]
  /** What the heroes carry together, over them; only while they are here */
  wear?: (t: number, w: number) => Item[]
  /** The desert: the cloud on the string goes her own way for a while; `k` 0–1 — how much of it */
  float?: Float
  /** False while the little lantern is not on the backpack */
  lantern?: (t: number) => boolean
  /** So fast that the antennae fly back like a scarf: from, to */
  wind?: [number, number]
  /** The clouds: between these x the thread hangs lower (or higher), at this y of the stage */
  sag?: [from: number, to: number, y: number]
  /** No floor between these x */
  hole?: [number, number]
}

/** Where the cloud on the string is when she does not simply follow the hero, y from the ground */
export interface Float { track: Track, k: (t: number) => number }
export interface FinaleFriend { who: TripFriend, track: Track, onFoot?: boolean | ((t: number) => boolean) }
export interface Finale {
  hero: Track
  still?: [number, number]
  back: (t: number) => Item[]
  front?: (t: number) => Item[]
  /** What the heroes carry together, over them */
  wear?: (t: number, w: number) => Item[]
  /** False while the little lantern is not on the backpack */
  lantern?: (t: number) => boolean
  /** Darkness 0–1 */
  night?: (t: number) => number
  /** How many bowls are still on the hero's back (`Run.bowls`) */
  bowls?: (t: number) => number
  /** How many pieces the cloud on the string has (`Run.cloud`) */
  cloud?: (t: number) => number
  /** How big the ball on the shell of Тихон is now (`Run.yarn`) */
  yarn?: (t: number) => number
  /** What the thread from the ball is fastened to, y on the stage; without it the thread leads on out of the picture, with `null` there is none */
  tie?: (t: number) => { x: number, y: number, /** How far the stripes have run to the ball */ flow?: number } | undefined | null
  /** He catches a piece: degrees the net swings forward */
  swing?: (t: number) => number
  float?: Float
  /** One of the friends (or all of them) plays a part */
  friend?: FinaleFriend | FinaleFriend[]
  /** Where the camera looks: [second, x, y, { s: how close }]; y < 0 — up from the ground. A finale begins it from the whole room, [second, 240] */
  cam?: Key[]
}

/**
 * One of the two halves of a world's tale: the opening before the first task, the ending after the last finale
 * (docs/game/rules.md, «Казка рівня»). The hero of an opening ends at [seconds, 2 * SLOT + WAIT], before the first obstacle.
 */
export interface Tale extends Finale {
  seconds: number
  /** The text under the picture: from this second on */
  captions: [number, string][]
  cam: Key[]
  /** An opening: between these seconds the camera sets off along the road */
  leaves?: [number, number]
  /** Another place than the run itself */
  room?: Room
  happy?: (t: number) => boolean
}

export interface Room {
  wall: string
  /** Wallpaper; outdoors there is none, `far` draws the sky and the hills for the camera's place instead */
  stripe: string
  far?: (camera: number, w: number, /** Seconds of the finale, 0 before it */ finale?: number) => Item[]
  /** Colours of the sky from top to bottom. Such a place is drawn wider than the stage and may fill any screen */
  sky?: string[]
  /** How dark the place is, 0–1; the heroes themselves stay bright */
  dusk?: number
  /** What is seen in the holes of the floor */
  pit?: string
  floor: string
  board: string
  /**
   * Something small quite near to the one who looks, for depth: it goes by faster than the road. Drawn over everything; `x` is its place
   * while the hero waits before obstacle `i`, so it stands at the side of the picture then (a phone shows about 50–390)
   */
  near?: (i: number, w: number) => Item[]
  /** Furniture on the wall of slot `i` */
  decor: (i: number) => Item[]
  /** What is seen in a dry hole of the road; water covers it */
  hollow?: (from: number, to: number) => Item[]
}

export interface Run {
  room: Room
  /** How it all began: played before the first task, two slots to the left of the road */
  opening?: Tale
  /** How it all ended: right after the finale */
  ending?: Tale
  obstacles: Obstacle[]
  finale: Finale
  /** The forest: so many bowls ride on the hero's back through the lesson, one for every friend he will still meet */
  bowls?: number
  /** The desert: so many pieces of the cloud float on the red string from the start; with 0 the string is still wound round the net */
  cloud?: number
  /** The clouds: how many friends are wound up in the ball of yarn on the shell of Тихон; its thread leads on over the road */
  yarn?: number
  /** The little lantern from the first lesson is on the backpack */
  lantern?: boolean
  /** It is dark: how far around the light reaches. The little lantern shines, or, without it, the shell of Тихон */
  light?: number
}

/** A word in the air that jumps out and fades */
export function shout(text: string, x: number, y: number, t: number, from: number, f: string, size = 26): Item[] {
  const k = (t - from) / 0.8
  if (k < 0 || k > 1) return []
  return [{ words: text.length * size * 0.3, x, y: y - k * 12, s: Math.min(1, 0.4 + k * 4), o: Math.min(1, (1 - k) * 3), art: [{ text, size, f, stroke: '#3b2a4f', w: 6 } satisfies Shape] }]
}

/** The camera runs on, the words wait at the edge of the screen (`from`…`to`, in the units of their slot) until they are read */
export const said = (items: Item[], from: number, to: number): Item[] => items.map((item) => {
  if (!item.words) return item
  const half = Math.min(item.words * (item.s ?? 1) + 6, (to - from) / 2)
  return { ...item, x: Math.min(to - half, Math.max(from + half, item.x ?? 0)) }
})
