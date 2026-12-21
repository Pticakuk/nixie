import type { Finale, Obstacle, Room } from './run'
import type { Item, Shape, Track } from './stage'
import { ABOVE, FENNEC, GOLD, GRASS, INK, RIPPLES, ROSE, SAND, STONES, along, deck, ding, dunes, grains, mirage, rolling, tilt } from './desert-kit'
import { HEAD, SHELL, snail } from './forest-night'
import { drop, mix, pulse } from './forest-kit/draw'
import { FOLLOW, SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/** Desert, lesson 2 (docs/worlds/desert.md): morning in the field of cacti. The finale: a sweater for the one who wants a hug */
const G = STAGE.ground
const END = WAIT + SLOT
const REST = FOLLOW + SLOT
const GREEN = '#63bd78'
const LEAF = '#3f9960'
const PINK = '#ff9fbd'

type Mood = 'calm' | 'happy' | 'sad'
const face = (y: number, mood: Mood, dx = 8, x = 0, k = 1): Shape[] => [
  mood === 'happy' ? line(`M${x - dx - 4 * k} ${y}q${4 * k} ${-6 * k} ${8 * k} 0M${x + dx - 4 * k} ${y}q${4 * k} ${-6 * k} ${8 * k} 0`, INK, 2.4) : fill(`${oval(x - dx, y, 3 * k, 4 * k)}${oval(x + dx, y, 3 * k, 4 * k)}`, INK),
  line(mood === 'sad' ? `M${x - 5 * k} ${y + 13 * k}q${5 * k} ${-5 * k} ${10 * k} 0` : `M${x - 5 * k} ${y + 9 * k}q${5 * k} ${6 * k} ${10 * k} 0`, INK, 2.4),
  fill(`${oval(x - dx - 7 * k, y + 8 * k, 4 * k, 2.8 * k)}${oval(x + dx + 7 * k, y + 8 * k, 4 * k, 2.8 * k)}`, ROSE, 0.75),
]
const bloom = (x: number, y: number, r: number, f = PINK): Shape[] => [fill([0, 1, 2, 3, 4].map(i => oval(x + Math.cos(i * 1.257 - 1.57) * r * 0.75, y + Math.sin(i * 1.257 - 1.57) * r * 0.75, r * 0.55)).join(''), f), fill(oval(x, y, r * 0.42), GOLD)]
const prickles = (spots: [number, number][]): Shape => line(spots.map(([x, y]) => `M${x - 3} ${y - 3}L${x} ${y}L${x + 3} ${y - 3}`).join(''), '#eafbe0', 1.8)

/* ---------- 1. The prickly guards ---------- */

/** A prickly pear: one wide leaf with a face, three leaves like a crown. The arm is drawn apart */
const GUARD = (happy: boolean): Shape[] => [
  both(oval(-24, -84, 13, 18), GREEN, LEAF, 2.2), both(oval(24, -84, 13, 18), GREEN, LEAF, 2.2), both(oval(0, -96, 14, 20), GREEN, LEAF, 2.2),
  both(oval(0, -38, 34, 40), '#74c986', LEAF, 2.5), prickles([[-22, -58], [20, -60], [-18, -16], [16, -14], [0, -8], [-26, -86], [0, -98], [26, -86]]), ...face(-44, happy ? 'happy' : 'calm', 9),
]
const ARM: Shape[] = [both(oval(26, 0, 30, 14), GREEN, LEAF, 2.2), prickles([[14, -2], [30, 3], [42, -3]])]

/* ---------- 2. Bowling ---------- */

const STONE = (f: string): Shape[] => [both(oval(0, 0, 18, 16.5), f, '#a4694a', 2.2), line('M-8 -7q6 -5 12 -2', '#fff', 2.6, 0.5)]
const pins = [
  { x: 192, y: 0, to: 150, low: 42 }, { x: 229, y: 0, to: 214, low: 58 }, { x: 266, y: 0, to: 330, low: 36 },
  { x: 210, y: 1, to: 108, low: 62 }, { x: 247, y: 1, to: 288, low: 66 }, { x: 229, y: 2, to: 252, low: 34 },
]
const bowl: Track = [[0, FOLLOW], [0.42, 82], [0.75, 88], [1.15, 188], [1.65, 258], [1.85, 266]]

/* ---------- 3. The snake: a roller coaster ---------- */

const coil = (x: number) => (x < 70 || x > 250 ? 0 : -22 * (1 - Math.cos(((x - 70) / 60) * Math.PI * 2)))
const SNAKE = (wiggle: number): Shape[] => {
  const n = 45
  const at = (i: number) => {
    const x = 70 + (180 * i) / n
    return `${x.toFixed(1)} ${(G - 8 + coil(x) + Math.sin(i * 1.3 + wiggle * 30) * Math.min(1, Math.abs(wiggle))).toFixed(1)}`
  }
  return Array.from({ length: n }, (_, i) => line(`M${at(i)}L${at(i + 1)}`, i % 6 < 3 ? '#8fd16a' : '#5fb35c', 16))
}
export const SNAKE_FACE: Shape[] = [
  fill(oval(0, 0, 20, 14), '#8fd16a'), fill(`${oval(-2, -11, 6)}${oval(11, -11, 6)}`, '#fff'), fill(`${oval(-1, -11, 3)}${oval(12, -11, 3)}`, INK), line('M0 4q7 5 14 0', INK, 2.2), fill(`${oval(-7, 3, 3.6, 2.4)}${oval(18, 1, 3, 2.2)}`, ROSE, 0.8),
  both('M-14 -17Q4 -24 22 -17L20 -14Q4 -20 -12 -14Z', '#d98e4e', '#a4694a', 1.6), both('M-5 -19Q-4 -34 4 -33Q12 -34 13 -19Q4 -23 -5 -19Z', '#e8a565', '#a4694a', 1.6), line('M-4 -22Q4 -26 12 -22', '#e0655f', 3),
]
const ride = (t: number): { x: number, y: number, r: number } => {
  const x = mix(66, 220, ramp(t, 0.75, 2.1) * 0.35 + 0.65 * Math.min(1, Math.max(0, (t - 0.75) / 1.35)))
  return { x, y: coil(x) - 15 * ramp(x, 62, 78), r: tilt(coil, x) * 0.6 }
}

/* ---------- 4. The armadillo ---------- */

export const BALL: Shape[] = [both(oval(0, 0, 17), '#e0a0a6', '#a9656f', 2.4), line('M-14 -7Q0 -1 14 -8M-16 2Q0 9 16 1M-10 12Q0 16 11 11M0 -16V16', '#a9656f', 2, 0.75)]
/** Looks to the left */
export const ARMADILLO = (mood: Mood): Shape[] => [
  line('M22 -6Q38 -4 42 -12', '#d08d94', 5), line('M-10 -4V0M10 -4V0', '#c77f88', 8), both('M-24 -4Q-24 -34 0 -34Q26 -34 27 -4Z', '#e0a0a6', '#a9656f', 2.4), line('M-9 -32Q-14 -18 -10 -5M2 -34Q0 -18 3 -5M13 -31Q14 -18 16 -5', '#a9656f', 2, 0.75),
  both(oval(-24, -38, 4.5, 9), '#f2c3c4', '#a9656f', 1.6), both(oval(-34, -38, 4.5, 9), '#f2c3c4', '#a9656f', 1.6), fill(oval(-32, -20, 16, 12), '#f6d3cf'), fill(oval(-47, -17, 3.4, 2.8), '#a9656f'), ...face(-24, mood, 5, -33, 0.7),
]
/** 1 — hidden in the ball */
const shy = (t: number, w: number) => (t === 0 ? (Math.sin(w * 1.1) > 0.35 ? 1 : 0) : (t > 0.4 && t < 1) || (t > 1.45 && t < 2.5) ? 1 : 0)
const race: Track = [[0, FOLLOW], [0.4, 104], [1.5, 106], [2.45, 278]]

/* ---------- 5. The little cloud ---------- */

const CLOUD = (f: string, o = 1): Shape[] => [fill(oval(-30, 4, 25, 17), f, o), fill(oval(30, 4, 26, 17), f, o), fill(oval(0, -6, 31, 24), f, o), fill(box(-48, 4, 98, 17, 8.5), f, o)]
const garden = [118, 138, 160, 182, 204, 226, 242]
const PARASOL: Shape[] = [both('M-30 4Q-24 -14 0 -15Q26 -14 34 2Q14 -4 0 -2Q-16 -2 -30 4Z', '#7ccb6b', LEAF, 2.2), line('M-26 1Q0 -12 30 0', LEAF, 1.8, 0.7)]

/* ---------- 6. The llama ---------- */

const WOOL: Shape[] = [fill(oval(0, 0, 10), PINK), line('M-8 -4Q0 -10 8 -3M-9 3Q0 -4 9 4M-4 9Q2 2 1 -9', '#e26f95', 1.8)]
/** Looks to the left; `fringe` 1 — it hangs over the eyes, 0 — pinned up with a flower */
export const LLAMA = (fringe: number, step: number): Shape[] => {
  const s = Math.sin(step) * 5
  return [
    line(`M-22 -28L${-22 + s} -2M22 -28L${22 - s} -2`, '#e6d3bd', 8), line(`M-12 -26L${-12 - s} -2M12 -26L${12 + s} -2`, '#f3e6d6', 9),
    fill(oval(-16, -42, 20, 18), '#fff6ea'), fill(oval(16, -42, 22, 19), '#fff6ea'), fill(oval(0, -46, 24, 20), '#fff6ea'), fill(oval(36, -52, 9), '#fff6ea'), line('M-14 -38q7 6 14 0M8 -46q7 6 14 0M-2 -30q6 5 12 0', '#e6d3bd', 2.2),
    fill(oval(-30, -62, 13, 17), '#fff6ea'), fill(oval(-32, -80, 12, 15), '#fff6ea'), fill(`${oval(-40, -114, 4.5, 11)}`, '#f3e6d6'), fill(`${oval(-24, -114, 4.5, 11)}`, '#f3e6d6'),
    fill(oval(-33, -94, 17, 15), '#fff6ea'), fill(oval(-42, -88, 11, 8.5), '#f6dcc2'), fill(`${oval(-44, -97, 2.8, 4)}${oval(-30, -97, 2.8, 4)}`, INK), fill(oval(-46, -91, 3, 2), '#c9906a'), line('M-47 -85q4 3 8 0', INK, 2), fill(oval(-27, -89, 3.6, 2.5), ROSE, 0.8),
    ...(fringe > 0.5 ? [fill(oval(-44, -100, 8, 10), '#fffdf8'), fill(oval(-34, -101, 9, 12), '#fffdf8'), fill(oval(-24, -101, 8, 10), '#fffdf8'), line('M-46 -98v6M-38 -98v8M-29 -98v8', '#e6d3bd', 2)] : [fill(oval(-38, -110, 8, 6), '#fffdf8'), fill(oval(-26, -110, 9, 7), '#fffdf8'), ...bloom(-27, -108, 8, '#ffb43d')]),
  ]
}

/* ---------- 7. Seeds like parachutes ---------- */

export const SEED: Shape[] = [line('M0 0V-26', '#b9a24f', 2.4), fill(oval(0, 1, 3.2, 5), '#a4763f'), fill('M-30 -44Q0 -78 30 -44Q16 -34 0 -26Q-16 -34 -30 -44Z', '#fff', 0.8), line([-30, -20, -10, 0, 10, 20, 30].map(x => `M0 -26L${x} ${-44 - Math.sqrt(900 - x * x) * 0.5}`).join(''), '#e3d9c4', 2)]
const glide: Track = [[0, WAIT], [0.42, 84], [0.65, 100, -34, { hop: 8 }], [1.3, 168, -62], [2.1, 278, -44], [2.4, 314, 0], [2.95, END]]
const under: Track = [[0, FOLLOW], [0.55, 70], [0.8, 92, -16, { hop: 10 }], [1.35, 130, 14], [1.8, 196, -30], [2.2, 268, -34], [2.5, 292, 0], [2.95, REST]]

/* ---------- 8. The little ones ---------- */

export const CACTLING = (mood: Mood, arms: number): Shape[] => [
  line(`M-11 -11L${-19} ${-12 - arms * 9}M11 -11L${19} ${-12 - arms * 9}`, GREEN, 6), both(oval(0, -12, 14, 13), '#8bd58f', LEAF, 2), prickles([[-8, -3], [8, -3], [0, -1]]), ...bloom(0, -26, 5.5), ...face(-14, mood, 5, 0, 0.6),
]
const brood = [78, 116, 154, 192, 230]
const hops: Track = [[0, WAIT], [0.35, 59], ...brood.map((x, i): [number, number, number, { hop: number }] => [0.69 + i * 0.34, x + 19, 0, { hop: 40 }]), [2.85, END]]
const hops2: Track = [[0, FOLLOW], [0.7, 59], ...brood.map((x, i): [number, number, number, { hop: number }] => [1.04 + i * 0.34, x + 19, 0, { hop: 40 }]), [2.9, REST]]

/* The ant's own ways, used by the drawings too */
const bowler: Track = [[0, WAIT], [0.42, 44], [0.55, 46], [0.75, 64], [1.2, 70], [1.4, 92, -10, { hop: 14 }], [2.3, 262, -10], [2.5, 310, 0, { hop: 18 }], [2.95, END]]
const walker: Track = [[0, WAIT], [0.35, 52], [1.1, 208], [2.1, 208], [2.95, END]]
const helper: Track = [[0, WAIT], [0.35, 92], [0.4, 92], [0.72, 128, -66, { hop: 12 }], [0.95, 130, -66], [1.25, 100, 0, { hop: 14, face: 1 }], [1.85, 100], [2.95, END]]

export const MORNING = {
  guards: {
    seconds: 2.7,
    hero: [[0, WAIT], [0.4, 80], [0.5, 80], [0.72, 80, 0, { r: 20 }], [0.95, 80], [1.15, 80], [2.7, END]],
    friend: snail([[0, FOLLOW], [0.4, 22], [0.5, 22], [0.72, 22, 0, { r: 10 }], [0.95, 22], [1.2, 22], [2.7, REST]]),
    back: (t, w) => {
      const open = ramp(t, 0.85, 1.25)
      const bow = pulse(t, 0.9, 1.5)
      return [
        ...[-1, 1].flatMap((side): Item[] => {
          const x = 190 - side * 62
          const tiltNow = side * (bow * 12 + Math.sin(w * 0.9 + side) * 1.2)
          return [{ x, y: G + 2, r: tiltNow, art: [...GUARD(t > 0.85), ...(open > 0 ? [0, 1, 2].flatMap(i => bloom([-24, 0, 24][i]!, [-102, -117, -102][i]!, 9 * ramp(t, 1 + i * 0.12, 1.3 + i * 0.12), i === 1 ? GOLD : PINK)) : [])] }]
        }),
        ...[-1, 1].map((side): Item => ({ x: 190 - side * 32, y: G - 40, flip: side < 0, r: side * (-8 - open * 56), art: ARM })),
        ...(t > 1.3 ? [{ x: 252 + Math.sin(t * 5) * 3, y: mix(88, G + 16, ramp(t, 1.4, 2.3)), art: bloom(0, 0, 7) }] : []),
      ]
    },
    front: t => shout('Вітаємо!', 190, 62, t, 1, GOLD, 28),
  },
  bowling: {
    seconds: 2.95,
    hero: bowler,
    still: [1.25, 2.4],
    friend: snail([[0, FOLLOW], [0.42, 82], [0.43, 82, 0, { o: 0 }], [2.35, 266, 0, { o: 0 }], [2.36, 266], [2.95, REST]]),
    back: (t) => {
      const board = t < 0.43 || t > 2.36 ? undefined : t < 1.4 ? 82 + 10 * ramp(t, 1.2, 1.4) : poseAt(bowler, Math.min(t, 2.3)).x + 4 * ramp(t, 2.2, 2.35)
      return [
        ...pins.slice(0, t < 1.1 ? 6 : 0).map((p, i) => ({ x: p.x, y: G - 16 - p.y * 30, art: STONE(['#d98f6c', '#e3a37f', '#cf8262'][i % 3]!) })),
        ...(board === undefined ? [] : [deck(board)]),
      ]
    },
    front: (t) => {
      const spot = poseAt(bowl, Math.min(t, 1.85))
      return [
        ...(t >= 1.1
          ? pins.map((p, i) => {
              const late = i === 5
              const k = late ? ramp(t, 1.2, 1.6) * 0.86 + 0.14 * ramp(t, 2.1, 2.35) : ramp(t, 1.1, 1.75)
              return { x: mix(p.x, p.to, k), y: mix(G - 16 - p.y * 30, G + p.low, k) - Math.sin(Math.min(1, k) * Math.PI) * (late ? 44 : 60 + i * 9), r: late ? Math.sin(t * 12) * 16 * pulse(t, 1.6, 2.15) : k * (i % 2 ? 300 : -300), art: STONE(['#d98f6c', '#e3a37f', '#cf8262'][i % 3]!) }
            })
          : []),
        ...(t > 0.42 && t < 2.36 ? [{ ...rolling(bowl, Math.min(t, 1.85)), r: ((spot.x - 266) / 13.5) * 57.3 + 720 }] : []),
        ...(t > 1.9 && t < 2.36 ? [{ x: 276, y: G - 10, s: ramp(t, 1.9, 2.05), r: Math.sin(t * 20) * 10, art: HEAD() }] : []),
        ...shout('Котись!', 96, 112, t, 0.5, '#fff', 24), ...grains(228, G - 10, t, 1.1, 13, 12), ...shout('Страйк!', 228, 72, t, 1.2, GOLD, 32),
      ]
    },
  },
  snake: {
    seconds: 2.9,
    hero: (t) => {
      if (t < 0.75) return poseAt([[0, WAIT], [0.15, WAIT], [0.5, 44, ABOVE, { hop: 26 }], [0.75, 66, ABOVE]], t)
      if (t < 2.1) {
        const p = ride(t)
        const a = (p.r * Math.PI) / 180
        return { x: p.x - Math.sin(a) * ABOVE, y: p.y + Math.cos(a) * ABOVE, r: p.r, moving: false }
      }
      return poseAt([[2.1, 220, ride(2.1).y + ABOVE], [2.55, 338, 0, { hop: 26 }], [2.9, END]], t)
    },
    still: [0.15, 2.55],
    wind: [1, 2.5],
    friend: snail((t) => {
      if (t < 0.75) return poseAt([[0, FOLLOW], [0.5, 44], [0.75, 66]], t)
      if (t < 2.1) return ride(t)
      return poseAt([[2.1, 220, ride(2.1).y], [2.6, 300, 0, { hop: 22 }], [2.9, REST]], t)
    }),
    back: (t, w) => [
      { art: SNAKE(pulse(t, 0.8, 2.2) * 1.6) }, { x: 70, y: G - 8, r: t < 0.6 ? Math.sin(t * 60) * 20 + Math.sin(w * 2) * 5 : 0, art: [both(box(-14, -6, 8, 12, 4), '#ffe2a6', '#c9965a', 1.6), both(box(-20, -5, 8, 10, 4), '#ffd27f', '#c9965a', 1.6), both(box(-25, -4, 7, 8, 3.5), '#ffe2a6', '#c9965a', 1.6)] },
      { x: 258, y: G - 15 - pulse(t, 2.1, 2.7) * 3 + Math.sin(w * 1.1) * 1.5, art: t > 0.8 && t < 2.6 ? [...SNAKE_FACE.filter((_, i) => i !== 1 && i !== 2), line('M-7 -8q5 -6 10 0M7 -8q5 -6 10 0', INK, 2.4)] : SNAKE_FACE },
    ],
    front: t => [...shout('Тр-р-р!', 74, 120, t, 0.05, '#ffe2a6', 22), ...shout('У-у-ух!', 250, 70, t, 1.9, GOLD, 30)],
  },
  armadillo: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.4, 56], [1.5, 56], [1.95, 190, 0, { hop: 66 }], [2.95, END]],
    friend: snail([[0, FOLLOW], [0.1, FOLLOW], [0.4, 10, 0], [0.41, 10, 0, { o: 0 }], [2.5, 278, 0, { o: 0 }], [2.51, 278], [2.95, REST]]),
    back: (t, w) => {
      const x = mix(214 - ramp(t, 0, 0.35) * 24, 236, ramp(t, 1.5, 2.4))
      const ball = shy(t, w)
      return [ball ? { x, y: G - 17 - Math.abs(Math.sin(t * 9)) * 9 * ramp(t, 1.5, 1.6) * (1 - ramp(t, 2.2, 2.45)), r: (x - 190) * 8 * ramp(t, 1.5, 1.55) + (t < 1.5 ? Math.sin(w * 8) * 4 : 0), art: BALL } : { x, y: G, art: ARMADILLO(t > 1 ? 'happy' : 'calm') }]
    },
    front: (t) => {
      const x = t < 1.5 ? 12 : poseAt(race, t).x - 94 * (1 - ramp(t, 1.5, 1.9))
      return [
        ...(t > 0.4 && t < 2.51 ? [deck(x, 0), { x, y: G - 25 - pulse(t, 1.5, 2.4) * 6, r: ramp(t, 1.5, 2.45) * 720, art: SHELL }] : []),
        ...(t > 1 && t < 1.48 ? [{ x: x + 9, y: G - 17, s: ramp(t, 1, 1.1), art: HEAD() }] : []),
        ...shout('Ой!', 34, 128, t, 1, '#a9d8ff', 24), ...shout('Ой!', 168, 128, t, 1, PINK, 24),
      ]
    },
  },
  shower: {
    seconds: 2.95,
    hero: walker,
    still: [1.25, 2.15],
    friend: snail([[0, FOLLOW], [0.95, 150], [2.15, 150], [2.95, REST]]),
    back: (t, w) => [
      ...['#ff8fa3', '#ffb86b', '#ffe27a', '#8fd98a', '#7cc4f2'].map((f, i) => ({ x: 180, y: G + 2, o: 0.75, art: [line(`M${-84 + i * 5} 0A${84 - i * 5} ${92 - i * 5} 0 0 1 ${84 - i * 5} 0`, f, 5.4)] })),
      { art: [fill(oval(180, G + 3, 84, 9), '#b98a55')] },
      ...garden.map((x, i) => {
        const k = ramp(t, 1.15 + i * 0.1, 1.6 + i * 0.1)
        return { x, y: G + 2 + (i % 2) * 4, s: 0.55 + k * 0.6, r: Math.sin(w * 1.5 + i) * 4, art: [line('M0 0Q-2 -12 0 -24', '#4fa35a', 3), fill(`${oval(-5, -9, 5, 2.6)}${oval(5, -13, 5, 2.6)}`, '#7ccb6b'), ...(k > 0.05 ? bloom(0, -26, 4 + k * 5, [PINK, GOLD, '#fff', '#b59cf2'][i % 4]!) : [fill(oval(0, -25, 3, 4), '#7ccb6b')])] }
      }),
    ],
    front: (t, w) => {
      const leaf = ramp(t, 1.15, 1.8)
      const p = poseAt(walker, t)
      const pink = ramp(t, 1.4, 2)
      return [
        ...Array.from({ length: 16 }, (_, i) => {
          const k = (w * 0.9 + i * 0.37) % 1
          return { x: 134 + ((i * 41) % 96), y: 88 + k * 112, o: 0.85, art: [drop(0, 0, 2.8, '#6fb9ee')] }
        }),
        { x: 180 + Math.sin(w * 0.7) * 3, y: 72, art: [...CLOUD('#f3f8ff'), ...(pink > 0 ? CLOUD('#ffd3e0', pink) : []), ...(pink > 0.5 ? [line('M-15 2q5 -6 10 0M7 2q5 -6 10 0', INK, 2.4)] : [fill(`${oval(-10, 1, 2.8, 3.8)}${oval(12, 1, 2.8, 3.8)}`, INK)]), line('M-4 9q5 4 10 0', INK, 2.2), fill(`${oval(-18, 8, 4, 2.8)}${oval(20, 8, 4, 2.8)}`, ROSE, 0.7)] },
        ...(t > 0.1 && leaf < 1 ? [{ x: p.x + 6 + leaf * 60, y: G - 60 * ramp(t, 0.1, 0.35) - 26 * pulse(t, 1.15, 1.8) + leaf * 78, r: leaf * 200, o: 1 - ramp(t, 1.65, 1.8), art: PARASOL }] : []),
        ...shout('Як гарно!', 180, 122, t, 1.45, '#fff', 24),
      ]
    },
  },
  llama: {
    seconds: 2.95,
    hero: helper,
    friend: snail([[0, FOLLOW], [0.4, 26], [1.85, 40], [2.95, REST]]),
    back: (t, w) => {
      const aside = ramp(t, 1.5, 1.9)
      return [{ x: 190 + aside * 26, y: G - aside * 10, s: 1.06 - aside * 0.1, r: pulse(t, 0.7, 1) * -3, art: LLAMA(t < 0.9 ? 1 : 0, aside * (1 - aside) * 18 + Math.sin(w) * 0.1) }]
    },
    front: (t) => {
      const p = poseAt(helper, t)
      const k = ramp(t, 1.6, 2.05)
      return [
        ...(t < 0.9 ? [{ x: p.x + 24, y: G + p.y - 32, art: bloom(0, 0, 8, '#ffb43d') }] : []),
        ...(t > 1.5 && t < 2.1 ? [{ x: mix(172, p.x - 6, k), y: mix(116, G - 36, k) - Math.sin(k * Math.PI) * 30, s: Math.min(1, (t - 1.5) * 6) * (1 - ramp(t, 1.98, 2.1) * 0.6), r: k * 400, art: WOOL }] : []),
        ...ding(160, 92, t, 0.95), ...shout('О! Я вас бачу!', 168, 62, t, 1, '#fff', 22),
      ]
    },
  },
  seeds: {
    seconds: 2.95,
    hole: [104, 286],
    hero: glide,
    still: [0.6, 2.35],
    friend: snail(under),
    back: (t, w) => {
      const sway = Math.sin(w * 1.2) * 5
      return [
        { art: [fill(`M102 ${G - 2}Q112 ${G + 30} 106 ${G + 900}H96V${G - 2}ZM288 ${G - 2}Q276 ${G + 34} 284 ${G + 900}H294V${G - 2}Z`, SAND.dark), line(`M120 ${G + 60}q18 -8 36 0t36 0t36 0t36 0`, '#b98046', 2.4, 0.6)] },
        ...[{ track: glide, from: 0.55, x: 108, y: 78, to: 2.36 }, { track: under, from: 0.72, x: 78, y: 104, to: 2.46 }].map(({ track, from, x, y, to }, i) => {
          const p = poseAt(track, Math.min(t, to))
          const k = ramp(t, from - 0.45, from)
          const away = ramp(t, to, 2.95)
          const r = Math.sin(t * 4 + i) * 7
          return { x: mix(x + (i ? -sway : sway), p.x + 6, k) + away * 30, y: mix(y, G + p.y - 40, k) - away * 110, r, o: 1 - ramp(t, 2.65, 2.95), art: SEED }
        }),
        { x: 236 - sway, y: 96 + sway, s: 0.7, o: 0.9, art: SEED },
      ]
    },
    front: (t) => {
      const k = ramp(t, 1.1, 1.3)
      if (k === 0 || t > 2.15) return []
      const a = poseAt(glide, t)
      const b = poseAt(under, t)
      const x = mix(a.x - 6, b.x + 14, k)
      const y = mix(G + a.y - 16, G + b.y - 22, k)
      return [{ art: [line(`M${a.x - 6} ${G + a.y - 16}Q${(a.x + x) / 2 - 6} ${(G + a.y + y) / 2 + 14 * (1 - ramp(t, 1.35, 1.6))} ${x} ${y}`, '#f0709a', 3)] }, ...shout('Тримай!', 190, 66, t, 1.1, PINK, 26)]
    },
  },
  cactlings: {
    seconds: 2.9,
    hero: hops,
    friend: snail(hops2),
    back: (t, w) => [
      { x: 280, y: G - 10, s: 0.78, r: Math.sin(w) * 1.5, art: [...FENNEC(pulse(t, 0.2, 0.7), true), line(`M14 -14L${30 + ramp(t, 1.7, 1.9) * 6} ${-12 - ramp(t, 1.7, 1.9) * 10}`, '#f0b36a', 6)] },
      ...brood.map((x, i) => {
        const at = 0.35 + i * 0.34
        const up = ramp(t, at - 0.3, at - 0.05)
        return { x, y: G + 2 + (1 - up) * (13 + Math.sin(w * 1.4 + i * 1.3) * 3), r: t > at + 0.8 ? Math.sin(t * 9 + i) * 8 : 0, art: CACTLING(up > 0.5 ? 'happy' : 'calm', up) }
      }),
      // hides the lower half while they sit in the sand
      ...brood.map((x, i) => ({ x, y: G + 4, o: 1 - ramp(t, 0.1 + i * 0.34, 0.28 + i * 0.34), art: [fill('M-24 -2Q0 -8 24 -2V32H-24Z', '#f2cd87'), line('M-18 -3Q0 -8 18 -3', SAND.edge, 2, 0.6)] })),
    ],
    front: t => [...brood.flatMap((x, i) => shout('Прив!', x, 134 - (i % 2) * 18, t, 0.2 + i * 0.34, '#d8ffd0', 18)), ...shout('Тато там!', 262, 92, t, 1.95, GOLD, 22)],
  },
} satisfies Record<string, Obstacle>

