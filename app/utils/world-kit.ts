import type { Item, Shape } from './stage'
import { fill, line, oval } from './stage'
import { MAP_WIDTH } from './trip'

/**
 * One level is one world (utils/run.ts draws its lessons), and the choice of a lesson already looks like it.
 * Outdoors the map also shows the time of day: the road goes from the dawn at the top down to the night.
 * Coordinates are those of the map (utils/trip.ts); the picture is wider and higher than the map and fills the whole panel.
 */
export interface World {
  name: string
  /** The end of every lesson: who or what is waiting there (feet at y = 30, about 60 high) */
  finales: Item[]
  /** What stands at the ends of the road when the world has a tale: how it began, and how it ended (seen when everything is done, until then only its dark shape) */
  tale?: { start: Item, end: (done: boolean) => Item }
  /** Sky from top to bottom */
  sky: string[]
  road: string
  dash: string
  /** A frame around every lesson */
  ring: string
  /** One colour for every lesson, also by the time of day */
  lessons: string[]
  /** Under the road */
  land: Item[]
  /** How the day gets darker: [y, colour, opacity] */
  shade: [number, string, number][]
  /** Things that shine in the dark */
  lights: Item[]
  /** The big lantern at the end of the road, when it is on */
  lantern: string
}

/** A phone held sideways sees the widest piece of the world */
export const MAP_LEFT = -560
export const MAP_RIGHT = MAP_WIDTH + 560
export const MAP_INK = '#3b2a4f'

export const mapHill = (y: number, f: string, bend = 14): Item => ({ art: [fill(`M${MAP_LEFT} ${y + 8}Q-60 ${y - bend} ${MAP_WIDTH / 2} ${y}T${MAP_RIGHT} ${y - 4}V${y + 700}H${MAP_LEFT}Z`, f)] })

/** `middle` by hand, and then every `step` to both sides as far as the picture goes */
export const mapRow = (middle: number[], step: number, left = 8 - step, right = MAP_WIDTH - 10 + step): number[] => {
  const list = [...middle]
  for (let x = left; x > MAP_LEFT; x -= step) list.push(x)
  for (let x = right; x < MAP_RIGHT; x += step) list.push(x)
  return list
}

export const mapEyes = (x: number, y: number, dx: number, r = 2.6): Shape => fill(`${oval(x - dx, y, r, r * 1.3)}${oval(x + dx, y, r, r * 1.3)}`, MAP_INK)
export const mapCheeks = (x: number, y: number, dx: number): Shape => fill(`${oval(x - dx, y, 3.6, 2.5)}${oval(x + dx, y, 3.6, 2.5)}`, '#ff8fb1', 0.75)
export const mapSmile = (x: number, y: number): Shape => line(`M${x - 4} ${y}q4 4 8 0`, MAP_INK, 2.2)
