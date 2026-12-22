import type { Obstacle, Room } from './run'
import type { Item, Key, Shape, Track } from './stage'
import { GOLD, GRASS, INK, ROSE, along, dunes } from './desert-kit'
import { SHTRYK, STRAW_HAT } from './desert-tale/friends'
import { DOMES, NEAR_GRASS, NEAR_LEAVES, near } from './desert-tale/near'
import { snail } from './forest-night'
import { drop, mix, pulse, snores } from './forest-kit/draw'
import { FOLLOW, SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/** Desert, lesson 4 (docs/worlds/desert-tale.md): noon in the melon field. After the white heat everything is green, striped and juicy */
const G = STAGE.ground
const END = WAIT + SLOT
const REST = FOLLOW + SLOT
const RIND = '#3c7f43'
const LEAF = '#2f8a4c'
const BLUE = '#a9d8ff'
const WOOD = { main: '#d6a76a', edge: '#9c6f3d' }

/** A round watermelon, the middle at 0,0 */
const ROUND = (r: number): Shape[] => [
  both(oval(0, 0, r), '#6cc268', RIND, 2.4), line(`M${-r * 0.62} ${-r * 0.7}Q${-r * 0.95} 0 ${-r * 0.62} ${r * 0.7}M${-r * 0.2} ${-r * 0.94}Q${-r * 0.36} 0 ${-r * 0.2} ${r * 0.94}M${r * 0.28} ${-r * 0.93}Q${r * 0.46} 0 ${r * 0.28} ${r * 0.93}M${r * 0.7} ${-r * 0.62}Q${r * 0.98} 0 ${r * 0.7} ${r * 0.62}`, RIND, r * 0.13, 0.8), fill(oval(-r * 0.4, -r * 0.45, r * 0.24, r * 0.14), '#fff', 0.4),
]
const VINE_LEAF: Shape[] = [both('M0 3Q-18 4 -20 -10Q-12 -10 -11 -19Q0 -20 0 -12Q2 -20 12 -18Q12 -9 20 -8Q18 5 0 3Z', '#62b967', LEAF, 2), line('M0 2V-10M0 0L-11 -9M0 0L11 -8', LEAF, 1.8)]
/** Boards of a fence from `from` to `to`, `h` high */
const fence = (from: number, to: number, h: number): Shape[] => {
  const n = Math.round((to - from) / 26)
  return [line(`M${from} ${-h * 0.68}H${to}M${from} ${-h * 0.28}H${to}`, WOOD.edge, 6), ...Array.from({ length: n + 1 }, (_, i) => from + ((to - from) * i) / n).map(x => both(`M${x - 7} 3V${-h + 6}L${x} ${-h - 2}L${x + 7} ${-h + 6}V3Z`, WOOD.main, WOOD.edge, 2))]
}

/* ---------- 1. Straw hats ---------- */

const visitor: Track = [[0, WAIT], [0.45, 92], [0.95, 158, 0, { hop: 46 }], [2.1, 262], [2.9, END]]
const blind: Track = [[0, FOLLOW], [0.7, 62], [1.3, 118], [1.7, 160, 0, { r: 6 }], [2.1, 202, 0, { r: -6 }], [2.9, REST]]
const POSTS = [150, 104, 262, 214]

/* ---------- 2. Through the watermelon ---------- */

const MELON: Shape[] = [
  both(oval(0, -58, 78, 62), '#5fb35c', '#3c7f43', 3), line('M-50 -104Q-76 -58 -50 -12M-26 -116Q-40 -58 -26 -1M0 -119Q-5 -58 0 2M26 -116Q40 -58 26 -1M50 -104Q76 -58 50 -12', '#3c7f43', 7, 0.75), line('M0 -120q4 -14 16 -12', '#8a7a3f', 5), fill(oval(-30, -92, 14, 7), '#fff', 0.25),
]
/** A bitten door with scalloped edges */
const DOOR = (k: number): Item['art'] => [both(`M-19 0V${-30 * k}Q-21 ${-40 * k} -12 ${-42 * k}Q-8 ${-52 * k} 1 ${-49 * k}Q11 ${-51 * k} 13 ${-41 * k}Q21 ${-38 * k} 19 ${-28 * k}V0Z`, '#ff6f7d', '#f4ffe3', 4), fill(`${oval(-8, -14 * k, 2, 3)}${oval(7, -24 * k, 2, 3)}${oval(-3, -33 * k, 2, 3)}`, INK)]

/* ---------- 3. The seesaw ---------- */

/** −1: the left end is down, 1 — the right one */
const plank = (t: number) => (t < 1 ? -1 : -1 + 2 * ramp(t, 1, 1.14))
const end = (t: number, side: 1 | -1) => -29 + side * plank(t) * 22

/* ---------- 4. The curly stem ---------- */

const HILL = (x: number) => -84 * Math.sqrt(Math.max(0, 1 - ((x - 118) / 52) ** 2))
/** From the top of the pumpkin down to the ground, with two loops */
const curl = (k: number) => ({ x: 128 + 168 * k - 25 * Math.sin(k * Math.PI * 4), y: -86 + 84 * k - 17 * (1 - Math.cos(k * Math.PI * 4)) * (1 - k * 0.5) })
const CURL = `M${Array.from({ length: 49 }, (_, i) => curl(i / 48)).map(p => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L')}`
const slides = (from: number, to: number, x0: number, x1: number): Track => (t) => {
  if (t < from - 0.5) return poseAt([[0, x0], [from - 0.5, 70 + (x0 - WAIT) * 0.3]], t)
  if (t < from) {
    const x = mix(70 + (x0 - WAIT) * 0.3, 128, ramp(t, from - 0.5, from))
    return { x, y: HILL(x) }
  }
  if (t < to) {
    const k = ((t - from) / (to - from)) ** 1.25
    const p = curl(k)
    const q = curl(Math.min(1, k + 0.012))
    return { x: p.x, y: p.y - 3, r: (Math.atan2(q.y - p.y, Math.max(1.5, Math.abs(q.x - p.x))) * 36) / Math.PI + 14, face: 1, moving: false }
  }
  return poseAt([[to, 296, -5], [to + 0.12, 302 + (x1 - END) * 0.1], [2.9, x1]], t)
}

/* ---------- 5. Three little mice ---------- */

const MOUSE = (puffed: number): Shape[] => [
  line('M-10 -5Q-24 -2 -24 -14', '#b98a8f', 2.6), both(oval(-1, -9, 11, 10), '#cbbfd0', '#8f8197', 2), both(`${oval(-2, -28, 6.5)}${oval(11, -28, 5.5)}`, '#cbbfd0', '#8f8197', 2), fill(`${oval(-2, -28, 3.6)}${oval(11, -28, 3)}`, '#ffc3d2'),
  both(oval(5, -19, 10, 8.5), '#cbbfd0', '#8f8197', 2), fill(`${oval(3, -21, 1.8, 2.5)}${oval(10, -21, 1.8, 2.5)}`, INK), fill(oval(6, -15, 3 + puffed * 3, 2 + puffed * 3), ROSE, 0.75), fill(oval(15, -18, 2.2), INK),
]
/** Where the seeds land: together they are a face */
const FACE_OF_SEEDS: [number, number][] = [[-10, -11], [10, -11], [-14, 5], [-7, 11], [0, 13], [7, 11], [14, 5]]

/* ---------- 6. The sleepy melon ---------- */

const SLEEPY = (joy: number): Shape[] => [
  both(oval(0, 0, 56, 41), '#ffd766', '#c99632', 2.6), line('M-44 -24Q-30 0 -43 25M-23 -36Q-8 0 -23 37M0 -41V41M23 -36Q8 0 23 37M44 -24Q30 0 43 25', '#e0ad45', 2.6), line('M0 -40Q4 -52 14 -50', '#7f9a4a', 5),
  joy > 0.5 ? fill(`${oval(-15, -6, 3.4, 4.6)}${oval(15, -6, 3.4, 4.6)}`, INK) : line('M-22 -6q7 6 14 0M8 -6q7 6 14 0', INK, 2.6), fill(`${oval(-27, 4, 6, 4)}${oval(27, 4, 6, 4)}`, ROSE, 0.7), joy > 0.5 ? fill(oval(0, 7, 4, 5), INK) : line('M-5 6q5 4 10 0', INK, 2.4),
]
const sleepyX = (t: number) => mix(176, 278, ramp(t, 1.35, 2.5))

/* ---------- 7. The heap of watermelons ---------- */

const HEAP: [number, number][] = [[128, -19], [168, -19], [208, -19], [148, -53], [188, -53]]
const rolls = (i: number, t: number) => {
  const [x, y] = HEAP[i]!
  const k = Math.max(0, t - 0.62 - (i > 2 ? 0 : 0.06 * (2 - i)))
  return { x: x + 74 * k + 9 * k * k + (i > 2 ? 34 * ramp(k, 0, 0.5) : 0) + (i - 2) * 6 * k, y: i > 2 ? mix(y, -19, ramp(k, 0.1, 0.5) ** 2) : y }
}

/* ---------- 8. Who bleats behind the fence? ---------- */

const TOPS = [88, 140, 192, 244, 296]
const along8 = (from: number, last: number, late: number): Track => [[0, from], [0.3 + late, 62], ...TOPS.map((x, i): Key => [0.62 + late + i * 0.36, x, -47, { hop: 14 }]), [2.4 + late, 316 + (last - END) * 0.4, 0, { hop: 12 }], [2.9, last]]
const woolly: Track = [[0, 96], [0.5, 96], [2.2, 262], [2.9, 300]]
/** Штрик has put tufts on all his quills */
export const WOOL = (o = 1): Shape[] => [{ ...both(`${oval(-34, -26, 15, 13)}${oval(-24, -42, 16, 14)}${oval(-5, -50, 16, 13)}${oval(13, -40, 13, 11)}${oval(-14, -28, 22, 17)}`, '#fff', '#c3cfe8', 4), o }, fill(`${oval(-34, -26, 15, 13)}${oval(-24, -42, 16, 14)}${oval(-5, -50, 16, 13)}${oval(13, -40, 13, 11)}${oval(-14, -28, 22, 17)}`, '#fff', o), line('M-36 -30q5 -6 10 -1M-18 -46q6 -6 12 0M-12 -30q6 -5 11 0', '#cfd9ee', 2.2, o)]

export const MELONS = {
  hats: {
    seconds: 2.9,
    hero: visitor,
    friend: snail(blind),
    back: () => [{ y: G - 2, art: fence(86, 282, 46) }],
    front: (t, w) => {
      const h = poseAt(visitor, t)
      const s = poseAt(blind, t)
      const on = [ramp(t, 0.62, 0.92), ramp(t, 1.05, 1.3)]
      const off = [ramp(t, 2.1, 2.45), ramp(t, 2.2, 2.6)]
      const places = [{ x: h.x + 9, y: h.y - 36, s: 0.62 }, { x: s.x + 16, y: s.y - 25, s: 1.02 }]
      return [0, 1].map((i): Item => {
        const from = POSTS[i]!
        const to = POSTS[i + 2]!
        const p = places[i]!
        const k = on[i]! - off[i]!
        const home = off[i]! > 0 ? to : from
        return { x: mix(home, p.x, k), y: G + mix(-52, p.y, k) - Math.sin(k * Math.PI) * 24, s: mix(0.86, p.s, k), r: (on[i]! > 0 && on[i]! < 1 ? on[i]! * 360 : 0) + (off[i]! > 0 && off[i]! < 1 ? off[i]! * 360 : 0) + (k === 0 ? Math.sin(w * 1.3 + i) * 4 : 0), art: STRAW_HAT }
      }).concat(shout('Мій!', 170, 88, t, 0.85, '#fff', 26), shout('А хто вимкнув день?', 176, 120, t, 1.35, BLUE, 20), shout('Дякуємо!', 252, 96, t, 2.3, GOLD, 24))
    },
  },
  melon: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.35, 106], [0.75, 116, 0, { hop: 5, hops: 3 }], [0.95, 146], [0.96, 146, 0, { o: 0 }], [1.8, 252, 0, { o: 0 }], [1.81, 252], [2.05, 296], [2.95, END]],
    friend: snail([[0, FOLLOW], [0.5, 50], [0.9, 80], [1.3, 144], [1.31, 144, 0, { o: 0 }], [2.15, 250, 0, { o: 0 }], [2.16, 250], [2.5, 290], [2.95, REST]]),
    back: (t, w) => [
      { x: 200, y: G + 2, r: Math.sin(w * 1.2) * 0.6 + Math.sin(t * 40) * 1.2 * pulse(t, 0.95, 1.8), art: MELON },
      ...(t > 0.38 ? [{ x: 148, y: G + 2, art: DOOR(0.35 + 0.65 * ramp(t, 0.38, 0.75)) }] : []),
      ...(t > 1.5 ? [{ x: 254, y: G + 2, art: DOOR(0.3 + 0.7 * ramp(t, 1.5, 1.75)) }] : []),
      ...(t > 1 ? [{ x: 200, y: G - 72, s: ramp(t, 1, 1.15), art: [both(oval(0, 0, 13), '#ff6f7d', '#f4ffe3', 4)] }] : []),
      ...(t > 1.75 && t < 2.6 ? [{ x: 284, y: G - 2, s: 1 - ramp(t, 2.3, 2.6), art: [both('M-14 -8Q0 8 14 -8Q0 -1 -14 -8Z', '#f4ffe3', '#5fb35c', 3)] }] : []),
    ],
    front: (t) => {
      const p = poseAt([[1.81, 252], [2.05, 296], [2.95, END]], t)
      return [
        ...[0, 1, 2, 3, 4, 5].flatMap((i) => {
          const k = (t - 1.15 - i * 0.11) / 0.55
          return k <= 0 || k >= 1 ? [] : [{ x: 200 + (i % 2 ? 1 : -1) * k * (34 + i * 7), y: G - 72 - Math.sin(k * Math.PI * 0.85) * 52 + k * 20, r: k * 360, art: [fill(oval(0, 0, 3, 5), INK)] }]
        }),
        ...(t > 1.81 ? [{ x: p.x, y: G, o: 1 - ramp(t, 2.6, 2.9), art: [fill(`${oval(12, -22, 4.5, 3)}${oval(27, -22, 3.5, 3)}`, '#ff5f74'), drop(20, -15, 2.2, '#ff5f74')] }] : []),
        ...shout('Хрум!', 130, 104, t, 0.42, '#ffb3bd', 30), ...shout('Хрум-хрум!', 200, 62, t, 1.05, '#ffb3bd', 26), ...shout('Смачно!', 282, 106, t, 1.95, GOLD, 24),
      ]
    },
  },
  seesaw: {
    seconds: 2.9,
    hero: [[0, WAIT], [0.45, 92], [1, 226, end(0, 1) - 2, { hop: 40 }], [1.14, 226, end(2, 1) - 2], [1.55, 226, end(2, 1) - 2], [2.05, 326, 0, { hop: 50 }], [2.9, END]],
    friend: snail([[0, FOLLOW], [0.55, 116, end(0, -1) - 2], [1.02, 116, end(0, -1) - 2], [1.85, 296, 0, { hop: 116, r: 360 }], [1.86, 296], [2.4, 300], [2.9, REST]]),
    back: t => [
      { y: G - 2, art: fence(256, 288, 34) }, { x: 172, y: G - 19, art: ROUND(20) },
      { x: 172, y: G - 36, r: plank(t) * 19, art: [both(box(-72, -4, 144, 8, 3), '#e8b878', WOOD.edge, 2.2), line('M-58 -1H-20M6 -1H54', WOOD.edge, 1.6, 0.5)] },
    ],
    front: t => [...shout('Ти вниз —', 206, 86, t, 0.95, '#fff', 24), ...shout('а я вгору-у!', 196, 44, t, 1.3, BLUE, 26)],
  },
  curl: {
    seconds: 2.9,
    hero: slides(0.75, 2.05, WAIT, END),
    still: [0.75, 2.15],
    wind: [1, 2.1],
    friend: snail(slides(0.95, 2.3, FOLLOW, REST)),
    back: (t, w) => [
      { x: 118, y: G + 2, art: [both('M-58 0Q-70 -44 -40 -74Q-18 -90 0 -84Q18 -90 40 -74Q70 -44 58 0Z', '#ffa84a', '#c9742a', 2.6), line('M-30 -78Q-52 -40 -34 0M0 -84Q-6 -40 0 0M30 -78Q52 -40 34 0', '#c9742a', 2.6, 0.7), fill(`${oval(-17, -36, 3.4, 4.6)}${oval(17, -36, 3.4, 4.6)}`, INK), line('M-8 -24q8 7 16 0', INK, 2.4), fill(`${oval(-28, -27, 6, 4)}${oval(28, -27, 6, 4)}`, ROSE, 0.7)] },
      { y: G, art: [line(CURL, LEAF, 9), line(CURL, '#7ccb6b', 5)] },
      ...[0.2, 0.46, 0.72].map((k, i): Item => ({ ...curl(k), y: G + curl(k).y - 4, s: 0.72, r: Math.sin(w * 1.6 + i) * 10 + (i - 1) * 24, art: VINE_LEAF })),
    ],
    front: t => [...shout('Вжу-у-ух!', 208, 74, t, 1.05, GOLD, 30)],
  },
  seeds: {
    seconds: 2.9,
    hero: [[0, WAIT], [0.35, 72], [2, 268], [2.9, END]],
    friend: snail([[0, FOLLOW], [0.35, 22], [2.05, 212], [2.9, REST]]),
    back: (t, w) => [
      { x: 98, y: G - 20, art: ROUND(24) }, ...[80, 98, 116].map((x, i): Item => ({ x, y: G - 42 + Math.abs(i - 1) * 4 - pulse(t, 0.3 + i * 0.12, 0.6 + i * 0.12) * 5, s: 0.86, r: Math.sin(w * 1.7 + i) * 3, art: MOUSE(Math.max(0, Math.sin(t * 13 + i * 2)) * (t > 0.2 && t < 1.9 ? 1 : 0)) })),
      { x: 262, y: G, art: [line('M0 3V-66', WOOD.edge, 9), line('M0 3V-66', WOOD.main, 5)] },
      { x: 262, y: G - 88 + FACE_OF_SEEDS.reduce((sum, _, i) => sum + pulse(t, 0.86 + i * 0.17, 1 + i * 0.17), 0) * 2, art: [both(oval(0, 0, 31), '#ff7380', RIND, 5), line(oval(0, 0, 27), '#f4ffe3', 4), ...FACE_OF_SEEDS.flatMap(([x, y], i) => (t > 0.86 + i * 0.17 ? [fill(oval(x, y, i < 2 ? 3.4 : 2.4, i < 2 ? 5 : 3.2), INK)] : []))] },
    ],
    // over the heads of the friends: knock, knock, knock
    front: t => [...FACE_OF_SEEDS.flatMap(([x, y], i): Item[] => {
      const k = (t - 0.4 - i * 0.17) / 0.46
      return k <= 0 || k >= 1 ? [] : [{ x: mix(118, 262 + x, k), y: mix(G - 62, G - 88 + y, k) - Math.sin(k * Math.PI) * 26, r: k * 400, art: [fill(oval(0, 0, 3, 4.6), INK)] }]
    }), ...shout('Тук-тук-тук!', 196, 60, t, 0.95, '#fff', 24), ...shout('Усміхається!', 236, 40, t, 2.02, GOLD, 24)],
  },
  sleepy: {
    seconds: 2.95,
    hero: [[0, WAIT], [1.25, 150, 0, { hop: 6, hops: 5 }], [1.5, 158, 0, { hop: 24 }], [2.5, 312], [2.95, END]],
    friend: snail([[0, FOLLOW], [1.3, 86], [1.5, 90], [2.6, 262], [2.95, REST]]),
    back: (t, w) => {
      const x = sleepyX(t)
      const up = pulse(t, 1.2, 1.55)
      const rolling = t > 1.35 && t < 2.5
      return [{ x, y: G - 37 - up * 36, r: rolling ? ((x - 176) / 102) * 360 : Math.sin(w * 1.1) * 1.5, s: 1 + Math.sin(w * 1.8) * 0.012, art: SLEEPY(t > 1.15 && t < 2.45 ? 1 : 0) }]
    },
    front: (t, w) => [...(t < 1.1 ? snores(212, G - 84, w) : []), ...shout('Тс-с-с…', 112, 128, t, 0.3, '#fff', 22), ...shout('Апчхи!', 178, 74, t, 1.18, '#ffe9a8', 32), ...shout('Ой, котиться!', 252, 70, t, 1.65, '#fff', 24)],
  },
  heap: {
    seconds: 2.9,
    hero: [[0, WAIT], [0.5, 96], [0.62, 100, 0, { r: 8 }], [0.95, 138, -40, { hop: 26 }], [2.3, 288, -40], [2.6, 330, 0, { hop: 18 }], [2.9, END]],
    friend: snail([[0, FOLLOW], [0.7, 58], [1.05, 90, -40, { hop: 26 }], [2.35, 236, -40], [2.65, 288, 0, { hop: 18 }], [2.9, REST]]),
    back: t => HEAP.map((_, i): Item => {
      const p = rolls(i, t)
      return { x: p.x, y: G + p.y, r: ((p.x - HEAP[i]![0]) / 20) * 57.3, o: 1 - ramp(t, 2.5, 2.88), art: ROUND(20) }
    }),
    front: t => [...shout('Мені ось цей!', 124, 118, t, 0.15, '#fff', 22), ...shout('Ой-ой-ой!', 170, 74, t, 0.85, BLUE, 28), ...shout('Біжи-и!', 262, 78, t, 1.6, GOLD, 28)],
  },
  bleat: {
    seconds: 2.9,
    hero: along8(WAIT, END, 0),
    friend: snail(along8(FOLLOW, REST, 0.16)),
    // it goes along with them, and only its wool is seen
    back: (t, w) => {
      const p = poseAt(woolly, t)
      return [{ x: p.x + 8, y: G - 20 - Math.abs(Math.sin(t * 8)) * (p.moving ? 5 : 0) + Math.sin(w * 1.6) * 1.5, art: [...SHTRYK('calm').slice(3), ...WOOL()] }, { y: G - 2, art: fence(72, 312, 46) }]
    },
    front: t => [...shout('Ме-е?', 120, 104, t, 0.3, '#fff', 24), ...shout('Бе-е?', 190, 62, t, 1.05, BLUE, 24), ...shout('Ме-е-е!', 270, 78, t, 1.75, '#fff', 28)],
  },
} satisfies Record<string, Obstacle>

