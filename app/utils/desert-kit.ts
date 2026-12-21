import type { Item, Shape, Track } from './stage'
import type { FinaleFriend } from './run'
import { BOARD, NUTS, SHELL, snail } from './forest-night'
import { along, pulse, ridge } from './forest-kit/draw'
import { STAGE, both, box, fill, line, oval, poseAt } from './stage'

/** What the lessons of the desert share (docs/worlds/desert.md): sand, hills, shells and the animals that come back */
const G = STAGE.ground
export const INK = '#3b2a4f'
export const SAND = { light: '#fbe2ac', main: '#f3cf8e', edge: '#d9a862', dark: '#c48e4f' }
export const GOLD = '#ffd76b'
export const ROSE = '#ff8fb1'

/** The angle of the ground `h` under `x`, in degrees */
export const tilt = (h: (x: number) => number, x: number) => Math.atan2(h(x + 3) - h(x - 3), 6) * 180 / Math.PI
/** Somebody stands on the hill */
export const on = (h: (x: number) => number, x: number, r = 1) => ({ x, y: h(x), r: tilt(h, x) * r })
/** The hill itself, drawn from its formula */
export function heap(h: (x: number) => number, from: number, to: number, f = SAND.light, edge = SAND.edge): Shape[] {
  const n = 30
  const points = Array.from({ length: n + 1 }, (_, i) => from + ((to - from) * i) / n).map(x => `${x.toFixed(1)} ${(G + h(x)).toFixed(1)}`)
  return [fill(`M${points.join('L')}L${to} ${G + 5}L${from} ${G + 5}Z`, f), line(`M${points.join('L')}`, edge, 2.5)]
}
/** Grains of sand that fly up and fall */
export const grains = (x: number, y: number, t: number, from: number, n = 9, wide = 12): Item[] => {
  const k = (t - from) / 0.6
  return k <= 0 || k >= 1
    ? []
    : Array.from({ length: n }, (_, i) => ({ x: x + (i - (n - 1) / 2) * wide * (0.4 + k), y: y - Math.sin(k * Math.PI) * (14 + (i * 7) % 18) + k * 8, o: 1 - k * 0.8, art: [fill(oval(0, 0, 2 + (i % 3)), i % 2 ? SAND.main : SAND.dark)] }))
}
/** A little flash of joy */
export const ding = (x: number, y: number, t: number, from: number, f = GOLD): Item[] => {
  const k = pulse(t, from, from + 0.7)
  return k ? [{ x, y, s: 0.6 + k * 0.6, o: k, art: [line('M0 -10V-20M9 -5L17 -11M-9 -5L-17 -11M9 6L16 11M-9 6L-16 11', f, 3.6)] }] : []
}
/** The big blue lantern, about 100 high; its middle is at 0,0 */
export const BLUE_LANTERN = (on = 1): Shape[] => [
  ...(on > 0 ? [fill(oval(0, 4, 74 * on), 'glow')] : []), line('M-13 -26Q0 -48 13 -26', '#b8863c', 4), both(box(-25, -26, 50, 60, 18), on > 0.5 ? '#5db4f0' : '#8f8dbb', '#fff', 4), fill(box(-14, -32, 28, 8, 3), '#e0b04a'), ...(on > 0 ? [fill(oval(0, 5, 10 * on, 15 * on), '#fff6cf')] : []),
]
/** The big blue lantern far away: it trembles and melts, so nobody knows if it is real */
export const mirage = (x: number, y: number, t: number, from: number, length = 2.15): Item[] => {
  const k = pulse(t, from, from + length) ** 0.6
  return k
    ? [{ x: x + Math.sin(t * 11) * 2.2, y: y - (t - from) * 5, s: 0.62, o: k * (0.82 + Math.sin(t * 23) * 0.16), art: BLUE_LANTERN() }]
    : []
}
/** The shell rolls along a track: its middle is 14 above it */
export const rolling = (track: Track, t: number): Item => {
  const { x, y } = poseAt(track, t)
  return { x, y: G - 14 + y, r: (x / 13.5) * 57.3, art: SHELL }
}
/** The skateboard alone */
export const deck = (x: number, y = 0): Item => ({ x, y: G + y, art: [...BOARD, ...NUTS(x / 4)] })
/** Standing on Тихон's shell */
export const ABOVE = -34
/** Крапка rides on the shell; `step` — how far forward she has moved */
export const perch = (track: Track, onFoot?: (t: number) => boolean, step: (t: number) => number = () => 0): Track => (t) => {
  const p = poseAt(track, t)
  const a = (p.r * Math.PI) / 180
  const x = (-4 + step(t)) * p.face
  const y = onFoot?.(t) ? -25 : -33
  return { x: p.x + x * Math.cos(a) - y * Math.sin(a), y: p.y + x * Math.sin(a) + y * Math.cos(a), r: p.r, o: p.o, face: p.face, moving: false }
}
/** Тихон and Крапка on his shell; `dot` — when she has a way of her own */
export const pair = (track: Track, o: { onFoot?: (t: number) => boolean, dot?: Track, step?: (t: number) => number, wings?: (t: number) => boolean } = {}): FinaleFriend[] => [
  snail(track, o.onFoot), { who: 'ladybug', track: o.dot ?? perch(track, o.onFoot, o.step), onFoot: t => !o.wings?.(t) },
]

