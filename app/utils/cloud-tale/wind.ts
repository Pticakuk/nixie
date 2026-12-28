import type { Item, Shape } from '../stage'
import { ROSE } from '../desert-kit'
import type { Mood } from '../desert-tale/friends'
import { eyes, sock } from '../desert-tale/friends'
import { both, box, fill, line, oval } from '../stage'
import { CORAL, CREAM, TEAL, YARN } from './yarn'

/** The little Wind who took the ball of yarn, and Grandmother's basket (docs/worlds/clouds-tale.md); feet at 0,0, up is negative */

const INK = '#3b2a4f'
const EDGE = '#c9543f'
const SKIN = '#d8f1ff'
const RIM = '#8ec7e8'

/** What he has on: `socks` 0–2 */
export interface Wear { socks?: number, scarf?: boolean, hat?: boolean }

/** A bare foot from its heel at `x`; the toes curl up with cold by `curl` */
const BARE = (x: number, curl: number): Shape[] => [
  line(`M${x} -8V-3`, '#a5d9f4', 6), both(`${oval(x + 12.5, 1 - curl * 0.5, 2.3)}${oval(x + 11.6, -2 - curl * 0.8, 2.2)}`, '#e9f8ff', RIM, 1.4), both(oval(x + 3, -1, 8, 4), SKIN, RIM, 1.8),
]
const SHOD = (x: number): Shape[] => [
  line(`M${x} -8V-6`, '#a5d9f4', 6), both(`M${x - 4.5} -11h9v7q7.500 0 7.500 4q0 4 -7 4h-5q-4.500 0 -4.500 -5z`, CORAL, EDGE, 1.6), fill(`M${x - 3.8} -8.500h7.600v2.500h-7.600zM${x + 5.4} -3.200q5 0 5.200 3q0 3 -5 3.200z`, CREAM), fill(`M${x - 3.8} -4h7.600v2.500h-7.600z`, TEAL),
]
const SCARF_ON: Shape[] = [
  both('M-14 -13L-18 1L-9 3L-6 -11Z', CORAL, EDGE, 1.6), line('M-15.500 -5L-8.500 -3', CREAM, 2.6), line('M-16.500 -1L-9.500 1', TEAL, 2.2),
  both('M-20 -18Q2 -9 24 -19L23 -11Q2 0 -18 -10Z', CORAL, EDGE, 1.8), line('M-9 -14L-8 -6.500M5 -12.500V-4.500', CREAM, 3.6), line('M-2 -12.500V-5M13 -14L14 -6', TEAL, 3.6),
]
const HAT_ON: Shape[] = [both('M-16 -38Q-15 -58 3 -59Q21 -58 21 -38Q3 -46 -16 -38Z', CORAL, EDGE, 1.8), line('M-13 -49Q3 -56 19 -49', TEAL, 3.4), both('M-18 -36Q3 -45 23 -36L22 -42.500Q3 -51 -17 -42.500Z', CREAM, EDGE, 1.5)]

