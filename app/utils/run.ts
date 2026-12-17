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
/** The hero stands this far from the left edge of the picture while running */
export const LEAD = 130
export const FINALE_SECONDS = 11

/** x inside the slot (0–320), y on the stage (the ground at 205); `t` — seconds since the right answer */
export interface Obstacle {
  seconds: number
  /** The hero's way, y from the ground; from [0, WAIT] to [seconds, WAIT + SLOT] */
  hero: Key[]
  /** The hero is carried, the legs rest */
  still?: [number, number]
  back: (t: number) => Item[]
  front?: (t: number) => Item[]
  /** No floor between these x */
  hole?: [number, number]
}

export interface FinaleFriend { who: TripFriend, track: Track, onFoot?: boolean | ((t: number) => boolean) }
export interface Finale {
  hero: Track
  still?: [number, number]
  back: (t: number) => Item[]
  front?: (t: number) => Item[]
  /** Darkness 0–1 */
  night?: (t: number) => number
  /** One of the friends (or all of them) plays a part */
  friend?: FinaleFriend | FinaleFriend[]
}

export interface Room {
  wall: string
  /** Wallpaper; outdoors there is none, `far` draws the sky and the hills for the camera's place instead */
  stripe: string
  far?: (camera: number) => Item[]
  /** What is seen in the holes of the floor */
  pit?: string
  floor: string
  board: string
  /** Furniture on the wall of slot `i` */
  decor: (i: number) => Item[]
}

export interface Run {
  room: Room
  obstacles: Obstacle[]
  finale: Finale
}

/** A word in the air that jumps out and fades */
export function shout(text: string, x: number, y: number, t: number, from: number, f: string, size = 26): Item[] {
  const k = (t - from) / 0.8
  if (k < 0 || k > 1) return []
  return [{ x, y: y - k * 12, s: Math.min(1, 0.4 + k * 4), o: Math.min(1, (1 - k) * 3), art: [{ text, size, f, stroke: '#3b2a4f', w: 6 } satisfies Shape] }]
}