/* ---------- The finale: a sweater ---------- */

const X = 304
/** Тихон rides around it with the thread */
const ORBIT = 326
export const ROWS = 7
const half = (y: number) => 56 * Math.sqrt(Math.max(0, 1 - ((y + 52) / 54) ** 2))
/** One knitted row: a slice of the round cactus */
const row = (i: number): Shape => {
  const a = -4 - i * 7
  const b = a - 7.4
  const q = (a + b) / 2
  return fill(`M${-half(a) - 2} ${a}Q${-half(q) - 5} ${q} ${-half(b) - 2} ${b}H${half(b) + 2}Q${half(q) + 5} ${q} ${half(a) + 2} ${a}Q0 ${a + 5} ${-half(a) - 2} ${a}Z`, i % 2 ? '#fff6ea' : PINK)
}
/** `open` — arms: −1 hanging, 1 spread wide; `rows` of the sweater are ready */
export const FATHER = (mood: Mood, open: number, rows: number, flower: number): Shape[] => {
  const done = rows >= ROWS
  const hand = -44 - open * 26
  return [
    line(`M-46 -46Q-66 -42 -74 ${hand}M46 -46Q66 -42 74 ${hand}`, LEAF, 21), line(`M-46 -46Q-66 -42 -74 ${hand}M46 -46Q66 -42 74 ${hand}`, GREEN, 17),
    ...(done ? [line(`M-46 -46Q-62 -43 -69 ${mix(-46, hand, 0.45)}M46 -46Q62 -43 69 ${mix(-46, hand, 0.45)}`, PINK, 21)] : []),
    both(oval(0, -52, 56, 54), '#74c986', LEAF, 2.6), line('M-34 -92Q-46 -52 -34 -12M34 -92Q46 -52 34 -12M-14 -103Q-18 -90 -17 -84M14 -103Q18 -90 17 -84', LEAF, 2.2, 0.55),
    prickles([[-44, -70], [44, -70], [-24, -94], [24, -94], ...(rows > 5 ? [] : [[-42, -34], [42, -34]] as [number, number][]), ...(rows > 2 ? [] : [[-20, -16], [20, -16], [0, -10]] as [number, number][])]),
    ...Array.from({ length: Math.floor(rows) }, (_, i) => row(i)), ...(done ? [line('M-53 -53Q0 -46 53 -53', '#f0709a', 5), line('M-24 -22l5 5l5 -5M-5 -22l5 5l5 -5M14 -22l5 5l5 -5', '#f0709a', 2.6)] : []),
    ...face(-74, mood, 13, 0, 1.15), ...(flower > 0.02 ? bloom(0, -110, 20 * flower, '#ff8fb1') : []),
  ]
}
const rowsAt = (t: number) => (t < 4.6 ? 0 : Math.min(ROWS, 1 + Math.floor((t - 4.6) / 0.42)))
const lap = (t: number) => Math.max(0, (t - 4.5) / 1.55) * Math.PI * 2
export const sweaterFinale: Finale = {
  hero: [[0, WAIT], [1.6, 196], [1.9, 196], [2.25, 222], [2.55, 168, 0, { hop: 34, face: 1 }], [4.3, 168, 0, { face: 1 }], [4.6, 196], [7.8, 196], [8.2, 196], [8.5, 204, 0, { hop: 46 }], [11, 204]],
  still: [4.6, 7.8],
  friend: snail((t) => {
    if (t < 4.5) return poseAt([[0, FOLLOW], [1.8, 118], [3.6, 118], [4.5, ORBIT - 88]], t)
    if (t < 7.6) {
      const a = lap(t)
      const back = Math.sin(a) < 0
      const x = ORBIT - Math.cos(a) * 88
      return { x, y: Math.sin(a) * 18, face: back ? -1 : 1, o: back ? ramp(Math.abs(x - X), 50, 62) : 1 }
    }
    return poseAt([[7.6, ORBIT - 88, 0, { face: -1 }], [8.3, 128, 0, { face: -1 }], [8.35, 128, 0, { face: 1 }], [11, 128, 0, { face: 1 }]], t)
  }),
  back: (t) => {
    const mood: Mood = t < 0.9 ? 'sad' : t < 2.3 ? 'calm' : t < 4.2 ? 'sad' : t > 7.5 ? 'happy' : 'calm'
    const open = -1 + 2 * ramp(t, 0.9, 1.3) * (1 - ramp(t, 2.4, 2.8)) + 1.3 * ramp(t, 4.3, 4.6) * (1 - ramp(t, 7.2, 7.5)) + 2 * ramp(t, 7.8, 8.2)
    const fly = ramp(t, 0, 1.8)
    const flap = Math.abs(Math.cos(t * 13)) * 0.8 + 0.2
    return [
      ...mirage(430, 92, t, 8.8),
      ...(t > 7.6 ? [{ x: mix(560, 432, ramp(t, 7.6, 8.5)), y: G - 2 - Math.abs(Math.sin(t * 8)) * 8 * (1 - ramp(t, 8.6, 9)), s: 0.85, flip: true, art: FENNEC(pulse(t, 8.6, 9.2), true) }] : []),
      { x: X, y: G + 2, r: t > 7.8 ? Math.sin(t * 6) * 3 * (1 - ramp(t, 9.6, 10.4)) : 0, art: FATHER(mood, open, rowsAt(t), ramp(t, 9.1, 9.8)) },
      ...(fly < 1 ? [{ x: X + 30 - fly * 10 + Math.sin(t * 5) * 8, y: 88 - fly * 90, o: 1 - ramp(t, 1.4, 1.8), art: [fill(`${oval(-7 * flap, -4, 8 * flap, 7)}`, '#ffb43d'), fill(`${oval(7 * flap, -4, 8 * flap, 7)}`, '#ffb43d'), fill(`${oval(-5 * flap, 5, 5 * flap, 5)}${oval(5 * flap, 5, 5 * flap, 5)}`, '#ffd76b'), line('M0 -8V7', INK, 2.6)] }] : []),
    ]
  },
  front: (t) => {
    const needles = t > 4.4 && t < 7.7
    const k = Math.sin(t * 15) * 14
    const a = lap(t)
    const wool = { x: 182, y: G + 12 }
    return [
      ...(t > 3.5 && t < 7.7 ? [{ x: mix(162, wool.x, ramp(t, 3.5, 4.1)), y: mix(G - 34, wool.y, ramp(t, 3.5, 4.1)) - 40 * pulse(t, 3.5, 4.1), s: 1.1 * (1 - ramp(t, 5, 7.6) * 0.55), r: t * 240, art: WOOL }] : []),
      ...(needles && Math.sin(a) >= 0 ? [{ art: [line(`M${ORBIT - Math.cos(a) * 88 - 8} ${G - 18 + Math.sin(a) * 18}Q${X - Math.cos(a) * 60} ${G - 6} ${X - Math.cos(a) * 44} ${G - 8 - rowsAt(t) * 6}`, '#f0709a', 3)] }] : []),
      ...(needles ? [{ x: 226, y: G - 34, r: 18 + k, art: [line('M-16 10L18 -12', '#a4763f', 4)] }, { x: 226, y: G - 34, r: -18 - k, art: [line('M-16 -10L18 12', '#a4763f', 4)] }] : []),
      ...(t > 7.7
        ? [0, 1, 2].map((i) => {
            const on = ramp(t, 7.7 + i * 0.15, 8.6 + i * 0.15)
            return { x: mix(-60, [44, 78, 160][i]!, on), y: G + 24 + (i % 2) * 8 - Math.abs(Math.sin(t * 8 + i)) * 12, s: 1.05, art: CACTLING('happy', 1) }
          })
        : []),
      ...ding(230, 118, t, 8.45), ...shout('Обійми?', X, 66, t, 1.2, '#d8ffd0', 28), ...shout('Ой, колюче!', 150, 112, t, 2.35, '#fff', 24), ...shout('Ідея!', 168, 112, t, 3.75, GOLD, 30),
      ...shout('М\'якенько!', X, 62, t, 7.7, PINK, 28),
    ]
  },
}

