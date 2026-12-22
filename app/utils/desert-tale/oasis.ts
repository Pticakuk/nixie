import type { Item, Shape } from '../stage'
import { BARK_LINES } from './bark'
import { SAND, dunes } from '../desert-kit'
import { blade, drop, mix } from '../forest-kit/draw'
import { STAGE, both, box, fill, line, oval, ramp } from '../stage'
import { blend } from './friends'

/**
 * The desert tale: the oasis, thick and green or dried up. The same place and the same shot at the beginning and at the end.
 * `green` 1–0: it dries from the edges towards the pond, and comes back from the pond as a wave.
 */
const G = STAGE.ground
type Point = [number, number]
export const POND = { x: 256, y: 27, rx: 112, ry: 15 }
/** The palm with bananas */
export const PALM_X = 58
export const PALM_H = 122
export const DAY_SKY = ['#4fb6e8', '#a9e2ef', '#f3f7d2']
export const HOT_SKY = ['#e59a4f', '#f5c27c', '#fbe0a6']

/** How alive the place at `x` is */
export const near = (x: number, green: number) => ramp(820 * green ** 1.8 - Math.abs(x - POND.x), 0, 90)

/** Another sky over the sky of the room */
export function skyOver(colours: string[], o: number): Item[] {
  if (o < 0.01) return []
  const n = 26
  const at = (k: number) => {
    const v = k * (colours.length - 1)
    const i = Math.min(colours.length - 2, Math.floor(v))
    return blend(colours[i]!, colours[i + 1]!, v - i)
  }
  const step = (G + 40) / n
  return [{ o, art: Array.from({ length: n }, (_, i) => fill(box(-1000, i ? -40 + i * step : -900, 2500, i ? step + 1 : 860 + step + 1), at(i / (n - 1)))) }]
}
/** Dunes under that sky */
export const hills = (o: number, k: number): Item[] => (o < 0.01 ? [] : dunes(0, blend('#e8b98a', '#eadcae', k), blend('#e9bd84', '#d3da94', k), blend('#efc887', '#a9d683', k)).map(item => ({ ...item, o })))

/* ---------- Palms ---------- */

