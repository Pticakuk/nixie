import type { Obstacle, Room } from './run'
import type { Item, Key, Shape, Track } from './stage'
import { GOLD, GRASS, INK, RIPPLES, ROSE, STONES, along, ding } from './desert-kit'
import { DUNG, SCARAB } from './desert-dawn'
import { DOMES, NEAR_JARS, near } from './desert-tale/near'
import { GOAT } from './desert-canyon'
import { snail } from './forest-night'
import { mix, pulse } from './forest-kit/draw'
import { FOLLOW, SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/** Desert, lesson 6 (docs/worlds/desert-tale.md): the bazaar of the old town at sunset */
const G = STAGE.ground
const END = WAIT + SLOT
const REST = FOLLOW + SLOT
const SKY = '#bfe3ff'
const CLAY = { main: '#eab07a', edge: '#c07f52', light: '#f8cf9c', shade: '#d2925f' }
const DARK = '#6a4a78'
const CLOTH = ['#e0655f', '#4f9fe0', '#8a6fd1']

/** A clay wall with a flat roof; its foot is at 0,0 */
const wall = (w: number, h: number, c = CLAY): Shape[] => [
  both(`M${-w / 2} 4V${-h}h10v-7h12v7H${w / 2 - 22}v-7h12v7h10V4Z`, c.main, c.edge, 2.4), line(`M${-w / 2 + 6} ${-h + 10}H${w / 2 - 6}`, c.light, 4, 0.8),
  line(`M${-w / 2 + 14} ${-h * 0.45}h14m-6 7h14M${w / 2 - 34} ${-h * 0.25}h16m-9 7h13`, c.shade, 2.4, 0.8),
]
/** A window with a light in it */
const lamp = (x: number, y: number, on = true): Shape[] => [both(`M${x - 8} ${y + 12}V${y - 4}Q${x} ${y - 15} ${x + 8} ${y - 4}V${y + 12}Z`, on ? '#ffe28a' : DARK, CLAY.edge, 2), line(`M${x} ${y - 9}V${y + 12}M${x - 8} ${y + 2}h16`, CLAY.edge, 1.6)]
/** A striped awning: its upper edge is at y, `sag` — how much somebody presses on it */
const awning = (w: number, f: string, sag = 0): Shape[] => {
  const n = 6
  const y = (k: number) => Math.sin(k * Math.PI) * sag
  return Array.from({ length: n }, (_, i) => {
    const a = i / n
    const b = (i + 1) / n
    const x = (k: number, out: number) => (k - 0.5) * (w + out)
    return both(`M${x(a, 0)} ${y(a)}L${x(b, 0)} ${y(b)}L${x(b, 8)} ${y(b) + 15}Q${x((a + b) / 2, 8)} ${y(a) + 23} ${x(a, 8)} ${y(a) + 15}Z`, i % 2 ? '#fff6e6' : f, '#a4594f', 1.2)
  })
}

/* ---------- 1. Three awnings ---------- */

const CLOTHS = [{ x: 128, y: -34 }, { x: 200, y: -56 }, { x: 278, y: -78 }]
const LANDED = [0.75, 1.15, 1.55]
const LATER = [1.05, 1.45, 1.88]
const springs: Track = [[0, WAIT], [0.42, 86], [LANDED[0]!, 128, -34, { hop: 26 }], [LANDED[1]!, 200, -56, { hop: 32 }], [LANDED[2]!, 264, -78, { hop: 38 }], [2.1, 330, 0, { hop: 34 }], [2.95, END]]
const springs2: Track = [[0, FOLLOW], [0.7, 84], [LATER[0]!, 128, -34, { hop: 24 }], [LATER[1]!, 200, -56, { hop: 30 }], [LATER[2]!, 262, -78, { hop: 30 }], [2.45, REST - 6, 0, { hop: 24 }], [2.95, REST]]
const CAT: Shape[] = [
  fill('M-20 0Q-26 -20 -4 -22Q20 -22 21 -4Q18 2 0 2Q-14 2 -20 0Z', '#f2a35c'), line('M-8 -20q2 5 0 9M1 -21q2 5 0 9M10 -19q2 5 0 8', '#cf7a35', 2.6), line('M19 -3Q4 6 -12 0', '#cf7a35', 6),
  fill('M-28 -14L-26 -25L-18 -18ZM-8 -14L-9 -25L-17 -18Z', '#f2a35c'), fill(oval(-18, -10, 11, 9), '#f2a35c'), line('M-25 -10q3 3 6 0M-16 -10q3 3 6 0', INK, 1.8), fill(oval(-18, -6, 2, 1.5), '#a9454f'),
]

/* ---------- 2. The flying carpet ---------- */

const rug: Track = [[0, 148, -3], [0.95, 148, -3], [1.4, 172, -62], [1.95, 246, -62], [2.25, 262, -22], [2.95, 262, -30]]
/** The shy carpet, with little teeth along its edges; `k` — how much of it has unrolled */
export const RUG = (t: number, w: number, k: number): Shape[] => {
  const wave = k < 1 ? 0 : 3.4 * ramp(t, 0.9, 1.2) + 1
  const n = 16
  const x = (i: number) => -54 + (108 * k * i) / n
  const y = (i: number) => Math.sin(w * 2.4 + t * 9 - i * 0.55) * wave
  // a cloth seen a little from above: the far edge is higher and to the right
  const edge = (dx: number, dy: number) => Array.from({ length: n + 1 }, (_, i) => `${(x(i) + dx).toFixed(1)} ${(y(i) + dy).toFixed(1)}`)
  const cloth = (a: number) => `M${edge(-8 + a, 6 - a).join('L')}L${edge(8 - a, -9 + a).reverse().join('L')}Z`
  const r = 12 * (1 - k) ** 0.5
  const flick = Math.sin(w * 5 + t * 20) * 6
  return [
    line(`M${edge(-8, 8).join('L')}`, '#2c8f88', 4), both(cloth(0), '#f39a55', '#2c8f88', 2.2), line(cloth(3.5), GOLD, 1.8),
    ...Array.from({ length: n }, (_, i) => fill(oval(x(i + 0.5), (y(i) + y(i + 1)) / 2 - 1.5, 2.6, 1.9), i % 2 ? '#fff1d0' : '#3fb0a8')),
    ...(r > 1 ? [both(oval(-54 + 108 * k + 4, 6 - r - 2, r + 2), '#f39a55', '#2c8f88', 3), line(`M${-54 + 108 * k + 4 - r * 0.5} ${4 - r}a${r * 0.5} ${r * 0.5} 0 1 1 ${r * 0.6} ${r * 0.5}`, GOLD, 2.2)] : []),
    // little teeth along the short edges
    line(`M-62 ${y(0) - 4}l-7 ${1 + flick * 0.4}l6 4l-7 ${2 + flick * 0.3}l6 4l-7 ${1 + flick * 0.2}`, '#2c8f88', 2.6),
    ...(k < 1 ? [] : [line(`M60 ${y(n) - 8}l7 2l-5 4l7 2l-6 4l6 3`, '#2c8f88', 2.6)]),
  ]
}
const onRug = (dx: number) => (t: number) => {
  const p = poseAt(rug, t)
  return { x: p.x + dx, y: p.y - 7, moving: false }
}

/* ---------- 3. The scarab family ---------- */

const KIDS = [{ x: 188, s: 0.5 }, { x: 218, s: 0.46 }, { x: 278, s: 0.46 }, { x: 306, s: 0.42 }, { x: 330, s: 0.34 }]
const stroll = (t: number) => -22 * t
const over: Track = [[0, WAIT], [0.35, 62], [0.82, 146, 0, { hop: 52 }], [0.95, 148], [1.35, 222, 0, { hop: 40 }], [1.45, 224], [1.9, 336, 0, { hop: 44 }], [2.35, 340], [2.95, END]]
const over2: Track = [[0, FOLLOW], [0.7, 48], [1.2, 138, 0, { hop: 48 }], [1.35, 139], [1.8, 212, 0, { hop: 36 }], [1.92, 214], [2.45, 300, 0, { hop: 40 }], [2.95, REST]]

/* ---------- 4. The jar on legs ---------- */

const jar: Track = [[0, 116, -74], [0.5, 116, -74], [0.72, 116, -8], [0.85, 116, -8], [1.25, 166, -8], [1.65, 166, -8], [2.1, 224, -8], [2.2, 224, -8], [2.42, 224, -84], [2.95, 224, -84]]
const inJar = (dx: number, t: number) => {
  const p = poseAt(jar, t)
  return { x: p.x + dx, y: 0, moving: p.moving }
}
const JAR = (peek: boolean): Shape[] => [
  line('M-46 -52Q-64 -50 -58 -32Q-54 -22 -44 -24M46 -52Q64 -50 58 -32Q54 -22 44 -24', '#a8573c', 6), both('M-40 0Q-58 -40 -38 -68Q0 -82 38 -68Q58 -40 40 0Z', '#d9794f', '#a8573c', 2.6), line('M-49 -44Q0 -34 49 -44M-49 -22Q0 -12 49 -22', '#f6c27d', 4),
  line('M-42 -31l9 -6l9 7l9 -6l9 7l9 -6l9 7l9 -6l9 7l9 -6', SKY, 3), ...(peek ? [fill(`${oval(-9, -55, 7, 6)}${oval(9, -55, 7, 6)}`, '#4a2a3a'), fill(`${oval(-9, -55, 4)}${oval(9, -55, 4)}`, '#fff'), fill(`${oval(-8, -55, 2)}${oval(10, -55, 2)}`, INK)] : []),
]
const GUARD = (look: number, lids: number): Shape[] => [
  both(box(-42, -34, 84, 36, 4), CLAY.shade, CLAY.edge, 2.4), line('M-32 -22H32M-32 -12H32', CLAY.light, 3, 0.8),
  both('M-28 -34Q-34 -74 -18 -84H18Q34 -74 28 -34Z', '#8d86b8', '#5f5890', 2.6), line('M-10 -36v-16M10 -36v-16', '#5f5890', 2.6), both('M-30 -98L-32 -130L-10 -116H10L32 -130L30 -98Z', '#8d86b8', '#5f5890', 2.6), both(oval(0, -98, 31, 23), '#8d86b8', '#5f5890', 2.6),
  fill(`${oval(-12, -101, 9, 8)}${oval(12, -101, 9, 8)}`, '#ffe28a'), fill(`${oval(-12 + look * 5, -101, 3, 6)}${oval(12 + look * 5, -101, 3, 6)}`, INK),
  ...(lids > 0.05 ? [fill(`${box(-22, -110, 20, 18 * lids, 6)}${box(2, -110, 20, 18 * lids, 6)}`, '#7a73a8')] : []), fill(oval(0, -91, 3, 2.2), INK), line('M-6 -86q3 4 6 0q3 4 6 0', INK, 2), line('M-24 -78Q0 -66 24 -78', GOLD, 5),
]

/* ---------- 5. The door with the great lock ---------- */

const HINGE = 222
const leaf = (t: number) => Math.cos((ramp(t, 1.4, 2.15) * 128 * Math.PI) / 180) * 78
const keeper: Track = t => (t < 1.3
  ? poseAt([[0, FOLLOW], [0.4, 122], [0.68, 180, -30, { hop: 16 }], [0.7, 180, -30, { o: 0 }], [1.28, 180, -30, { o: 0 }], [1.3, HINGE - 39, -56]], t)
  : t < 2.2 ? { x: HINGE - leaf(t) / 2, y: -56, moving: false } : poseAt([[2.2, HINGE - leaf(2.2) / 2, -56], [2.6, REST - 4, 0, { hop: 14 }], [2.95, REST]], t))
const guest: Track = [[0, WAIT], [0.35, 92], [1.6, 92], [1.98, 180], [2, 182, 0, { o: 0 }], [2.18, 276, -30, { o: 0 }], [2.2, 276, -30], [2.5, 334, 0, { hop: 22 }], [2.95, END]]

/* ---------- 7. The carpet down the stairs ---------- */

const TOP = { x: 148, y: -72 }
const FOOT = { x: 292, y: 0 }
const SLOPE = (Math.atan2(FOOT.y - TOP.y, FOOT.x - TOP.x) * 180) / Math.PI
const ride: Track = [[0, WAIT], [0.3, 70], [0.5, 94, -24, { hop: 12 }], [0.7, 114, -48, { hop: 12 }], [0.9, 136, -72, { hop: 12 }], [1.35, 146, -74], [1.45, 160, -68, { r: SLOPE }], [2, 284, -6, { r: SLOPE }], [2.12, 304, 0, { r: 0 }], [2.95, END]]
const ride2: Track = [[0, FOLLOW], [0.5, 66], [0.72, 92, -24, { hop: 12 }], [0.94, 112, -48, { hop: 12 }], [1.16, 130, -72, { hop: 12 }], [1.55, 144, -74], [1.66, 160, -68, { r: SLOPE }], [2.25, 280, -8, { r: SLOPE }], [2.4, 296, 0, { r: 0 }], [2.95, REST]]
const stairs = (): Shape[] => {
  const n = 6
  const down = Array.from({ length: n }, (_, i) => `H${TOP.x + ((FOOT.x - TOP.x) * (i + 1)) / n}V${G + TOP.y * (1 - (i + 1) / n)}`).join('')
  return [both(`M82 ${G + 3}V${G - 24}H104V${G - 48}H124V${G - 72}H${TOP.x - 12}${down}V${G + 3}Z`, CLAY.main, CLAY.edge, 2.6), line(`M90 ${G - 10}h20m-8 -22h22m-6 -22h26`, CLAY.shade, 2.6)]
}
/** Their whole way is woven into it: the night forest, the cactuses, the palm */
const ROAD: { k: number, art: Shape[] }[] = [
  { k: 0.16, art: [fill('M-9 6L0 -10L9 6Z', '#3f9960'), line('M0 6V10', '#7a4d35', 3)] },
  { k: 0.33, art: [fill(`${oval(0, -4, 8, 7)}`, '#2f8a6d'), line('M0 3V10', '#7a4d35', 3), fill(oval(6, -8, 2.4), GOLD)] },
  { k: 0.52, art: [fill(oval(0, 2, 9, 8), '#5fb35c'), line('M-4 -3V7M0 -5V9M4 -3V7', '#d8ffd0', 1.4), fill(`${oval(-3, -7, 3)}${oval(3, -7, 3)}${oval(0, -9, 3)}`, '#ff9fbd')] },
  { k: 0.74, art: [line('M2 10Q-2 2 0 -5', '#a4694a', 3), line('M0 -5Q-8 -11 -12 -3M0 -5Q8 -11 12 -3M0 -5Q-5 -14 -9 -11M0 -5Q5 -14 9 -11', '#3f9960', 3), fill(`${oval(-3, -2, 2)}${oval(2, -1, 2)}${oval(0, 1, 2)}`, '#7a4d35')] },
]

/** Spices in a sack */
const SPICE = (f: string, edge: string, k = 1): Shape[] => [both(`M-25 -5Q-9 ${-12 * k - 5} 0 ${-33 * k - 5}Q9 ${-12 * k - 5} 25 -5Z`, f, edge, 2), both('M-27 3Q-32 -9 -25 -10Q0 -3 25 -10Q32 -9 27 3Z', '#e8d3ac', '#b08c5c', 2)]

/* ---------- 6. The wrong way round ---------- */

/** A grey donkey, long enough for three */
const DONKEY = (step: number, joy: boolean): Shape[] => {
  const s = Math.sin(step) * 9
  return [
    line(`M-46 -28L${-46 - s} 0M42 -28L${42 + s} 0`, '#8c869c', 8), line(`M-34 -28L${-34 + s} 0M54 -28L${54 - s} 0`, '#a7a1b5', 8.5), line('M-60 -46Q-74 -40 -72 -22', '#8c869c', 4), fill(oval(-72, -20, 4, 6), '#5d576e'),
    fill('M-64 -44Q-64 -60 -46 -60H50Q66 -60 66 -42Q64 -24 44 -24H-46Q-64 -26 -64 -44Z', '#a7a1b5'), fill('M44 -56L70 -86L90 -74L64 -34Z', '#a7a1b5'), line('M50 -62L70 -88', '#5d576e', 6),
    both('M-58 -61H58L54 -42Q-2 -34 -54 -42Z', '#4fb6a8', '#2c8f88', 2), line('M-55 -47Q0 -40 55 -47', '#fff1d0', 3),
    both('M70 -88Q56 -108 62 -122Q74 -112 78 -92ZM82 -90Q80 -110 92 -120Q98 -104 90 -88Z', '#a7a1b5', '#8c869c', 2), fill('M71 -92Q62 -106 65 -115Q72 -106 75 -93Z', '#ffc3d2'),
    fill(oval(82, -80, 18, 14), '#a7a1b5'), fill(oval(98, -73, 13, 10.5), '#e6e1ec'), fill(oval(104, -76, 1.8), '#5d576e'), line('M93 -67q6 4 11 0', INK, 2), joy ? line('M78 -84q4 -5 8 0', INK, 2.4) : fill(oval(82, -83, 2.8, 3.8), INK), fill(oval(76, -74, 3.6, 2.5), ROSE, 0.7),
  ]
}
const donkey: Track = [[0, 166], [0.9, 166], [2, 222], [2.95, 222]]
const onDonkey = (dx: number, t: number) => ({ x: poseAt(donkey, t).x + dx, y: -58 - (t > 0.9 && t < 2 ? Math.abs(Math.sin(t * 9)) * 3 : 0), face: -1 as const, moving: false })

/* ---------- 8. Who sells what? ---------- */

const BARRELS = [104, 162, 220, 278]
const barrelY = (i: number) => (i % 2 ? -36 : -23)
const BARREL = (h: number): Shape[] => [both(`M-19 3Q-25 ${-h / 2} -19 ${-h}H19Q25 ${-h / 2} 19 3Z`, '#c98a55', '#8a5a36', 2.2), line(`M-21 ${-h * 0.72}H21M-21 ${-h * 0.22}H21`, '#8a5a36', 3), both(oval(0, -h, 19, 4.5), '#e0aa74', '#8a5a36', 2)]
const barrels = (late: number, from: number, last: number): Track => [[0, from], [0.2 + late, 62 + (from - WAIT) * 0.4], ...BARRELS.map((x, i): Key => [0.55 + late + i * 0.36, x, barrelY(i), { hop: 26 }]), [2.1 + late, 332 + (last - END) * 0.6, 0, { hop: 24 }], [2.95, last]]
const FLUFF: Shape[] = [both(`${oval(-7, 2, 7, 5.5)}${oval(7, 2, 8, 6)}${oval(0, -4, 8, 7)}`, '#fff', '#d9c3dd', 2.4), fill(`${oval(-7, 2, 7, 5.5)}${oval(7, 2, 8, 6)}${oval(0, -4, 8, 7)}`, '#fff')]
const FLOATING = [[132, -86], [190, -96], [250, -84], [312, -98]] as const

export const TOWN = {
  awnings: {
    seconds: 2.95,
    hero: springs,
    still: [0.6, 2.3],
    friend: snail(springs2),
    back: (t, w) => {
      const sag = CLOTHS.map((_, i) => 13 * (pulse(t, LANDED[i]! - 0.08, LANDED[i]! + 0.22) + pulse(t, LATER[i]! - 0.08, LATER[i]! + 0.22)))
      const leap = 46 * pulse(t, 1.55, 2) + 34 * pulse(t, 2, 2.4)
      return [
        { x: 128, y: G, art: [...wall(74, 78), ...lamp(0, -58, false)] }, { x: 200, y: G, art: [...wall(74, 100), ...lamp(0, -80), both('M-13 3V-18Q0 -32 13 -18V3Z', DARK, CLAY.edge, 2)] }, { x: 278, y: G, art: [...wall(84, 124), ...lamp(-18, -102), ...lamp(18, -102, false), ...lamp(-16, -34), ...lamp(18, -34)] },
        { x: 122, y: G, s: 0.62, art: SPICE('#ffc93f', '#c9902a') }, { x: 204, y: G, s: 0.8, art: SPICE('#8fc45a', '#5d8a3a') }, { x: 332, y: G, s: 1.05, art: SPICE('#e8593f', '#a93a2a', 1 - 0.45 * ramp(t, 2.02, 2.15)) },
        ...CLOTHS.map(({ x, y }, i) => ({ x, y: G + y, art: awning([62, 62, 78][i]!, CLOTH[i]!, sag[i]!) })),
        { x: 298, y: G - 77 - leap + (leap ? 0 : sag[2]! * 0.8), r: 14 * pulse(t, 1.55, 2) - 10 * pulse(t, 2, 2.4), s: 0.9 + (t === 0 ? Math.sin(w * 1.6) * 0.02 : 0), art: CAT },
      ]
    },
    // the last one lands in the red heap
    front: (t) => {
      const red = ramp(t, 2.05, 2.15) * (1 - ramp(t, 2.6, 2.85))
      const p = poseAt(springs, t)
      return [
        ...(red > 0 ? [{ x: p.x, y: G + p.y, o: red * 0.72, art: [fill(`${oval(8, -27, 13, 11)}${oval(-5, -10, 14, 8)}`, '#f0705a')] }, ...Array.from({ length: 9 }, (_, i): Item => ({ x: p.x + (i - 4) * 9 * (1 + (t - 2.05)), y: G - 30 - Math.sin(ramp(t, 2.05, 2.8) * Math.PI) * (22 + (i * 11) % 26), o: red, art: [fill(oval(0, 0, 2.4 + (i % 3)), '#e8593f')] }))] : []),
        ...shout('Гоп!', 128, 118, t, 0.68, GOLD, 26), ...shout('Гоп!', 196, 92, t, 1.08, GOLD, 29), ...shout('ГОП!', 232, 62, t, 1.48, GOLD, 33), ...shout('Апчхи!', 330, 128, t, 2.2, '#fff', 28), ...shout('На здоров\'я!', 292, 66, t, 2.42, SKY, 22),
      ]
    },
  },
  carpet: {
    seconds: 2.95,
    hero: t => (t < 0.9 ? poseAt([[0, WAIT], [0.5, 74], [0.85, onRug(24)(0).x, onRug(24)(0).y, { hop: 20 }], [0.9, onRug(24)(0).x, onRug(24)(0).y]], t) : t < 2.25 ? onRug(24)(t) : poseAt([[2.25, onRug(24)(2.25).x, onRug(24)(2.25).y], [2.5, 332, 0, { hop: 10 }], [2.95, END]], t)),
    still: [0.85, 2.5],
    wind: [1.2, 2.1],
    friend: snail(t => (t < 1 ? poseAt([[0, FOLLOW], [0.65, 66], [0.95, onRug(-24)(0).x, onRug(-24)(0).y, { hop: 16 }], [1, onRug(-24)(0).x, onRug(-24)(0).y]], t) : t < 2.35 ? onRug(-24)(t) : poseAt([[2.35, onRug(-24)(2.35).x, onRug(-24)(2.35).y], [2.65, REST - 6, 0, { hop: 18 }], [2.95, REST]], t))),
    back: (t, w) => {
      const p = poseAt(rug, t)
      return [
        { x: 204, y: G, art: [...wall(62, 36), ...lamp(-12, -16), ...lamp(14, -16, false)] },
        { x: p.x, y: G + p.y, r: -7 * pulse(t, 0.95, 1.4) + 8 * pulse(t, 1.9, 2.3), art: RUG(t, w, ramp(t, 0.12, 0.5)) },
      ]
    },
    front: t => [...shout('Ой… гості?', 136, 124, t, 0.1, '#ffe1c4', 24), ...shout('Летимо-о!', 196, 52, t, 1.25, '#fff', 30)],
  },
  scarabs: {
    seconds: 2.95,
    hero: over,
    friend: snail(over2),
    back: (t, w) => {
      const go = stroll(t)
      const step = (i: number) => -Math.abs(Math.sin(w * 4 + t * 10 + i)) * 2.4
      const run = ramp(t, 1.05, 1.75)
      const home = ramp(t, 1.95, 2.35)
      const lost = KIDS[3]!
      const from = lost.x + go - 17
      const away = mix(from, 358, run)
      return [
        { x: 112 + go, y: G + 1, s: 1.1, flip: true, art: SCARAB }, { x: 78 + go, y: G - 16, r: -w * 60 + go * 3, art: DUNG },
        ...KIDS.map(({ x, s }, i) => ({ x: x + go, y: G + 1 + step(i), s, flip: !(i === 3 && run > 0 && home < 1), art: SCARAB })),
        ...KIDS.map(({ x, s }, i) => i === 3
          ? { x: mix(away, from, home), y: G - 6 - 34 * Math.sin(home * Math.PI), r: away * 8, s: 0.42, art: DUNG }
          : i === 4 ? { x: x + go - 13, y: G - 4, r: go * 9, art: [both(oval(0, 0, 4.6), '#8fd16a', '#4f9c4a', 1.6), fill(oval(-1.5, -1.5, 1.3), '#e4ffd6')] } : { x: x + go - s * 36, y: G - 15 * s - 1, r: go * 7 - w * 60, s: s * 0.95, art: DUNG }),
      ]
    },
    front: t => [...shout('Раз, два, раз!', 160, 108, t, 0.1, SKY, 22), ...shout('Ой, кулька!', 282, 100, t, 1.1, '#fff', 22), ...shout('Лови!', 318, 92, t, 1.9, GOLD, 28)],
  },
  jar: {
    seconds: 2.95,
    look: [[0, WAIT], [0.6, 120], [2.2, 240], [2.95, END]],
    hero: t => (t < 0.72 ? poseAt([[0, WAIT], [0.5, 128], [0.72, inJar(18, 0.72).x]], t) : t < 2.2 ? inJar(18, t) : poseAt([[2.2, inJar(18, 2.2).x], [2.36, 258], [2.95, END]], t)),
    friend: snail(t => (t < 0.72 ? poseAt([[0, FOLLOW], [0.55, 92], [0.72, inJar(-16, 0.72).x]], t) : t < 2.2 ? inJar(-16, t) : poseAt([[2.2, inJar(-16, 2.2).x], [2.36, 220], [2.95, REST]], t))),
    // she does not fit under it, and looks like a tuft of hair
    float: { track: t => ({ x: poseAt(jar, t).x + 4, y: poseAt(jar, t).y - 84 }), k: t => ramp(t, 0.6, 0.8) * (1 - ramp(t, 2.25, 2.6)) },
    back: (t, w) => {
      const x = poseAt(jar, t).x
      const watch = ramp(t, 1.22, 1.3) * (1 - ramp(t, 1.62, 1.72))
      const jump = t > 2.3 ? Math.abs(Math.sin((t - 2.3) * 9)) * 13 : 0
      return [{ x: 290, y: G - jump, s: 0.36, r: Math.sin(w * 2.6) * 5, art: JAR(true) }, { x: 176, y: G, art: GUARD(t > 1.2 ? Math.max(-1, Math.min(1, (x - 176) / 26)) : t === 0 ? Math.sin(w * 0.9) : -0.6, t > 2.5 ? 1 : 0.55 * (1 - watch)) }]
    },
    front: (t, w) => {
      const p = poseAt(jar, t)
      const tilt = p.moving && t > 0.8 && t < 2.15 ? Math.sin(t * 26) * 3 : 0
      return [...(p.y < -12 ? [{ x: p.x, y: G + p.y - 72, art: [line('M0 0V-240M-12 0Q0 -14 12 0', '#a4694a', 4)] }] : []), { x: p.x, y: G + p.y + (t === 0 ? Math.sin(w * 2) * 2 : 0), r: tilt, art: JAR(t > 0.75 && t < 2.2) }, ...shout('Тс-с…', 112, 78, t, 0.75, '#fff', 24), ...shout('Мур?', 250, 92, t, 1.25, '#ffe28a', 26), ...shout('І я! І я!', 292, 132, t, 2.3, '#ffd3a8', 22)]
    },
  },
  lock: {
    seconds: 2.95,
    hero: guest,
    friend: snail(keeper),
    back: (t, w) => {
      const e = leaf(t)
      const click = pulse(t, 0.82, 0.95) + pulse(t, 1.1, 1.23)
      const sway = Math.sin(w * 1.5 + t * 3) * 4
      const edge = HINGE - e
      const high = 8 * (1 - Math.abs(e) / 78)
      return [
        { x: 212, y: G, art: wall(182, 122) },
        { x: HINGE - 39, y: G, art: [fill('M-40 3V-84Q0 -116 40 -84V3Z', DARK), fill('M-40 3V-30Q0 -14 40 -30V3Z', '#8a6598')] },
        // the window that has been open all the time
        { x: 274, y: G - 50, art: [both(box(-20, -26, 40, 46, 4), '#ffd98a', CLAY.edge, 3), fill(`M-18 -24H-4Q-6 ${-6 + sway * 0.3} ${-16 + sway} 14L-18 16ZM18 -24H4Q6 ${-6 + sway * 0.3} ${14 + sway} 14L18 16Z`, '#fff6e6', 0.95), line('M-25 22H25', CLAY.shade, 6)] },
        { y: G, art: [both(`M${HINGE} 3V-84Q${HINGE - e / 2} ${-112 - high} ${edge} ${-84 - high}V${3 + high * 0.5}Z`, '#5fb3c9', '#2f7d96', 2.6), ...(Math.abs(e) > 16 ? [line(`M${HINGE - e * 0.2} -4V-92M${HINGE - e * 0.8} -4V-92`, '#2f7d96', 2.2, 0.7)] : [])] },
        ...(Math.abs(e) > 22 ? [{ x: HINGE - e / 2, y: G - 34 + click * 3, r: click * 5, art: [line('M-11 -14V-20Q-11 -30 0 -30Q11 -30 11 -20V-14', '#b9761f', 5), both(box(-21, -17, 42, 36, 8), GOLD, '#b9761f', 2.6), ...(t < 1.3 ? [fill(`${oval(0, -2, 7)}M-4 0L-7 13H7L4 0Z`, INK)] : [line('M-8 0l6 7l11 -13', '#3f9960', 4.5)])] }] : []),
      ]
    },
    front: t => [...shout('Клац!', 176, 100, t, 0.8, GOLD, 26), ...shout('Клац!', 252, 74, t, 1.08, GOLD, 28), ...shout('А вікно ж…', 292, 62, t, 2, '#fff', 22), ...ding(HINGE - 39, G - 40, t, 1.22)],
  },
  backwards: {
    seconds: 2.95,
    look: [[0, WAIT], [0.8, 160], [2.05, 226], [2.95, END]],
    hero: t => (t < 0.8 ? poseAt([[0, WAIT], [0.3, 88], [0.75, 166, -58, { hop: 30 }], [0.8, 166, -58]], t) : t < 2.1 ? onDonkey(0, t) : poseAt([[2.1, 222, -58, { face: -1 }], [2.55, 344, 0, { hop: 62, face: 1 }], [2.95, END]], t)),
    still: [0.5, 2.5],
    friend: snail(t => (t < 0.95 ? poseAt([[0, FOLLOW], [0.45, 56], [0.92, 120, -58, { hop: 26 }], [0.95, 120, -58]], t) : t < 2.2 ? onDonkey(-46, t) : poseAt([[2.2, 176, -58, { face: -1 }], [2.7, 296, 0, { hop: 54, face: 1 }], [2.95, REST]], t))),
    back: (t, w) => {
      const p = poseAt(donkey, t)
      const bob = p.moving ? Math.abs(Math.sin(t * 9)) * 3 : 0
      return [{ x: p.x, y: G - bob, art: DONKEY(p.moving ? t * 14 : 0, t > 0.8) }, { x: p.x + 42, y: G - 56 - bob, s: 0.66, flip: true, r: Math.sin(w * 1.2) * 2, art: GOAT(0, t > 1.7) }]
    },
    front: t => [...shout('Не туди сиджу?', 214, 62, t, 0.12, '#fff', 22), ...shout('Це він не туди йде!', 214, 54, t, 1, GOLD, 23), ...shout('Іа!', 330, 88, t, 1.75, SKY, 26)],
  },
  stairs: {
    seconds: 2.95,
    look: [[0, WAIT], [0.9, 130], [1.35, 146], [2, 284], [2.95, END]],
    hero: ride,
    still: [1.3, 2.3],
    wind: [1.5, 2.1],
    friend: snail(ride2),
    back: (t, w) => {
      const k = ramp(t, 0.95, 1.6)
      const at = (v: number) => ({ x: mix(TOP.x, FOOT.x, v), y: G + mix(TOP.y, FOOT.y, v) })
      const p = at(k)
      const r = 13 * (1 - k * 0.75)
      return [
        { art: stairs() },
        ...(k > 0.02 ? [{ art: [both(`M${TOP.x - 10} ${G + TOP.y - 3}L${p.x} ${p.y - 3}V${Math.min(G + 3, p.y + 33)}L${mix(TOP.x, FOOT.x, Math.min(k, 0.54))} ${Math.min(G + 3, at(Math.min(k, 0.54)).y + 33)}L${TOP.x - 10} ${G + TOP.y + 33}Z`, '#b8475f', GOLD, 3)] }] : []),
        ...ROAD.filter(i => i.k < k - 0.04).map(i => ({ x: at(i.k).x, y: at(i.k).y + 15 - i.k * 7, s: 0.85, r: SLOPE * 0.5, art: i.art })),
        ...(t < 2.4 ? [{ x: p.x + 2 + Math.max(0, t - 1.6) * 20, y: p.y - r - 2, r: k * 900 + Math.sin(w * 2) * 5, o: 1 - ramp(t, 2.1, 2.35), art: [both(oval(0, 0, r), '#b8475f', GOLD, 3), line(`M${-r * 0.5} 0a${r * 0.5} ${r * 0.5} 0 1 1 ${r * 0.6} ${r * 0.5}`, GOLD, 2.4)] }] : []),
      ]
    },
    front: t => [...shout('Наша дорога!', 244, 84, t, 1, SKY, 22), ...shout('Ю-у-у!', 270, 92, t, 1.75, GOLD, 30)],
  },
  // somebody calls round the corner, and something white and soft flies from there
  candy: {
    seconds: 2.95,
    hero: barrels(0, WAIT, END),
    friend: snail(barrels(0.26, FOLLOW, REST)),
    back: (t, w) => [
      { x: 118, y: G, art: [...wall(92, 66), ...lamp(0, -44)] }, { x: 262, y: G, art: [...wall(104, 84), ...lamp(-22, -60), ...lamp(22, -60)] }, { x: 118, y: G - 72, art: awning(96, CLOTH[2]!) }, { x: 262, y: G - 90, art: awning(110, CLOTH[0]!) },
      ...BARRELS.map((x, i) => ({ x, y: G + 3 * pulse(t, 0.52 + i * 0.36, 0.75 + i * 0.36), art: BARREL(-barrelY(i)) })),
      ...FLOATING.map(([x, y], i): Item => ({ x: x - Math.sin(w * 0.9 + i) * 8, y: G + y + Math.sin(w * 1.6 + i * 2) * 6, r: Math.sin(w + i) * 12, s: 1 - ramp(t, 0.66 + i * 0.36, 0.78 + i * 0.36), art: FLUFF })),
    ],
    front: t => [...FLOATING.flatMap(([x, y], i) => ding(x, G + y, t, 0.68 + i * 0.36, '#fff')), ...shout('Солодка вата!', 268, 52, t, 0.15, '#ffc9dd', 24), ...shout('Одна на весь базар!', 226, 40, t, 1.25, '#ffc9dd', 22), ...shout('Ням?', 330, 112, t, 2.2, '#fff', 24)],
  },
} satisfies Record<string, Obstacle>

const FAR = { main: '#dfa07f', edge: '#c98468', light: '#f0bd97', shade: '#cf8d70' }
const NEAR = { main: '#d48f6c', edge: '#b87357', light: '#eaad85', shade: '#c27d5c' }
/** A wide dome on the roof */
const dome = (y: number, f: string): Shape[] => [both(`M-24 ${y}Q-24 ${y - 22} 0 ${y - 25}Q24 ${y - 22} 24 ${y}Z`, f, '#b87357', 2)]
const FLAGS: Shape[] = [line('M-60 -8Q0 14 60 -8', '#a4594f', 1.8), ...[-42, -21, 0, 21, 42].map((x, i) => fill(`M${x - 7} ${2 - Math.abs(x) * 0.14}h14l-7 12Z`, CLOTH[i % 3]!))]
const SHADE: Shape[] = [fill('M-60 0L-30 -9H60L30 0Z', '#8a6aa8', 0.28)]
export const TOWN_ROOM: Room = {
  wall: '#dfa07f', sky: ['#7f9fe0', '#ffb79a', '#ffe0a3'], stripe: '', floor: '#e6b584', board: '#f8d9a6', pit: DARK,
  far: (c, w): Item[] => [
    { x: 226 - c * 0.02, y: G - 62, art: [fill(oval(0, 0, 84), 'glow'), fill(oval(0, 0, 32), '#fff0b8')] },
    ...along(c * 0.06 + 40, 330, 1.3, [DOMES], G - 8),
    ...along(c * 0.16, 104, 1, [[...dome(-76, '#8fb9d9'), ...wall(92, 78, FAR), ...lamp(-18, -50), ...lamp(18, -50, false)], [...wall(80, 54, FAR), ...lamp(0, -28)], [...wall(74, 104, FAR), ...lamp(0, -78), ...lamp(0, -42, false)]]),
    ...along(c * 0.36 + 70, 230, 1, [[...wall(96, 44, NEAR), ...lamp(-26, -20), ...lamp(24, -20, false)], [...dome(-34, '#b58ad0'), ...wall(80, 36, NEAR), ...lamp(0, -14)]]),
    ...along(c * 0.36 + 190, 230, 1, [FLAGS], G - 62 + Math.sin(w) * 1.5),
  ],
  near: near([[392, NEAR_JARS], [], [], [396, NEAR_JARS, 0.9], []]),
  decor: i => [{ x: 70 + (i % 3) * 50, y: G + 24, art: SHADE }, { x: 24, y: G + 42, art: i % 2 ? RIPPLES : STONES }, { x: 262 - (i % 2) * 60, y: G + 46, art: i % 2 ? GRASS : RIPPLES }, { x: 130 + (i % 2) * 110, y: G + 84, s: 1.3, art: i % 2 ? STONES : RIPPLES }],
}
