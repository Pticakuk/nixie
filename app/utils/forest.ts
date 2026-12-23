import type { Finale, Obstacle, Room, Run } from './run'
import type { Item, Shape, Track } from './stage'
import { DESERT_OBSTACLES } from './desert'
import { HOUSE_OBSTACLES, bigLantern, sparkle } from './house'
import { pulse, shut, splash } from './forest-kit/draw'
import { candyColor } from './look'
import { SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/**
 * The forest: four lessons (grove, autumn wood, deep wood, night). Everybody needs a little help: the bear cannot
 * sleep without his toy, the ladybug cannot get down from the stump (this is where she and the ant meet).
 */
const G = STAGE.ground
const INK = '#3b2a4f'
const END = WAIT + SLOT
const GREEN = '#5cb978'
const LEAF = '#459a60'
const BARK = '#a8714b'
const DARK = '#7a4f35'

/* ---------- Who and what is here ---------- */

export const eyes = (y: number, dx = 7, x = 0, r = 3): Shape => fill(`${oval(x - dx, y, r, r * 1.3)}${oval(x + dx, y, r, r * 1.3)}`, INK)
export const cheeks = (y: number, dx = 13, x = 0): Shape => fill(`${oval(x - dx, y, 4, 2.8)}${oval(x + dx, y, 4, 2.8)}`, '#ff8fb1', 0.7)
export const smile = (y: number, x = 0): Shape => line(`M${x - 4} ${y}q4 5 8 0`, INK, 2.4)

export function mushroom(h: number, colour: string, squash = 0): Shape[] {
  const top = -h + squash
  return [
    both(box(-11, top + 12, 22, h - 12 - squash, 8), '#fff3e4', '#e2cfb4', 2),
    both(`M-30 ${top + 20}Q-28 ${top} 0 ${top}Q28 ${top} 30 ${top + 20}Q0 ${top + 26} -30 ${top + 20}Z`, colour, '#fff', 2),
    fill(`${oval(-14, top + 12, 4.5, 3.5)}${oval(3, top + 7, 5, 3.5)}${oval(18, top + 14, 4, 3)}`, '#fff'),
    eyes(top + 32, 5, 0, 1.8),
  ]
}
type Point = [number, number]
/** From the root straight up and over to the tip */
const arch = (x: number, y: number, top: number, n = 14): Point[] => Array.from({ length: n + 1 }, (_, i) => {
  const k = i / n
  return [k * k * x, 2 * k * (1 - k) * top + k * k * y]
})
/** A fern leaf: a stem with a row of small pointed leaves on both sides, shorter and shorter to the tip. `open` — how far they are spread */
function frond(path: Point[], long: number, f: string, edge: string, open = 1): Shape[] {
  let leaves = ''
  for (let i = 2; i < path.length; i++) {
    const [x, y] = path[i]!
    const [x0, y0] = path[i - 1]!
    const d = Math.hypot(x - x0, y - y0) || 1
    const [ux, uy] = [(x - x0) / d, (y - y0) / d]
    const k = i / (path.length - 1)
    const l = long * open * Math.min(1, k * 4) * (1.08 - k * 0.85)
    for (const side of [-1, 1]) {
      // they lean a little to the tip
      const [vx, vy] = [-uy * side * 0.9 + ux * 0.45, ux * side * 0.9 + uy * 0.45]
      const w = Math.min(4.4, l * 0.3)
      leaves += `M${x - ux * w} ${y - uy * w}Q${x + vx * l * 0.6 - ux * w} ${y + vy * l * 0.6 - uy * w} ${x + vx * l} ${y + vy * l}Q${x + vx * l * 0.5 + ux * w} ${y + vy * l * 0.5 + uy * w} ${x + ux * w} ${y + uy * w}Z`
    }
  }
  return [both(leaves, f, edge, 1.2), line(`M${path.map(at => at.join(' ')).join('L')}`, edge, 3.4)]
}
/** The rolled end of a young leaf, like a snail's shell: it goes on from `x`, `y` to the side `d` and in */
const curl = (x: number, y: number, d: number, r: number, turn: number, n = 26): Point[] => Array.from({ length: n + 1 }, (_, i) => {
  const a = turn * i / n
  const out = r * (1 - Math.min(0.8, a / 11))
  return [x + d * out * Math.sin(a), y + r - out * Math.cos(a)]
})
const FERN_X = 188
/** The bush of a fern: old leaves to all sides */
const FERN: Shape[] = ([[-26, -84, -92], [30, -80, -88], [-66, -34, -78], [62, -30, -76]] as const).flatMap(([x, y, top]) => frond(arch(x, y, top, 9), 20, '#6bbd62', '#3a8a55'))
/** The young leaf that carries somebody: rolled up at first (`rolled` = 1), at the end long and open */
function youngFrond(x: number, y: number, rolled: number): Shape[] {
  const stem = arch(x, y, Math.min(-60, y - 24), 12)
  const d = Math.max(-1, Math.min(1, x / 26))
  const tip = curl(x, y, d, 17 + 24 * Math.max(0, 1 - rolled * 3), 0.9 + 9.6 * rolled, rolled > 0.3 ? 30 : 5)
  const long = 23
  if (rolled > 0.3) return [...frond(stem, long, '#a5dd74', LEAF, 1 - rolled * 0.6), line(`M${tip.map(at => at.join(' ')).join('L')}`, LEAF, 7.5), line(`M${tip.map(at => at.join(' ')).join('L')}`, '#a5dd74', 4)]
  return frond([...stem, ...tip.slice(1)], long, '#a5dd74', LEAF, 1 - rolled * 0.6)
}
/** A bush or a hedge `h` high */
export const BUSH = (h: number, w = 38): Shape[] => [fill(`${oval(-w * 0.5, -h * 0.34, w * 0.6, h * 0.36)}${oval(w * 0.5, -h * 0.34, w * 0.6, h * 0.36)}${oval(0, -h * 0.6, w * 0.72, h * 0.4)}`, GREEN), fill(box(-w, -h * 0.36, w * 2, h * 0.36, 8), GREEN), line(`M${-w * 0.5} ${-h * 0.5}q6 -8 12 0M${w * 0.1} ${-h * 0.75}q6 -8 12 0M${w * 0.3} ${-h * 0.3}q6 -8 12 0`, LEAF, 2.5)]
export const STUMP = (h: number, w = 34): Shape[] => [both(`M${-w - 8} 0Q${-w} -8 ${-w} ${-h}H${w}Q${w} -8 ${w + 8} 0Z`, BARK, DARK, 3), both(oval(0, -h, w, 7), '#f0d09a', DARK, 2.5), line(`${oval(0, -h, w * 0.5, 3.4)}M${-w * 0.4} ${-h * 0.6}v${h * 0.3}M${w * 0.4} ${-h * 0.45}v${h * 0.25}`, DARK, 2)]
export const THICKET: Shape[] = [line('M-62 0Q-44 -70 -18 0M-36 0Q-6 -88 22 0M0 0Q32 -72 60 0', '#7a5a78', 5), line('M-46 -32l-7 -7M-34 -34l4 -9M-8 -43l-5 -9M8 -36l8 -7M30 -36l3 -10M42 -30l9 -5', '#7a5a78', 3)]
export const BUNNY: Shape[] = [
  fill(`${oval(-7, -52, 6, 18)}${oval(8, -52, 6, 18)}`, '#e7dff0'), fill(`${oval(-7, -50, 3, 12)}${oval(8, -50, 3, 12)}`, '#ffc3d2'),
  fill(oval(0, -10, 17, 16), '#e7dff0'), fill(oval(0, -28, 17, 14), '#e7dff0'), eyes(-30, 6), cheeks(-24, 11), fill(oval(0, -25, 2.6, 2), '#ff8fb1'), line('M-4 -21q4 3 8 0', INK, 2),
]
export const BEAVER: Shape[] = [
  both(oval(24, -8, 18, 7), '#7a4f35', DARK, 2), fill(oval(0, -18, 20, 19), '#b97b4b'), fill(oval(0, -14, 11, 12), '#e9c9a0'),
  fill(`${oval(-12, -54, 5)}${oval(12, -54, 5)}`, '#8f5f3a'), fill(oval(0, -42, 18, 15), '#b97b4b'), eyes(-45, 7), fill(oval(0, -39, 4, 3), INK), fill(box(-4, -35, 8, 8, 1), '#fff'), cheeks(-38, 13),
]
export const SQUIRREL: Shape[] = [
  fill('M10 0Q40 -6 32 -40Q24 -54 14 -40Q24 -26 8 -12Z', '#e08a4c'), fill(oval(0, -12, 13, 13), '#e9995a'), both('M-10 -36L-9 -48L-2 -40ZM10 -36L9 -48L2 -40Z', '#e9995a', '#e9995a', 2),
  fill(oval(0, -30, 13, 12), '#e9995a'), eyes(-32, 5, 0, 2.4), cheeks(-26, 9), smile(-27), fill(oval(0, -10, 7, 8), '#fff3e4'),
]
export const OWL = (flap: number): Shape[] => [
  fill(`M-16 -30Q${-50} ${-34 - flap} -54 ${-12 - flap * 1.6}Q-34 ${-10 - flap * 0.4} -16 -12ZM16 -30Q50 ${-34 - flap} 54 ${-12 - flap * 1.6}Q34 ${-10 - flap * 0.4} 16 -12Z`, '#9c7654'),
  both('M-18 -44L-16 -58L-5 -50H5L16 -58L18 -44Z', '#b58c66', '#b58c66', 2), fill(oval(0, -26, 22, 26), '#b58c66'), fill(oval(0, -16, 13, 15), '#f0dcc0'),
  fill(`${oval(-9, -36, 9)}${oval(9, -36, 9)}`, '#fff'), eyes(-36, 8, 0, 3.6), fill('M-4 -30H4L0 -23Z', '#ffb43d'), line('M-8 0v5M-3 0v5M3 0v5M8 0v5', '#ffb43d', 3),
]
export const MOLE: Shape[] = [
  fill('M-20 0V-22Q-20 -46 0 -46Q20 -46 20 -22V0Z', '#6b5f7d'), both('M-19 -32Q-18 -52 0 -52Q18 -52 19 -32Z', '#ffd76b', '#e0b04a', 2), fill(oval(0, -43, 5), '#fff'),
  fill(oval(0, -18, 11, 8), '#c9bcd8'), fill(oval(0, -23, 5, 4), '#ff8fb1'), eyes(-29, 8, 0, 1.8), fill(`${oval(-20, -8, 8, 5)}${oval(20, -8, 8, 5)}`, '#ffc3d2'),
]
/** In the dark he sees everything, in the sun he squints */
const MOLE_IN_THE_SUN: Shape[] = MOLE.map((shape, i) => (i === 5 ? shut(-28, 8) : shape))
/** Looks to the left; the tip of the beak is at -24, -12 */
export const WOODPECKER: Shape[] = [both('M-6 -8Q16 -16 18 8Q16 26 4 30Q-8 14 -6 -8Z', '#4a4a6a', INK, 2), fill('M4 2Q16 6 8 22Q0 14 4 2Z', '#fff'), fill(oval(0, -14, 11, 10), '#ff6f7d'), fill(oval(-3, -14, 3), '#fff'), fill(oval(-4, -14, 1.6), INK), line('M-10 -12H-24', '#ffb43d', 4)]
export const ACORN: Shape[] = [fill('M-7 -2H7Q7 10 0 13Q-7 10 -7 -2Z', '#d39a66'), fill(oval(0, -3, 9, 5), DARK), line('M0 -7V-12', DARK, 2.5)]
export const BEE = (t: number): Shape[] => [fill(oval(-2, -9 + Math.sin(t * 60) * 2, 4, 7), '#fff', 0.85), fill(oval(5, -9 - Math.sin(t * 60) * 2, 4, 7), '#fff', 0.85), both(oval(0, 0, 11, 8), '#ffd24d', INK, 1.6), line('M-3 -6V6M3 -6V6', INK, 3), fill(oval(7, -2, 1.6), INK)]
export const WATER = (from: number, to: number, t: number, f = '#5dbbea'): Shape => {
  const n = 5
  const w = (to - from) / n
  return fill(`M${from} ${G + 12}${Array.from({ length: n }, () => `q${w / 4} ${-5 + Math.sin(t * 4) * 2} ${w / 2} 0t${w / 2} 0`).join('')}V900H${from}Z`, f)
}

/** The brook under the log, 172 wide from 0: `far` lies behind the log, `near` in front of it. `flow` moves it, `log` — the middle of the log */
const BROOK = 172
const waves = (y: number, flow: number, high: number): string => Array.from({ length: 23 }, (_, i) => {
  const x = (BROOK * i) / 22
  return `${i ? 'L' : 'M'}${x} ${y + Math.sin(x * 0.085 - flow) * high + Math.sin(x * 0.21 - flow * 1.7) * high * 0.35}`
}).join('')
const layer = (y: number, flow: number, high: number, f: string, o?: number): Shape => fill(`${waves(y, flow, high)}V120H0Z`, f, o)
const brook = {
  far: (flow: number): Shape[] => [
    layer(4, flow * 0.7 + 1, 1.6, '#4a9fd0'), line(waves(4, flow * 0.7 + 1, 1.6), '#9fd8f0', 1.4, 0.8),
    // cattails at the far bank
    line('M150 8Q149 -14 153 -34M159 8Q160 -8 164 -22M145 8Q142 -8 136 -18M164 8Q168 -6 172 -12', LEAF, 2.6), line('M153 -35v-9M164 -23v-8', '#8a5a3a', 5.5),
  ],
  near: (flow: number, log: number): Shape[] => [
    layer(12, flow, 2.6, '#6cc3ec'), layer(24, flow * 0.8 + 2, 2.4, '#55afe0'), layer(37, flow * 0.6 + 4, 2.2, '#4398cc'),
    // the log is mirrored, with a trail of ripples behind it
    fill(oval(log, 19, 31, 4), '#3f7fae', 0.35), line(`M${log - 38} 16q-7 3 -14 0M${log - 40} 22q-10 4 -20 0`, '#e4f7ff', 2, 0.85 * ramp(log, 62, 76)),
    line(waves(12, flow, 2.6), '#e4f7ff', 2.4),
    // the light of the morning on the water, carried along
    ...Array.from({ length: 9 }, (_, i) => {
      const k = (((i * 0.37 + flow * (0.05 - (i % 3) * 0.01)) % 1) + 1) % 1
      const long = 9 + (i % 3) * 5
      return line(`M${6 + k * (BROOK - 12 - long)} ${19 + (i % 5) * 7}q${long / 2} ${i % 2 ? 2.4 : -2.4} ${long} 0`, i % 3 ? '#c9edfb' : '#ffe3b8', 2, Math.sin(k * Math.PI) * 0.95)
    }),
    // stones on the bottom
    fill(`${oval(24, 47, 12, 6)}${oval(42, 51, 9, 5)}${oval(124, 48, 13, 6)}${oval(143, 52, 9, 5)}`, '#357fae', 0.7), fill(`${oval(20, 45, 5, 2)}${oval(120, 46, 5, 2)}`, '#7cc4e8', 0.7),
    // a lily with its leaf, rocking
    ...[Math.sin(flow) * 0.8].flatMap(y => [
      both(`M92 ${31 + y}L104 ${27.5 + y}A14 5 0 1 0 106 ${32.5 + y}Z`, '#8fd16a', LEAF, 1.6),
      both(`M88 ${30 + y}q-9 -2 -8 -9q5 1 6 3q0 -5 3 -8q3 3 3 8q2 -2 6 -3q1 7 -10 9Z`, '#ffd3e4', '#ef9fbd', 1.3),
    ]),
    // soft banks: earth, grass over the edge and a few pebbles
    fill('M-3 -2Q5 4 4 16Q8 30 3 44Q6 60 0 90H-3ZM175 -2Q166 4 168 18Q163 32 169 46Q165 60 172 90H175Z', '#a9825a'), fill(`${oval(4, 34, 4, 3)}${oval(168, 27, 4, 3)}${oval(169, 42, 3, 2.4)}`, '#d8cdb8'),
    fill('M-4 -2H4Q10 0 8 8Q5 5 3 12Q0 6 -4 10ZM176 -2H168Q162 0 164 8Q167 5 169 12Q172 6 176 10Z', '#86c487'),
  ],
}

/* ---------- Obstacles ---------- */

const CAP: Track = [[0, 122, -14], [0.4, 106, -60], [2.1, 324, -60], [2.5, 334, -14]]
export const FOREST_OBSTACLES = {
  mushrooms: {
    seconds: 2.5,
    hero: [[0, WAIT], [0.5, 122, -40, { hop: 22 }], [0.65, 122, -32], [1.15, 178, -72, { hop: 40 }], [1.3, 178, -62], [2.1, 320, 0, { hop: 92 }], [2.5, END]],
    still: [0.4, 2.1],
    back: t => [
      { x: 244, y: G, art: BUSH(92, 30) },
      { x: 122, y: G, art: mushroom(40, '#ff6f7d', t > 0.5 && t < 0.75 ? 8 : 0) },
      { x: 178, y: G, art: mushroom(72, '#b38cff', t > 1.15 && t < 1.4 ? 10 : 0) },
    ],
    front: t => [
      ...shout('Бом!', 178, 70, t, 1.2, '#ffe08a', 30),
      // the mushroom straightens up and sneezes out its spores
      ...(t > 1.65 && t < 2.5 ? Array.from({ length: 11 }, (_, i) => ({ x: 178 + (i - 5) * (3 + (t - 1.65) * 22), y: G - 74 - (t - 1.65) * (40 + (i % 3) * 22) + (t - 1.65) ** 2 * 40, o: 1 - ramp(t, 2, 2.5), art: [fill(oval(0, 0, 2 + (i % 3) * 0.7), i % 2 ? '#fff' : '#e2d2ff')] })) : []),
    ],
  },
  log: {
    seconds: 2.6,
    hole: [120, 292],
    hero: [[0, WAIT], [0.6, 152, -8, { hop: 22 }], [2.1, 264, -8], [2.6, END, 0, { hop: 26 }]],
    back: (t, w) => {
      const x = poseAt([[0, 152], [0.6, 152], [2.1, 264]], t).x
      const flow = t * 3 + w * 1.4
      const jump = (t - 0.8) / 0.8
      const high = Math.sin(Math.min(1, Math.max(0, jump)) * Math.PI) ** 0.6
      return [
        { x: 120, y: G, art: brook.far(flow) },
        ...(jump > 0 && jump < 1 ? [{ x: 256 + jump * 28, y: G + 14 - high * 66, r: (1 - 2 * jump) ** 3 * 70, art: [fill('M-16 0Q0 -12 14 0Q0 12 -16 0ZM12 0L24 -8V8Z', '#ff9f6b'), fill(oval(-8, -3, 4.6), '#fff'), fill(oval(-10, -3, 2.2), INK), fill(oval(-13, 3, 1.8, 2.2), INK)] }] : []),
        { x, y: G + 4, art: [both(box(-34, -11, 68, 24, 11), BARK, DARK, 3), line([0, 1, 2].map(i => `M-20 ${-7 + ((x * 0.5 + i * 8) % 20)}h${26 + i * 5}`).join(''), DARK, 2), both(oval(28, 1, 6, 10), '#f0d09a', DARK, 2)] },
        { x: 120, y: G, art: brook.near(flow, x - 120) },
        // he lands on the log, the fish comes out and goes in again
        ...splash(152, G + 12, t, 0.6, 6, '#e4f7ff'), ...splash(254, G + 12, t, 0.78, 5, '#e4f7ff'), ...splash(280, G + 12, t, 1.56, 5, '#e4f7ff'),
      ]
    },
  },
  beaver: {
    seconds: 2.6,
    hero: [[0, WAIT], [0.5, 102, -2], [0.95, 102, -2], [1.08, 102, -42], [2.05, 324, 0, { hop: 92, r: 360 }], [2.06, 325], [2.6, END]],
    still: [0.95, 2.05],
    back: (t) => {
      const b = poseAt([[0, 218], [0.45, 218], [0.95, 188, -42, { hop: 46 }], [1.05, 188, -4], [2.6, 188, -4]], t)
      return [
        { x: 270, y: G, art: STUMP(88, 28) },
        { x: 145, y: G, art: [fill('M-14 0L0 -22L14 0Z', DARK)] },
        { x: 145, y: G - 22, r: -24 + 48 * ramp(t, 0.95, 1.06), art: [both(box(-54, -4, 108, 8, 3), '#e0a56c', DARK, 2)] },
        // he has not even noticed: busy with his branch
        { x: b.x, y: G + b.y, art: [...BEAVER, line(`M-30 ${-18 + (t > 1.1 ? Math.sin(t * 16) * 4 : 0)}L30 ${-24 - (t > 1.1 ? Math.sin(t * 16) * 4 : 0)}`, '#c99468', 6), fill(`${oval(-11, -20, 5)}${oval(11, -22, 5)}`, '#8f5f3a')] },
      ]
    },
    front: t => shout('Гоп!', 120, 80, t, 1, '#ffe08a', 32),
  },
  hollow: {
    seconds: 2.6,
    hero: [[0, WAIT], [0.6, 172], [0.7, 182, 0, { o: 0, s: 0.7 }], [1.3, 214, -100, { o: 0, s: 0.7 }], [1.42, 226, -98, { s: 0.9 }], [1.6, 232, -98], [2.15, 324, 0, { hop: 26 }], [2.6, END]],
    back: (t) => {
      const peek = t > 0.75 && t < 1.25 ? ramp(t, 0.75, 1.2) : -1
      return [
        { x: 204, y: G, art: [
          both('M-70 4Q-48 -20 -48 -220H44Q44 -20 66 4Z', BARK, DARK, 4), line('M-30 -170v36M-12 -200v30M26 -40v24M-34 -84v22M30 -170v26', DARK, 3),
          both('M-40 2V-40Q-40 -68 -14 -68Q10 -68 10 -40V2Z', '#4a3040', DARK, 4), both(oval(22, -126, 24, 30), '#4a3040', DARK, 4), both(box(14, -98, 60, 9, 4), BARK, DARK, 3),
          ...(peek >= 0 ? [fill(oval(-14 + 32 * peek, -70 - 40 * peek, 13), '#4a3040'), eyes(-72 - 40 * peek, 4, -14 + 32 * peek, 1), fill(`${oval(-18 + 32 * peek, -72 - 40 * peek, 3)}${oval(-9 + 32 * peek, -72 - 40 * peek, 3)}`, '#fff')] : []),
        ] },
      ]
    },
  },
  caterpillar: {
    seconds: 2.6,
    hole: [134, 290],
    hero: [[0, WAIT], [0.6, 134, -32, { hop: 26 }], [2.1, 306, -32, { hop: 7, hops: 5 }], [2.6, END, 0, { hop: 16 }]],
    still: [0.5, 2.2],
    back: (t) => {
      const x = poseAt([[0, 134], [0.6, 134], [2.1, 306]], t).x
      const go = t > 0.6 && t < 2.1 ? t * 12 : 0
      return [
        ...[0, 1, 2, 3, 4, 5].map(i => ({ x: x - 46 + i * 17, y: G - 14 - Math.max(0, Math.sin(go - i * 0.9)) * 7, art: [line('M-4 8v6M4 8v6', INK, 3), both(oval(0, 0, 14), i % 2 ? '#a8dc6a' : '#8fd16a', LEAF, 2)] })),
        { x: x + 58, y: G - 26, art: [line('M-6 -14L-12 -28M6 -14L12 -28', LEAF, 3), fill(`${oval(-12, -30, 4)}${oval(12, -30, 4)}`, '#ff8fb1'), both(oval(0, 0, 18), '#a8dc6a', LEAF, 2), eyes(-3, 7), cheeks(4, 12), smile(5)] },
        // sets off only when the leaf is finished
        ...(t < 0.6 ? [{ x: x + 76, y: G - 20 + Math.sin(t * 40) * 1.5, r: -20, s: 1 - ramp(t, 0.05, 0.6) * 0.85, art: [both('M-10 2Q0 -16 22 -8Q20 12 -10 2Z', '#5cb978', LEAF, 2), line('M-8 1L14 -4', LEAF, 2)] }] : []),
        { art: [WATER(134, 290, t, '#8a6a4a')] },
      ]
    },
  },
  bush: {
    seconds: 2.4,
    hero: [[0, WAIT], [0.4, 94], [0.9, 94], [1.15, 94, 0, { hop: 24 }], [2.4, END]],
    back: t => [0, 1, 2].flatMap((i) => {
      // the third one is always a little late
      const at = [0.3, 0.48, 0.86][i]!
      const up = ramp(t, at, at + 0.2)
      const joy = t > 1.1 ? Math.abs(Math.sin(t * 7 + i)) * 16 : 0
      return [
        { x: 162 + i * 56, y: G - 4 - up * 34 - joy, o: up ? 1 : 0, art: BUNNY },
        { x: 162 + i * 56, y: G, r: t > 0.1 && t < at + 0.2 ? Math.sin(t * 50) * 3 : 0, art: [...BUSH(52, 28), ...(up ? [] : [fill(`${oval(-7, -28, 5, 6)}${oval(7, -28, 5, 6)}`, '#fff'), eyes(-27, 6, 0, 2.2)])] },
      ]
    }),
    front: t => shout('Ку-ку!', 218, 70, t, 0.6, '#ffc3d2', 32),
  },
  acorns: {
    seconds: 2.5,
    hero: [[0, WAIT], [0.4, 100], [2.1, 318], [2.5, END]],
    back: (t) => {
      const p = poseAt(CAP, t)
      return [
        { x: 210, y: 26, art: [line('M-110 -6Q0 8 110 -4', BARK, 9), fill([-96, -60, 60, 96].map(x => oval(x, -8, 24, 14)).join(''), GREEN)] },
        { x: 210, y: 24, r: t > 0.4 && t < 2 ? Math.sin(t * 26) * 8 : 0, s: 0.9, art: SQUIRREL },
        ...Array.from({ length: 9 }, (_, i) => {
          const k = (t - 0.35 - i * 0.18) / 0.35
          const hit = Math.max(0, k - 1)
          const x = 118 + i * 24
          return { x: x - hit * 34, y: k < 1 ? 36 + k * k * 88 : 124 - Math.sin(Math.min(1, hit / 1.6) * Math.PI) * 34 + hit * hit * 26, o: k > 0 && hit < 1.7 ? 1 : 0, r: k * 200, art: ACORN }
        }),
        // the last one is late and falls right on the empty cap
        ...(t > 2.15 ? [{ x: 334, y: 36 + (G + p.y - 60) * ramp(t, 2.15, 2.42) ** 2, r: 200 * ramp(t, 2.15, 2.42), art: ACORN }] : []),
        { x: p.x, y: G + p.y, art: [both('M-40 12Q-38 -16 0 -16Q38 -16 40 12Q0 20 -40 12Z', '#ff6f7d', '#fff', 2.5), fill(`${oval(-18, -2, 6, 5)}${oval(6, -8, 7, 5)}${oval(24, 4, 5, 4)}`, '#fff')] },
      ]
    },
    front: t => shout('Стук-стук!', 250, 90, t, 1.1, '#fff3c9', 26),
  },
  woodpecker: {
    seconds: 2.8,
    hole: [124, 284],
    hero: [[0, WAIT], [1.2, WAIT], [1.5, 88], [1.65, 110, -8, { hop: 8 }], [2.35, 296, -8], [2.45, 310, 0], [2.8, END]],
    back: (t) => {
      const down = ramp(t, 0.8, 1.25)
      const peck = t > 0.1 && t < 0.8 ? Math.sin(t * 60) * 9 : 0
      return [
        { x: 106, y: G, r: 90 * down * down, art: [both(box(-9, -192, 18, 194, 6), BARK, DARK, 3), line('M-2 -150v30M3 -100v28M-3 -54v20', DARK, 2), fill(`${oval(0, -196, 30, 24)}${oval(-16, -180, 20, 16)}${oval(16, -180, 20, 16)}`, GREEN)] },
        { x: t < 0.8 ? 134 : 134 + (t - 0.8) * 90, y: G - 34 - Math.max(0, t - 0.8) * 110, r: peck, art: WOODPECKER },
        // pff! the sawdust off the beak
        ...(t > 0.82 && t < 1.5 ? Array.from({ length: 9 }, (_, i) => ({ x: 106 - (t - 0.82) * (30 + i * 13), y: G - 48 + (i % 4 - 1.5) * (t - 0.82) * 30 + (t - 0.82) ** 2 * 50, o: 1 - ramp(t, 1.1, 1.5), art: [fill(oval(0, 0, 2 + (i % 3) * 0.6), i % 2 ? '#f0d09a' : '#fff3c9')] })) : []),
      ]
    },
    front: t => shout('Тук-тук-тук!', 150, 90, t, 0.05, '#ffe08a', 28),
  },
  zip: {
    seconds: 2.5,
    wind: [0.95, 1.95],
    hole: [150, 292],
    hero: [[0, WAIT], [0.3, 84], [0.9, 128, -94], [1, 128, -94], [1.85, 306, -13], [2, 322, 0], [2.5, END]],
    still: [0.85, 1.95],
    back: (t) => {
      const x = poseAt([[0, 128], [1, 128], [1.85, 306]], t).x
      const rope = (at: number) => G - 160 + (at - 122) * 0.45
      return [
        { x: 122, y: G, art: [both(box(-9, -176, 18, 176, 5), BARK, DARK, 3), line('M-16 -18H16M-16 -42H16M-16 -66H16M-16 -90H16', '#e0a56c', 5), fill(`${oval(0, -186, 32, 20)}${oval(-18, -172, 18, 13)}${oval(18, -172, 18, 13)}`, GREEN)] },
        { x: 332, y: G, art: [both(box(-8, -84, 16, 84, 5), BARK, DARK, 3)] },
        { art: [line(`M122 ${rope(122)}L332 ${rope(332)}`, '#f0d09a', 3.5)] },
        { x: x + 6, y: rope(x + 6), art: [both('M-26 4Q-16 -12 0 -10Q18 -12 26 4Q0 -2 -26 4Z', '#8fd16a', LEAF, 2), line('M-12 2L-4 18M12 2L4 18', LEAF, 2.5)] },
      ]
    },
    front: t => shout('Ві-і-і!', 230, 60, t, 1.1, '#fff', 30),
  },
  owl: {
    seconds: 2.7,
    hero: [[0, WAIT], [0.6, 104], [0.8, 108], [1.35, 170, -72], [1.8, 252, -72], [2.3, 322, 0], [2.7, END]],
    still: [0.8, 2.3],
    back: (t) => {
      const p = poseAt([[0, 170, -138], [0.2, 170, -138], [0.8, 110, -58], [1.35, 172, -130], [1.8, 254, -130], [2.3, 324, -58], [2.7, 380, -140]], t)
      return [
        { x: 190, y: G - 134, art: [line('M60 -4Q0 6 -40 2', BARK, 8), fill(`${oval(56, -8, 26, 16)}${oval(-36, -2, 12, 8)}`, GREEN)] },
        { x: 220, y: G, art: THICKET },
        { x: p.x, y: G + p.y, art: OWL(t > 0.2 ? Math.sin(t * 16) * 16 : -12) },
      ]
    },
    front: t => shout('Угу!', 190, 50, t, 0.05, '#ffe08a', 30),
  },
  mole: {
    seconds: 2.7,
    hero: [[0, WAIT], [0.55, 120, 4, { hop: 34 }], [0.7, 120, 26, { o: 0, s: 0.8 }], [1.85, 304, 26, { o: 0, s: 0.8 }], [2, 306, 0, { hop: 20 }], [2.7, END, 0, { hop: 10 }]],
    still: [0.4, 2],
    back: (t) => {
      const dig = poseAt([[0.7, 120], [1.85, 304]], t).x
      const up = t < 0.8 ? 1 - ramp(t, 0.5, 0.7) : ramp(t, 1.7, 1.95)
      const hole = (x: number): Item => ({ x, y: G, art: [both('M-32 2Q-26 -10 0 -10Q26 -10 32 2Z', '#8a5a3a', DARK, 2), fill(oval(0, -3, 19, 5), '#3a2430')] })
      return [
        { x: 212, y: G, r: t > 1 && t < 1.6 ? Math.sin(t * 60) * 2 : 0, art: [both('M-44 0Q-46 -60 -20 -82Q10 -104 32 -70Q50 -40 44 0Z', '#a9a3bd', '#7d7694', 3), line('M-20 -50q12 -8 22 0M6 -26h18', '#7d7694', 3), fill(`${oval(-18, -82, 14, 6)}${oval(14, -88, 12, 5)}`, GREEN)] },
        hole(120), hole(304),
        ...(t > 0.7 && t < 1.85 ? [{ x: dig, y: G, art: [both('M-28 2Q-16 -16 0 -16Q16 -16 28 2Z', '#8a5a3a', DARK, 2)] }] : []),
        ...(up > 0.05 ? [{ x: t < 0.8 ? 156 : 340, y: G, s: up, art: t < 0.8 ? MOLE : MOLE_IN_THE_SUN }] : []),
      ]
    },
    front: t => shout('Сюди!', 160, 120, t, 0.05, '#ffe08a', 28),
  },
  fern: {
    seconds: 2.6,
    hero: [[0, WAIT], [0.5, 126, -38, { hop: 22 }], [1.2, 150, -128], [1.6, 246, -128], [2.05, 320, 0], [2.6, END]],
    still: [0.4, 2.05],
    back: (t) => {
      const p = poseAt([[0, 126, -36], [0.5, 126, -36], [1.2, 150, -126], [1.6, 246, -126], [2.05, 320, 0], [2.6, 300, -50]], t)
      // and waves after him
      p.x += Math.sin((t - 2.1) * 26) * 16 * pulse(t, 2.1, 2.6)
      return [
        { x: 240, y: G, art: BUSH(94, 34) },
        { x: FERN_X, y: G, s: 1.08, art: FERN },
        { x: FERN_X, y: G, art: youngFrond(p.x - FERN_X, p.y, 1 - ramp(t, 0.5, 1.25)) },
      ]
    },
  },
  bees: {
    seconds: 2.7,
    hole: [136, 290],
    hero: [[0, WAIT], [0.5, 108, -4, { hop: 14 }], [1, 124, -58], [1.8, 296, -58, { hop: 12, hops: 2 }], [2.2, 318, -2], [2.7, END, 0, { hop: 8 }]],
    still: [0.4, 2.25],
    back: (t) => {
      const p = poseAt([[0, 108, -2], [0.5, 108, -2], [1, 124, -56], [1.8, 296, -56, { hop: 12, hops: 2 }], [2.2, 318, 0]], t)
      return [
        { x: p.x, y: G + p.y, art: [line('M-36 0L-30 -84M36 0L30 -84', '#f0d09a', 2), both('M-42 -4Q0 14 42 -4Q20 -12 0 -4Q-20 -12 -42 -4Z', '#8fd16a', LEAF, 2)] },
        ...[-34, -22, 22, 34].map((dx, i) => ({ x: p.x + dx, y: G + p.y - 88 - (i % 3 ? 14 : 0) + Math.sin(t * 9 + i * 2) * 4, art: BEE(t + i) })),
        // the smallest one flies backwards
        { x: p.x - 60, y: G + p.y - 58 + Math.sin(t * 11) * 7, s: 0.72, flip: true, art: BEE(t + 7) },
      ]
    },
    front: t => shout('Дз-з-з!', 190, 50, t, 0.8, '#ffe08a', 28),
  },
} satisfies Record<string, Obstacle>

/* ---------- Places ---------- */

/** A row of trees far away, moving slower than the road; `pine` — triangles instead of round crowns */
function woods(shift: number, crown: string, trunk: string, step: number, s: number, pine = false): Item[] {
  const n = Math.ceil(480 / step) + 2
  const first = Math.floor(shift / step)
  return Array.from({ length: n }, (_, i) => ({
    x: (first + i) * step - shift + ((first + i) % 2) * step * 0.2, y: G, s: s * (1 + ((first + i) % 3) * 0.08),
    art: pine
      ? [fill(box(-6, -30, 12, 30), trunk), fill('M-44 -24L0 -96L44 -24ZM-34 -70L0 -134L34 -70ZM-24 -112L0 -166L24 -112Z', crown)]
      : [fill(box(-8, -80, 16, 80), trunk), fill(`${oval(0, -120, 48, 44)}${oval(-30, -92, 30, 26)}${oval(30, -92, 30, 26)}`, crown)],
  }))
}
export const FLOWERS: Shape[] = [line('M-12 0V-16M4 0V-22M18 0V-13', LEAF, 2.5), fill(oval(-12, -18, 5.5), '#ff8fb1'), fill(oval(4, -24, 6), '#fff'), fill(oval(4, -24, 2.4), '#ffd76b'), fill(oval(18, -15, 5), '#ffd76b')]
const TWIGS: Shape[] = [fill(`${oval(-12, -4, 9, 4)}${oval(10, -3, 8, 3.5)}`, '#e08a4c'), fill(oval(0, -8, 7, 4), '#ffc94d')]
const FERNS: Shape[] = [line('M0 0Q-4 -20 -18 -24M0 0Q0 -26 2 -32M0 0Q6 -20 20 -22', LEAF, 4)]
const ROOMS = {
  grove: {
    wall: '#c9eef2', stripe: '', floor: '#7cc47f', board: '#a3de98', pit: '#4f7f5a',
    far: c => [{ x: 90, y: 40, art: [fill(oval(0, 0, 70), 'glow'), fill(oval(0, 0, 22), '#ffe08a')] }, ...woods(c * 0.12, '#b5e3bd', '#cdb79a', 110, 0.8), ...woods(c * 0.3 + 50, '#93d3a0', '#b99a78', 170, 1.05)],
    decor: i => [{ x: 10, y: G, art: i % 2 ? FERNS : FLOWERS }],
  },
  autumn: {
    wall: '#ffe9cf', stripe: '', floor: '#c08f5c', board: '#e0b27a', pit: '#7f5a3e',
    far: c => [...woods(c * 0.12, '#ffd49a', '#d9b48c', 110, 0.8), ...woods(c * 0.3 + 50, '#f7b673', '#c2936a', 170, 1.05), ...Array.from({ length: 7 }, (_, i) => ({ x: ((i * 77 - c * 0.5) % 480 + 480) % 480, y: 30 + (i * 53) % 130, r: i * 50, art: [fill(oval(0, 0, 6, 3.5), i % 2 ? '#e08a4c' : '#ffc94d')] }))],
    decor: i => [{ x: 10, y: G, art: i % 2 ? FERNS : TWIGS }],
  },
  deep: {
    wall: '#b5dcc4', stripe: '', floor: '#5f9a6a', board: '#7fbb83', pit: '#3a5f4a',
    far: c => [...woods(c * 0.12, '#97cbab', '#a3b59a', 84, 1, true), ...woods(c * 0.3 + 50, '#74b48d', '#8a8f6e', 140, 1.2, true)],
    decor: i => [{ x: 10, y: G, s: i % 2 ? 1 : 0.55, art: i % 2 ? FERNS : mushroom(40, '#ffb43d') }],
  },
  wood: {
    wall: '#343a6e', stripe: '', floor: '#4f7278', board: '#6a9492', pit: '#1f2348',
    far: c => [...Array.from({ length: 10 }, (_, i) => ({ x: (i * 97) % 480, y: 10 + (i * 37) % 70, art: [fill(oval(0, 0, 1.4), '#fff', 0.9)] })), { x: 96, y: 44, art: [fill(oval(0, 0, 50), 'glow'), fill(oval(0, 0, 18), '#fff3c9')] }, ...woods(c * 0.12, '#414a82', '#3a3f70', 84, 1, true), ...woods(c * 0.3 + 50, '#4a5a8c', '#3f4674', 140, 1.2, true)],
    decor: i => [{ x: 10, y: G, art: FERNS }, { x: 60 + (i % 2) * 40, y: 96 + (i % 3) * 18, art: [fill(oval(0, 0, 15), 'glow'), fill(oval(0, 0, 3), '#fff6cf')] }],
  },
} satisfies Record<string, Room>

/* ---------- Finales ---------- */

/** The bear cannot sleep without the toy; then his snoring makes the best swing */
const bear: Finale = {
  night: t => 0.34 * ramp(t, 5, 6),
  hero: (t) => {
    if (t > 6 && t < 10.5) return { x: 224, y: -56 * (1 - Math.cos((t - 6) * (4 * Math.PI) / 4.5)), r: Math.sin(t * 3) * 10, moving: false }
    return poseAt([[0, WAIT], [1.5, 190], [2.2, 190], [2.9, 100], [3.4, 100, 0, { hop: 60 }], [4.5, 262, 0, { face: 1 }], [5.4, 262, 0, { face: 1 }], [6, 224, 0, { face: 1 }], [11, 224, 0, { face: 1 }]], t)
  },
  back: (t) => {
    const asleep = t > 5.2
    const breath = asleep ? Math.sin((t - 6) * 2.8) * 3 : 0
    const toy = t < 3.15 ? { x: 112, y: G - 86 } : t < 4.5 ? { x: poseAt([[3.15, 112], [3.4, 112], [4.5, 276]], t).x, y: G - 40 } : { x: 276 + 48 * ramp(t, 4.5, 4.9), y: G - 40 + 16 * ramp(t, 4.5, 4.9) }
    return [
      { x: 62, y: G, art: [both(box(-10, -220, 20, 220, 5), BARK, DARK, 3), line('M4 -94Q40 -92 64 -82', BARK, 8), fill(oval(66, -84, 14, 8), GREEN)] },
      { x: 350, y: G, art: [
        fill(`${oval(-34, -6, 20, 10)}${oval(34, -6, 20, 10)}`, '#a06a45'), fill(oval(0, -42, 46, 44 + breath), '#b97b4b'), fill(oval(0, -34, 28, 28 + breath), '#e9c9a0'),
        fill(`${oval(-28, -122, 12)}${oval(28, -122, 12)}`, '#a06a45'), fill(oval(0, -98, 38, 32), '#b97b4b'), fill(oval(0, -86, 17, 13), '#e9c9a0'), fill(oval(0, -93, 6, 4.4), INK), cheeks(-88, 27),
        asleep ? line('M-21 -104q5 5 10 0M11 -104q5 5 10 0', INK, 3) : eyes(-104, 15, 0, 3.4), asleep ? fill(oval(0, -80, 4 + breath, 4 + breath), INK) : line(t < 4.7 ? 'M-6 -78q6 -6 12 0' : 'M-6 -81q6 6 12 0', INK, 2.6),
        ...(t < 4.4 ? [fill(oval(-17, -94 + ((t * 26) % 24), 3, 4.4), '#5dbbea')] : []),
      ] },
      { ...toy, s: 0.62, art: BUNNY },
      { x: 350, y: G, o: t > 4.8 ? 1 : 0, art: [line('M-40 -58Q-34 -30 -14 -30M40 -58Q34 -30 -2 -28', '#a06a45', 15)] },
    ]
  },
  front: t => t > 6
    ? [0, 1, 2].map((i) => {
        const k = (t * 0.45 + i / 3) % 1
        return { x: 320 - k * 90, y: 90 - k * 60, o: Math.sin(k * Math.PI), art: [{ text: 'Хр-р', size: 16 + i * 4, f: '#fff3c9', stroke: INK, w: 4 }] }
      })
    : shout('А-а-а…', 350, 56, t, 0.8, '#8fd1f2', 28),
}

/** Everything has stuck to the hedgehog's needles: what a Christmas tree! */
const THINGS: [number, number][] = [[-30, -42], [30, -50], [-22, -74], [22, -84], [0, -100], [-38, -18], [38, -22]]
/** From a round hedgehog (0) to a fir tree (1); the point is counted from his middle */
const fir = (x: number, y: number, k: number) => ({ x: x * (1 + k * ((y + 56) / 100 - 0.85)), y: y * (1 + k * 0.14) })
const hedgehog: Finale = {
  night: t => 0.36 * ramp(t, 5, 5.8),
  hero: [[0, WAIT], [1.5, 150], [2, 120, 0, { hop: 30, face: 1 }], [3.4, 120, 0, { face: 1 }], [4.2, 240], [4.8, 240, 0, { hop: 70 }], [5.8, 176, 0, { face: 1 }], [11, 176, 0, { hop: 20, hops: 8, face: 1 }]],
  back: (t) => {
    const x = poseAt([[0, 430], [1, 400], [1.9, 230], [2.9, 340], [11, 340]], t).x
    const ball = t < 3
    const tree = ramp(t, 4.8, 5.4)
    const needles = Array.from({ length: 26 }, (_, i) => {
      const a = (i / 26) * Math.PI * 2
      const r = i % 2 ? 1 : 0.78
      const at = fir(Math.cos(a) * 52 * r, Math.sin(a) * 56 * r, tree)
      return `${i ? 'L' : 'M'}${at.x} ${at.y}`
    }).join('') + 'Z'
    const things: Item[] = THINGS.map(([dx, dy], i) => {
      const on = t > 0.4 + i * 0.3
      const at = fir(dx, dy + 54, tree)
      return { x: at.x, y: at.y - 54, o: on ? 1 : 0, s: i % 3 === 1 ? 0.5 : 1, art: i % 3 === 0 ? [fill(oval(0, 0, 9), '#ff6f7d'), line('M0 -8q2 -6 6 -6', LEAF, 2.5)] : i % 3 === 1 ? mushroom(20, '#ffb43d').slice(0, 2) : [fill('M-5 -10H5V2L12 6Q10 12 2 10L-5 6Z', i === 2 ? '#5dbbea' : '#b38cff'), line('M-5 -6H5', '#fff', 2.5)] }
    })
    // the whole hedgehog turns while it is a ball, so its things are placed by hand
    const turn = ball ? (x - 340) * 1.2 : 0
    const a = (turn * Math.PI) / 180
    const bounce = t > 6 ? Math.abs(Math.sin((t - 6) * 4.6)) * 10 : 0
    const at = (item: Item): Item => ({ ...item, x: x + item.x! * Math.cos(a) - (item.y! + 54) * Math.sin(a), y: G - 54 - bounce + item.x! * Math.sin(a) + (item.y! + 54) * Math.cos(a), r: turn })
    const star = poseAt([[4.2, 254, -44], [4.5, 260, -120], [4.9, 340, -120, { hop: 20 }], [11, 340, -120]], t)
    return [
      { x, y: G - 54 - bounce, r: turn, art: [both(needles, '#8a5f48', '#6b4636', 3), ...(tree ? [{ ...both(needles, '#4fae6e', '#2f7f50', 3), o: tree }] : [])] },
      ...(ball ? [] : [{ x, y: G - bounce, art: [fill(oval(0, -38, 25, 27), '#f0d3ac'), eyes(-44, 9), fill(oval(0, -35, 5, 4), INK), cheeks(-33, 17), t > 5 ? smile(-27) : line('M-4 -24q4 -5 8 0', INK, 2.4), fill(`${oval(-14, -3, 10, 5)}${oval(14, -3, 10, 5)}`, '#e2bd90')] }]),
      ...things.map(at),
      ...(t > 4.2 ? [{ x: star.x, y: G + star.y - bounce, art: [{ text: '⭐', size: 30 }] }] : []),
    ]
  },
  front: (t) => {
    const bounce = t > 6 ? Math.abs(Math.sin((t - 6) * 4.6)) * 10 : 0
    return [
      ...shout('Ой, лечу-у!', 240, 70, t, 1, '#ffe08a', 28),
      ...(t > 5 ? THINGS.map(([dx, dy], i) => ({ x: 340 + fir(dx, dy + 54, 1).x * 0.8, y: G + dy - 14 - bounce, o: 0.55 + 0.45 * Math.sin(t * 6 + i * 2), art: [fill(oval(0, 0, 20), 'glow'), fill(oval(0, 0, 4.5), candyColor(i))] })) : []),
      ...(t > 5 ? [{ x: 340, y: G - 130 - bounce, art: [fill(oval(0, 0, 60), 'glow')] }] : []),
      ...(t > 5.6 ? Array.from({ length: 22 }, (_, i) => ({ x: (i * 67 + Math.sin(t + i) * 14) % 480, y: ((t * (26 + (i % 4) * 8) + i * 41) % 290) - 10, o: ramp(t, 5.6, 6.6), art: [fill(oval(0, 0, 2 + (i % 3)), '#fff')] })) : []),
    ]
  },
}

/** The first meeting with the ladybug: they come down from the high stump together */
const glide = (t: number) => {
  const k = ramp(t, 5.6, 8.6)
  return { x: 300 - 170 * k + Math.sin(k * Math.PI * 4) * 34 * (1 - k * 0.5), y: -112 * (1 - k), r: Math.cos(k * Math.PI * 4) * 12 * (1 - k) }
}
const stump: Finale = {
  hero: (t) => {
    if (t > 5.6 && t < 8.6) return { x: glide(t).x - 18, y: glide(t).y - 6, r: glide(t).r, moving: false }
    return poseAt(t < 6
      ? [[0, WAIT], [1.6, 190], [2.4, 226], [2.8, 254, -40, { hop: 18 }], [3.3, 262, -76, { hop: 18 }], [3.9, 296, -112, { hop: 16 }], [4.6, 296, -112, { hop: 8 }], [5.6, 282, -118, { face: 1 }]]
      : [[8.6, 112, 0], [11, 112, 0, { hop: 22, hops: 4, face: 1 }]], t)
  },
  still: [5, 8.6],
  friend: {
    who: 'ladybug',
    onFoot: true,
    track: t => t < 5
      ? { x: 342 + Math.sin(t * 40) * 1.2, y: -112, face: -1, moving: false }
      : t < 5.6
        ? poseAt([[5, 342, -112, { face: -1 }], [5.6, 328, -118, { face: -1 }]], t)
        : t < 8.6
          ? { x: glide(t).x + 28, y: glide(t).y - 6, r: glide(t).r, face: -1, moving: false }
          : poseAt([[8.6, 158, 0, { face: -1 }], [11, 190, 0, { hop: 18, hops: 4, face: -1 }]], t),
  },
  back: t => [
    { x: 326, y: G, art: STUMP(112, 50) },
    ...[[262, 40], [270, 76]].map(([x, h]) => ({ x: x!, y: G - h!, art: [both('M-26 0Q-22 -10 12 -8V10Q-18 12 -26 0Z', '#ffb43d', '#fff', 2)] })),
    ...(t < 8.8 ? [] : [{ x: 130, y: G, art: [both('M-58 -2Q0 10 58 -2Q30 -12 0 -4Q-30 -12 -58 -2Z', '#8fd16a', LEAF, 2)] }]),
  ],
  front: t => [
    ...(t > 5 && t <= 8.8 ? [{ x: t < 5.6 ? 300 : glide(t).x, y: G - (t < 5.6 ? 112 : 0) + (t < 5.6 ? 0 : glide(t).y), r: t < 5.6 ? 0 : glide(t).r, art: [both('M-58 -4Q0 18 58 -4Q60 -10 52 -8Q0 6 -52 -8Q-60 -10 -58 -4Z', '#8fd16a', LEAF, 2)] }] : []),
    ...shout('Високо…', 340, 56, t, 0.8, '#8fd1f2', 26), ...shout('Разом!', 280, 46, t, 4.5, '#ffe08a', 32), ...(t > 9 ? sparkle(t, 150, 130) : []),
  ],
}

/** The fireflies draw a dragon in the sky, and it can be ridden */
const flight = (t: number) => ({ x: 206 + 118 * Math.cos(t * 1.5), y: G - 92 - 44 * Math.sin(t * 3) })
const seat = (t: number) => {
  const p = flight(t - 0.5)
  return { x: p.x, y: p.y - G - 10 }
}
const dragon: Finale = {
  hero: (t) => {
    if (t < 5) return poseAt([[0, WAIT], [1.5, 170], [2.4, 170], [2.8, 170, 0, { hop: 14 }], [5, 170]], t)
    const k = t < 8 ? ramp(t, 5, 5.7) : 1 - ramp(t, 9, 9.8)
    const ride = seat(t)
    const home = t < 8 ? 170 : 110
    const back = flight(t - 0.6).x
    return k > 0
      ? { x: home + (ride.x - home) * k, y: ride.y * k, moving: false, face: ride.x >= back ? 1 : -1 }
      : poseAt([[9.8, 110], [11, 110, 0, { hop: 20, hops: 2, face: 1 }]], t)
  },
  still: [5, 9.8],
  back: (t) => {
    const gather = (i: number) => ramp(t, 2.2 + (i % 5) * 0.15, 3.8 + (i % 5) * 0.15)
    const head = flight(t)
    const left = flight(t - 0.1).x > head.x
    return [
      ...Array.from({ length: 22 }, (_, i) => {
        const lag = flight(t - i * 0.075)
        const own = { x: (i * 79) % 460 + Math.sin(t * 2 + i) * 14, y: 40 + (i * 47) % 130 + Math.cos(t * 1.7 + i) * 12 }
        const k = gather(i)
        const size = k > 0.5 ? Math.max(3, 11 - Math.abs(i - 5) * 0.55) : 3
        return { x: own.x + (lag.x - own.x) * k, y: own.y + (lag.y - own.y) * k, art: [fill(oval(0, 0, size * 2.6), 'glow'), fill(oval(0, 0, size), i % 2 ? '#fff6cf' : '#ffe08a')] }
      }).reverse(),
      ...(t > 4
        ? [{ x: head.x, y: head.y, flip: left, o: ramp(t, 4, 4.5), art: [
            fill(oval(4, 0, 44), 'glow'), line('M-8 -12L-18 -28M4 -14L0 -32', '#ffd76b', 4), line('M-14 10Q-24 14 -26 24', '#ffd76b', 3),
            both('M-18 -6Q-14 -18 4 -17Q14 -16 18 -8Q36 -8 36 2Q34 12 14 13Q-18 16 -18 -6Z', '#ffe08a', '#fff6cf', 2), fill(oval(5, -7, 4, 5), INK), fill(oval(6.4, -9, 1.5), '#fff'), line('M16 6q8 3 16 -1', INK, 2.4), fill(oval(8, 4, 4, 2.6), '#ff8fb1'),
          ] }]
        : []),
    ]
  },
  front: (t) => {
    const y = -70 + 130 * ramp(t, 7.4, 8.6)
    const on = ramp(t, 8.6, 9)
    return [...shout('Блим!', 240, 80, t, 2, '#ffe08a', 30), ...(t > 7.4 ? [bigLantern(406, y, on, '#7ccf8a')] : []), ...(t > 9 ? sparkle(t, 406, y + 20, 8) : [])]
  },
}

/* ---------- Four lessons ---------- */

const f = FOREST_OBSTACLES as Record<keyof typeof FOREST_OBSTACLES, Obstacle>
const d = DESERT_OBSTACLES as Record<keyof typeof DESERT_OBSTACLES, Obstacle>
const h = HOUSE_OBSTACLES
export const FOREST = {
  grove: { room: ROOMS.grove, finale: bear, obstacles: [f.mushrooms, f.log, f.bush, f.beaver, f.caterpillar, f.hollow, f.acorns, h.mice] },
  autumn: { room: ROOMS.autumn, finale: hedgehog, obstacles: [f.woodpecker, f.owl, f.mole, f.zip, h.umbrella, f.fern, f.bees, d.scarab] },
  deep: { room: ROOMS.deep, finale: stump, obstacles: [f.caterpillar, h.web, f.hollow, f.log, f.mushrooms, d.snake, f.beaver, f.bush] },
  wood: { room: ROOMS.wood, finale: dragon, obstacles: [f.owl, f.zip, h.mice, f.fern, f.mole, f.bees, f.woodpecker, h.umbrella] },
} satisfies Record<string, Run>