const FRONDS = [[-66, 8], [-58, -26], [-30, -48], [8, -54], [42, -40], [64, -14], [60, 18]] as const
const BEHIND = [[-46, 26], [-44, -8], [-12, -58], [28, -56], [56, -28], [44, 30]] as const
const BANANA_D = (x: number, y: number, s: number) => `M${x} ${y}q${9 * s} ${3 * s} ${8 * s} ${15 * s}q${-1 * s} ${3 * s} ${-3 * s} ${1 * s}q${-1 * s} ${-9 * s} ${-8 * s} ${-13 * s}Z`
/** The bunch on the palm; it hangs from 0,0 */
const bunch = (x: number, y: number, k: number): Shape[] => [
  line(`M${x - 6} ${y - 8}Q${x} ${y - 4} ${x} ${y + 24 * k}`, '#7f9a4a', 3),
  ...[[2, 13], [-9, 12], [5, 5], [-3, 5], [-11, 3], [3, -3], [-6, -4]].map(([a, b], i) => both(BANANA_D(x + a! * k, y + b! * k, k * (i < 2 ? 0.86 : 1)), '#ffd84f', '#d19a2c', 1.5)),
]
/** `life` 1 — green, 0 — dry and hanging. The foot at 0,0 */
export function palm(h: number, life: number, sway = 0, s = 1, fruit: 'bananas' | 'dates' = 'dates'): Shape[] {
  const lean = 12 * s
  const leaf = (i: number, dark = 0) => blend(i % 2 ? '#d3ad68' : '#c39a58', dark ? (i % 2 ? '#4da35c' : '#3f9354') : (i % 2 ? '#86d063' : '#57b862'), life)
  const frond = ([x, y]: readonly [number, number], i: number, dark = 0) => {
    const tip = { x: mix(x * 0.62, x, life) + sway, y: mix(26 + Math.abs(x) * 0.42 - y * 0.2, y + Math.abs(x) * 0.24, life) }
    const bend = { x: mix(x * 0.72, x * 0.55, life), y: mix(-16, (y - 30) * 0.8, life) }
    return blade([lean, -h], [lean + bend.x * s, -h + bend.y * s], [lean + tip.x * s, -h + tip.y * s], mix(5, 10, life) * s, leaf(i, dark), blend('#a37a3e', dark ? '#34804a' : '#3f9354', life))
  }
  const ripe = ramp(life, 0.6, 1)
  return [
    ...(life > 0.3 ? BEHIND.flatMap((p, i) => frond(p, i, 1)) : []),
    ...BARK_LINES(h, lean, 8 * s),
    ...(ripe > 0.05 ? (fruit === 'bananas' ? bunch(lean + 15 * s, -h + 14 * s, ripe) : [fill([[-7, 0], [0, -2], [7, 0], [-4, 6], [4, 6], [-8, 8], [8, 8], [0, 12]].map(([a, b]) => oval(lean - 14 * s + a! * s, -h + 16 * s + b! * s, 4 * s * ripe, 4.6 * s * ripe)).join(''), '#b8652f')]) : []),
    ...FRONDS.flatMap((p, i) => frond(p, i)),
  ]
}
/** The palm of the spider stands before everybody, so near that it is the biggest thing here. Its top, and where she hangs under its leaf */
export const NEAR_PALM = { x: 452, y: 60, h: 190, s: 1.55 }
export const UNDER_LEAF = { x: 386, y: -70, leaf: -128 }
/** How far the end of that leaf goes aside when the palm sways */
export const leafShift = (sway: number) => -sway * 0.6 * NEAR_PALM.s
/** A leaf cut into feathers, along a curve from `a` to `b` */
function feather(a: Point, c: Point, b: Point, w: number, f: string, edge: string): Shape[] {
  const n = 9
  const at = (k: number, side: number): string => {
    const q = Math.min(1, k)
    const dx = 2 * (1 - q) * (c[0] - a[0]) + 2 * q * (b[0] - c[0])
    const dy = 2 * (1 - q) * (c[1] - a[1]) + 2 * q * (b[1] - c[1])
    const long = Math.hypot(dx, dy) || 1
    return `${((1 - q) ** 2 * a[0] + 2 * q * (1 - q) * c[0] + q * q * b[0] - (dy / long) * side).toFixed(1)} ${((1 - q) ** 2 * a[1] + 2 * q * (1 - q) * c[1] + q * q * b[1] + (dx / long) * side).toFixed(1)}`
  }
  const wide = (k: number) => w * Math.sin(Math.min(1, k * 0.9 + 0.1) * Math.PI) ** 0.55
  const side = (k: 1 | -1) => Array.from({ length: n }, (_, i) => [`L${at((i + 1.05) / (n + 1), k * wide((i + 0.6) / n))}`, `L${at((i + 1) / (n + 1), k * wide((i + 0.6) / n) * 0.5)}`])
  return [both(`M${a[0]} ${a[1]}${side(1).flat().join('')}L${b[0]} ${b[1]}${side(-1).reverse().flatMap(([tooth, notch]) => [notch, tooth]).join('')}Z`, f, edge, 2), line(`M${a[0]} ${a[1]}Q${c[0]} ${c[1]} ${b[0]} ${b[1]}`, edge, 2.4, 0.7)]
}
export function nearPalm(life: number, sway = 0): Item {
  const { x, y, h, s } = NEAR_PALM
  const top: Point = [-12 * s, -h]
  const leaf = ([dx, dy]: readonly [number, number], i: number, dark: boolean): Shape[] => {
    const tip: Point = [top[0] - (mix(dx * 0.62, dx, life) + sway * 0.6) * s, top[1] + mix(26 + Math.abs(dx) * 0.42 - dy * 0.2, dy + Math.abs(dx) * 0.24, life) * s]
    const bend: Point = [top[0] - mix(dx * 0.72, dx * 0.55, life) * s, top[1] + mix(-16, (dy - 30) * 0.8, life) * s]
    return feather(top, bend, tip, mix(8, 14, life) * s * 0.8, blend(i % 2 ? '#c99f5a' : '#b98d4d', dark ? (i % 2 ? '#3f9354' : '#34804a') : (i % 2 ? '#6fc456' : '#4cb05a'), life), blend('#8f6a35', dark ? '#28683c' : '#2f8048', life))
  }
  return { x, y: G + y, art: [...(life > 0.3 ? BEHIND.flatMap((p, i) => leaf(p, i, true)) : []), ...BARK_LINES(h, -12 * s, 8 * s), ...FRONDS.flatMap((p, i) => leaf(p, i, false))] }
}
/** One banana in a paw; `eaten` 0–1, the peel hangs open */
export const BANANA = (eaten: number): Shape[] => [
  ...(eaten < 0.96 ? [both(`M-5 0Q-7 ${-6 - 14 * (1 - eaten)} ${-2 * (1 - eaten)} ${-8 - 18 * (1 - eaten)}Q6 ${-6 - 14 * (1 - eaten)} 5 0Z`, '#fff3c0', '#dcb35e', 1.5)] : []), ...PEEL,
]
/** The same banana before it is opened */
export const BANANA_WHOLE: Shape[] = [both('M-3 13Q-9 -2 0 -19Q3 -22 5 -18Q1 -4 6 11Q2 17 -3 13Z', '#ffd84f', '#d19a2c', 1.6), line('M2 -19v-4', '#7f9a4a', 3)]
/** The empty peel: three soft flaps, the stem down */
export const PEEL: Shape[] = [both('M-5 -2Q-13 -1 -13 10Q-8 7 -4 7ZM5 -2Q13 -1 13 10Q8 7 4 7Z', '#ffd84f', '#d19a2c', 1.6), both('M-6 -3Q0 -6 6 -3L4 13Q0 17 -4 13Z', '#ffe27a', '#d19a2c', 1.6)]