const FLOWER: Shape[] = [line('M0 2V-12', LEAF, 2.6), fill([0, 1, 2, 3, 4].map(i => oval(Math.cos(i * 1.257) * 5, -16 + Math.sin(i * 1.257) * 5, 3.8)).join(''), '#ffd84f'), fill(oval(0, -16, 2.8), '#f0a53d')]
const FAR_MELONS: Shape[][] = [[...ROUND(15), ...VINE_LEAF.map(shape => ({ ...shape, o: 0.9 }))], [fill(`${oval(-20, 2, 22, 10)}${oval(12, 0, 26, 13)}`, '#7fb866')], ROUND(11)]
export const MELONS_ROOM: Room = {
  wall: '#bfeaf0', sky: ['#4fb9e6', '#a6e2ea', '#f7f3c9'], stripe: '', floor: '#b9d07a', board: '#dcec9f', pit: '#8a6a45',
  far: (c, w) => [
    { x: 196 - c * 0.02, y: 22, art: [fill(oval(0, 0, 76), 'glow'), fill(oval(0, 0, 24), '#fff3b8')] },
    { x: 330 - c * 0.05, y: G - 58, s: 0.6, o: 0.55, art: DOMES },
    ...dunes(c, '#f2dcae', '#e4d58d', '#c9d583'),
    ...along(c * 0.45, 120, 0.9, FAR_MELONS, G - 10).map((item, i) => ({ ...item, o: 0.8, r: Math.sin(w * 0.8 + i) * 1.5 })),
  ],
  near: near([[392, NEAR_LEAVES], [], [396, NEAR_LEAVES, 0.9], [], [390, NEAR_GRASS]]),
  decor: i => [{ x: 16, y: G + 34, art: i % 2 ? FLOWER : VINE_LEAF }, { x: 110 + (i % 3) * 40, y: G + 48, art: i % 2 ? VINE_LEAF : FLOWER }, { x: 268 - (i % 2) * 50, y: G + 34, art: i % 2 ? GRASS : FLOWER }, { x: 60 + (i % 2) * 170, y: G + 84, s: 1.3, art: i % 2 ? VINE_LEAF : FLOWER }],
}