const ROUNDS: Shape[][] = [
  [fill(oval(0, -20, 26, 23), '#a9d9a0'), line('M-10 -40Q-16 -20 -10 0M10 -40Q16 -20 10 0', '#8cc68c', 2.4)],
  [fill(oval(0, -15, 19, 17), '#a9d9a0'), fill(oval(26, -10, 14, 12), '#b7e0ab')],
  [fill(oval(0, -26, 33, 29), '#b7e0ab'), line('M-14 -51Q-22 -26 -14 0M14 -51Q22 -26 14 0', '#9bd095', 2.4)],
]
const SPROUT: Shape[] = [both(oval(0, -8, 13, 11), '#8bd58f', LEAF, 2), prickles([[-5, -6], [5, -6]]), ...bloom(0, -20, 6)]
export const MORNING_ROOM: Room = {
  wall: '#bfe9ef', sky: ['#66c3ec', '#b5e8ef', '#fff1cb'], stripe: '', floor: '#f2cd87', board: '#fdeabc', pit: '#e0b06a',
  far: (c, w) => [
    { x: 70 - c * 0.02, y: 62, art: [fill(oval(0, 0, 60), 'glow'), fill(oval(0, 0, 24), '#fff3b8')] },
    { x: 330 - ((c * 0.06 + w * 1.2) % 900), y: 74, s: 0.7, o: 0.8, art: CLOUD('#fff') },
    ...dunes(c, '#f2d9b4', '#f4d59c', '#f3cc83'),
    ...along(c * 0.45, 170, 0.8, ROUNDS, G - 10).map(item => ({ ...item, o: 0.85 })),
  ],
  decor: i => [{ x: 10, y: G + 30, art: i % 2 ? SPROUT : STONES }, { x: 110 + (i % 3) * 40, y: G + 48, art: RIPPLES }, { x: 262 - (i % 2) * 60, y: G + 30, art: i % 2 ? GRASS : SPROUT }, { x: 70 + (i % 2) * 170, y: G + 82, s: 1.3, art: i % 2 ? STONES : SPROUT }],
}
