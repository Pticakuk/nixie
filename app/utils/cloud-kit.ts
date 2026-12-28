import type { Item, Shape } from './stage'
import { INK, ROSE } from './desert-kit'
import { along, mix, pulse, shut } from './forest-kit/draw'
import { STAGE, both, box, fill, line, oval } from './stage'

/** What the lessons of the cloud city share (docs/worlds/clouds.md): clouds, birds and sheep */
const G = STAGE.ground

/** At least four bumps of different size and a flat bottom; the middle of the bottom is at 0,0 */
export const cumulus = (w: number, h: number, f = '#fff', edge = '#dfe3f5'): Shape[] => {
  const bumps: [number, number, number][] = [[-0.37, 0.3, 0.26], [-0.17, 0.52, 0.4], [0.07, 0.6, 0.4], [0.27, 0.44, 0.32], [0.41, 0.24, 0.22]]
  const tops = (g: number) => bumps.map(([x, y, r]) => oval(x * w, -y * h, Math.min(r * h, w * 0.2) + g)).join('')
  const base = (g: number) => box(-w / 2 - g, -h * 0.5 - g, w + 2 * g, h * 0.5 + 2 * g, Math.min(h * 0.24, w * 0.2))
  return [fill(tops(2), edge), fill(base(2), edge), fill(tops(0), f), fill(base(0), f)]
}
/** Two eyes, cheeks and a smile in the middle of something soft */
export const face = (y: number, mood: 'calm' | 'happy' | 'asleep' | 'wow' | 'sad' = 'calm', dx = 9, x = 0, s = 1): Shape[] => [
  mood === 'happy' ? shut(y, dx, x) : mood === 'asleep' ? line(`M${x - dx - 4} ${y}q4 5 8 0M${x + dx - 4} ${y}q4 5 8 0`, INK, 2.4) : fill(`${oval(x - dx, y, 2.8 * s, 3.7 * s)}${oval(x + dx, y, 2.8 * s, 3.7 * s)}`, INK),
  ...(mood === 'happy' || mood === 'asleep' ? [] : [fill(`${oval(x - dx + s, y - 1.5 * s, 1.15 * s)}${oval(x + dx + s, y - 1.5 * s, 1.15 * s)}`, '#fff')]),
  fill(`${oval(x - dx - 6, y + 7, 4 * s, 2.7 * s)}${oval(x + dx + 6, y + 7, 4 * s, 2.7 * s)}`, ROSE, 0.6),
  mood === 'wow' ? fill(oval(x, y + 8, 3, 3.8), INK) : line(mood === 'sad' ? `M${x - 4} ${y + 9}q4 -4 8 0` : `M${x - 4} ${y + 6}q4 4 8 0`, INK, 2.2),
]
/** A little puff where somebody lands or a thing changes */
export const puff = (x: number, y: number, t: number, from: number, n = 7, f = '#fff'): Item[] => {
  const k = (t - from) / 0.55
  return k <= 0 || k >= 1 ? [] : Array.from({ length: n }, (_, i) => ({ x: x + (i - (n - 1) / 2) * 11 * (0.4 + k), y: y - Math.sin(k * Math.PI) * (8 + (i * 5) % 14), o: 1 - k, art: [fill(oval(0, 0, 4 + (i % 3) * 1.6), f)] }))
}
/** A clean circle in the air */
export const bubble = (r: number): Shape[] => [fill(oval(0, 0, r), '#cfeaff', 0.32), line(oval(0, 0, r), '#fff', 2.4, 0.95), line(`M${-r * 0.68} ${-r * 0.3}Q${-r * 0.5} ${-r * 0.7} ${-r * 0.12} ${-r * 0.76}`, '#fff', r * 0.1 + 1), line(`M${r * 0.7} ${r * 0.24}Q${r * 0.56} ${r * 0.6} ${r * 0.2} ${r * 0.74}`, '#ffc4dc', r * 0.07 + 1)]
export const PILLOW = (f: string): Shape[] => [both('M-19 -1Q-22 -12 -19 -16Q0 -11 19 -16Q22 -12 19 -1Q0 -5 -19 -1Z', f, '#fff', 2), line('M-9 -9q9 3 18 0', '#fff', 1.8, 0.7)]