/* ---------- The pond ---------- */

/** The dish of the pond; `water` 0–1 */
export function lake(water: number, w: number): Item[] {
  const k = Math.max(0, water)
  const lily = (x: number, y: number) => [both(`M${x} ${y}m-13 0a13 4.500 0 1 0 26 0a13 4.500 0 1 0 -26 0`, '#5fbd62', '#3f9354', 1.4), fill(`${oval(x - 4, y - 3, 4, 3)}${oval(x + 4, y - 3, 4, 3)}${oval(x, y - 6, 3.6, 4)}`, '#ff9fc0'), fill(oval(x, y - 3, 2.2), '#fff3c4')]
  return [{ x: POND.x, y: G + POND.y, art: [
    both(oval(0, 0, POND.rx, POND.ry), '#e0b472', '#c4924f', 2), line('M-84 2l16 4l12 -7l18 6M-30 9l14 -6l12 6l20 -4M-12 -8l16 4l14 -4l22 6M36 9l14 -5l16 4M62 -4l12 5l18 -5', '#b98443', 2.2, 0.9 * (1 - k)),
    ...(k > 0.02 ? [fill(oval(0, 0, POND.rx * k, POND.ry * k), '#43b7df'), fill(oval(-6 * k, -3 * k, POND.rx * 0.84 * k, POND.ry * 0.6 * k), '#7fd9f0'), line(`M${-74 * k} ${4 + Math.sin(w * 2)}q8 -4 16 0t16 0M${22 * k} ${8 * k + Math.sin(w * 2 + 2)}q8 -4 16 0t16 0M${-20 * k} ${-6 * k}q7 -3 14 0t14 0`, '#e6fbff', 2, k)] : []),
  ] }, ...(k > 0.9 ? [{ x: POND.x, y: G + POND.y, o: (k - 0.9) * 10, art: [...lily(-64, 8 + Math.sin(w * 1.6) * 0.8), ...lily(16, 11 + Math.sin(w * 1.6 + 2) * 0.8)] }] : [])]
}
/** The water in front of somebody who sits in it */
export const wading = (x: number, y: number, t: number, o: number, w = 26): Item => ({ x, y: G + y, o, art: [fill(oval(0, 0, w, 7), '#7fd9f0'), line(`M${-w + 3} -2Q${-w * 0.5} ${3 + Math.sin(t * 4) * 1.5} 0 2T${w - 3} -2`, '#e6fbff', 2.2), line(oval(0, 0, w + Math.sin(t * 3 + x) * 2, 7), '#c9f2fb', 1.6)] })

