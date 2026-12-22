import type { Obstacle, Room } from './run'
import type { Item, Key, Shape, Track } from './stage'
import { GOLD, GRASS, INK, ROSE, STONES, along, grains, placed } from './desert-kit'
import { ANT, SNAIL } from './desert-heat'
import { DOMES, NEAR_STONES, near } from './desert-tale/near'
import { snail } from './forest-night'
import { SEED, SNAKE_FACE } from './desert-morning'
import { mix, pulse } from './forest-kit/draw'
import { FOLLOW, SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/** Desert, lesson 5 (docs/worlds/desert-tale.md): the red canyon with its echo */
const G = STAGE.ground
const END = WAIT + SLOT
const REST = FOLLOW + SLOT
const BLUE = '#a9d8ff'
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

export const GOAT = (step: number, joy: boolean): Shape[] => [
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
const DEER = (step: number, wink = false): Shape[] => [
  line(`M-18 -24L${-22 - Math.sin(step) * 9} 0M-13 -24L${-12 + Math.sin(step) * 9} 0M13 -24L${14 - Math.sin(step) * 9} 0M18 -24L${22 + Math.sin(step) * 9} 0`, OCHRE, 3.4), fill('M-24 -36Q0 -44 22 -38L34 -58L44 -52L24 -22Q0 -16 -22 -22Z', OCHRE), fill('M32 -62L52 -54L38 -46Z', OCHRE),
  line('M34 -60Q24 -74 30 -86M28 -72l-9 -5M38 -60Q40 -74 50 -80M41 -72l-2 -10', OCHRE, 3), wink ? line('M38 -55h5', WALL, 2) : fill(oval(40, -55, 2), WALL),
]
const MAN: Shape[] = [fill(oval(0, -34, 6), OCHRE), line('M0 -28V-13M0 -24L-11 -32M0 -24L11 -18M0 -13L-8 0M0 -13L8 0', OCHRE, 3.2)]
const runner: Track = [[0.75, 116, -28], [2.15, 270, -28]]
const wallY = (x: number) => -30 - 22 * Math.sin(((x - 100) / 190) * Math.PI)

/* ---------- 8. An echo of somebody's quarrel ---------- */

const beats = [96, 148, 200, 252]
/** Every «моє!» throws one stone up, and whoever stands on it */
const BEAT = 0.42
const tossY = (i: number, t: number) => -44 * pulse(t, 0.5 + i * BEAT, 0.5 + i * BEAT + 0.4) ** 0.8
const thrown = (late: number, from: number, last: number): Track => [
  [0, from], [0.22 + late, 50 + from * 0.3], [0.5 + late, beats[0]!, -13, { hop: 18 }], ...beats.slice(1).map((x, i): Key => [0.5 + late + (i + 1) * BEAT, x, -13, { hop: 46 }]), [2.3 + late * 0.6, 326 + (last - END) * 0.6, 0, { hop: 46 }], [2.95, last],
]

export const CANYON = {
  steps: {
    seconds: 2.95,
    hole: [98, 300],
    hero: hopper,
    friend: snail(hopper2),
    back: (t, w) => STEPS.map((x, i) => ({ x, y: G + stepY(i, t, w), art: [both(box(-20, 3, 40, 460, 4), ROCK.main, ROCK.dark, 2.4), line('M-15 34H15M-15 92H15', ROCK.band, 6, 0.8), line('M-14 60H14', ROCK.dark, 2.4, 0.5), both(box(-24, 0, 48, 13, 5), ROCK.light, ROCK.dark, 2.4)] })),
    front: t => [...shout('Один…', 20, 112, t, 0.05, BLUE, 22), ...shout('два…', 76, 84, t, 0.35, BLUE, 24), ...shout('Можна!', 150, 100, t, 0.65, GOLD, 30)],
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
    friend: snail((t) => {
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
  // a stone that rocks… no, an egg, and somebody knocks inside
  egg: {
    seconds: 2.95,
    hero: balance,
    friend: snail(balance2),
    back: (t, w) => [
      { x: PIVOT.x, y: G + 3, art: [both('M-66 2Q-70 -14 -48 -14H48Q70 -14 66 2Z', '#b98a5a', '#8a5f3a', 2.4), line('M-58 -4L-30 -12M-40 0L-6 -11M-14 1L22 -11M12 1L48 -10M36 0L58 -8', '#dcb27c', 2.6)] },
      { x: PIVOT.x, y: G + PIVOT.y, r: lean(t, w), art: [both('M-90 14Q-92 -3 -40 -3H36Q88 -4 90 12Q88 36 10 37Q-86 38 -90 14Z', '#eaf4ef', '#8fb3ad', 2.6), fill(`${oval(-58, 10, 7, 4.5)}${oval(-20, 5, 5, 3.4)}${oval(-34, 24, 8, 5)}${oval(14, 18, 9, 5.5)}${oval(44, 7, 6, 4)}${oval(62, 20, 7, 4.5)}${oval(4, 30, 5, 3)}`, '#7fc3b8', 0.8), line('M-70 6Q-40 0 -8 1', '#fff', 4, 0.8)] },
    ],
    front: t => [...shout('Ой!', 128, 92, t, 0.62, '#fff', 26), ...shout('Тук-тук!', 196, G + 6, t, 1.05, '#eafff5', 22), ...shout('Там хтось є!', 196, 70, t, 1.7, BLUE, 26), ...shout('Тс-с-с…', 292, 116, t, 2.25, '#fff', 22)],
  },
  bridge: {
    seconds: 2.9,
    hole: [100, 296],
    hero: t => walk(tickle, t),
    friend: snail(t => walk(tickle2, t)),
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
    friend: snail((t) => {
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
    friend: snail(rising2),
    float: { track: t => ({ x: poseAt(rising, t).x + 4, y: poseAt(rising, t).y - 60 }), k: t => ramp(t, 0.3, 0.7) * (1 - ramp(t, 2.3, 2.8)) },
    back: (t, w) => [
      ...[0, 1, 2, 3, 4, 5].map((i) => {
        const k = (w * 0.55 + i / 6) % 1
        return { x: 122 + ((i * 53) % 144), y: G + 30 - k * 170, o: Math.sin(k * Math.PI) * 0.8, art: [line('M0 0q-7 -9 0 -18t0 -18', '#fff3d6', 3.4)] }
      }),
      ...[{ track: rising2, from: 0.9, x: 100, y: 118, to: 2.55 }].map(({ track, from, x, y, to }, i) => {
        const p = poseAt(track, Math.min(t, to))
        const k = ramp(t, from - 0.4, from)
        const away = ramp(t, to, 2.95)
        return { x: mix(x + Math.sin(w * 1.4 + i * 2) * 7, p.x + 12, k) + away * 20, y: mix(y + Math.sin(w * 1.9 + i) * 8, G + p.y - 38, k) - away * 120, r: Math.sin(t * 4 + i) * 6, o: 1 - ramp(t, 2.65, 2.95), art: SEED }
      }),
      ...[[214, 70], [262, 104]].map(([x, y], i) => ({ x: x! + Math.sin(w * 1.2 + i * 3) * 8, y: y! + Math.sin(w * 1.7 + i) * 10, s: 0.66, r: Math.sin(w + i) * 10, art: SEED })),
    ],
    front: t => [...shout('Угору!', 168, 62, t, 0.8, '#fff', 28), ...shout('Летимо!', 206, 24, t, 1.35, GOLD, 26)],
  },
  pictures: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.5, 96], [0.72, 112, -20, { hop: 12 }], [0.74, 112, -20, { o: 0 }], [2.2, 276, -20, { o: 0 }], [2.22, 276, -20], [2.45, 322, 0, { hop: 22 }], [2.95, END]],
    friend: snail([[0, FOLLOW], [0.65, 68], [0.92, 104, -14, { hop: 10 }], [0.94, 104, -14, { o: 0 }], [2.4, 262, -14, { o: 0 }], [2.42, 262, -14], [2.65, 300, 0, { hop: 16 }], [2.95, REST]]),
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
        // once a cloud stood over the oasis, and they were all together
        { x: 192, y: G - 106, art: [fill(`${oval(-20, 0, 18, 11)}${oval(0, -8, 20, 14)}${oval(20, 0, 19, 11)}`, OCHRE), line('M-22 18v8M-8 16v8M6 18v8M20 16v8', OCHRE, 2.6)] },
        ...(inside2 ? [{ x: b, y: G + wallY(b) + 8, s: 0.9, art: painted(SNAIL(b)) }] : []),
        ...(inside ? [{ x: a, y: G + wallY(a) + 10, s: 0.95, art: painted(ANT(t * 17)) }] : []),
        // what stays on the rock
        ...(rest > 0 ? [{ x: 200, y: G - 20, s: 0.6, o: rest, art: painted(ANT(1)) }, { x: 166, y: G - 20, s: 0.6, o: rest, art: painted(SNAIL(0)) }] : []),
      ]
    },
    front: t => [...shout('Ходіть до нас!', 190, 50, t, 0.1, '#ffe1c9', 22), ...shout('Гоп!', 290, 92, t, 2.2, GOLD, 28)],
  },
  mine: {
    seconds: 2.95,
    hero: thrown(0, WAIT, END),
    friend: snail(thrown(0.3, FOLLOW, REST)),
    back: (t, w) => beats.map((x, i): Item => ({ x, y: G + tossY(i, t) + tossY(i, t - 0.3) * 0.4 - (t === 0 ? Math.max(0, Math.sin(w * 2.4 + i * 0.9)) * 9 : 0), art: [both('M-19 2Q-21 -13 0 -13Q21 -13 19 2Z', ROCK.light, ROCK.dark, 2.2), line('M-11 -5Q0 -8 11 -5', ROCK.band, 3)] })),
    // the canyon says everything twice
    front: t => beats.flatMap((x, i) => [...shout(i % 2 ? 'Ні, моє!' : 'Моє!', x + 8, 72 - (i % 2) * 14, t, 0.4 + i * BEAT, i % 2 ? '#ffb35c' : '#ff9f8a', 28), ...shout('моє…', x + 60, 40 - (i % 2) * 10, t, 0.62 + i * BEAT, '#fff', 17)]).concat(shout('Хто там?', 290, 112, t, 2.05, BLUE, 22)),
  },
} satisfies Record<string, Obstacle>

const FAR = { light: '#f6c9a4', main: '#f0b58e', dark: '#dfa07c', band: '#f9d8b4' }
const NEAR = { light: '#eeaa80', main: '#e5976f', dark: '#c97a5a', band: '#f3b98d' }
const CRACK: Shape[] = [line('M-22 0L-8 -5L4 1L20 -4', ROCK.dark, 2.4, 0.6)]
export const CANYON_ROOM: Room = {
  wall: '#f0b58e', sky: ['#7fc3e6', '#cfe6e4', '#ffe3b5'], stripe: '', floor: '#e7a271', board: '#f6c08d', pit: '#a8566a',
  far: (c, w): Item[] => [
    { x: 214 - c * 0.02, y: 44, art: [fill(oval(0, 0, 60), 'glow'), fill(oval(0, 0, 21), '#fff0b8')] },
    { x: 300 - c * 0.05, y: G - 60, s: 0.8, o: 0.7, art: DOMES },
    ...along(c * 0.12, 150, 1, [cliff(128, 128, FAR), cliff(104, 94, FAR), cliff(138, 158, FAR)]),
    ...along(c * 0.32 + 60, 260, 1, [cliff(120, 62, NEAR), cliff(90, 92, NEAR), cliff(150, 44, NEAR)]),
    { x: ((420 - c * 0.2 + w * 5) % 800 + 800) % 800 - 160, y: 60 + Math.sin(w) * 6, art: [line(`M-10 ${-4 - Math.sin(w * 4) * 3}Q-4 -6 0 0Q4 -6 10 ${-4 - Math.sin(w * 4) * 3}`, '#a8566a', 2.6)] },
  ],
  near: near([[], [394, NEAR_STONES], [], [], [396, NEAR_STONES, 0.85]]),
  decor: i => [{ x: 18, y: G + 30, art: CRACK }, { x: 116 + (i % 3) * 40, y: G + 44, art: i % 2 ? CRACK : STONES }, { x: 268 - (i % 2) * 50, y: G + 28, art: i % 2 ? GRASS : CRACK }, { x: 66 + (i % 2) * 170, y: G + 82, s: 1.3, art: i % 2 ? STONES : GRASS }],
}