/** Who lives there has moved to cloud-tale/animals.ts */
export { GOOSE, PANDA, PELICAN, SHEEP, SPARROW, STORK } from './cloud-tale/animals'

/* ---------- The ground ---------- */

/** The edge of the cloud floor is soft; nothing of it hangs over the gaps */
export const softFloor = (f: string, shade: string) => (i: number): Item[] => [
  ...Array.from({ length: 10 }, (_, j) => ({ x: 12 + j * 32, y: G + 11, art: [fill(oval(0, -5, 19, 8.5 + ((i + j) % 3)), f)] })),
  ...[[38, 25, 1], [134, 34, 0.8], [214, 22, 0.9], [286, 36, 1.1]].map(([x, y, s]) => ({ x: x! + (i % 3) * 14, y: G + y!, s: s!, art: [line('M-26 0q4 -10 14 -7q6 -9 16 -3q10 -3 14 8', shade, 2.6, 0.75)] })),
  { x: 90 + (i % 2) * 120, y: G + 70, s: 1.4, art: [line('M-26 0q4 -10 14 -7q6 -9 16 -3q10 -3 14 8', shade, 2.6, 0.6)] },
]
/** Under every gap there is one more soft cloud */
export const under = (from: number, to: number, f: string, edge: string): Item => ({ x: (from + to) / 2, y: G + 62, art: cumulus(to - from + 40, 40, f, edge) })
/** Rows of clouds far away */
export const banks = (c: number, rows: [speed: number, y: number, s: number, f: string, edge: string][]): Item[] => rows.flatMap(([speed, y, s, f, edge], i) => [
  { art: [fill(`M-460 ${y - 4}H980V${G + 40}H-460Z`, f)] }, ...along(c * speed + i * 70, 118 * s, s, [cumulus(150, 54, f, edge), cumulus(120, 40, f, edge), cumulus(170, 66, f, edge)], y + 4).map(item => ({ ...item, art: item.art!.slice(2) })),
])
export { mix, pulse }

/* ---------- Little ones of the city ---------- */

/** Кумка as the friends' drawing has her, at the same size (feet at 0,0, looking right) */
export const FROG = (o: { body?: string, paws?: boolean, eyes?: 'open' | 'happy' } = {}): Shape[] => {
  const f = o.body ?? '#5fd197'
  return [
    line('M-30 -4H-6M14 -4H34', '#4bbd84', 6), both('M-34 -16C-36 -44 -10 -62 14 -62C40 -62 44 -40 38 -24C33 -8 18 -5 0 -5C-20 -5 -33 -5 -34 -16Z', f, '#4bbd84', 2), fill('M4 -6Q8 -30 30 -27Q40 -24 34 -14Q28 -5 4 -6Z', '#e6f9d8'),
    fill(oval(-18, -18, 16, 13), '#4bbd84', 0.7), fill(`${oval(10, -62, 13)}${oval(33, -60, 12)}`, f),
    ...(o.eyes === 'happy' ? [line('M4 -61q6 -9 12 0M28 -59q5 -8 10 0', INK, 3)] : [fill(`${oval(11, -63, 8.5)}${oval(34, -61, 7.5)}`, '#fff'), fill(`${oval(14, -63, 4.4)}${oval(36.5, -61, 4)}`, INK)]),
    fill(oval(4, -41, 5), ROSE, 0.7), ...(o.paws ? [fill(`${oval(18, -40, 8, 6)}${oval(32, -40, 7, 6)}`, f), line('M14 -42h8M28 -42h7', '#4bbd84', 1.6)] : [line('M14 -41q11 9 23 -1', INK, 3)]),
  ]
}

/** Five points; the middle at 0,0 */
export const starPath = (r: number) => `M${Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2 - Math.PI / 2
  const k = i % 2 ? r * 0.45 : r
  return `${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`
}).join('L')}Z`
/** A little card with three golden stars on a stick: the sparrows' marks */
export const MARKS: Shape[] = [line('M0 0V-14', '#b98455', 2.4), both(box(-17, -27, 34, 14, 3), '#fff', '#d9c8e6', 1.4), fill(['-10', '0', '10'].map(x => starPath(4.6).replace(/(-?\d+\.\d) (-?\d+\.\d)/g, (_, a, b) => `${(+a + +x).toFixed(1)} ${(+b - 20).toFixed(1)}`)).join(''), '#ffc83d')]
