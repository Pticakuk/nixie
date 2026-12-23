import type { Finale, Obstacle, Room, Run } from './run'
import type { Item, Shape } from './stage'
import { DESERT_OBSTACLES } from './desert'
import { BUNNY } from './forest-kit/animals'
import { BUSH, FLOWERS, FOREST_OBSTACLES, WATER } from './forest'
import { HOUSE_OBSTACLES, MOUSE, bigLantern, drop, sparkle } from './house'
import { candyColor } from './look'
import { SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/**
 * The meadow: the first four lessons. The wind carries the big lanterns away (that is why the ant sets off),
 * and the first friend is found: Тихон the snail, forgotten in hide-and-seek.
 */
const G = STAGE.ground
const INK = '#3b2a4f'
const END = WAIT + SLOT
const GREEN = '#5cb978'
const LEAF = '#459a60'
const WOOD = '#d39a66'
const DARK = '#8a5a3a'
export const RAINBOW = ['#ff8f9c', '#ffb86b', '#ffe07a', '#8fd98f', '#7cc4f2', '#b59cf2']

/* ---------- Who and what is here ---------- */

const eyes = (y: number, dx = 7, x = 0, r = 3): Shape => fill(`${oval(x - dx, y, r, r * 1.3)}${oval(x + dx, y, r, r * 1.3)}`, INK)
const shut = (y: number, dx = 7, x = 0): Shape => line(`M${x - dx - 4} ${y}q4 -6 8 0M${x + dx - 4} ${y}q4 -6 8 0`, INK, 2.6)
const cheeks = (y: number, dx = 13, x = 0): Shape => fill(`${oval(x - dx, y, 4, 2.8)}${oval(x + dx, y, 4, 2.8)}`, '#ff8fb1', 0.7)

const HOPPER: Shape[] = [
  line('M-18 -18L-34 -44L-46 0M-8 -16L-20 -40L-28 0', LEAF, 5), line('M14 -14L20 0M22 -14L30 0', LEAF, 4),
  both('M-46 -22Q-20 -34 24 -30Q34 -20 24 -12Q-16 -8 -46 -22Z', '#8fd16a', LEAF, 2), line('M36 -38Q44 -62 62 -64M32 -38Q36 -64 48 -70', LEAF, 2.5),
  both(oval(34, -28, 14, 13), '#a8dc6a', LEAF, 2), fill(oval(38, -31, 3, 4), INK), line('M38 -21q5 2 8 -2', INK, 2),
]
const FENCE: Shape[] = [both('M-20 0V-44L-13 -54L-6 -44V0ZM6 0V-44L13 -54L20 -44V0Z', '#fff3e4', '#d9c6a0', 2), line('M-26 -34H26M-26 -15H26', '#d9c6a0', 6)]
/** From above, the wings open and close */
const butterfly = (i: number, t: number): Shape[] => {
  const w = 0.55 + 0.45 * Math.abs(Math.sin(t * 9 + i))
  return [
    both(`M0 -2Q${-30 * w} -26 ${-34 * w} -6Q${-32 * w} 4 0 2ZM0 -2Q${30 * w} -26 ${34 * w} -6Q${32 * w} 4 0 2Z`, candyColor(i), '#fff', 2), both(`M0 2Q${-24 * w} 4 ${-20 * w} 14Q${-10 * w} 16 0 4ZM0 2Q${24 * w} 4 ${20 * w} 14Q${10 * w} 16 0 4Z`, candyColor(i + 2), '#fff', 2),
    line('M0 -8V10M0 -8L-5 -16M0 -8L5 -16', INK, 3),
  ]
}
function cow(nod: number, happy: boolean): Shape[] {
  const x = 78 + nod * 6
  const y = -84 + nod * 50
  return [
    line('M-58 -70Q-76 -60 -72 -30', '#e7dfe8', 4), fill(oval(-72, -26, 5, 8), DARK),
    line('M-44 -30V-4M36 -30V-4', '#d9d0dd', 12), line('M-30 -30V-4M50 -30V-4', '#fff', 12), line('M-44 -3h1M-30 -3h1M36 -3h1M50 -3h1', INK, 12), fill(oval(6, -32, 12, 8), '#ffc3d2'),
    both(box(-60, -84, 122, 54, 22), '#fff', '#d9d0dd', 2.5), fill(`${oval(-30, -66, 17, 13)}${oval(14, -50, 15, 10)}`, '#8a6f86'),
    line(`M52 -64L${x} ${y}`, '#fff', 24), both(`M${x - 12} ${y - 14}l-6 -13M${x + 12} ${y - 14}l6 -13`, 'none', '#e0b04a', 5), fill(`${oval(x - 22, y - 8, 9, 5)}${oval(x + 22, y - 8, 9, 5)}`, '#8a6f86'),
    both(oval(x, y, 19, 20), '#fff', '#d9d0dd', 2), fill(oval(x, y + 12, 16, 11), '#ffc3d2'), fill(`${oval(x - 6, y + 11, 2.4)}${oval(x + 6, y + 11, 2.4)}`, '#c97f96'), happy ? shut(y - 3, 8, x) : eyes(y - 4, 8, x, 2.6),
  ]
}
const PUMPKIN = (f = '#ff9f4d'): Shape[] => [both(`${oval(-13, -15, 14, 15)}${oval(13, -15, 14, 15)}`, f, '#e07f2e', 2), both(oval(0, -15, 13, 16), f, '#e07f2e', 2), line('M0 -31q0 -8 7 -10', LEAF, 5)]
export const cloud = (mood: 'sad' | 'happy', grey = 0): Shape[] => [
  fill(`${oval(-34, 4, 28, 20)}${oval(34, 4, 30, 21)}`, '#fff'), fill(`${oval(-10, -12, 30, 27)}${oval(18, -6, 26, 23)}`, '#fff'), fill(oval(0, 10, 46, 17), '#fff'),
  ...(grey ? [{ ...fill('M-58 12Q0 24 60 12Q48 27 0 27Q-46 27 -58 12Z', '#c9d6ea'), o: grey }] : []),
  ...(mood === 'happy' ? [shut(0, 11), fill('M-8 7Q0 22 8 7Z', INK)] : [eyes(0, 11), line('M-5 12q5 -6 10 0', INK, 2.6)]), cheeks(8, 21),
]
export const gust = (t: number, k: number): Item[] => [0, 1, 2, 3].map(i => ({ x: ((t * 420 + i * 170) % 640) - 80, y: 50 + i * 34, o: 0.8 * k, art: [line('M-46 0H10Q30 0 28 -13Q22 -22 14 -13M-30 11H24', '#fff', 4)] }))

/* ---------- Obstacles ---------- */

const ARC = [0, 30, 60, 90, 120, 150, 180].map(a => ({ x: 206 - 102 * Math.cos((a * Math.PI) / 180), y: -64 * Math.sin((a * Math.PI) / 180) }))
const MILL = { x: 216, y: -98, r: 76 }
export const MEADOW_OBSTACLES = {
  puddles: {
    seconds: 2.4,
    hero: [[0, WAIT], [0.35, 80], [1.95, 332, 0, { hop: 40, hops: 4 }], [2.4, END]],
    back: () => [143, 206, 269].map(x => ({ x, y: G + 3, art: [both(oval(0, 0, 27, 6), '#7cc9f0', '#fff', 1.5)] })),
    front: t => [
      ...[143, 206, 269].flatMap((x, i) => {
        const k = (t - 0.72 - i * 0.4) / 0.5
        return k > 0 && k < 1 ? [-3, -2, -1, 1, 2, 3].map(d => ({ x: x + d * 15 * k, y: G - Math.sin(k * Math.PI) * (50 - Math.abs(d) * 9), o: 1 - k * 0.6, art: [fill(oval(0, 0, 5, 6), '#7cc9f0')] })) : []
      }),
      ...shout('Хлюп!', 206, 90, t, 1, '#8fd1f2', 32),
    ],
  },
  hopper: {
    seconds: 2.6,
    hero: [[0, WAIT], [0.5, 128, -30, { hop: 26 }], [0.7, 128, -30], [2.1, 312, -30, { hop: 84, hops: 2 }], [2.6, END, 0, { hop: 16 }]],
    still: [0.4, 2.2],
    back: (t) => {
      const p = poseAt([[0, 128], [0.7, 128], [2.1, 312, 0, { hop: 84, hops: 2 }]], t)
      return [...[174, 266].map(x => ({ x, y: G, art: FENCE })), { x: p.x, y: G + p.y, r: p.y < -4 ? -8 : 0, art: HOPPER }]
    },
    front: t => shout('Стриб!', 190, 46, t, 0.75, '#a8dc6a', 30),
  },
  dandelion: {
    seconds: 2.6,
    hole: [130, 294],
    hero: [[0, WAIT], [0.5, 96], [1.3, 176, -84, { r: -6 }], [2.1, 318, 0, { r: 6 }], [2.2, 322], [2.6, END]],
    still: [0.55, 2.1],
    back: (t) => {
      const seed: Shape[] = [line('M0 0V-34M0 -34L-20 -52M0 -34L-11 -58M0 -34V-62M0 -34L11 -58M0 -34L20 -52', '#fff', 2.5), fill([[-20, -52], [-11, -58], [0, -62], [11, -58], [20, -52]].map(([x, y]) => oval(x!, y!, 4)).join(''), '#fff'), fill(oval(0, 2, 2.5, 5), DARK)]
      const p = poseAt([[0, 110, -50], [0.5, 110, -50], [1.3, 180, -140], [2.1, 322, -56], [2.6, 350, -130]], t)
      return [
        { x: 110, y: G, art: [line('M0 0Q-4 -30 0 -62', LEAF, 5), line('M0 0q-20 -4 -24 -16M0 0q18 -2 24 -14', LEAF, 5), ...(t < 0.5 ? [fill(oval(0, -74, 23), '#fff', 0.85), line('M0 -74L-20 -84M0 -74L20 -84M0 -74V-97M0 -74L-14 -60M0 -74L14 -60', '#d9d0dd', 1.5)] : []), fill(oval(0, -70, 5), DARK)] },
        ...(t > 0.5 ? [1, 2, 3, 4].map(i => ({ x: 110 + (t - 0.5) * (90 + i * 26), y: 130 - i * 8 - (t - 0.5) * (12 + i * 14) + Math.sin(t * 4 + i) * 8, s: 0.5, r: Math.sin(t * 3 + i) * 16, art: seed })) : []),
        ...(t > 0.45 ? [{ x: p.x, y: G + p.y, s: 1.25, r: Math.sin(t * 5) * 6, art: seed }] : []),
      ]
    },
    front: t => shout('Фу-у-ух!', 130, 60, t, 0.4, '#fff', 28),
  },
  cow: {
    seconds: 2.6,
    hero: [[0, WAIT], [0.5, 112], [0.85, 162, -86, { hop: 24 }], [1.5, 262, -86], [1.95, 324, 0, { r: 20 }], [2.05, 330, 0, { r: 0 }], [2.6, END]],
    back: t => [{ x: 210, y: G, art: cow(ramp(t, 0.9, 1.4) * (1 - ramp(t, 2.2, 2.6)), t > 0.8) }],
    front: t => shout('Му-у-у!', 290, 60, t, 0.9, '#fff', 32),
  },
  butterflies: {
    seconds: 2.5,
    hole: [118, 290],
    hero: [[0, WAIT], [0.6, 98], [2.1, 310, 0, { hop: 34, hops: 5 }], [2.5, END]],
    back: t => [0, 1, 2, 3].map((i) => {
      const k = drop(t, i, 0.12)
      return { x: 140 + i * 42.4, y: 60 + (i % 2) * 34 + (G - 62 - (i % 2) * 34) * k + Math.sin(t * 6 + i) * 3, art: butterfly(i, t) }
    }),
  },
  laundry: {
    seconds: 2.7,
    hero: [[0, WAIT], [0.6, 120], [1.9, 300], [2.1, 316, 0, { hop: 16 }], [2.7, END]],
    back: () => [{ y: G, art: [line('M112 0V-132M312 0V-132', DARK, 7), line('M112 -126Q212 -108 312 -126', '#fff', 3)] }],
    front: (t) => {
      const x = poseAt([[0, WAIT], [0.6, 120], [1.9, 300]], t).x
      const on = t > 1.15 && t < 2.05
      const off = ramp(t, 2.05, 2.6)
      return [
        ...[[146, '#ff8fb1'], [264, '#ffd76b']].map(([at, c]) => ({ x: at as number, y: G - 118, r: Math.max(-1, Math.min(1, (x - (at as number)) / 30)) * (Math.abs(x - (at as number)) < 46 ? -14 : 0), art: [both(`M-28 0H28V82Q14 ${88 + Math.sin(t * 5) * 3} 0 82T-28 82Z`, c as string, '#fff', 2.5), line('M-18 -5V5M18 -5V5', DARK, 4)] })),
        ...(t < 1.15
          ? [{ x: 206, y: G - 114, art: [both('M-27 0H27V80Q14 88 0 80T-27 80Z', '#fff', '#cfc6ea', 2.5), line('M-18 -5V5M18 -5V5', DARK, 4)] }]
          : [{ x: x + off * 10, y: G - off * 130, r: off * -60, o: 1 - off, art: [both(`M-40 -4Q-38 -74 4 -74Q42 -74 42 -4Q30 ${-12 + Math.sin(t * 20) * 4} 16 -4T-12 -4T-40 -4Z`, '#fff', '#cfc6ea', 2.5), fill(`${oval(8, -46, 5, 7)}${oval(26, -46, 5, 7)}`, INK)] }]),
        ...(on ? shout('У-у-у!', x + 10, 100, t, 1.2, '#fff', 28) : []),
      ]
    },
  },
  rainbow: {
    seconds: 2.7,
    hole: [124, 288],
    hero: [[0, WAIT], [0.9, 90], [1, 104], ...ARC.slice(1).map((p, i) => [1.18 + i * 0.18, p.x, p.y] as [number, number, number]), [2.7, END]],
    back: (t) => {
      const k = ramp(t, 0.35, 0.95)
      const n = 24
      return [
        ...(t > 0.1 && t < 1 ? Array.from({ length: 9 }, (_, i) => ({ x: 166 + i * 10, y: 70 + ((t * 260 + i * 37) % 110), art: [line('M0 0l-2 9', '#7cc4f2', 3)] })) : []),
        ...(k ? RAINBOW.map((c, b) => ({ x: 206, y: G + 3, art: [line(Array.from({ length: Math.round(n * k) + 1 }, (_, i) => `${i ? 'L' : 'M'}${-(102 - b * 7) * Math.cos((i / n) * Math.PI)} ${-(64 - b * 7) * Math.sin((i / n) * Math.PI)}`).join(''), c, 8)] })) : []),
        { x: 206 - ramp(t, 1, 2) * 30, y: 46, s: 0.85, art: cloud('happy') },
      ]
    },
  },
  carrot: {
    seconds: 2.9,
    hero: [[0, WAIT], [0.5, 112], [0.8, 104, 0, { face: 1 }], [1, 112], [1.3, 100, 0, { face: 1 }], [1.4, 100], [1.75, 84, 0, { hop: 34, r: -360 }], [1.76, 85], [2.9, END]],
    back: (t) => {
      const pull = 14 + 16 * ramp(t, 0.5, 0.8) + 34 * ramp(t, 1, 1.35)
      const leaves = line('M0 0Q-18 -22 -30 -26M0 0Q-8 -30 -12 -44M0 0Q4 -32 8 -46M0 0Q16 -22 30 -28', LEAF, 7)
      const fly = (t - 1.35) / 1.1
      return [
        { x: 150, y: G, art: [both('M-36 2Q-28 -10 0 -10Q28 -10 36 2Z', '#8a5a3a', '#6b4636', 2)] },
        ...(fly < 0
          ? [{ x: 150, y: G, r: t > 0.5 ? Math.sin(t * 50) * 3 : 0, art: [both(`M-24 ${-pull}Q0 ${-pull - 14} 24 ${-pull}L${24 - pull * 0.2} 0H${-24 + pull * 0.2}Z`, '#ff9f4d', '#e07f2e', 2.5), { ...leaves, d: leaves.d!.replace(/M0 0/g, `M0 ${-pull - 6}`).replace(/Q(-?\d+) (-?\d+) (-?\d+) (-?\d+)/g, (_, a, b, c, d) => `Q${a} ${Number(b) - pull - 6} ${c} ${Number(d) - pull - 6}`) }] }]
          : [{ x: 150 + fly * 110, y: G - 40 - Math.sin(Math.min(1, fly) * Math.PI) * 130 + fly * 30, r: Math.min(1, fly) * 450, art: [both('M-24 -40Q0 -54 24 -40L2 48Q0 52 -2 48Z', '#ff9f4d', '#e07f2e', 2.5), line('M-14 -22h14M4 -4h8M-8 10h9', '#e07f2e', 2.5), line('M0 -46Q-18 -68 -30 -72M0 -46Q-8 -76 -12 -90M0 -46Q4 -78 8 -92M0 -46Q16 -68 30 -74', LEAF, 7)] }]),
      ]
    },
    front: t => shout('ЧПОК!', 160, 100, t, 1.35, '#ffb86b', 36),
  },
  scarecrow: {
    seconds: 2.6,
    hero: [[0, WAIT], [0.6, 152, -22, { hop: 12 }], [0.9, 252, -22], [1.2, 152, -22], [1.5, 252, -22], [1.95, 324, 0, { hop: 34 }], [2.6, END]],
    still: [0.5, 1.95],
    back: (t) => {
      const x = poseAt([[0, 152], [0.6, 152], [0.9, 252], [1.2, 152], [1.5, 252], [2.3, 152]], t).x
      const k = (x - 202) / 50
      return [
        ...[170, 234, 202].map((at, i) => ({ x: at, y: G, s: i === 2 ? 1.1 : 0.85, art: PUMPKIN() })),
        { x: 202, y: G - 20, art: [line('M0 0V-70', DARK, 7), line(`M${-50 * k} -66H${50 * k}`, '#5dbbea', 14), line(`M${-56 * k} -66H${-52 * k}M${52 * k} -66H${56 * k}`, '#ffd76b', 9), both('M-18 -74H18L24 -22H-24Z', '#5dbbea', '#3f9bd0', 2), fill(box(-12, -44, 14, 14, 2), '#ff8fb1')] },
        { x: 202, y: G - 112, art: [fill(oval(0, 0, 21), '#f6dca8'), line('M-12 -5l7 7m0 -7l-7 7M5 -5l7 7m0 -7l-7 7', INK, 2.6), line('M-8 9q8 6 16 0', INK, 2.6), fill('M-34 -12Q0 -22 34 -12L17 -16L12 -38Q0 -44 -12 -38L-17 -16Z', '#b97b4b'), line('M-16 -18H16', '#ff8fb1', 5)] },
      ]
    },
    front: t => shout('У-у-ух!', 202, 46, t, 0.9, '#ffe08a', 30),
  },
  windmill: {
    seconds: 2.8,
    hero: [[0, WAIT], [0.4, 110], [0.7, 140, -36, { hop: 16 }], [1.05, 162, -90], [1.4, 216, -112], [1.75, 270, -90], [2.05, 292, -36], [2.3, 326, 0], [2.8, END]],
    still: [0.6, 2.3],
    back: (t) => {
      const p = poseAt([[0.7, 140, -36], [1.05, 162, -90], [1.4, 216, -112], [1.75, 270, -90], [2.05, 292, -36]], Math.max(0.7, Math.min(2.05, t)))
      const angle = (Math.atan2(p.y - 62 - MILL.y, p.x - MILL.x) * 180) / Math.PI + Math.max(0, t - 2.05) * 120
      return [
        { x: MILL.x, y: G, art: [both('M-30 0L-20 -104Q0 -128 20 -104L30 0Z', '#fff3e4', '#d9c6a0', 3), fill('M-24 -100Q0 -138 24 -100Z', '#ff8f7a'), both('M-11 0V-24Q-11 -36 0 -36Q11 -36 11 -24V0Z', '#b97b4b', DARK, 2), fill(box(-7, -66, 14, 16, 4), '#7cc4f2')] },
        { x: MILL.x, y: G + MILL.y, r: angle, art: [0, 1, 2, 3].flatMap((i) => {
          const a = (i * Math.PI) / 2
          const at = (u: number, v: number) => `${u * Math.cos(a) - v * Math.sin(a)} ${u * Math.sin(a) + v * Math.cos(a)}`
          return [both(`M${at(18, 0)}L${at(MILL.r, 0)}L${at(MILL.r, 17)}L${at(18, 17)}Z`, candyColor(i), '#fff', 2), line(`M${at(0, 0)}L${at(MILL.r, 0)}`, DARK, 4)]
        }).concat(fill(oval(0, 0, 7), DARK)) },
      ]
    },
    front: t => shout('Ю-ху-у!', 216, 40, t, 1.2, '#fff', 28),
  },
  lilies: {
    seconds: 2.5,
    hole: [120, 292],
    hero: [[0, WAIT], [0.7, 104], [2.1, 306, 0, { hop: 30, hops: 4 }], [2.5, END]],
    back: t => [
      { art: [WATER(120, 292, t)] },
      ...[0, 1, 2].map((i) => {
        const at = 1.05 + i * 0.35
        const sink = t > at && t < at + 0.3 ? Math.sin(((t - at) / 0.3) * Math.PI) * 7 : 0
        return { x: 154.5 + i * 50.5, y: G + 5 + sink, art: [both('M-25 0Q-22 -7 0 -7Q22 -7 25 0Q20 8 0 8Q-20 8 -25 0Z', '#7ed07f', LEAF, 2), ...(i === 1 ? [fill('M6 -6Q2 -18 10 -22Q18 -18 14 -6Z', '#ffc3d2'), fill('M2 -6Q-6 -14 0 -18Q10 -14 10 -6ZM18 -6Q26 -14 20 -18Q10 -14 10 -6Z', '#ff8fb1')] : [])] }
      }),
    ],
    front: t => [0, 1, 2].flatMap((i) => {
      const k = (t - 1.05 - i * 0.35) / 0.4
      return k > 0 && k < 1 ? [-1, 1].map(d => ({ x: 154.5 + i * 50.5 + d * (22 + k * 14), y: G + 6 - Math.sin(k * Math.PI) * 22, art: [fill(oval(0, 0, 3.5, 4.5), '#bfe6fa')] })) : []
    }),
  },
} satisfies Record<string, Obstacle>

/* ---------- Places ---------- */

function hills(shift: number, y: number, colour: string, h: number): Item {
  const step = 260
  return { x: -(((shift % step) + step) % step), y, art: [fill(`M0 120${[0, 1, 2].map(i => `L${i * step} 20Q${i * step + 130} ${-h} ${(i + 1) * step} 20`).join('')}V120Z`, colour)] }
}
const clouds = (c: number, f = '#fff'): Item[] => [0, 1, 2].map(i => ({ x: ((i * 210 - c * 0.08) % 640 + 640) % 640 - 70, y: 40 + (i % 2) * 24, s: 0.8, art: [fill(`${oval(-24, 4, 22, 13)}`, f), fill(oval(0, -4, 24, 18), f), fill(oval(26, 4, 22, 13), f)] }))
const SUN = (x: number, y: number): Item => ({ x, y, art: [fill(oval(0, 0, 72), 'glow'), fill(oval(0, 0, 23), '#ffd76b')] })
const REEDS: Shape[] = [line('M-12 0V-40M0 0V-54M12 0V-34', LEAF, 3.5), line('M-12 -40v-10M0 -54v-12M12 -34v-9', '#a8714b', 8)]
const CLOVER: Shape[] = [line('M0 0V-12M14 0V-8', LEAF, 2.5), fill(`${oval(-5, -14, 5)}${oval(5, -14, 5)}`, GREEN), fill(oval(0, -20, 5), GREEN), fill(oval(14, -11, 4.5), '#ffc3d2')]
const picket = (c: number): Item => ({ x: -(((c * 0.45) % 26) + 26) % 26, y: G, art: [line('M-30 -30H520M-30 -12H520', '#e2d3bd', 5), fill(Array.from({ length: 21 }, (_, i) => `M${i * 26 - 26} 0V-36L${i * 26 - 19} -44L${i * 26 - 12} -36V0Z`).join(''), '#fff8ec')] })
const ROOMS = {
  meadow: {
    wall: '#bfe9f7', stripe: '', floor: '#86cc74', board: '#aee394', pit: '#8a5a3a',
    far: c => [SUN(86, 46), ...clouds(c), hills(c * 0.12, 136, '#c4e9ae', 60), hills(c * 0.3 + 120, 170, '#a3db92', 44)],
    decor: i => [{ x: 10, y: G, art: i % 2 ? CLOVER : FLOWERS }],
  },
  garden: {
    wall: '#d3eef6', stripe: '', floor: '#a8754b', board: '#9ad580', pit: '#6b4636',
    far: c => [SUN(390, 44), ...clouds(c + 60), hills(c * 0.12, 136, '#c9e8b4', 50), picket(c)],
    decor: i => [{ x: 10, y: G, s: i % 2 ? 0.6 : 1, art: i % 2 ? PUMPKIN() : CLOVER }],
  },
  pond: {
    wall: '#c9efe9', stripe: '', floor: '#79c286', board: '#a5dfa0', pit: '#5f7f5a',
    far: c => [...clouds(c + 120), hills(c * 0.12, 130, '#b9e2c4', 56), { y: 176, art: [fill(box(0, 0, 480, 60), '#9fd8ee'), line('M40 10h50M180 18h70M330 8h60', '#fff', 2.5)] }],
    decor: i => [{ x: 10, y: G, art: i % 2 ? FLOWERS : REEDS }],
  },
  sunset: {
    wall: '#ffd3bf', stripe: '', floor: '#78b87c', board: '#a0d294', pit: '#7a5360',
    far: c => [{ x: 360, y: 128, art: [fill(oval(0, 0, 130), 'glow'), fill(oval(0, 0, 34), '#ffb07c')] }, ...clouds(c, '#ffe9df'), hills(c * 0.12, 138, '#d9b0c9', 56), hills(c * 0.3 + 120, 172, '#b79fc9', 40)],
    decor: i => [{ x: 10, y: G, art: i % 2 ? CLOVER : FLOWERS }],
  },
} satisfies Record<string, Room>

/* ---------- Finales ---------- */

export const lamp = (c: string): Shape[] => [line('M0 -12V0', '#b8863c', 2.5), both(box(-12, 0, 24, 28, 9), c, '#fff', 2.5), fill(oval(0, 14, 5, 7), '#fff6cf')]

/** The wind carries the big lanterns away; the ant keeps a little one and sets off to find them */
const wind: Finale = {
  night: t => 0.3 * ramp(t, 5, 7),
  hero: [[0, WAIT], [1.3, 180], [1.6, 180], [2.8, 180, 0, { hop: 16, hops: 3 }], [4, 180, 0, { r: -6 }], [4.5, 262, 0, { r: 0, hop: 10 }], [5.5, 330, -92, { r: 16 }], [6.4, 300, -60, { r: -12 }], [7.3, 214, 0, { r: 0 }], [8.2, 214, 0, { face: 1 }], [9, 170, 0], [11, 330, 0, { hop: 18, hops: 5 }]],
  still: [4.5, 7.3],
  back: (t) => {
    const blow = ramp(t, 2.8, 3.4)
    return [
      { y: G, art: [line('M70 0V-150M410 0V-150', DARK, 7), line(`M70 -146Q240 ${-116 - blow * 16} 410 -146`, '#fff', 3)] },
      { x: 58, y: G, art: [both('M-54 4Q-40 -84 0 -90Q40 -84 54 4Z', '#b98a5f', DARK, 3), fill('M-14 4V-22Q-14 -38 0 -38Q14 -38 14 -22V4Z', '#5b3a2a'), fill(`${oval(-18, -54, 6)}${oval(18, -54, 6)}`, '#ffe08a')] },
      ...Array.from({ length: 7 }, (_, i) => {
        const x = 110 + i * 43
        const go = Math.max(0, t - 3.5 - i * 0.16)
        return { x: x + go * go * 130 + go * 40, y: G - 126 - Math.abs(i - 3) * -3 - go * 50 + Math.sin(go * 6) * 10, r: (t > 2.8 ? Math.sin(t * 14 + i) * 18 * blow : Math.sin(t * 2 + i) * 4) - go * 30, s: 1 - Math.min(0.6, go * 0.3), art: lamp(candyColor(i)) }
      }),
    ]
  },
  front: (t) => {
    const p = poseAt(wind.hero, t)
    return [
      ...(t > 2.7 && t < 6 ? gust(t, ramp(t, 2.7, 3.1) * (1 - ramp(t, 5.2, 6))) : []),
      ...(t > 4.5 ? [{ x: p.x + 40 * p.face, y: G + p.y - 64 - (t < 7.3 ? 36 : 0) * (1 - ramp(t, 6.6, 7.3)), s: 0.8, r: Math.sin(t * 4) * 8, art: [...(t > 5 ? [fill(oval(0, 14, 60), 'glow')] : []), ...lamp('#ffd76b')] }] : []),
      ...shout('ФУ-У-У!', 250, 130, t, 3, '#8fd1f2', 38), ...shout('У дорогу!', 220, 100, t, 8.2, '#ffe08a', 34),
    ]
  },
}

/** Tickle the sad cloud, and it laughs until it rains */
const rain: Finale = {
  hero: [[0, WAIT], [1.6, 216], [2.4, 272], [3, 272, 0, { hop: 36 }], [3.6, 272, 0, { hop: 64 }], [4.5, 272, 0, { hop: 92 }], [5.6, 272, -4, { face: 1 }], [8, 272, -84], [11, 272, -84, { hop: 12, hops: 6 }]],
  still: [5.6, 8.05],
  back: (t) => {
    const grow = ramp(t, 5.6, 8)
    const laugh = t > 4 ? Math.sin(t * 30) * 3 * (1 - 0.6 * ramp(t, 8, 9)) : 0
    const bow = ramp(t, 7.4, 8.8)
    return [
      ...(bow ? RAINBOW.map((c, b) => ({ x: 170, y: G, o: 0.8 * bow, art: [line(`M${-(170 - b * 9)} 0A${170 - b * 9} ${150 - b * 9} 0 0 1 ${170 - b * 9} 0`, c, 9)] })) : []),
      ...[70, 130, 190, 350, 410].map((x, i) => {
        const h = 24 + grow * (52 + (i % 3) * 22)
        const droop = 1 - ramp(t, 5.2, 6.4)
        return { x, y: G, art: [line(`M0 0Q0 ${-h} ${droop * 16} ${-h + droop * 10}`, LEAF, 5), ...[0, 1, 2, 3, 4].map(p => fill(oval(droop * 16 + Math.cos(p * 1.257) * 10 * (0.5 + grow * 0.6), -h + droop * 10 + Math.sin(p * 1.257) * 10 * (0.5 + grow * 0.6), 7 * (0.6 + grow * 0.5)), candyColor(i))), fill(oval(droop * 16, -h + droop * 10, 5.5), '#ffe08a')] }
      }),
      { x: 272, y: G, art: [line(`M0 0V${-4 - grow * 80}`, LEAF, 8), ...(grow ? [line(`M0 ${-20 * grow}q-22 -4 -26 -18M0 ${-30 * grow}q22 -4 26 -18`, LEAF, 6)] : []), ...[0, 1, 2, 3, 4, 5, 6].map(p => fill(oval(-30 + p * 10, -4 - grow * 80 + Math.abs(p - 3) * 1.5, 8, 6), '#ff8fb1')), fill(oval(0, -5 - grow * 80, 20, 6), '#ffe08a')] },
      { x: 292 + laugh, y: 54 - (t > 7 ? ramp(t, 7, 8) * 16 : 0), s: 1.2, art: cloud(t > 4 ? 'happy' : 'sad', 1) },
    ]
  },
  front: t => [
    ...(t > 4.9 && t < 9.5 ? Array.from({ length: 26 }, (_, i) => ({ x: (i * 53) % 480, y: 84 + ((t * 240 + i * 61) % 130), o: ramp(t, 4.9, 5.4) * (1 - ramp(t, 8.6, 9.5)), art: [line('M0 0l-2 10', '#6fb8ea', 3)] })) : []),
    ...shout('Хнюп…', 360, 110, t, 0.8, '#8fd1f2', 26), ...shout('Лоскіт!', 200, 90, t, 3.7, '#ffe08a', 28), ...shout('ХА-ХА-ХА!', 290, 124, t, 4.5, '#fff', 34),
  ],
}

/** Hide-and-seek: not here, not here… and the last one hiding is the forgotten snail */
const seek: Finale = {
  hero: [[0, WAIT], [1.1, 106], [1.5, 106], [2, 106, 0, { hop: 22 }], [2.8, 206], [3.2, 206], [3.7, 206, 0, { hop: 22 }], [4.5, 300], [5.3, 300], [5.9, 252, 0, { hop: 44, face: 1 }], [6.6, 252, 0, { face: 1 }], [7.4, 312], [11, 312, 0, { hop: 20, hops: 6, face: 1 }]],
  friend: { who: 'snail', onFoot: true, track: t => ({ x: 382, y: t > 7.4 ? -Math.abs(Math.sin((t - 7.4) * 5.2)) * 12 : 0, face: -1, o: t > 5.45 ? 1 : 0, moving: false }) },
  back: (t) => {
    const bunny = ramp(t, 1.3, 1.5)
    const mouse = ramp(t, 3, 3.2)
    const boom = Math.max(0, t - 5.4)
    return [
      { x: 168, y: G - 4 - bunny * 34, art: BUNNY }, { x: 168, y: G, art: BUSH(54, 32) },
      { x: 262, y: G - 36 - mouse * 8 - (t > 3.2 && t < 4 ? Math.abs(Math.sin(t * 12)) * 10 : 0), o: mouse, flip: true, art: MOUSE }, { x: 262, y: G, s: 1.3, art: PUMPKIN() },
      ...Array.from({ length: 16 }, (_, i) => {
        const dx = ((i * 37) % 76) - 38
        const h = ((i * 23) % 40) * (1 - Math.abs(dx) / 60)
        const shake = t > 4.5 && !boom ? Math.sin(t * 46 + i) * 3 : 0
        return { x: 382 + dx + shake + boom * dx * 4, y: G - 6 - h - boom * (190 - Math.abs(dx) * 2) + boom * boom * 210, r: i * 47 + boom * 400, o: boom > 1.5 ? 0 : 1, s: 1.25, art: [both('M-17 0Q0 -15 17 0Q0 13 -17 0Z', ['#8fd16a', '#5cb978', '#ffc94d', '#b5e08a'][i % 4]!, LEAF, 1.5), line('M-13 0H13', LEAF, 1.5)] }
      }),
    ]
  },
  front: t => [
    ...shout('Не тут!', 168, 100, t, 1.5, '#ffc3d2', 26), ...shout('І не тут!', 262, 110, t, 3.3, '#ffe08a', 26), ...shout('А-а-а…', 382, 124, t, 4.6, '#8fd1f2', 26),
    ...shout('АПЧХИ!', 350, 70, t, 5.4, '#ffe08a', 42), ...shout('Знайшов!', 290, 90, t, 6.6, '#8fd98f', 34), ...(t > 7.6 ? sparkle(t, 346, 130) : []),
  ],
}

/** A skateboard for the slow snail: now he gets the lantern down from the tree */
const skate: Finale = {
  night: t => 0.22 * ramp(t, 6, 8),
  hero: [[0, WAIT], [1.2, 176], [3.2, 176, 0, { hop: 8, hops: 7, face: 1 }], [3.9, 130, 0, { face: 1 }], [5.4, 130, 0, { hop: 14, hops: 3, face: 1 }], [7.6, 130, 0, { face: 1 }], [11, 130, 0, { hop: 22, hops: 7, face: 1 }]],
  friend: {
    who: 'snail',
    onFoot: t => t < 3.8,
    track: t => t < 5.5
      ? poseAt([[0, 296, 0, { face: -1 }], [3.2, 262, 0, { face: -1 }], [3.8, 226, 0, { hop: 22, face: -1 }], [4.3, 226, 0, { face: 1 }], [5.4, 600, 0]], t)
      : poseAt([[5.5, -90, 0], [6.6, 268, 0], [6.9, 322, -44], [7.4, 392, -86], [8, 430, 0], [8.6, 430, 0, { face: -1 }], [9.4, 300, 0], [11, 220, 0, { hop: 14, hops: 3 }]], t),
  },
  back: (t) => {
    const built = ramp(t, 1.2, 3.2) * 3
    const held = t < 4
    return [
      { x: 424, y: G, art: [both(box(-11, -200, 22, 200, 6), '#a8714b', DARK, 3), line('M-4 -116Q-30 -126 -52 -122', '#a8714b', 9), fill(`${oval(0, -206, 56, 34)}${oval(-40, -176, 30, 22)}${oval(38, -180, 30, 24)}`, GREEN)] },
      ...(t > 5.4 ? [{ x: 300, y: G, o: ramp(t, 5.4, 5.8), art: [both('M-32 0Q10 -2 32 -46V0Z', WOOD, DARK, 3)] }] : []),
      ...(held && t > 1.1 ? [{ x: 226, y: G, art: [...(built > 0.4 ? [both(box(-30, -14, 60, 7, 3), '#ff8fb1', '#fff', 2)] : []), ...(built > 1.4 ? [fill(oval(-18, -5, 6), INK)] : []), ...(built > 2.4 ? [fill(oval(18, -5, 6), INK)] : [])] }] : []),
      ...(t > 1.2 && t < 3.2 ? [{ x: 206, y: G - 34, r: Math.sin(t * 22) * 34, art: [line('M0 18V-10', DARK, 5), fill(box(-12, -20, 24, 12, 2), '#9a97b0')] }] : []),
    ]
  },
  front: (t) => {
    const on = ramp(t, 7.4, 7.9)
    const y = 108 - 34 * ramp(t, 7.4, 8.2)
    return [
      ...(t < 7.4 ? [{ x: 372, y: 88, s: 0.8, r: Math.sin(t * 2) * 5, art: [line('M0 -14V-8', '#b8863c', 4), both(box(-24, -8, 48, 58, 17), '#8f84c4', '#fff', 4), fill(box(-12, -13, 24, 7, 3), '#e0b04a')] }] : [bigLantern(330, y - 12, on, '#ffb86b')]),
      ...(t > 4.4 && t < 7 ? [0, 1, 2].map(i => ({ x: poseAt([[4.4, 226], [5.4, 560], [5.5, -130], [6.6, 228]], t).x - 30, y: G - 12 - i * 14, o: 0.8, art: [line(`M-${30 + i * 12} 0H-4`, '#fff', 3)] })) : []),
      ...shout('Тук-тук!', 220, 120, t, 1.5, '#ffe08a', 26), ...shout('Ж-Ж-ЖУХ!', 300, 90, t, 4.6, '#fff', 36), ...(t > 8 ? sparkle(t, 330, y + 10, 8) : []),
    ]
  },
}

/* ---------- Four lessons ---------- */

const m = MEADOW_OBSTACLES as Record<keyof typeof MEADOW_OBSTACLES, Obstacle>
const f = FOREST_OBSTACLES as Record<keyof typeof FOREST_OBSTACLES, Obstacle>
const d = DESERT_OBSTACLES as Record<keyof typeof DESERT_OBSTACLES, Obstacle>
const h = HOUSE_OBSTACLES
export const MEADOW = {
  meadow: { room: ROOMS.meadow, finale: wind, obstacles: [m.puddles, m.hopper, m.dandelion, m.cow, m.butterflies, m.laundry, m.rainbow, h.ball] },
  garden: { room: ROOMS.garden, finale: rain, obstacles: [m.carrot, h.gap, m.scarecrow, f.mole, m.windmill, m.lilies, d.weeds, f.bees] },
  pond: { room: ROOMS.pond, finale: seek, obstacles: [m.butterflies, f.owl, m.laundry, d.turtles, m.cow, m.hopper, m.rainbow, f.acorns] },
  sunset: { room: ROOMS.sunset, finale: skate, obstacles: [m.lilies, m.windmill, f.woodpecker, m.carrot, d.fennec, f.bees, m.scarecrow, h.umbrella] },
} satisfies Record<string, Run>