/* ---------- Leaves, grass, flowers ---------- */

const row = (n: number, from: number, step: number) => Array.from({ length: n }, (_, i) => ({ i, x: from + i * step + ((i * 13) % 7) * 3 }))
const FAR = row(25, -250, 42)
const NEAR_BUSHES = row(17, -230, 60)
/** Dry twigs stay where the bushes were */
const TWIGS = [-60, 10, 122, 180, 316, 364, 470, 540].map(x => ({ x }))
const inPond = (x: number, y: number) => ((x - POND.x) / (POND.rx + 14)) ** 2 + ((y - POND.y) / (POND.ry + 5)) ** 2 < 1
const GRASS = row(58, -230, 17).map(({ i, x }) => ({ x, y: 4 + ((i * 29) % 11) * 4.6, s: 0.7 + ((i * 7) % 5) * 0.12 })).filter(({ x, y }) => !inPond(x, y))
const FLOWERS = row(40, -224, 24).map(({ i, x }) => ({ x, y: 7 + ((i * 17) % 9) * 5, f: i % 3 })).filter(({ x, y }) => !inPond(x, y))
const PETALS = ['#ff8fb6', '#ffd23f', '#a99be8']

/** One path of many small things; every one is as big as its place is alive (or dry) */
const each = <T extends { x: number }>(list: T[], size: (x: number) => number, draw: (thing: T, k: number) => string) => list.map((thing) => {
  const k = size(thing.x)
  return k < 0.05 ? '' : draw(thing, k)
}).join('')
const petals = (x: number, y: number, r: number, far: number) => [0, 1, 2, 3, 4].map(j => oval(x + Math.cos(j * 1.257) * far, y + Math.sin(j * 1.257) * far, r)).join('')