/** Something stands at (dx, dy) on a thing that is at x, y and turned by r */
export const placed = (p: { x: number, y: number, r: number }, dx: number, dy: number) => {
  const a = (p.r * Math.PI) / 180
  return { x: p.x + dx * Math.cos(a) - dy * Math.sin(a), y: p.y + dx * Math.sin(a) + dy * Math.cos(a), r: p.r, moving: false }
}

/** A bell for a camel's neck */
export const BELL: Shape[] = [line('M-4 -14q4 -7 8 0', '#c9552f', 3), both('M-9 4Q-8 -14 0 -14Q8 -14 9 4Z', GOLD, '#d99a2b', 2), fill(box(-11, 2, 22, 4, 2), '#f0b53a'), fill(oval(0, 8, 3), '#b9761f')]
/**
 * A camel with one hump, looking right. `legs` — how long the legs are now (a lying camel has none), `small` — a child.
 * The near legs are drawn apart: the friends walk between them.
 */
export function camel(legs: number, step: number, o: { eyes?: 'open' | 'asleep' | 'happy', ears?: [number, number], rug?: boolean, small?: boolean } = {}): { far: Shape[], near: Shape[] } {
  const s = Math.sin(step) * 7
  const y = -legs - 20
  const coat = o.small ? '#e6b57c' : '#d39a66'
  const deep = o.small ? '#cf9558' : '#b97b4b'
  const [a = 0, b = 0] = o.ears ?? []
  const eye = o.eyes ?? 'open'
  const head = o.small ? { x: 80, y: y - 26, r: 23 } : { x: 78, y: y - 50, r: 15 }
  return {
    far: [
      ...(legs > 6 ? [line(`M-34 ${y + 6}L${-34 + s} -3M34 ${y + 6}L${34 - s} -3`, deep, 9)] : []),
      line(`M-50 ${y - 4}q-12 6 -10 22`, deep, 4),
      line(`M40 ${y + 2}Q${head.x - 6} ${y + 6} ${head.x - 6} ${head.y + 6}`, coat, o.small ? 18 : 16),
      fill(`M-56 ${y + 4}Q-56 ${y - 22} -32 ${y - 24}Q-18 ${y - 60} 2 ${y - 60}Q20 ${y - 60} 32 ${y - 24}Q56 ${y - 20} 54 ${y + 4}Q50 ${y + 22} 0 ${y + 22}Q-52 ${y + 22} -56 ${y + 4}Z`, coat),
      ...(o.rug ? [both(`M-24 ${y - 34}Q0 ${y - 70} 24 ${y - 34}L30 ${y + 2}Q0 ${y + 10} -30 ${y + 2}Z`, '#e0655f', GOLD, 3), line(`M-27 ${y - 14}Q0 ${y - 8} 27 ${y - 14}`, GOLD, 3)] : []),
      fill(`${oval(head.x - 12, head.y - 14 - a * 7, 4.5, 8 + a * 4)}`, deep), fill(`${oval(head.x - 1, head.y - 16 - b * 7, 4.5, 8 + b * 4)}`, deep),
      fill(oval(head.x, head.y, head.r, head.r * 0.86), coat), fill(oval(head.x + 12, head.y + 5, head.r * 0.8, head.r * 0.62), o.small ? '#f3cfa0' : '#e2b383'),
      ...(o.small ? [fill(`${oval(head.x - 8, head.y - 15, 6, 4)}`, deep)] : []),
      eye === 'open'
        ? fill(oval(head.x + 2, head.y - 4, 2.8, 3.8), INK)
        : line(eye === 'asleep' ? `M${head.x - 3} ${head.y - 4}q5 5 10 0M${head.x - 1} ${head.y - 1}l-2 4M${head.x + 3} ${head.y}v4M${head.x + 6} ${head.y - 1}l2 4` : `M${head.x - 3} ${head.y - 3}q5 -6 10 0`, INK, 2.2),
      line(`M${head.x + 9} ${head.y + 8}q5 4 10 0`, INK, 2), fill(oval(head.x + 20, head.y + 2, 2, 1.5), deep), fill(oval(head.x - 2, head.y + 6, 4, 2.8), ROSE, 0.6),
    ],
    near: legs > 6 ? [line(`M-24 ${y + 12}L${-24 - s} -3M24 ${y + 12}L${24 + s} -3`, coat, 10)] : [],
  }
}