/** The little Wind: a curl, a cold red nose and two bare feet; `tall` 0–1 — he crouches behind something, and only the curl looks out */
export const WIND = (mood: Mood = 'wow', { socks = 0, scarf, hat }: Wear = {}, curl = 0, tall = 1): Shape[] => {
  const d = 29 * (1 - tall)
  return [
    ...(socks > 0 ? SHOD(6) : BARE(7, curl)), ...(socks > 1 ? SHOD(-8) : BARE(-8, curl)),
    ...[line(`M3 ${-45 + d}q-12 -13 1 -21q16 -5 19 7q0 8 -8 7`, RIM, 8.5), line(`M3 ${-45 + d}q-12 -13 1 -21q16 -5 19 7q0 8 -8 7`, SKIN, 5)],
    both(`M-19 ${-20 + d * 0.3}Q-22 ${-48 + d} 2 ${-49 + d}Q25 ${-49 + d} 23 ${-21 + d * 0.3}Q20 -8 2 -8Q-16 -8 -19 ${-20 + d * 0.3}Z`, SKIN, RIM, 2.2), line('M-12 -14Q-4 -20 4 -14Q10 -10 16 -15', '#a5d9f4', 2.4),
    ...(scarf ? SCARF_ON : []), ...(hat ? HAT_ON : []),
    ...eyes(3, -33 + d, 7, mood, 1.4), fill(`${oval(-10, -26 + d, 3.4, 2.4)}${oval(16, -26 + d, 3.4, 2.4)}`, ROSE, 0.8), fill(oval(3, -27 + d, 3.8, 3.2), '#ff7f7f'),
    ...(tall < 0.6 ? [] : [mood === 'happy' ? line(`M-1 ${-21.5 + d}q4 4.500 8 0`, INK, 2) : mood === 'sad' ? line(`M-1 ${-18.5 + d}q4 -4 8 0`, INK, 2) : fill(oval(3, -20 + d, 2.6, 2.2), INK)]),
  ]
}
/** Where he hugs the ball: to the side he faces */
export const HUG = { x: 20, y: -13 }

/* ---------- What she knits ---------- */

/** The scarf on the needles, from its upper edge; `k` 0–1 */
export const STRIP = (k: number): Shape[] => {
  const h = 4 + 24 * k
  return [both(box(-5.5, 0, 11, h, 1.5), CORAL, EDGE, 1.5), ...[3, 10, 17, 24].flatMap((y, i) => (y + 3 < h ? [fill(box(-4.7, y, 9.4, 3), i % 2 ? TEAL : CREAM)] : []))]
}
/** The sock grows from its upper edge */
export const SOCK_ON = (k: number): Shape[] => (k > 0.6 ? sock() : STRIP(k * 0.8))
/** The hat, its brim at 0 */
export const HAT = (k: number): Shape[] => [both(`M-13 0Q-13 ${-22 * k} 0 ${-22 * k}Q13 ${-22 * k} 13 0Z`, CORAL, EDGE, 1.6), line(`M-10 ${-9 * k}Q0 ${-14 * k} 10 ${-9 * k}`, TEAL, 3), both('M-14 -3H14V3H-14Z', CREAM, EDGE, 1.4)]

/* ---------- The basket ---------- */

/** It stands to the right of her nest, in the morning and in the evening */
export const BASKET = { x: 277, y: 44 }
/** Where the big ball lies in it, from the ground */
export const IN_BASKET = { x: BASKET.x - 7, y: BASKET.y - 24 }
const SKEIN = (f: string, edge: string): Shape[] => [both(oval(0, 0, 9), f, edge, 1.6), line('M-7 -3Q0 -8 7 -2M-8 2Q0 -3 8 3M-5 6Q0 2 6 6', '#fff', 1.5, 0.75)]
/** The basket with two plain balls; `inside` is what lies on the top, in the coordinates of the stage */
export const basket = (ground: number, inside: Item[] = []): Item[] => [
  { x: BASKET.x - 9, y: ground + BASKET.y - 21, art: SKEIN('#8fb4ef', '#5a7fc0') }, { x: BASKET.x + 10, y: ground + BASKET.y - 21, art: SKEIN('#ffd35c', '#c98a2b') },
  ...inside,
  { x: BASKET.x, y: ground + BASKET.y, art: [both('M-22 -20H22L17 0Q0 5 -17 0Z', '#e0ae68', '#96683a', 2.2), line('M-20 -13H20M-18.500 -6.500H18.500', '#96683a', 1.6, 0.7), line('M-12 -19L-9 1M0 -19V3M12 -19L9 1', '#96683a', 1.6, 0.7), both(box(-24, -23, 48, 6, 3), '#efc583', '#96683a', 1.8)] },
]
/** The striped ball, `n` as in yarn.ts, turned by `r` */
export const big = (x: number, y: number, n: number, r = 0): Item => ({ x, y, r, art: YARN(n) })