/** The bushes of the place, behind everybody */
export function thicket(green: number): Item[] {
  if (green < 0.01) return []
  const alive = (x: number) => near(x, green)
  const lumps = (list: typeof FAR, y: number, base: number, grow: number, dx = 0) => each(list, alive, ({ i, x }, k) => {
    const r = (base + ((i * 7) % 5) * 4) * k
    return oval(x + dx, y - r * 0.55, r * 1.15 + grow, r + grow)
  })
  return [{ y: G, art: [
    fill(lumps(FAR, -8, 26, 2), '#7cc07c'), fill(lumps(FAR, -8, 26, 0), '#9bd694'),
    fill(lumps(NEAR_BUSHES, -1, 17, 2), '#3f9354'), fill(lumps(NEAR_BUSHES, -1, 17, 0), '#62bb63'), fill(lumps(NEAR_BUSHES, -9, 7, 0, -6), '#8ed477'),
    ...PETALS.map((f, j) => fill(each(NEAR_BUSHES.filter(({ i }) => i % 3 === j), alive, ({ i, x }, k) => [[-9, -13], [8, -20], [13, -7]].map(([a, b]) => oval(x + a! + (i % 2) * 3, b! * k - 2, 3.2 * k)).join('')), f)),
  ] }]
}
/** The green ground runs over the sand */
export function meadow(green: number): Item[] {
  if (green < 0.01) return []
  const w = 820 * green ** 1.8
  const r = Math.min(150, w * 0.5)
  const shade = [[88, 14, 78, 13], [420, 14, 66, 12], [-80, 20, 90, 14], [590, 20, 90, 14]].map(([x, y, a, b]) => ({ x: x!, y: y!, a: a!, b: b! }))
  return [{ art: [
    fill(box(POND.x - w, G - 3, 2 * w, Math.min(900, w * 1.1), r), '#9bd66b'), line(`M${POND.x - w + r} ${G - 1}H${POND.x + w - r}`, '#c6ee98', w > r + 10 ? 5 : 0.01),
    fill(each(shade, x => near(x, green), ({ x, y, a, b }, k) => oval(x, G + y, a * k, b * k)), '#6db45a', 0.55),
  ] }]
}
/** Dry twigs, yellow or green grass, flowers. On the ground, behind the friends */
export function plants(green: number): Item[] {
  const alive = (x: number) => near(x, green)
  const dry = (x: number) => 1 - near(x, green)
  const grass = (size: (x: number) => number, tall: number) => each(GRASS, size, ({ x, y, s }, life) => {
    const k = s * life
    const h = k * tall
    return `M${(x - 5 * k).toFixed(1)} ${y}q${-k} ${-9 * h} ${-6 * k} ${-12 * h}M${x} ${y}v${-16 * h}M${(x + 5 * k).toFixed(1)} ${y}q${k} ${-9 * h} ${6 * k} ${-12 * h}`
  })
  return [{ y: G, art: [
    line(each(TWIGS, dry, ({ x }, k) => `M${x} 2l${-9 * k} ${-24 * k}M${x - 4 * k} ${-9 * k}l${-12 * k} ${-6 * k}M${x} 2l${3 * k} ${-31 * k}M${x + 2 * k} ${-15 * k}l${9 * k} ${-11 * k}M${x} 2l${14 * k} ${-17 * k}`), '#a37a4a', 2.6),
    line(grass(dry, 0.72), '#c99f4e', 2.4), line(grass(alive, 1.05), '#4fa657', 2.8),
    line(each(FLOWERS, alive, ({ x, y }, k) => `M${x} ${y}v${-11 * k}`), '#4fa657', 2.2),
    ...PETALS.map((f, j) => fill(each(FLOWERS.filter(p => p.f === j), alive, ({ x, y }, k) => petals(x, y - 13 * k, 3.5 * k, 4.6 * k)), f)),
    fill(each(FLOWERS, alive, ({ x, y }, k) => oval(x, y - 13 * k, 2.3 * k)), '#fff6d0'),
  ] }]
}
/** Broad leaves in the two lower corners, before everybody: they frame the picture */
export const corners = (green: number, sway: number): Item[] => [[22, 58, 1], [462, 58, -1]].map(([x, y, side]): Item => {
  const k = near(x!, green)
  return { x: x!, y: G + y!, s: 0.5 + 0.5 * k, art: [[-20, -30], [-4, -44], [16, -40], [30, -24]].flatMap(([a, b], i) => blade([0, 0], [a! * side! * 0.4, b! * 0.9], [(a! * (1 + (1 - k) * 0.3) + sway * (i % 2 ? 1 : -1)) * side!, b! * mix(0.4, 1, k)], mix(3, 8, k), blend('#cfa660', i % 2 ? '#7fce66' : '#55b45f', k), blend('#a37a3e', '#3a8a4c', k))) }
})
/** Reeds at both ends of the pond */
export const reeds = (green: number, sway: number): Item[] => [[140, 26], [372, 18]].map(([x, y]): Item => {
  const k = near(x!, green)
  const f = blend('#c99f4e', '#4fa657', k)
  const tip = (a: number, h: number) => `M${a} 0Q${a + sway * 0.4} ${-h * 0.6} ${a + sway + (1 - k) * 12} ${-h * mix(0.6, 1, k)}`
  return { x: x!, y: G + y!, art: [line(tip(-7, 26) + tip(0, 38) + tip(7, 30), f, 2.8), ...(k > 0.3 ? [line(`M${sway} -38v-9M${7 + sway} -30v-8`, '#9a6238', 5.5, k)] : [])] }
})

/* ---------- The weather ---------- */

