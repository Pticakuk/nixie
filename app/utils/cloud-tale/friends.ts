import type { Shape } from '../stage'
import { face } from '../cloud-kit'
import { both, box, fill, line, oval } from '../stage'
import { loop } from './yarn'

/** Those whom the thread has tied up (docs/worlds/clouds-tale.md); feet at 0,0, up is negative */

/** A ball as big as a house, wool and thread: only four little legs give away that somebody is inside. `turn` — how far it has turned */
export const LUMP = (o: { legs?: number, step?: number, turn?: number } = {}): Shape[] => {
  const a = Math.sin(o.step ?? 0) * 5
  const legs = o.legs ?? 1
  const y = -34 - 8 * legs
  const ring = (g: number) => Array.from({ length: 13 }, (_, i) => oval(Math.cos(i * 0.483 + (o.turn ?? 0)) * 32, y + Math.sin(i * 0.483 + (o.turn ?? 0)) * 28, 9 + (i % 3) + g)).join('')
  return [
    ...(legs > 0 ? [line(`M-16 -10L${-16 + a} -2M-6 -10L${-6 - a} -2M8 -10L${8 + a} -2M18 -10L${18 - a} -2`, '#6d5f80', 5.6), line(`M${-16 + a} -2.500v1M${-6 - a} -2.500v1M${8 + a} -2.500v1M${18 - a} -2.500v1`, '#4f4462', 6)] : []),
    fill(ring(2), '#a9bde2'), fill(ring(0), '#fff'), fill(oval(0, y, 34, 30), '#fff'),
    ...[-34, -8, 20, 46].flatMap((tilt, i) => loop(0, y + [-6, 4, 0, -2][i]!, 38, [9, 13, 7, 15][i]!, { half: true, tilt, flow: (o.turn ?? 0) * 34 + i * 17, w: 3 })),
  ]
}

export { HAMSTER, PETELKA, RACCOON } from './animals'
export type { Look } from './animals'

/** The pot whose lid is tied down; `lid` — how high it has flown, `k` — how much thread is still round it */
export const POT = (lid: number, k: number, flow = 0): Shape[] => {
  const l = -44 - lid * 26
  return [
    line('M-36 -30Q-48 -32 -46 -22Q-44 -16 -35 -18M36 -30Q48 -32 46 -22Q44 -16 35 -18', '#5f5478', 5), both('M-36 -42H36L32 -6Q30 0 22 0H-22Q-30 0 -32 -6Z', '#ff9fb4', '#b9587a', 2.4), fill('M-34 -34H34L33 -28H-33Z', '#ffd0dc'), fill(`${oval(-14, -16, 4)}${oval(2, -13, 4)}${oval(17, -17, 4)}`, '#fff', 0.85),
    both(`M-38 ${l}Q-34 ${l - 14} 0 ${l - 16}Q34 ${l - 14} 38 ${l}Z`, '#ffb9ca', '#b9587a', 2.4), both(oval(0, l - 19, 5), '#ffe08a', '#c98a2b', 1.8),
    ...[[-12, 0.7], [12, 0.45], [0, 0.2]].flatMap(([x, at], i) => (k > at! ? loop(x!, -31, 7, 32, { half: false, tilt: (x! > 0 ? 1 : -1) * 6 * (i < 2 ? 1 : 0), flow: flow + i * 13, w: 2.8 }) : [])),
  ]
}
/** The hungry cloud: from dark to pink; `f` and `edge` are her colours now */
export const HUNGRY = (cloud: Shape[], look: 'sad' | 'calm' | 'happy' | 'wow'): Shape[] => [...cloud, ...face(-28, look, 11, 0)]

/** A door in a frame; `open` 0–1 */
export const DOOR = (open: number, f: string, w = 44, h = 72): Shape[] => [
  both(box(-w / 2 - 4, -h - 5, w + 8, h + 6, 4), '#fff', '#c9b59a', 2), fill(box(-w / 2, -h, w, h, 2), '#ffe9b0'),
  both(`M${-w / 2} ${-h}L${w / 2 - w * open * 0.82} ${-h + open * 5}V${-open * 3}L${-w / 2} 0Z`, f, '#8a6f86', 1.8), line(`M${-w / 2 + 6 - open * 2} ${-h + 10}V${-h * 0.55}M${w / 2 - 8 - w * open * 0.74} ${-h + 10 + open * 4}V${-h * 0.55}`, '#fff', 2, 0.55),
]
/** Where the handle of such a door is */
export const handle = (open: number, w = 44, h = 72) => ({ x: w / 2 - 7 - w * open * 0.78, y: -h * 0.46 })

/** The room of the little one, `w` wide: walls with stars on them, a roof and a window; its middle is at 0 */
export const HOME = (w: number): Shape[] => [
  both(`M${-w / 2 - 16} -168L${-w / 2 + 26} -214H${w / 2 - 26}L${w / 2 + 16} -168Z`, '#b886e0', '#6b4a96', 2.4), both(box(-w / 2, -170, w, 172, 4), '#5a54a8', '#4a4490', 2.2), fill(box(-w / 2, -14, w, 16, 2), '#4a4490'),
  fill([...Array.from({ length: Math.floor(w / 34) }, (_, i) => oval(-w / 2 + 22 + i * 34, -150 + (i % 3) * 38, 2.2))].join(''), '#8d86cf'),
]

/** A footprint seen from above, going to the right: five bare toes */
export const PRINT: Shape[] = [both('M-11 0Q-12 -6 -4 -5Q6 -8 8 0Q6 7 -4 5Q-12 6 -11 0Z', '#bfe6ff', '#6fb4dc', 1.5), fill([-6, -3, 0, 3, 6].map((y, i) => oval(12 - Math.abs(y) * 0.4, y, 1.9 + (i === 0 ? 0.6 : 0))).join(''), '#9fd4f5')]
