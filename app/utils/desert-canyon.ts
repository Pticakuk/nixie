import type { Finale, Obstacle, Room } from './run'
import type { Item, Shape, Track } from './stage'
import { GOLD, GRASS, INK, ROSE, STONES, along, ding, grains, mirage, pair, placed } from './desert-kit'
import { ANT, SNAIL } from './desert-heat'
import { SEED, SNAKE_FACE } from './desert-morning'
import { drop, mix, pulse } from './forest-kit/draw'
import { FOLLOW, SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/** Desert, lesson 5 (docs/worlds/desert.md): the red canyon, from here on Крапка rides on Тихон's shell. The finale: a whale under the sand */
const G = STAGE.ground
const END = WAIT + SLOT
const REST = FOLLOW + SLOT
const BLUE = '#a9d8ff'
const PINK = '#ffd3d8'
const ROCK = { light: '#f3b184', main: '#dd8560', dark: '#b55f4a', band: '#f7c79b' }

/** A cliff with bands of stone, `h` high, its foot at 0,0 */
const cliff = (w: number, h: number, c = ROCK): Shape[] => {
  const edge = (k: number) => w * (0.5 - k * 0.06) + Math.sin(k * 9) * 3
  const n = Math.max(2, Math.round(h / 26))
  return [
    both(`M${-w / 2} 4L${-edge(0.5)} ${-h * 0.5}L${-edge(1)} ${-h}H${edge(1)}L${edge(0.5)} ${-h * 0.5}L${w / 2} 4Z`, c.main, c.dark, 2.4),
    ...Array.from({ length: n }, (_, i) => {
      const k = (i + 0.55) / n
      return line(`M${(-edge(k) + 5).toFixed(1)} ${(-h * k).toFixed(1)}Q0 ${(-h * k + (i % 2 ? 5 : -4)).toFixed(1)} ${(edge(k) - 5).toFixed(1)} ${(-h * k).toFixed(1)}`, i % 2 ? c.dark : c.band, i % 2 ? 2.4 : 6, i % 2 ? 0.5 : 0.8)
    }),
  ]
}

/* ---------- 1. Steps of stone ---------- */

const STEPS = [126, 174, 222, 270]
const LEVEL = [-4, -12, -12, -4]
const stepY = (i: number, t: number, w: number) => {
  const calm = ramp(t, 0.15, 0.7)
  return mix(10 + Math.sin(w * 1.5 + i * 1.6) * 20, LEVEL[i]!, calm) + 4 * (pulse(t, 0.98 + i * 0.3, 1.2 + i * 0.3) + pulse(t, 1.33 + i * 0.32, 1.56 + i * 0.32))
}
const hopper: Track = [[0, WAIT], [0.7, 90], ...STEPS.map((x, i): [number, number, number, { hop: number }] => [1 + i * 0.3, x, LEVEL[i]!, { hop: 22 }]), [2.22, 324, 0, { hop: 20 }], [2.95, END]]
const hopper2: Track = [[0, FOLLOW], [1, 80], ...STEPS.map((x, i): [number, number, number, { hop: number }] => [1.35 + i * 0.32, x, LEVEL[i]!, { hop: 18 }]), [2.68, REST, 0, { hop: 16 }], [2.95, REST]]

/* ---------- 2. The mine cart ---------- */

const LOOP = { x: 206, r: 43 }
const TOPX = 116
const cart = (t: number): { x: number, y: number, r: number } => {
  if (t < 1.1) {
    const k = ramp(t, 0.6, 1.1)
    return { x: mix(74, TOPX, k), y: -48 * k, r: -42 * pulse(t, 0.6, 1.1) }
  }
  if (t < 1.4) {
    const k = ((t - 1.1) / 0.3) ** 1.35
    return { x: mix(TOPX, LOOP.x, k), y: -48 * (1 - ramp(k, 0, 1)), r: 40 * Math.sin(Math.min(1, k) * Math.PI) }
  }
  if (t < 2.02) {
    const f = ((t - 1.4) / 0.62) * Math.PI * 2
    return { x: LOOP.x + Math.sin(f) * LOOP.r, y: -LOOP.r + Math.cos(f) * LOOP.r, r: (-f * 180) / Math.PI }
  }
  return { x: LOOP.x + 28 * (1 - (1 - Math.min(1, (t - 2.02) / 0.3)) ** 2), y: 0, r: 0 }
}
const RAIL = `M52 ${G}H70C92 ${G} 96 ${G - 48} ${TOPX} ${G - 48}C146 ${G - 48} 150 ${G} 190 ${G}H262M${LOOP.x - LOOP.r} ${G - LOOP.r}a${LOOP.r} ${LOOP.r} 0 1 0 ${LOOP.r * 2} 0a${LOOP.r} ${LOOP.r} 0 1 0 ${-LOOP.r * 2} 0`
const CART = (turn: number): Shape[] => [
  both('M-38 -30H38L31 -8H-31Z', '#8f9fd0', '#5f6fa8', 2.4), line('M-34 -20H34', '#c3cdf0', 3), both(box(-41, -34, 82, 7, 3), '#b4bfe6', '#5f6fa8', 2),
  ...[-20, 20].flatMap(x => [both(oval(x, -6, 7), '#5f6fa8', INK, 1.8), line(`M${x - Math.cos(turn) * 5} ${-6 - Math.sin(turn) * 5}L${x + Math.cos(turn) * 5} ${-6 + Math.sin(turn) * 5}`, '#dfe5fb', 2)]),
]

/* ---------- 3. The rocking stone ---------- */

const PIVOT = { x: 196, y: -38 }
const KEYS: Track = [[0, 0], [0.55, 0], [0.8, -11], [1.2, 11], [1.6, 11], [1.85, 0], [2.02, 0], [2.2, -9], [2.42, 0], [2.6, 0], [2.75, 6], [2.95, 6]]
const lean = (t: number, w = 0) => poseAt(KEYS, t).x + Math.sin(w * 1.1) * 3 * (1 - ramp(t, 0, 0.5))
const slab = (d: Track, from: number, to: number) => (t: number) => {
  const r = poseAt(KEYS, t).x
  const p = poseAt(d, t)
  const k = ramp(t, from, from + 0.01) * (1 - ramp(t, to - 0.01, to))
  return { ...placed({ ...PIVOT, r }, p.x, 0), r: r * k, moving: p.moving }
}
const spots: Track = [[0.75, -64], [1.15, 62], [2.02, 62]]
const spots2: Track = [[1.6, -60], [2.02, -60], [2.42, -56], [2.72, 64]]
const balance: Track = (t) => {
  if (t < 0.75) return poseAt([[0, WAIT], [0.45, 90], [0.75, slab(spots, 0.75, 9)(0.75).x, slab(spots, 0.75, 9)(0.75).y, { hop: 14 }]], t)
  if (t < 2.02) return slab(spots, 0.75, 9)(t)
  const p = slab(spots, 0.75, 9)(2.02)
  return poseAt([[2.02, p.x, p.y], [2.35, 318, 0, { hop: 18 }], [2.95, END]], t)
}
const balance2: Track = (t) => {
  if (t < 1.6) {
    const p = slab(spots2, 1.6, 9)(1.6)
    return poseAt([[0, FOLLOW], [0.8, 66], [1.25, 78], [1.6, p.x, p.y, { hop: 14 }]], t)
  }
  if (t < 2.72) return slab(spots2, 1.6, 9)(t)
  const p = slab(spots2, 1.6, 9)(2.72)
  return poseAt([[2.72, p.x, p.y], [2.95, REST, 0, { hop: 8 }]], t)
}

/* ---------- 4. The snake is a bridge ---------- */

const sag = (x: number, t: number, w: number) => {
  const k = Math.min(1, Math.max(0, (x - 92) / 214))
  return Math.sin(k * Math.PI) * mix(52 + Math.sin(w * 1.2) * 4, 5, ramp(t, 0.25, 0.65)) + Math.sin(x * 0.09 + t * 16) * 2.6 * pulse(t, 0.7, 2.7)
}
const BODY = (t: number, w: number): Shape[] => {
  const n = 44
  const at = (i: number) => {
    const x = 84 + (228 * i) / n
    return `${x.toFixed(1)} ${(G + 3 + sag(x, t, w)).toFixed(1)}`
  }
  return Array.from({ length: n }, (_, i) => line(`M${at(i)}L${at(i + 1)}`, i % 6 < 3 ? '#8fd16a' : '#5fb35c', i > 37 ? 13 - (i - 37) : 15))
}
const walk = (track: Track, t: number) => {
  const p = poseAt(track, t)
  const k = ramp(p.x, 92, 112) * (1 - ramp(p.x, 286, 302))
  return { x: p.x, y: p.y + (sag(p.x, Math.max(t, 0.65), 0) - 5) * k, r: 0, moving: p.moving }
}
const tickle: Track = [[0, WAIT], [0.45, 52], [0.85, 118, 0, { hop: 42 }], [2.2, 300], [2.9, END]]
const tickle2: Track = [[0, FOLLOW], [0.75, 44], [1.15, 120, 0, { hop: 40 }], [2.9, REST]]

/* ---------- 5. The mountain goat ---------- */

const GOAT = (step: number, joy: boolean): Shape[] => [
  line(`M-24 -26L${-26 - step * 8} 0M22 -26L${24 + step * 8} 0`, '#c9bfae', 7), line(`M-16 -26L${-16 + step * 7} 0M14 -26L${14 - step * 5} 0`, '#e9e1d2', 7.5), line(`M${-26 - step * 8} 0h3M${24 + step * 8} 0h3M${-16 + step * 7} 0h3M${14 - step * 5} 0h3`, '#6d4729', 6),
  fill(oval(0, -34, 34, 17), '#fbf6ea'), line('M-20 -24q6 6 12 0q6 6 12 0q6 6 12 0', '#e0d5c0', 2.6), fill('M-32 -40Q-44 -48 -40 -34Z', '#fbf6ea'), fill('M20 -42L34 -66L48 -54L32 -26Z', '#fbf6ea'),
  fill(oval(42, -64, 15, 12), '#fbf6ea'), fill(oval(53, -59, 9, 7.5), '#f0dcc6'), line('M36 -74Q26 -88 14 -82M43 -76Q36 -92 24 -90', '#a98a63', 5), fill(oval(29, -64, 8, 4), '#efd9c4'), fill('M44 -51Q50 -40 54 -51Z', '#e0d5c0'),
  joy ? line('M39 -66q5 -6 9 0', INK, 2.4) : fill(oval(44, -67, 2.8, 3.6), INK), fill(oval(58, -62, 1.8), '#a9656f'), line('M52 -54q4 2 7 -1', INK, 1.8), fill(oval(41, -58, 3.6, 2.5), ROSE, 0.7),
]
/** From wall to wall, higher and higher; it looks where it jumps */
const goat: Track = [[0, 118], [0.75, 118], [1.05, 226, -32, { hop: 26 }], [1.15, 226, -32], [1.45, 150, -56, { hop: 24 }], [1.55, 150, -56], [1.85, 226, -80, { hop: 18 }], [1.95, 226, -80], [2.35, 250, 0, { hop: 16 }], [2.95, 250]]
const onGoat = (dx: number, dy: number, t: number) => {
  const p = poseAt(goat, t)
  return { x: p.x + dx * p.face, y: p.y + dy, r: 0, face: p.face, moving: false }
}

/* ---------- 6. The wind from below ---------- */

const rising: Track = [[0, WAIT], [0.45, 92], [0.65, 122, -20, { hop: 12 }], [1.35, 168, -84], [1.9, 246, -70], [2.35, 322, 0], [2.95, END]]
const rising2: Track = [[0, FOLLOW], [0.7, 72], [0.95, 112, -10, { hop: 12 }], [1.6, 136, -44], [2.1, 206, -48], [2.6, 296, 0], [2.95, REST]]

/* ---------- 7. Pictures on the rock ---------- */

const OCHRE = '#8a3f33'
const WALL = '#f6cfa0'
/** The same drawing in one colour, as on a rock */
const painted = (art: Shape[]): Shape[] => art.map(s => ({ ...s, f: s.f && (s.f === '#fff' ? WALL : s.f === INK ? OCHRE : OCHRE), stroke: s.stroke && (s.stroke === '#fff' ? WALL : OCHRE) }))
const DOT: Shape[] = [line('M-6 -2v3M0 -2v3M6 -2v3M11 -14l4 -7M14 -12l7 -4', OCHRE, 2), fill('M-13 -2A12 13 0 0 1 11 -2Z', OCHRE), fill(oval(12, -8, 6), OCHRE), fill(`${oval(-5, -6, 2)}${oval(2, -9, 2)}`, WALL)]
const DEER = (step: number, wink = false): Shape[] => [
  line(`M-18 -24L${-22 - Math.sin(step) * 9} 0M-13 -24L${-12 + Math.sin(step) * 9} 0M13 -24L${14 - Math.sin(step) * 9} 0M18 -24L${22 + Math.sin(step) * 9} 0`, OCHRE, 3.4), fill('M-24 -36Q0 -44 22 -38L34 -58L44 -52L24 -22Q0 -16 -22 -22Z', OCHRE), fill('M32 -62L52 -54L38 -46Z', OCHRE),
  line('M34 -60Q24 -74 30 -86M28 -72l-9 -5M38 -60Q40 -74 50 -80M41 -72l-2 -10', OCHRE, 3), wink ? line('M38 -55h5', WALL, 2) : fill(oval(40, -55, 2), WALL),
]
const MAN: Shape[] = [fill(oval(0, -34, 6), OCHRE), line('M0 -28V-13M0 -24L-11 -32M0 -24L11 -18M0 -13L-8 0M0 -13L8 0', OCHRE, 3.2)]
const runner: Track = [[0.75, 116, -28], [2.15, 270, -28]]
const wallY = (x: number) => -30 - 22 * Math.sin(((x - 100) / 190) * Math.PI)

/* ---------- 8. The earth sings ---------- */

const beats = [96, 130, 164]
const BUBBLE = (r: number): Shape[] => [{ ...both(oval(0, 0, r), '#e4f6ff', '#fff', 3), o: 0.2 }, line(`M${-r * 0.62} ${-r * 0.4}Q${-r * 0.4} ${-r * 0.75} ${-r * 0.05} ${-r * 0.78}`, '#fff', 5, 0.9), fill(oval(r * 0.45, r * 0.42, r * 0.12, r * 0.07), '#fff', 0.8)]
const big = (t: number) => ({ x: mix(188, 282, ramp(t, 1.35, 2.4)), y: -46 - 22 * pulse(t, 1.3, 2.5) + Math.sin(t * 5) * 2 })

export const CANYON = {
  steps: {
    seconds: 2.95,
    hole: [98, 300],
    hero: hopper,
    friend: pair(hopper2),
    back: (t, w) => STEPS.map((x, i) => ({ x, y: G + stepY(i, t, w), art: [both(box(-20, 3, 40, 460, 4), ROCK.main, ROCK.dark, 2.4), line('M-15 34H15M-15 92H15', ROCK.band, 6, 0.8), line('M-14 60H14', ROCK.dark, 2.4, 0.5), both(box(-24, 0, 48, 13, 5), ROCK.light, ROCK.dark, 2.4)] })),
    front: t => [...shout('Один…', 20, 112, t, 0.05, PINK, 22), ...shout('два…', 76, 84, t, 0.35, PINK, 24), ...shout('Можна!', 150, 100, t, 0.65, GOLD, 30)],
  },
  cart: {
    seconds: 2.95,
    hero: (t) => {
      const on = (v: number) => placed(cart(v), 12, -13)
      if (t < 0.6) return poseAt([[0, WAIT], [0.1, WAIT], [0.45, on(0).x, on(0).y, { hop: 24 }], [0.6, on(0).x, on(0).y]], t)
      if (t < 2.35) return on(t)
      return poseAt([[2.35, on(2.35).x, on(2.35).y], [2.65, 326, 0, { hop: 24 }], [2.95, END]], t)
    },
    still: [0.2, 2.6],
    wind: [1, 2.3],
    friend: pair((t) => {
      const on = (v: number) => placed(cart(v), -17, -12)
      if (t < 0.6) return poseAt([[0, FOLLOW], [0.2, 8], [0.55, on(0).x, on(0).y, { hop: 22 }], [0.6, on(0).x, on(0).y]], t)
      if (t < 2.4) return on(t)
      return poseAt([[2.4, on(2.4).x, on(2.4).y], [2.8, 300, 0, { hop: 30 }], [2.95, REST]], t)
    }),
    back: (_t, w) => [
      { x: LOOP.x, y: G - LOOP.r + 1, r: Math.sin(w) * 2, art: [both('M-24 8Q-28 -14 -8 -22Q16 -26 25 -6Q28 16 8 23Q-16 26 -24 8Z', ROCK.main, ROCK.dark, 2.4), line('M-18 -4Q0 -10 20 -4M-16 10Q2 4 20 10', ROCK.band, 4, 0.8)] },
      { art: [line(`M92 ${G - 24}V${G + 2}M${TOPX} ${G - 46}V${G + 2}M144 ${G - 30}V${G + 2}M92 ${G}L${TOPX} ${G - 30}L144 ${G}`, '#a4694a', 4.5), line(RAIL, '#7a4d35', 9), line(RAIL, '#c3cdf0', 3)] },
    ],
    front: (t) => {
      const p = cart(t)
      return [{ x: p.x, y: G + p.y, r: p.r, art: CART(p.x / 7 + t * 8) }, ...grains(256, G, t, 2.05, 11), ...shout('Ой-ой-ой…', TOPX, 76, t, 0.75, '#fff', 22), ...shout('А-а-а!', 206, 62, t, 1.25, GOLD, 30), ...shout('Ще!', 262, 96, t, 2.1, BLUE, 32)]
    },
  },
  rocker: {
    seconds: 2.95,
    hero: balance,
    friend: pair(balance2, { step: t => 13 * (ramp(t, 2.15, 2.3) - ramp(t, 2.6, 2.75)) }),
    back: (t, w) => [
      { x: PIVOT.x, y: G, art: [both('M-15 3Q-18 -15 0 -16Q18 -15 15 3Z', ROCK.dark, '#8a4560', 2.2)] },
      { x: PIVOT.x, y: G + PIVOT.y, r: lean(t, w), art: [both('M-88 2Q-92 20 -54 23H50Q94 22 88 2Q0 -3 -88 2Z', ROCK.light, ROCK.dark, 2.6), line('M-78 11Q0 6 78 11', ROCK.band, 4.5), line('M-54 18H54', ROCK.dark, 2.2, 0.45)] },
    ],
    front: t => [...shout('Ой!', 128, 92, t, 0.72, '#fff', 26), ...shout('Ой!', 262, 92, t, 1.15, '#fff', 26), ...shout('Рівно!', 196, 80, t, 1.8, BLUE, 26), ...shout('Я теж!', 160, 66, t, 2.18, PINK, 24)],
  },
  bridge: {
    seconds: 2.9,
    hole: [100, 296],
    hero: t => walk(tickle, t),
    friend: pair(t => walk(tickle2, t)),
    back: (t, w) => {
      const giggle = pulse(t, 0.8, 2.6)
      return [
        { x: 310, y: G + 2, art: [both('M-17 2Q-20 -20 0 -22Q19 -20 17 2Z', ROCK.light, ROCK.dark, 2.2)] }, { art: BODY(t, w) }, { art: [line(`M300 ${G + 1}Q316 ${G - 6} 322 ${G - 14}`, '#5fb35c', 7)] },
        { x: 84, y: G - 9 + Math.sin(t * 34) * 1.6 * giggle, flip: true, art: SNAKE_FACE.slice(0, 5) }, { x: 84, y: G - 9 - Math.abs(Math.sin(t * 13)) * 12 * giggle, flip: true, r: Math.sin(t * 13) * 6 * giggle, art: SNAKE_FACE.slice(5) },
      ]
    },
    front: t => [...shout('О, це ви!', 92, 118, t, 0.05, '#d8ffd0', 24), ...shout('Лоскотно!', 150, 100, t, 1.2, '#d8ffd0', 24), ...shout('Хі-хі!', 110, 120, t, 2, '#d8ffd0', 24)],
  },
  goat: {
    seconds: 2.95,
    look: [[0, WAIT], [0.75, 112], [2.3, 262], [2.95, END]],
    hero: (t) => {
      if (t < 0.7) return poseAt([[0, WAIT], [0.25, 72], [0.6, 132, -49, { hop: 26 }], [0.7, 132, -49]], t)
      if (t < 2.4) return onGoat(14, -49, t)
      return poseAt([[2.4, 264, -49], [2.7, 334, 0, { hop: 14 }], [2.95, END]], t)
    },
    still: [0.4, 2.65],
    wind: [1.9, 2.5],
    friend: pair((t) => {
      if (t < 0.75) return poseAt([[0, FOLLOW], [0.35, 44], [0.72, 98, -48, { hop: 22 }], [0.75, 98, -48]], t)
      if (t < 2.45) return onGoat(-20, -48, t)
      return poseAt([[2.45, 230, -48], [2.85, REST, 0, { hop: 16 }], [2.95, REST]], t)
    }),
    back: (t, w) => {
      const p = poseAt(goat, t)
      return [
        { x: 84, y: G, art: cliff(54, 148) }, { x: 292, y: G, art: cliff(54, 132) },
        ...[[112, -56], [262, -32], [262, -80]].map(([x, y]) => ({ x, y: G + y!, art: [both(box(-17, 0, 34, 9, 4), ROCK.light, ROCK.dark, 2.2)] })),
        { x: p.x, y: G + p.y - (t < 0.4 ? Math.abs(Math.sin(w * 2)) : 0), flip: p.face < 0, r: t > 2 && t < 2.35 ? 10 * p.face : 0, art: GOAT(p.moving ? 1 : 0, t > 0.75) },
      ]
    },
    front: t => [...shout('Сідайте!', 130, 108, t, 0.1, '#fff', 26), ...shout('Цок!', 252, 130, t, 1.02, '#fff', 24), ...shout('Цок!', 122, 108, t, 1.42, '#fff', 24), ...shout('Цок!', 258, 60, t, 1.82, '#fff', 24), ...grains(250, G, t, 2.32, 9)],
  },
  updraft: {
    seconds: 2.95,
    hole: [104, 284],
    hero: rising,
    still: [0.55, 2.35],
    friend: pair(rising2, { wings: t => t > 1.62 && t < 1.95 }),
    back: (t, w) => [
      ...[0, 1, 2, 3, 4, 5].map((i) => {
        const k = (w * 0.55 + i / 6) % 1
        return { x: 122 + ((i * 53) % 144), y: G + 30 - k * 170, o: Math.sin(k * Math.PI) * 0.8, art: [line('M0 0q-7 -9 0 -18t0 -18', '#fff3d6', 3.4)] }
      }),
      ...[{ track: rising, from: 0.6, x: 138, y: 76, to: 2.32 }, { track: rising2, from: 0.9, x: 100, y: 118, to: 2.55 }].map(({ track, from, x, y, to }, i) => {
        const p = poseAt(track, Math.min(t, to))
        const k = ramp(t, from - 0.4, from)
        const away = ramp(t, to, 2.95)
        return { x: mix(x + Math.sin(w * 1.4 + i * 2) * 7, p.x + (i ? 12 : 6), k) + away * 20, y: mix(y + Math.sin(w * 1.9 + i) * 8, G + p.y - 38, k) - away * 120, r: Math.sin(t * 4 + i) * 6, o: 1 - ramp(t, 2.65, 2.95), art: SEED }
      }),
      ...[[214, 70], [262, 104]].map(([x, y], i) => ({ x: x! + Math.sin(w * 1.2 + i * 3) * 8, y: y! + Math.sin(w * 1.7 + i) * 10, s: 0.66, r: Math.sin(w + i) * 10, art: SEED })),
    ],
    front: t => [...shout('Угору!', 168, 62, t, 0.8, '#fff', 28), ...shout('Фр-р!', 124, 88, t, 1.6, PINK, 22), ...shout('Ой…', 190, 92, t, 1.98, PINK, 20)],
  },
  pictures: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.5, 96], [0.72, 112, -20, { hop: 12 }], [0.74, 112, -20, { o: 0 }], [2.2, 276, -20, { o: 0 }], [2.22, 276, -20], [2.45, 322, 0, { hop: 22 }], [2.95, END]],
    friend: pair([[0, FOLLOW], [0.65, 68], [0.92, 104, -14, { hop: 10 }], [0.94, 104, -14, { o: 0 }], [2.4, 262, -14, { o: 0 }], [2.42, 262, -14], [2.65, 300, 0, { hop: 16 }], [2.95, REST]]),
    back: (t, w) => {
      const a = poseAt(runner, t).x
      const b = poseAt(runner, t - 0.2).x - 40
      const inside = t > 0.73 && t < 2.21
      const inside2 = t > 0.93 && t < 2.41
      const rest = ramp(t, 2.45, 2.7)
      const c = t > 0.8 ? mix(0, 46, ramp(t, 0.9, 1.6)) * (1 - ramp(t, 2, 2.6)) : 0
      return [
        { x: 190, y: G, art: [both('M-112 3L-104 -96L-84 -132L-20 -142L60 -138L98 -116L110 3Z', WALL, ROCK.dark, 2.6), line('M-98 -18Q0 -10 102 -18', ROCK.light, 4, 0.8)] },
        ...[{ x: 150, s: 0.62 }, { x: 222, s: 0.78 }].map(({ x, s }, i) => ({ x: x + c, y: G + wallY(x + c) - 42 - i * 4, s, art: DEER(c > 0.5 ? t * 17 + i : 0, i === 1 && t === 0 && Math.sin(w * 1.3) > 0.8) })),
        ...[112, 268].map((x, i) => ({ x, y: G - 74 - Math.abs(Math.sin(t * 8 + i)) * (inside ? 8 : 0), s: 0.75, flip: i === 1, art: MAN })),
        ...(inside2 ? [{ x: b, y: G + wallY(b) + 8, s: 0.9, art: painted(SNAIL(b)) }, { x: b - 4, y: G + wallY(b) - 23, s: 0.95, art: DOT }] : []),
        ...(inside ? [{ x: a, y: G + wallY(a) + 10, s: 0.95, art: painted(ANT(t * 17)) }] : []),
        // what stays on the rock
        ...(rest > 0 ? [{ x: 200, y: G - 20, s: 0.6, o: rest, art: painted(ANT(1)) }, { x: 166, y: G - 20, s: 0.6, o: rest, art: painted(SNAIL(0)) }, { x: 164, y: G - 41, s: 0.6, o: rest, art: DOT }] : []),
      ]
    },
    front: t => [...shout('Ходіть до нас!', 190, 50, t, 0.1, '#ffe1c9', 22), ...shout('Гоп!', 290, 92, t, 2.2, GOLD, 28)],
  },
  singing: {
    seconds: 2.95,
    hero: (t) => {
      if (t < 1.3) return poseAt([[0, WAIT], [0.2, 64], [0.5, beats[0]!, -12, { hop: 18 }], [0.8, beats[1]!, -12, { hop: 18 }], [1.1, beats[2]!, -12, { hop: 18 }], [1.3, big(1.3).x + 16, big(1.3).y + 30, { hop: 10 }]], t)
      if (t < 2.45) return { x: big(t).x + 16, y: big(t).y + 30, moving: false }
      return poseAt([[2.45, big(2.45).x + 16, big(2.45).y + 30], [2.65, 324, 0], [2.95, END]], t)
    },
    still: [1.25, 2.5],
    friend: pair((t) => {
      if (t < 1.35) return poseAt([[0, FOLLOW], [0.35, 50], [0.65, beats[0]!, -12, { hop: 14 }], [0.95, beats[1]!, -12, { hop: 14 }], [1.35, big(1.35).x - 22, big(1.35).y + 32, { hop: 16 }]], t)
      if (t < 2.45) return { x: big(t).x - 22, y: big(t).y + 32 }
      return poseAt([[2.45, big(2.45).x - 22, big(2.45).y + 32], [2.65, 274, 0], [2.95, REST]], t)
    }),
    back: (t, w) => [
      ...beats.map((x, i) => ({ x, y: G - (t === 0 ? Math.abs(Math.sin(w * 2.4 + i * 0.7)) * 8 : 0) + 3 * pulse(t, 0.48 + i * 0.3, 0.7 + i * 0.3), art: [both('M-16 2Q-18 -13 0 -13Q18 -13 16 2Z', ROCK.light, ROCK.dark, 2.2), line('M-9 -5Q0 -8 9 -5', ROCK.band, 3)] })),
      ...[0, 1, 2, 3].map((i) => {
        const k = (w * 0.26 + i * 0.27) % 1
        return { x: 208 + ((i * 47) % 110), y: G - 4 - k * 130, s: Math.min(1, k * 6) * (0.7 + (i % 3) * 0.3), o: k > 0.9 ? (1 - k) * 10 : 1, art: BUBBLE(13) }
      }),
    ],
    front: (t) => {
      const s = ramp(t, 0.85, 1.3)
      const p = big(Math.max(1.35, t))
      return [
        ...(t > 0.85 && t < 2.45 ? [{ x: p.x, y: G + mix(0, p.y, s) - 6, s, art: BUBBLE(57) }] : []), ...shout('У-у-у-у…', 230, 60, t, 0.2, BLUE, 28), ...shout('У-у!', 250, 58, t, 1.65, PINK, 22), ...shout('Лусь!', 282, 100, t, 2.42, '#fff', 28), ...ding(282, G - 46, t, 2.42, '#fff'),
      ]
    },
  },
} satisfies Record<string, Obstacle>