/** The fox with the big ears. `plaster` on the nose: he has hugged a cactus */
export const FENNEC = (ears = 0, plaster = false): Shape[] => [
  both('M12 -6Q40 -2 40 -22Q34 -30 28 -20Q24 -12 12 -14Z', '#f0b36a', '#d08f45', 2), fill('M40 -22Q34 -30 28 -20Q34 -16 40 -22Z', '#fff3e4'),
  both(`M-20 -36L${-32 - ears * 6} -72L-4 -50ZM20 -36L${32 + ears * 6} -72L4 -50Z`, '#f0b36a', '#d08f45', 2), fill(`M-18 -42L${-26 - ears * 6} -64L-9 -50ZM18 -42L${26 + ears * 6} -64L9 -50Z`, '#ffc3d2'),
  both(oval(0, -12, 16, 13), '#f0b36a', '#d08f45', 2), fill(oval(0, -10, 9, 9), '#fff3e4'), both(oval(0, -34, 21, 17), '#f0b36a', '#d08f45', 2), fill(oval(0, -27, 11, 8), '#fff3e4'),
  fill(`${oval(-8, -37, 3, 4)}${oval(8, -37, 3, 4)}`, INK), fill(oval(0, -31, 3, 2.2), INK), line('M-4 -26q4 4 8 0', INK, 2),
  ...(plaster ? [both(box(-8, -36, 16, 6, 3), '#ffe1c9', '#e0a58a', 1.2)] : []),
]

/** Two or three rows of dunes far away */
export const dunes = (c: number, far: string, middle: string, near: string): Item[] => [ridge(c * 0.12, G - 44, far, 300, 78), ridge(c * 0.25 + 90, G - 22, middle, 240, 62), ridge(c * 0.45, G - 4, near, 190, 34)]
/** Ripples of the wind on the sand, little stones, dry grass */
export const RIPPLES: Shape[] = [line('M-26 0q9 -6 18 0t18 0t18 0', SAND.edge, 2.4, 0.7), line('M-12 9q8 -5 16 0t16 0', SAND.edge, 2.2, 0.5)]
export const STONES: Shape[] = [fill(oval(-8, -2, 8, 5), '#d9a98a'), fill(oval(6, -1, 6, 4), '#ecc7a6')]
export const GRASS: Shape[] = [line('M-9 1Q-10 -9 -16 -12M-2 1Q-3 -10 -6 -17M3 1Q5 -9 9 -15M9 1Q10 -6 17 -9', '#b9a24f', 3)]
export { along }
