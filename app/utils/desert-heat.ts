import type { Finale, Obstacle, Room } from './run'
import type { Item, Shape, Track } from './stage'
import { ABOVE, FENNEC, GOLD, INK, ROSE, SAND, deck, ding, grains, mirage } from './desert-kit'
import { MEERKAT } from './desert-dawn'
import { ANT_HEAD } from './forest-day'
import { BOARD, NUTS, SHELL, snail } from './forest-night'
import { drop, mix, pulse, ridge } from './forest-kit/draw'
import { FOLLOW, SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/** Desert, lesson 3 (docs/worlds/desert.md): noon heat over the salt mirror, nothing here is what it seems. The finale: an ostrich who hides */
const G = STAGE.ground
const END = WAIT + SLOT
const REST = FOLLOW + SLOT
const BLUE = '#a9d8ff'

/* ---------- 1. The palace that is not there ---------- */

const gate = (x: number, y: number, w: number, h: number, f: string) => fill(`M${x - w / 2} ${y}V${y - h + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w / 2} ${y - h + w / 2}V${y}Z`, f)
const PALACE: Shape[] = [
  both('M-52 -78Q-52 -128 0 -134Q52 -128 52 -78Z', '#5d9fe0', '#3f78bd', 2.5), line('M-26 -80Q-30 -116 0 -133M26 -80Q30 -116 0 -133M0 -133V-80', '#8fc4f2', 2.5),
  both(box(-78, -80, 156, 80, 4), '#fff1d6', '#d9b98a', 2.5), fill(box(-78, -80, 156, 12, 4), '#f0a6b8'),
  ...[-92, 92].flatMap(x => [both(box(x - 16, -96, 32, 96, 3), '#ffe6bd', '#d9b98a', 2.5), both(`M${x - 21} -94L${x} -124L${x + 21} -94Z`, '#f08fa8', '#cf6b88', 2.5), gate(x, -56, 12, 22, '#7a6bb0')]),
  gate(-38, 0, 34, 52, '#8a5f3a'), line('M-38 -2V-50', '#6d4729', 2), fill(`${oval(-33, -24, 2.4)}`, GOLD), gate(4, -22, 20, 34, '#7a6bb0'), gate(42, -22, 20, 34, '#7a6bb0'),
]
const RUG: Shape[] = [both('M-24 -1L-19 -7H21L26 -1Z', '#e0655f', '#b9443f', 1.6), line('M-16 -4H18', GOLD, 2)]
const puff = (x: number, y: number, t: number, from: number, r: number): Item[] => {
  const k = (t - from) / 0.8
  return k <= 0 || k >= 1 ? [] : [{ x, y: y - k * 22, s: 0.5 + k * 0.9, o: (1 - k) * 0.95, art: [fill(`${oval(-r * 0.6, 3, r * 0.7, r * 0.6)}`, '#fff'), fill(oval(r * 0.6, 4, r * 0.7, r * 0.55), '#fff'), fill(oval(0, -r * 0.2, r * 0.8, r * 0.75), '#fff')] }]
}

/* ---------- 2. Hot sand ---------- */

/** Dances: `step` lifts two paws at a time */
const LIZARD = (step: number, joy: boolean): Shape[] => {
  const a = Math.max(0, Math.sin(step)) * 7
  const b = Math.max(0, -Math.sin(step)) * 7
  return [
    line(`M-15 -10Q-32 -6 -36 ${-18 - a}Q-38 -27 -31 -27`, '#4fae8c', 6), line(`M-11 -9L-15 ${-a}M9 -9L13 ${-a}`, '#3f9377', 4.5),
    fill(oval(0, -13, 19, 9), '#63c9a3'), line(`M-6 -8L-8 ${-b}M14 -9L19 ${-b}`, '#4fae8c', 4.5), fill(`${oval(-8, -17, 3.4, 2.4)}${oval(1, -19, 3.4, 2.4)}`, '#ffe27a'),
    fill(oval(21, -22, 12, 10), '#63c9a3'), ...(joy ? [line('M16 -25q3 -5 6 0M25 -25q3 -5 6 0', INK, 2)] : [fill(`${oval(18, -26, 4)}${oval(27, -26, 4)}`, '#fff'), fill(`${oval(19, -26, 2.1)}${oval(28, -26, 2.1)}`, INK)]), line('M19 -17q4 3 8 0', INK, 1.8), fill(oval(13, -19, 2.8, 2), ROSE, 0.8),
  ]
}
const taxi: Track = [[0, FOLLOW], [0.9, 62], [1.1, 72], [1.45, 150], [2.15, 252], [2.5, 292], [2.95, REST]]
const burnt: Track = [[0, WAIT], [0.28, 94], [0.92, 106, 0, { hop: 15, hops: 4 }], [1.12, 76, ABOVE, { hop: 14, face: 1 }], [1.45, 150, ABOVE], [2.15, 252, ABOVE], [2.5, 326, 0, { hop: 10 }], [2.95, END]]

/* ---------- 3. The doubles ---------- */

/** The ant and the snail as Shapes, for the mirror: feet at 0,0, as big as the real ones */
export const ANT = (phase: number): Shape[] => {
  const leg = (x: number, shift: number) => `M${x * 0.45} -13Q${x * 0.8} -10 ${(x + Math.sin(phase + shift) * 6).toFixed(1)} -1`
  return [
    line([-10, 2, 11].map((x, i) => leg(x, i * 2.1)).join(''), '#a84a28', 3.2), fill(oval(-17, -17, 13, 10), '#ee8452'), fill(oval(1, -16, 7, 7), '#ee8452'),
    line('M13 -38Q11 -48 17 -52M22 -39Q24 -48 31 -50', '#a84a28', 2), fill(`${oval(17, -52, 2.5)}${oval(31, -50, 2.5)}`, '#ff8fb1'), fill(oval(18, -28, 12.5), '#f3986a'),
    fill(`${oval(16.5, -30, 4.5, 5.2)}${oval(25, -30, 3.6, 4.8)}`, '#fff'), fill(`${oval(18, -30, 2.5)}${oval(26, -30, 2.3)}`, INK), line('M18 -22q3 3 6 0', INK, 1.5), fill(box(-11, -30, 12, 14, 4), '#5dbbea'),
    line([-12, 4, 13].map((x, i) => leg(x, i * 2.1 + 1)).join(''), '#c9592f', 3.2),
  ]
}
/** The whole snail on its board */
export function SNAIL(x: number): Shape[] {
  return [
    ...BOARD, ...NUTS(x / 4), line('M14 -19L13.5 -30M20 -19L21.5 -30', '#f0bd4a', 2.5), fill('M-21 -8.5Q-10 -15 4 -13.5Q7 -25 16.5 -25Q25 -24.5 24 -16Q23 -8.5 13 -8.5Z', '#ffd77d'), fill(oval(-4, -22, 13.5), '#5dbbea'),
    line('M-4 -22q2.5 -3 4.5 0.5q1 5.5 -4.5 6q-7.5 -0.5 -7.5 -7.5q1 -8.5 9 -8.5q9.5 1 9.5 10.5', '#fff', 2.3), fill(`${oval(13.5, -32, 4)}${oval(22, -32, 4)}`, '#fff'), fill(`${oval(14.5, -32, 2.1)}${oval(23, -32, 2.1)}`, INK), line('M18 -17.5q2 2.5 4 0', INK, 1.4),
  ]
}
/** Upside down, under the feet */
const mirrored = (x: number, art: Shape[], o = 0.6, left = false): Item => ({ x, y: G + 3, r: 180, s: 0.84, flip: !left, o, art })
const stopper: Track = [[0, WAIT], [0.85, 186], [1.75, 186], [2.9, END]]
const copy: Track = [[0, WAIT], [0.15, WAIT], [1.2, 262], [1.4, 262], [1.8, 192, 0, { face: -1 }], [2, 192, 0, { face: 1 }], [2.6, 278], [2.9, 278]]
const rider: Track = [[0, FOLLOW], [0.9, 128], [1.75, 128], [2.9, REST]]
const slow: Track = [[0, FOLLOW], [0.2, FOLLOW], [1.6, 110], [2.1, 128], [2.8, 222], [2.9, 222]]

/* ---------- 4. The sand boat ---------- */

const sail: Track = [[0, 98], [0.85, 98], [2.4, 232]]
const bumps = [136, 172, 208]
const bumpy = (x: number) => bumps.reduce((y, b) => y - 15 * Math.exp(-(((x - b) / 13) ** 2)), 0)
const boat = (t: number) => {
  const { x } = poseAt(sail, t)
  const k = 1 - ramp(t, 2.1, 2.35)
  return { x, y: bumpy(x) * 1.6 * k, r: (bumpy(x + 14) - bumpy(x - 14)) * 0.9 * k }
}
const HULL = (turn: number): Shape[] => [
  ...[-26, 24].flatMap(x => [both(oval(x, -7, 8), '#8a5f3a', '#6d4729', 2), line(`M${x - Math.cos(turn) * 6} ${-7 - Math.sin(turn) * 6}L${x + Math.cos(turn) * 6} ${-7 + Math.sin(turn) * 6}`, '#e8c48f', 2)]),
  both('M-50 -31Q-44 -11 -28 -11H28Q48 -12 56 -33Q0 -22 -50 -31Z', '#d98e4e', '#a4694a', 2.5), line('M-43 -22Q0 -14 46 -23', '#f3c48a', 3),
]
const SAIL = (k: number): Shape[] => [line('M2 -20V-112', '#a4694a', 5), both(`M5 -108Q${30 + k * 26} -78 ${40 + k * 10} -42Q20 -36 5 -40Z`, '#ff9fbd', '#d96d92', 2.5), line(`M8 -84Q${24 + k * 18} -76 ${33 + k * 16} -70M7 -62Q${22 + k * 16} -56 ${38 + k * 12} -54`, '#fff', 4, 0.6), both('M2 -112L-14 -118L2 -124Z', GOLD, '#d99a2b', 1.6)]

/* ---------- 5. A patch of shade ---------- */

const shade: Track = [[0, 120], [0.45, 120], [0.85, 182], [1.15, 186], [1.6, 254], [1.8, 256], [2.05, 264]]
const FLUFF = (mood: 'calm' | 'asleep'): Shape[] => [
  fill(oval(-30, 4, 24, 16), '#fff'), fill(oval(30, 4, 25, 16), '#fff'), fill(oval(0, -5, 30, 22), '#fff'), fill(box(-46, 4, 94, 16, 8), '#fff'), line('M-34 18H36', '#cfe0f2', 3),
  mood === 'asleep' ? line('M-16 1q5 5 10 0M8 1q5 5 10 0', INK, 2.4) : fill(`${oval(-10, 1, 2.8, 3.8)}${oval(12, 1, 2.8, 3.8)}`, INK), line('M-3 9q4 3 8 0', INK, 2), fill(`${oval(-19, 8, 4, 2.6)}${oval(21, 8, 4, 2.6)}`, ROSE, 0.7),
]
const BUG: Shape[] = [line('M-6 -2v3M0 -2v3M6 -2v3', INK, 1.8), fill(oval(0, -5, 10, 7), '#56b6a8'), line('M1 -12Q4 -6 2 1', '#3d8f84', 1.6), fill(oval(10, -5, 4.5), '#3d6f6a'), fill(oval(11, -6, 1.6), '#fff')]

/* ---------- 6. The fan with ears ---------- */

const FAN = 96
const blown: Track = [[0, FOLLOW], [0.6, 150], [1.3, 152], [2.45, 294], [2.9, REST]]
const passenger: Track = [[0, WAIT], [0.6, 198, 0], [0.62, 198, 0, { face: -1 }], [1.05, 198, 0, { face: -1 }], [1.3, 156, ABOVE, { hop: 18, face: 1 }], [2.45, 298, ABOVE], [2.65, 330, 0, { hop: 8 }], [2.9, END]]

/* ---------- 7. Through the watermelon ---------- */

const MELON: Shape[] = [
  both(oval(0, -58, 78, 62), '#5fb35c', '#3c7f43', 3), line('M-50 -104Q-76 -58 -50 -12M-26 -116Q-40 -58 -26 -1M0 -119Q-5 -58 0 2M26 -116Q40 -58 26 -1M50 -104Q76 -58 50 -12', '#3c7f43', 7, 0.75), line('M0 -120q4 -14 16 -12', '#8a7a3f', 5), fill(oval(-30, -92, 14, 7), '#fff', 0.25),
]
/** A bitten door with scalloped edges */
const DOOR = (k: number): Item['art'] => [both(`M-19 0V${-30 * k}Q-21 ${-40 * k} -12 ${-42 * k}Q-8 ${-52 * k} 1 ${-49 * k}Q11 ${-51 * k} 13 ${-41 * k}Q21 ${-38 * k} 19 ${-28 * k}V0Z`, '#ff6f7d', '#f4ffe3', 4), fill(`${oval(-8, -14 * k, 2, 3)}${oval(7, -24 * k, 2, 3)}${oval(-3, -33 * k, 2, 3)}`, INK)]

/* ---------- 8. The feather ---------- */

const PLUME: Shape[] = [both('M-52 2Q-58 -14 -42 -13Q-36 -24 -22 -16Q-12 -27 0 -17Q12 -26 22 -14Q38 -20 42 -8Q56 -8 56 2Q44 12 30 8Q18 17 4 10Q-10 18 -22 9Q-38 15 -52 2Z', '#fff', '#c9c2dc', 2.2), line('M-64 6Q-10 -8 46 -1', '#9a8fb8', 3), line('M-34 1l-5 -8M-18 -1l-5 -9M0 -3l-4 -9M18 -3l-3 -8M-26 1l-3 7M-8 -2l-3 8M10 -3l-2 8', '#d8d2e8', 2)]
const feather = (t: number, w: number) => {
  if (t < 0.5) return { x: 96 + Math.sin(w * 1.1) * 16 * (1 - ramp(t, 0, 0.45)), y: mix(-112 + Math.sin(w * 0.8) * 5, -8, ramp(t, 0.05, 0.5)), r: Math.sin(w * 1.1) * 12 * (1 - ramp(t, 0, 0.45)) }
  const k = Math.min(1, Math.max(0, (t - 0.95) / 1.45))
  return { x: mix(96, 292, k), y: -8 - 66 * Math.sin(Math.PI * k) ** 0.8 + Math.sin(k * 12) * 5 * pulse(t, 0.95, 2.4), r: Math.sin(k * 12.5) * 9 * pulse(t, 0.95, 2.4) }
}
const aboard = (dx: number) => (t: number) => {
  const p = feather(t, 0)
  const a = (p.r * Math.PI) / 180
  return { x: p.x + dx * Math.cos(a), y: p.y - 6 + dx * Math.sin(a), r: p.r, moving: false }
}
const RUIN: Shape[] = [both('M-46 2Q-40 -20 -30 -18V-30H-20V-22H-12V-34Q-2 -36 0 -18Q14 -22 18 -10Q34 -14 46 2Z', SAND.main, SAND.dark, 2.4), line('M-26 -8h10M4 -8h12', SAND.dark, 2, 0.7)]
const FLAG: Shape[] = [line('M0 2V-34', '#8a5f3a', 3), both('M1 -34Q12 -40 24 -32Q14 -28 24 -20Q12 -24 1 -18Z', '#f0709a', '#c94a76', 1.8)]

export const HEAT = {
  palace: {
    seconds: 2.9,
    hero: [[0, WAIT], [0.35, 122], [0.8, 124, 0, { hop: 5, hops: 3 }], [0.95, 138], [1.5, 138], [2.9, END]],
    friend: snail([[0, FOLLOW], [1.25, 236], [1.9, 250], [2.9, REST]]),
    back: (t, w) => {
      const gone = ramp(t, 1.3, 1.6)
      const shiver = Math.sin(w * 9) * 1.6 + Math.sin(t * 70) * 3 * pulse(t, 1, 1.5)
      return [
        ...(gone < 1 ? [{ x: 206 - shiver * 1.6, y: G, o: 0.3 * (1 - gone), art: PALACE }, { x: 206 + shiver, y: G, o: (0.86 + Math.sin(w * 5) * 0.1) * (1 - gone), s: 1 + gone * 0.12, art: PALACE }] : []),
        { x: 122, y: G + 3, art: RUG },
      ]
    },
    front: t => [...[[130, 70, 20], [172, 110, 26], [222, 60, 24], [270, 90, 22], [206, 20, 26], [160, 24, 20], [262, 24, 20]].flatMap(([x, y, r], i) => puff(x!, G - y!, t, 1.28 + i * 0.03, r!)), ...shout('Пуф!', 206, 88, t, 1.35, '#fff', 34), ...shout('Ой…', 138, 120, t, 1.75, BLUE, 24)],
  },
  hot: {
    seconds: 2.95,
    hero: burnt,
    still: [1.1, 2.48],
    friend: snail(taxi),
    back: (t, w) => {
      const x = t < 1.32 ? 152 : poseAt(taxi, Math.min(t, 2.1)).x - 30
      const drop2 = ramp(t, 2.1, 2.3)
      const lift = t < 1.22 ? 0 : 12 * ramp(t, 1.22, 1.4) * (1 - drop2) + 20 * (pulse(t, 1.18, 1.42) + pulse(t, 2.1, 2.3))
      return [
        { art: [fill(`M84 ${G + 3}Q160 ${G - 5} 226 ${G + 3}Q236 ${G + 20} 160 ${G + 22}Q74 ${G + 20} 84 ${G + 3}Z`, '#ffb37a', 0.75), fill(oval(156, G + 11, 44, 6), '#ff8f5c', 0.55)] },
        ...[104, 136, 178, 206].map((v, i) => ({ x: v + Math.sin(w * 2 + i) * 2, y: G - 34 - i % 2 * 18, o: 0.6, art: [line('M0 0q-6 -7 0 -14t0 -14', '#ff9d6b', 3)] })),
        { art: [both(`M222 ${G + 2}L228 ${G - 34}L250 ${G - 62}H300L322 ${G - 38}L330 ${G + 2}Z`, '#d9a98a', '#b98269', 2.5), line(`M230 ${G - 30}L252 ${G - 38}H298L318 ${G - 30}M226 ${G - 12}L256 ${G - 18}H300L324 ${G - 12}`, '#ecc7a6', 4), fill(oval(276, G + 8, 56, 9), '#8f9fd0', 0.5)] },
        { x: mix(x, 262, drop2), y: G - lift, art: LIZARD(t > 1.35 && t < 2.2 ? 0 : w * 9 + t * 6, t > 1.3) },
      ]
    },
    front: t => [...shout('Ай-ай!', 106, 112, t, 0.35, '#ffd0b0', 28), ...shout('Сідайте!', 72, 98, t, 0.95, BLUE, 24), ...shout('Дякую!', 250, 106, t, 2.15, '#d8ffd0', 24)],
  },
  doubles: {
    seconds: 2.9,
    hero: stopper,
    friend: snail(rider),
    back: (t, w) => {
      const a = poseAt(copy, t)
      const b = poseAt(slow, t)
      const wave = t === 0 ? Math.sin(w * 7) * 0.8 : 0
      return [
        { art: [fill(`M-44 ${G + 2}H300Q312 ${G + 34} 290 ${G + 66}Q120 ${G + 78} -40 ${G + 64}Q-56 ${G + 30} -44 ${G + 2}Z`, '#bfe4f2'), line(`M-44 ${G + 2}H300`, '#fff', 4), line(`M10 ${G + 56}h44M206 ${G + 60}h36M120 ${G + 66}h24`, '#fff', 3, 0.8)] },
        mirrored(b.x, SNAIL(b.x), 0.62, b.face < 0), mirrored(a.x, ANT(a.moving ? t * 17 : wave * 2), 0.62, a.face < 0),
        ...(t > 2.55 || (t > 1.85 && t < 2.1) ? [{ x: a.x + 18, y: G + 21, r: Math.sin(t * 22) * 22, o: 0.7, art: [line('M0 0L10 8', '#c9592f', 3.2)] }] : []),
      ]
    },
    front: t => [...shout('Стоп!', 198, 108, t, 0.85, '#fff', 28), ...shout('Ой!', 284, G + 40, t, 1.25, BLUE, 24), ...shout('Хі-хі', 206, 108, t, 1.75, GOLD, 24)],
  },
  boat: {
    seconds: 2.95,
    hero: (t) => {
      if (t < 0.85) return poseAt([[0, WAIT], [0.25, 54], [0.6, 106, -22, { hop: 26 }], [0.85, 106, -22]], t)
      if (t < 2.35) {
        const p = boat(t)
        return { x: p.x + 8, y: p.y - 22, r: p.r, moving: false }
      }
      return poseAt([[2.35, boat(2.35).x + 8, -22], [2.7, 322, 0, { hop: 26 }], [2.95, END]], t)
    },
    still: [0.6, 2.6],
    wind: [0.95, 2.4],
    friend: snail((t) => {
      if (t < 0.85) return poseAt([[0, FOLLOW], [0.4, 34], [0.75, 74, -21, { hop: 20 }], [0.85, 74, -21]], t)
      if (t < 2.4) {
        const p = boat(t)
        return { x: p.x - 24, y: p.y - 21 - p.r * 0.5, r: p.r }
      }
      return poseAt([[2.4, 208, -21], [2.8, 298, 0, { hop: 30 }], [2.95, REST]], t)
    }),
    back: (t, w) => {
      const p = boat(t)
      return [
        ...bumps.map(x => ({ x, y: G + 2, art: [both('M-30 1Q-12 0 -7 -12Q0 -20 7 -12Q12 0 30 1Z', '#fffaf2', '#d8cbd8', 2.2)] })),
        ...[112, 152, 190].flatMap(x => (p.x > x + 34 ? [{ x, y: G + 16, art: [line('M-20 0q10 -10 20 0t20 0', '#b9cfe6', 3)] }] : [])),
        { x: p.x, y: G + p.y, r: p.r, art: SAIL(t > 0.8 && t < 2.5 ? 0.8 + Math.sin(t * 24) * 0.2 : Math.sin(w * 2) * 0.12) },
      ]
    },
    front: (t) => {
      const p = boat(t)
      return [{ x: p.x, y: G + p.y, r: p.r, art: HULL(p.x / 8) }, ...shout('Вітер!', 150, 70, t, 0.8, BLUE, 28), ...shout('Гоп!', 196, 62, t, 1.4, '#fff', 24), ...shout('Гоп!', 262, 66, t, 1.85, '#fff', 24), ...grains(262, G, t, 2.35, 9)]
    },
  },
  shade: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.35, 136], [0.45, 136], [0.88, 198], [1.15, 202], [1.62, 270], [2.05, 280], [2.4, 282], [2.95, END]],
    friend: snail([[0, FOLLOW], [0.45, 92], [0.92, 152], [1.15, 156], [1.66, 224], [2.05, 238], [2.4, 244], [2.95, REST]]),
    back: (t, w) => {
      const { x } = poseAt(shade, t)
      const k = 1 - ramp(t, 2.05, 2.35) * 0.35
      return [{ art: [fill(oval(x, G + 8, 66 * k, 11), '#8f9fd0', 0.5)] }, { x: x - 2 + Math.sin(w * 1.4) * 3, y: G + 16, art: BUG }]
    },
    front: (t, w) => {
      const { x } = poseAt(shade, t)
      const sit = ramp(t, 2.02, 2.22) * (1 - ramp(t, 2.4, 2.7) * 0.45)
      return [{ x: x + Math.sin(w * 0.8) * 2 * (1 - sit), y: 84 + sit * 78, s: 1 + Math.sin(sit * Math.PI) * 0.08, o: 1 - sit * 0.1, art: FLUFF(t > 2.1 ? 'asleep' : 'calm') }, ...shout('Ой, тікає!', 170, 130, t, 0.6, '#fff', 22), ...shout('Стій!', 250, 130, t, 1.25, '#fff', 24), ...shout('Пухкенько!', 262, 112, t, 2.12, BLUE, 24)]
    },
  },
  fan: {
    seconds: 2.9,
    hero: passenger,
    still: [0.62, 2.62],
    wind: [1.3, 2.6],
    friend: snail(blown),
    back: (t, w) => {
      const hard = ramp(t, 0.95, 1.35) * (1 - ramp(t, 2.5, 2.85))
      return [{ x: FAN, y: G - hard * 16 - Math.abs(Math.sin(t * 16)) * hard * 5, r: Math.sin(t * 18) * 3 * hard, art: FENNEC(Math.sin((t > 0 ? t * 34 : 0) + w * 4) * (1 + hard), true) }]
    },
    front: (t, w) => {
      const hard = ramp(t, 0.95, 1.35) * (1 - ramp(t, 2.4, 2.75))
      return [
        ...[0, 1, 2, 3].map((i) => {
          const k = (w * 0.9 + t * (1 + hard * 1.3) + i / 4) % 1
          return { x: FAN + 30 + k * (60 + hard * 150), y: G - 66 + i * 15, o: Math.sin(k * Math.PI) * (0.65 + hard * 0.35), art: [line('M0 0q10 -6 20 0t20 0', '#8fc4ea', 3.2)] }
        }),
        ...shout('Фух-фух!', FAN, 112, t, 0.25, '#ffe1c9', 24), ...shout('Як добре!', 184, 116, t, 0.7, BLUE, 24), ...shout('Поїхали!', 210, 74, t, 1.45, GOLD, 28),
      ]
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
  plume: {
    seconds: 2.95,
    hero: (t) => {
      if (t < 0.95) return poseAt([[0, WAIT], [0.3, 70], [0.5, 70], [0.85, 114, -14, { hop: 22 }], [0.95, 114, -14]], t)
      if (t < 2.4) return aboard(18)(t)
      return poseAt([[2.4, 310, -14], [2.6, 334, 0, { hop: 8 }], [2.95, END]], t)
    },
    still: [0.85, 2.55],
    friend: snail((t) => {
      if (t < 0.95) return poseAt([[0, FOLLOW], [0.5, 32], [0.92, 74, -14, { hop: 16 }], [0.95, 74, -14]], t)
      if (t < 2.4) return aboard(-22)(t)
      return poseAt([[2.4, 270, -14], [2.6, 284, 0, { hop: 6 }], [2.95, REST]], t)
    }),
    back: (t, w) => {
      const point = ramp(t, 1.9, 2.1)
      const p = feather(t, w)
      return [
        { x: 196, y: G + 2, art: RUIN },
        ...[150, 196, 244].map((x, i) => ({ x, y: G + (i === 1 ? 12 : 5), s: i === 1 ? 0.8 : 1, art: [...MEERKAT(point > 0.5 ? 1 : t > 0.6 ? Math.sin(t * 2 - 2 + i * 0.2) : Math.sin(w * 0.9 + i)), ...(i === 1 ? [line('M9 -27L22 -29', '#b98650', 3.5)] : point ? [line(`M7 -27L${7 + point * 20} ${-27 - point * 6}`, '#b98650', 3.5)] : t === 0 ? [line('M-9 -27L-20 -31M9 -27L20 -31', '#b98650', 3.5)] : [])] })),
        { x: 214, y: G - 10, s: 0.8, r: t > 0.8 ? Math.sin(t * 7) * 12 : 6, art: FLAG },
        { x: p.x, y: G + p.y, r: p.r, o: 1 - ramp(t, 2.6, 2.95), art: PLUME },
      ]
    },
    front: t => [...shout('О-о…', 196, 110, t, 0.1, '#ffe1c9', 26), ...shout('Туди!', 236, 112, t, 2, GOLD, 26)],
  },
} satisfies Record<string, Obstacle>

/* ---------- The finale: nobody sees me ---------- */

const OX = 322
/** Where the neck goes into the sand */
const HOLE = 250
/** `up` 0 — the head is in the sand, 1 — it looks to the right; `kick` — the near leg digs */
export const OSTRICH = (up: number, kick: number, mood: 'shy' | 'happy'): Shape[] => {
  // first up, then over the back
  const head = { x: mix(HOLE - OX, 40, up ** 2.5), y: mix(-5, -142, up ** 0.6) }
  const bend = { x: mix(-64, 46, up ** 2.5), y: mix(-96, -84, up) }
  const root = mix(-34, 24, up ** 2.5)
  const scarf = { x: (root + 2 * bend.x + head.x) / 4, y: (-84 + 2 * bend.y + head.y) / 4 }
  return [
    line(`M8 -58L14 -30L8 -2M8 -2h12`, '#d99a55', 7),
    fill(oval(-4, -78, 40, 27), '#4a4468'), fill(`${oval(44, -90, 15, 11)}${oval(48, -76, 14, 10)}${oval(40, -66, 13, 9)}`, '#fff'), fill(`${oval(-10, -80, 24, 15)}`, '#5d5680'), line('M-24 -76q8 10 18 0M-4 -74q8 10 18 0', '#7a72a0', 3),
    line(`M-14 -58L${-18 + kick * 12} -30L${-16 + kick * 22} ${-2 - Math.abs(kick) * 8}h12`, '#ecb268', 7.5),
    line(`M${root} -84Q${bend.x} ${bend.y} ${head.x} ${head.y}`, '#e9c7a2', 12), fill(`${oval(root - 7, -86, 11, 9)}`, '#fff'), fill(`${oval(root + 5, -90, 11, 9)}`, '#fff'),
    both(`M${scarf.x - 2} ${scarf.y + 4}l20 5l-4 15l-9 -4l-6 5Z`, '#5dbbea', '#3793c2', 1.8), both(box(scarf.x - 11, scarf.y - 6, 22, 12, 5), '#5dbbea', '#3793c2', 1.8), line(`M${scarf.x - 4} ${scarf.y - 4}v8M${scarf.x + 4} ${scarf.y - 4}v8`, '#fff', 2.4),
    ...(up > 0.02
      ? [
          fill(oval(head.x, head.y, 17, 14), '#f1d4b4'), both(`M${head.x + 12} ${head.y - 4}L${head.x + 34} ${head.y + 3}L${head.x + 12} ${head.y + 9}Z`, '#ffb43d', '#d98a2b', 1.8), line(`M${head.x - 8} ${head.y - 12}l-5 -9M${head.x - 1} ${head.y - 14}v-10M${head.x + 5} ${head.y - 13}l4 -8`, '#4a4468', 3),
          ...(mood === 'happy' ? [line(`M${head.x - 5} ${head.y - 2}q5 -7 10 0`, INK, 2.8)] : [fill(oval(head.x + 1, head.y - 3, 6, 7), '#fff'), fill(oval(head.x + 3, head.y - 2, 3.2), INK)]), line(`M${head.x - 4} ${head.y - 10}l-5 -3M${head.x} ${head.y - 11}l-2 -5`, INK, 2), fill(oval(head.x - 3, head.y + 7, 4, 3), ROSE, 0.8),
        ]
      : []),
  ]
}
/** The castle grows from the sand: 0–1 */
const CASTLE = (k: number): Shape[] => {
  const h = (v: number) => (v * k).toFixed(1)
  const tower = (x: number, w: number, top: number) => both(`M${x - w} 2V${h(top)}h${w * 0.4}v${h(8)}h${w * 0.4}v${h(-8)}h${w * 0.4}v${h(8)}h${w * 0.4}v${h(-8)}h${w * 0.4}V2Z`, SAND.light, SAND.dark, 2.4)
  return [tower(0, 25, -112), tower(-40, 20, -76), tower(40, 20, -76), both(`M-64 2V${h(-40)}H64V2Z`, SAND.main, SAND.dark, 2.4), ...(k > 0.7 ? [gate(0, 2, 22, 32, '#a8733d'), gate(0, -74, 12, 20, '#a8733d'), gate(-40, -48, 10, 16, '#a8733d'), gate(40, -48, 10, 16, '#a8733d'), line('M-54 -28h10M44 -28h10M-36 -16h10M28 -16h10', SAND.edge, 2.4)] : [])]
}
const CX = 408
const dig = (t: number) => (t > 7 && t < 8.9 ? Math.sin(t * 14) : 0)
const OSTRICH_HEAD: Shape[] = [fill(oval(0, 0, 17, 14), '#f1d4b4'), both('M-12 -4L-32 4L-12 9Z', '#ffb43d', '#d98a2b', 1.8), fill(oval(-3, -3, 6, 7), '#fff'), fill(oval(-5, -2, 3.2), INK), line('M2 -10l5 -3M-1 -11l2 -5', INK, 2), fill(oval(4, 7, 4, 3), ROSE, 0.8)]
const explorer: Track = [[0, WAIT], [1.6, 168], [2.8, 168], [3.1, 186], [6.5, 186], [6.9, 180], [8.7, 190], [9.05, 300], [9.45, CX, -114, { hop: 54 }], [11, CX, -114]]
export const hideFinale: Finale = {
  hero: (t) => {
    const p = poseAt(explorer, t)
    const down = ramp(t, 3.15, 3.5) * (1 - ramp(t, 6.45, 6.8))
    return { ...p, r: p.r + down * 62, y: p.y - down * 10, moving: t > 3 && t < 6.9 ? false : p.moving }
  },
  still: [3, 7],
  friend: snail([[0, FOLLOW], [1.8, 104], [3.9, 104], [3.91, 104, 0, { o: 0 }], [6.5, 104, 0, { o: 0 }], [6.51, 104], [7.2, 104], [7.8, 224], [8.5, 110, 0, { face: -1 }], [9.2, 168, 0, { face: 1 }], [11, 168]]),
  back: (t) => {
    const up = ramp(t, 6.45, 6.95)
    const built = ramp(t, 7.1, 9)
    const cave = ramp(t, 3.7, 4) * (1 - ramp(t, 6.3, 6.6))
    return [
      ...mirage(112, 92, t, 8.8),
      { x: CX, y: G + 2, art: built > 0.02 ? CASTLE(0.2 + built * 0.8) : RUIN },
      { x: OX - 64 * ramp(t, 8.5, 9.05), y: G, art: OSTRICH(up, dig(t), t > 8.6 ? 'happy' : 'shy') },
      ...(up < 0.5 ? [{ x: HOLE, y: G + 3, art: [both('M-26 1Q-14 -13 0 -12Q14 -13 26 1Z', '#fffaf2', '#d8cbd8', 2.2)] }, { x: OX - 16, y: G - 1, art: [fill(box(-7, -6, 10, 8, 2), SAND.main), fill(box(6, -4, 7, 6, 2), SAND.dark)] }] : []),
      ...(cave > 0.02
        ? [
            { o: cave, art: [both(`M176 ${G + 27}Q180 ${G + 5} 226 ${G + 6}Q280 ${G + 5} 284 ${G + 28}Q282 ${G + 49} 230 ${G + 49}Q178 ${G + 49} 176 ${G + 27}Z`, '#b98aa0', '#fff', 3)] },
            { x: 258, y: G + 29 + Math.sin(t * 2), s: 0.85, o: cave, art: OSTRICH_HEAD }, { x: 204, y: G + 32 + Math.sin(t * 2 + 1), s: 0.85, o: cave, art: t > 5.4 ? [...ANT_HEAD.slice(0, 3), line('M-8 -2q4 -5 8 0M3 -2q4 -5 7 0', INK, 2), line('M-2 6q4 4 8 0', INK, 1.8)] : ANT_HEAD },
          ]
        : []),
      ...(t > 6.9 ? [464, 340].map((x, i) => ({ x: mix(560, x, ramp(t, 6.9 + i * 0.3, 7.7 + i * 1.1)), y: G + 8 - Math.abs(Math.sin(t * 9 + i)) * (t < 9 ? 6 : 10), s: i ? 0.8 : 1, flip: !i, art: MEERKAT(0.8) })) : []),
    ]
  },
  front: (t) => {
    const p = poseAt(explorer, t)
    return [
      ...(t > 3.2 && t < 6.6 ? [{ x: 216, y: G + 3, art: [both('M-20 1Q-11 -11 0 -10Q11 -11 20 1Z', '#fffaf2', '#d8cbd8', 2.2)] }] : []),
      ...(t > 3.9 && t < 6.51 ? [deck(104), { x: 100, y: G - 22, r: Math.sin(t * 9) * 4 * pulse(t, 3.9, 4.6), art: SHELL }] : []),
      ...(t > 8.7 ? [{ x: p.x + (t < 9.45 ? 16 : 12), y: G + p.y - (t < 9.45 ? 20 : 0), r: Math.sin(t * 5) * 4, art: FLAG }] : []),
      ...[7.1, 7.55, 8, 8.45].flatMap((at, i) => grains(CX - 44 + i * 26, G - 40 - i * 16, t, at, 9, 9)),
      ...shout('Мене не видно!', 246, 132, t, 1.5, '#fff', 24), ...shout('І мене!', 178, 122, t, 3.35, BLUE, 26), ...shout('І мене!', 104, 128, t, 4, '#ffe1a0', 22),
      ...shout('Це я зламав…', 296, 72, t, 4.65, '#ffd3e0', 24), ...shout('Ходімо полагодимо!', 214, 128, t, 5.55, '#fff', 24), ...shout('Разом!', 250, 54, t, 7.1, GOLD, 30),
      ...ding(CX, 64, t, 9.5), ...shout('Ще кращий!', 300, 34, t, 9.6, GOLD, 26),
    ]
  },
}

const CRACKS: Shape[] = [line('M-34 0L-18 -7L2 -5L14 2L34 -1M-18 -7L-24 -13M2 -5L8 -13M14 2L10 10L-10 12L-20 5L-18 -7', '#cfc3d6', 2.2, 0.8)]
const CRYSTAL: Shape[] = [both('M-12 1L-9 -10L-2 1ZM-3 1L4 -17L11 1ZM8 1L14 -8L18 1Z', '#fff', '#c3d3ea', 1.8)]
const FAR_ROCK: Shape[] = [fill('M-64 2L-50 -14L-30 -24H6L20 -14H40L60 2Z', '#d9c3dd'), fill('M-56 4L-44 14L-26 20H6L18 13H36L52 4Z', '#d9c3dd', 0.45)]
export const HEAT_ROOM: Room = {
  wall: '#cfeaf2', sky: ['#6fc0ea', '#c4e8f3', '#fff8e4'], stripe: '', floor: '#f4ecee', board: '#ffffff', pit: '#bfe4f2',
  far: (c, w) => [
    { x: 250 - c * 0.02, y: 24, art: [fill(oval(0, 0, 96), 'glow'), fill(oval(0, 0, 27), '#fff6c4')] },
    ridge(c * 0.12, G - 46, '#dfcfe6', 300, 46),
    { art: [fill(`M-1000 ${G - 40}H1500V${G}H-1000Z`, '#cfeaf4'), line([0, 1, 2, 3, 4, 5, 6, 7].map(i => `M${-120 + ((i * 137 - c * 0.2) % 800 + 800) % 800} ${(G - 33 + (i % 4) * 8 + Math.sin(w * 2 + i)).toFixed(1)}h${50 + (i % 3) * 24}`).join(''), '#fff', 2.6, 0.8)] },
    ...[0, 1, 2].map(i => ({ x: ((i * 370 - c * 0.3) % 1100 + 1100) % 1100 - 260 + Math.sin(w * 4 + i) * 1.2, y: G - 34, art: FAR_ROCK })),
  ],
  decor: i => [{ x: 30, y: G + 30, art: CRACKS }, { x: 130 + (i % 3) * 40, y: G + 52, art: CRACKS }, { x: 266 - (i % 2) * 50, y: G + 28, art: i % 2 ? CRYSTAL : CRACKS }, { x: 70 + (i % 2) * 180, y: G + 82, s: 1.3, art: i % 2 ? CRACKS : CRYSTAL }],
}