/* ---------- The finale: the whale ---------- */

const WX = 310
/** The back goes up by this much */
const up = (t: number) => 52 * ramp(t, 2.1, 3.3) + (t > 8.4 ? Math.sin((t - 8.4) * 2.4) * 5 : 0)
/** Looks to the left; 0,0 is the middle of the body */
export const WHALE = (eye: 'shut' | 'open' | 'happy', puff: number): Shape[] => [
  fill('M92 -6Q128 -14 136 -42Q112 -58 106 -70Q132 -74 146 -54Q156 -76 182 -76Q178 -58 158 -44Q150 6 92 34Z', '#5f9fe0'),
  fill(`M-128 12Q-126 ${-46 - puff * 8} -50 ${-58 - puff * 10}Q60 ${-64 - puff * 8} 112 0Q96 54 0 60H-60Q-122 58 -128 12Z`, '#6fb0ee'), fill('M-127 18Q-60 44 60 34Q34 60 0 60H-60Q-118 58 -127 18Z', '#e6f3ff'), line('M-96 40Q-60 52 -20 50M-104 32Q-60 46 0 43', '#b9d8f2', 2.6),
  fill('M-14 30Q10 34 26 58Q-4 62 -18 44Z', '#5f9fe0'), line('M-124 14Q-96 28 -70 18', INK, 3.2),
  eye === 'open' ? fill(oval(-66, 0, 6.5, 8), INK) : line(eye === 'shut' ? 'M-74 0q8 7 16 0' : 'M-74 2q8 -10 16 0', INK, 3.4), ...(eye === 'open' ? [fill(oval(-68, -3, 2.4), '#fff')] : []), fill(oval(-54, 12, 9, 6), ROSE, 0.75),
  line(`M-70 ${-55 - puff * 9}q8 -5 16 0`, '#4a86c8', 4), fill(`${oval(20, -38, 5, 3)}${oval(40, -30, 4, 2.6)}${oval(4, -44, 3, 2)}`, '#a9d4fa'),
]
/** Feet on the back: the middle of the body is 60 under the top */
const back = (t: number) => -8 - up(t)
const rideA: Track = t => (t < 2 ? poseAt([[0, WAIT], [1.3, 206], [1.75, 350, -36, { hop: 36 }], [2, 350, -36]], t) : { x: 350, y: back(t) - 28, moving: false, face: t > 2.6 && t < 8.6 ? -1 : 1 })
const rideB: Track = t => (t < 2.1 ? poseAt([[0, FOLLOW], [1.5, 190], [2, 308, -45, { hop: 32 }], [2.1, 308, -45]], t) : { x: 308, y: back(t) - 37, moving: false, face: t > 2.6 && t < 8.6 ? -1 : 1 })
const MEMORY: Shape[][] = [
  [line('M-15 2q5 -8 10 0t10 0t10 0M-11 10q5 -7 10 0t10 0', '#4a9bd8', 3), fill(oval(6, -11, 5), GOLD)],
  [fill('M-12 0Q0 -12 12 0Q0 12 -12 0ZM10 0L19 -7V7Z', '#ff9f6b'), fill(oval(-5, -2, 1.8), INK)],
  [fill('M0 -13L4 -4L14 -4L6 3L9 13L0 7L-9 13L-6 3L-14 -4L-4 -4Z', ROSE), fill(`${oval(-3, 0, 1.4)}${oval(3, 0, 1.4)}`, INK)],
]
const BLOOM = (f: string): Shape[] => [line('M0 0V-12', '#3f9960', 3), fill([0, 1, 2, 3, 4].map(i => oval(Math.cos(i * 1.257) * 6, -17 + Math.sin(i * 1.257) * 6, 4.4)).join(''), f), fill(oval(0, -17, 3.4), GOLD)]
export const whaleFinale: Finale = {
  hero: rideA,
  still: [1.8, 11],
  friend: pair(rideB),
  back: (t) => {
    const breath = ramp(t, 6.4, 6.95) * (1 - ramp(t, 7, 7.3))
    const eye = t < 2.7 ? 'shut' : t > 7.4 ? 'happy' : 'open'
    return [
      ...mirage(104, 66, t, 8.8),
      { x: 30, y: G, art: cliff(96, 92) }, { x: 478, y: G, art: cliff(100, 120) },
      ...[[8, -92], [50, -92], [446, -120], [470, -120]].map(([x, y], i) => ({ x, y: G + y!, s: 1.15 * ramp(t, 8.3 + i * 0.15, 8.9 + i * 0.15), art: BLOOM(['#ff9fbd', '#ffd76b', '#b59cf2', '#ff9fbd'][i]!) })),
      { x: WX, y: G + 4 - up(t) + 8, r: t > 8.4 ? Math.sin((t - 8.4) * 2.4 + 1) * 2 : Math.sin(t * 30) * 0.8 * pulse(t, 1.9, 2.9), art: WHALE(eye, breath) },
      // he lies in the sand until the rain comes
      { art: [both(`M150 ${G + 6}Q186 ${G - 10} 222 ${G + 1}Q300 ${G + 12} 380 ${G + 1}Q420 ${G - 12} 462 ${G + 6}V${G + 120}H150Z`, '#e7a271', ROCK.dark, 0), line(`M150 ${G + 6}Q186 ${G - 10} 222 ${G + 1}Q300 ${G + 12} 380 ${G + 1}Q420 ${G - 12} 462 ${G + 6}`, '#f6c08d', 4)] },
    ]
  },
  front: (t) => {
    const jet = ramp(t, 7, 7.25) * (1 - ramp(t, 8.5, 8.9))
    const hole = { x: WX - 62, y: G + 12 - up(t) - 58 }
    const water = ramp(t, 7.9, 9.1)
    const rain = ramp(t, 7.3, 7.7) * (1 - ramp(t, 9.2, 9.8))
    return [
      ...MEMORY.map((art, i) => {
        const k = ramp(t, 4 + i * 0.35, 4.4 + i * 0.35) * (1 - ramp(t, 5.9 + i * 0.1, 6.1 + i * 0.1))
        return { x: 196 - i * 52, y: 118 - i * 14 - (t - 4) * 5, s: k, art: [...BUBBLE(24), ...art] }
      }),
      // an umbrella of water, wide and low
      ...(jet > 0.02
        ? [{ ...hole, s: jet * 0.78, art: [line('M-3 0Q-8 -42 -44 -44Q-72 -42 -82 -16M3 0Q8 -42 44 -44Q72 -42 82 -16M-2 0Q-6 -52 -24 -58Q-44 -60 -54 -40M2 0Q6 -52 24 -58Q44 -60 54 -40', '#8fd3f5', 7), line('M-1 -6Q-4 -46 -34 -50M1 -6Q4 -46 34 -50', '#fff', 3.4)] }]
        : []),
      ...(rain > 0 ? Array.from({ length: 26 }, (_, i) => ({ x: (i * 83) % 500 - 10, y: ((t * 190 + i * 61) % 240) - 20, o: rain * 0.9, art: [drop(0, 0, 3, '#8fd3f5')] })) : []),
      ...(water > 0
        ? [{ y: (1 - water) * 80, art: [fill(`M-400 ${G + 4}${Array.from({ length: 32 }, () => 'q20 -8 40 0').join('')}V${G + 900}H-400Z`, '#5fbbe6', 0.86), line(`M-400 ${G + 4}${Array.from({ length: 32 }, (_, i) => `q20 ${(-8 + Math.sin(t * 4 + i) * 3).toFixed(1)} 40 0`).join('')}`, '#e6f8ff', 3.4), line(`M60 ${G + 24}h34M250 ${G + 30}h44M400 ${G + 22}h30`, '#e6f8ff', 3, 0.8)] }]
        : []),
      ...shout('Камінь теплий!', 300, 92, t, 1.75, '#fff', 22), ...shout('Ой, я завеликий…', 172, 92, t, 2.95, BLUE, 24), ...shout('Тут було море', 150, 62, t, 4.5, BLUE, 22),
      ...shout('А можеш фонтаном?', 206, 52, t, 5.75, PINK, 22), ...shout('Ф-ф-ф…', 172, 106, t, 6.4, BLUE, 24), ...shout('ФУХ!', 170, 60, t, 7.05, '#fff', 36), ...shout('Я пливу!', 196, 96, t, 9.3, GOLD, 30),
    ]
  },
}