/** Warm rain under the cloud: from its bottom to the ground */
export function rain(x: number, bottom: number, t: number, o: number, wide = 104, n = 24): Item[] {
  if (o < 0.02) return []
  const deep = G + 34 - bottom
  return Array.from({ length: n }, (_, i): Item => {
    const k = ((t * 1.25 + i * 0.377) % 1)
    return { x: x + ((i * 61) % 100 / 100 - 0.5) * wide - k * 6, y: bottom + k * (deep - (i % 4) * 8), o: o * Math.min(1, k * 6, (1 - k) * 8), art: [drop(0, 0, 3.1, '#5bbbe8')] }
  })
}
/** The rain begins at `from` with a few drops and grows; it leaves the whole width of the cloud and spreads over the oasis */
export function shower(x: number, top: number, t: number, from: number, o: number, wide = 136, n = 72): Item[] {
  if (t < from || o < 0.02) return []
  const speed = 1.15
  return Array.from({ length: n }, (_, i): Item[] => {
    const k = (t * speed + i * 0.377) % 1
    // this drop has left the cloud before the rain began, or it is not its turn yet
    if (t - k / speed < from + (i / n) * 1.8) return []
    const side = ((i * 61) % 100) / 100 - 0.5
    const deep = G + 30 - (i % 5) * 8 - top
    const at = x + side * wide * (1 + k * 1.15) - k * 5
    return k < 0.93
      ? [{ x: at, y: top + (k / 0.93) * deep, o: o * Math.min(1, k * 8), art: [drop(0, 0, 3.1, '#5bbbe8')] }]
      : [{ x: at, y: top + deep, o: o * (1 - k) * 14, art: [line('M-4 -1q-2 -5 -6 -6M4 -1q2 -5 6 -6M0 -3v-6', '#7fcbe8', 1.8)] }]
  }).flat()
}
/** Gusts from the left: long curls that run over the picture */
export function gust(t: number, from: number, y0: number, n = 5): Item[] {
  return Array.from({ length: n }, (_, i): Item[] => {
    const k = (t - from - i * 0.13) / 1.15
    if (k <= 0 || k >= 1) return []
    return [{ x: -120 + k * 660, y: y0 + i * 27 + Math.sin(i * 2) * 8, o: Math.sin(k * Math.PI) * 0.95, art: [line(`M-90 0Q-40 -12 10 0T96 -4Q112 -10 106 -20Q98 -28 90 -20Q88 -14 95 -13`, '#fff', 4)] }]
  }).flat()
}
/** The air trembles over the hot sand */
export const haze = (t: number, o: number): Item[] => (o < 0.02 ? [] : [0, 1, 2].map((i): Item => ({ x: 60 + i * 150 + Math.sin(t + i) * 8, y: G - 34 - i * 9, o: o * 0.55, art: [line(`M-40 0q10 ${-5 + Math.sin(t * 3 + i) * 3} 20 0t20 0t20 0t20 0`, '#fff6dc', 3)] })))
/** A ball of dry grass rolls by */
export const TUMBLEWEED: Shape[] = [line(`${oval(0, -14, 14)}${oval(-2, -13, 9, 12)}${oval(3, -15, 11, 7)}M-12 -20Q2 -10 11 -4M-9 -4Q-2 -16 10 -23M-14 -13Q0 -18 13 -12`, '#b98d4f', 2)]
/** The rainbow grows from the left; `k` 0–1 */
export function rainbow(k: number, o = 1): Item[] {
  if (k < 0.01 || o < 0.01) return []
  const a = Math.PI * (1 - Math.min(0.999, k))
  return [{ x: 240, y: G + 14, o: o * 0.85, art: ['#ff7b7b', '#ffab5e', '#ffe066', '#86d86f', '#62c7ee', '#6f8fe8', '#b68be6'].map((f, i) => {
    const r = 202 - i * 8.5
    return line(`M${-r} 0A${r} ${r} 0 0 1 ${(Math.cos(a) * r).toFixed(1)} ${(-Math.sin(a) * r).toFixed(1)}`, f, 9)
  }) }]
}
export { SAND }