const FAR = { light: '#f6c9a4', main: '#f0b58e', dark: '#dfa07c', band: '#f9d8b4' }
const NEAR = { light: '#eeaa80', main: '#e5976f', dark: '#c97a5a', band: '#f3b98d' }
const CRACK: Shape[] = [line('M-22 0L-8 -5L4 1L20 -4', ROCK.dark, 2.4, 0.6)]
export const CANYON_ROOM: Room = {
  wall: '#f0b58e', sky: ['#7fc3e6', '#cfe6e4', '#ffe3b5'], stripe: '', floor: '#e7a271', board: '#f6c08d', pit: '#a8566a',
  far: (c, w): Item[] => [
    { x: 214 - c * 0.02, y: 44, art: [fill(oval(0, 0, 60), 'glow'), fill(oval(0, 0, 21), '#fff0b8')] },
    ...along(c * 0.12, 150, 1, [cliff(128, 128, FAR), cliff(104, 94, FAR), cliff(138, 158, FAR)]),
    ...along(c * 0.32 + 60, 260, 1, [cliff(120, 62, NEAR), cliff(90, 92, NEAR), cliff(150, 44, NEAR)]),
    { x: ((420 - c * 0.2 + w * 5) % 800 + 800) % 800 - 160, y: 60 + Math.sin(w) * 6, art: [line(`M-10 ${-4 - Math.sin(w * 4) * 3}Q-4 -6 0 0Q4 -6 10 ${-4 - Math.sin(w * 4) * 3}`, '#a8566a', 2.6)] },
  ],
  decor: i => [{ x: 18, y: G + 30, art: CRACK }, { x: 116 + (i % 3) * 40, y: G + 44, art: i % 2 ? CRACK : STONES }, { x: 268 - (i % 2) * 50, y: G + 28, art: i % 2 ? GRASS : CRACK }, { x: 66 + (i % 2) * 170, y: G + 82, s: 1.3, art: i % 2 ? STONES : GRASS }],
}
