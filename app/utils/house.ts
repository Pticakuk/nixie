import type { Finale, Obstacle, Room, Run } from './run'
import type { Item, Shape } from './stage'
import { candyColor } from './look'
import { SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/**
 * The old house with ghosts: four lessons, four rooms (hall, library, kitchen, attic).
 * The ghosts are funny, never scary: one is afraid of the dark, one has lost its blanket, three cannot cook.
 * Inside a lesson no obstacle comes twice, and neighbouring lessons share none.
 */
const G = STAGE.ground
const INK = '#3b2a4f'
const WOOD = '#c98a5a'
const DARK = '#7a4f35'
const END = WAIT + SLOT

/* ---------- Ghosts ---------- */

export type GhostMood = 'calm' | 'happy' | 'scared' | 'boo'
/** Feet at 0,0, about 64 high */
export function ghost(t: number, mood: GhostMood = 'calm', colour = '#ffffff'): Shape[] {
  const w = (i: number) => Math.sin(t * 5 + i) * 2.5
  const eyes: Shape[] = mood === 'happy'
    ? [line('M-13 -40q5 -8 10 0M3 -40q5 -8 10 0', INK, 3)]
    : mood === 'scared'
      ? [fill(oval(-8, -40, 6, 7), '#fff'), fill(oval(8, -40, 6, 7), '#fff'), line(`${oval(-8, -40, 6, 7)}${oval(8, -40, 6, 7)}`, INK, 1.6), fill(oval(-8, -39, 2.4), INK), fill(oval(8, -39, 2.4), INK)]
      : [fill(oval(-8, -40, 4, 5.5), INK), fill(oval(8, -40, 4, 5.5), INK), fill(oval(-6.6, -42, 1.4), '#fff'), fill(oval(9.4, -42, 1.4), '#fff')]
  const mouth: Shape[] = mood === 'boo'
    ? [fill(oval(0, -25, 6, 8), INK), fill(oval(0, -21, 3.5, 3), '#ff8fb1')]
    : mood === 'scared' ? [line('M-6 -26q3 -4 6 0t6 0', INK, 2.4)] : [line('M-5 -30q5 6 10 0', INK, 2.6)]
  return [
    both(`M-24 ${-2 + w(0)}V-36Q-24 -64 0 -64Q24 -64 24 -36V${-2 + w(3)}Q18 ${-10 + w(4)} 12 ${-2 + w(2)}T0 ${-2 + w(1)}T-12 ${-2 + w(2)}T-24 ${-2 + w(0)}Z`, colour, '#cfc6ea', 2),
    line('M-24 -24q-8 -2 -10 -10M24 -24q8 -2 10 -10', colour, 8),
    fill(oval(-15, -31, 4, 3), '#ff8fb1', 0.6),
    fill(oval(15, -31, 4, 3), '#ff8fb1', 0.6),
    ...eyes,
    ...mouth,
  ]
}
/** The same ghost without its blanket: nothing but eyes, cheeks and striped socks */
function bareGhost(t: number): Shape[] {
  const k = Math.sin(t * 9) * 2
  return [
    fill(oval(-8, -40, 6, 7), '#fff'), fill(oval(8, -40, 6, 7), '#fff'), fill(oval(-8, -38, 2.6), INK), fill(oval(8, -38, 2.6), INK),
    fill(oval(-16, -29, 5, 3.5), '#ff8fb1', 0.8), fill(oval(16, -29, 5, 3.5), '#ff8fb1', 0.8),
    line(`M${-9 + k} -14V-3h8M${8 - k} -14V-3h8`, '#ff6f7d', 8), line(`M${-9 + k} -10v1M${8 - k} -10v1`, '#fff', 8),
  ]
}

/* ---------- Furniture ---------- */

const CABINET = (w: number, h: number, c = WOOD): Shape[] => [
  both(box(-w / 2, -h, w, h, 5), c, DARK, 3),
  line(`M0 ${-h + 6}V-6`, DARK, 2.5),
  fill(oval(-6, -h / 2, 2.6), '#ffe08a'),
  fill(oval(6, -h / 2, 2.6), '#ffe08a'),
]
const WINDOW: Shape[] = [
  both('M-26 0V-52Q-26 -78 0 -78Q26 -78 26 -52V0Z', '#4c4a86', '#6b4a38', 5),
  fill(oval(8, -50, 9), '#fff3c9'),
  fill(oval(-12, -22, 1.6), '#fff'), fill(oval(-10, -58, 1.4), '#fff'), fill(oval(14, -18, 1.4), '#fff'),
  line('M0 -76V0M-26 -34H26', '#6b4a38', 3),
]
const PICTURE = (c: string): Shape[] => [both(box(-19, -23, 38, 46, 3), '#f6e3bd', '#b8863c', 5), fill('M-13 16Q-13 -2 0 -2Q13 -2 13 16Z', c), fill(oval(0, -8, 8), '#ffe3cf')]
const BOOK = (c: string): Shape[] => [both(box(-21, -6, 42, 12, 3), c, '#fff', 1.5), line('M-14 -6V6', '#fff', 2)]
export const MOUSE: Shape[] = [
  line('M-14 -4q-12 -2 -14 -12', '#b49ab0', 2.5),
  fill('M-16 0Q-16 -15 0 -15Q16 -14 20 -3Q16 1 10 0Z', '#b9b3c9'), fill(oval(6, -15, 5), '#ffc3d2'), fill(oval(13, -8, 1.6), INK), fill(oval(20, -4, 2), '#ff8fb1'),
]
const MIRROR = (t: number): Shape[] => [
  both(oval(0, -58, 31, 58), '#b5a0f0', '#e0b04a', 6),
  line(`M${-14 + Math.sin(t * 3) * 3} -58q14 -26 28 0q-6 22 -18 12q-8 -10 6 -12`, '#fff', 3, 0.8),
]
/** Things drop in one after another and stay */
export const drop = (t: number, i: number, every = 0.16) => ramp(t, i * every, i * every + 0.28)

/* ---------- Obstacles ---------- */

const OBSTACLES = {
  door: {
    seconds: 2.4,
    hero: [[0, WAIT], [0.9, 128], [1.3, 128], [2.4, END]],
    back: (t) => {
      const w = 62 * (1 - 0.82 * ramp(t, 0.9, 1.3))
      return [
        { x: 200, y: G, art: [both('M-38 0V-112Q-38 -132 0 -132Q38 -132 38 -112V0Z', '#2f2a55', DARK, 6), both(`M-31 0V-122H${-31 + w}V0Z`, '#a8643f', DARK, 3), fill(oval(-31 + w * 0.82, -56, 4), '#ffe08a')] },
        ...(t < 1.3 ? [{ x: 222 - 40 * (1 - ramp(t, 0.1, 0.7)), y: G - 56 - 60 * (1 - ramp(t, 0.1, 0.7)), o: ramp(t, 0, 0.15), r: ramp(t, 0.7, 0.9) * 90, art: [line('M-16 0H2M-12 0v6M-6 0v5', '#ffc94d', 5), line(oval(9, 0, 6), '#ffc94d', 5)] }] : []),
      ]
    },
  },
  gap: {
    seconds: 2.4,
    hole: [124, 276],
    hero: [[0, WAIT], [0.7, 106], [2.1, 300, 0, { hop: 13, hops: 5 }], [2.4, END]],
    back: t => [0, 1, 2, 3, 4].map((i) => {
      const k = drop(t, i)
      return { x: 139 + i * 30.5, y: G + 5 - (1 - k) * 170, r: (1 - k) * 80, o: k ? 1 : 0, art: [both(box(-14.5, -7, 29, 14, 3), '#d39a66', DARK, 2)] }
    }),
  },
  shadow: {
    seconds: 2.4,
    hero: [[0, WAIT], [0.4, 92], [1.1, 92], [2.4, END]],
    back: (t) => {
      const lit = ramp(t, 0.5, 0.9)
      return [
        { x: 236, y: G, o: 0.85 * (1 - lit), art: [fill('M-58 0Q-70 -70 -52 -108L-40 -148L-18 -122H18L40 -148L52 -108Q70 -70 58 0L44 -14L30 0L14 -14L0 0L-14 -14L-30 0L-44 -14Z', '#2f2a55'), fill('M-30 -98l22 8l-20 8ZM30 -98l-22 8l20 8Z', '#ffe08a'), fill('M-26 -62H26L18 -48L10 -60L0 -46L-10 -60L-18 -48Z', '#ffe08a')] },
        { x: 236, y: G, o: lit, s: 0.6 + 0.4 * lit, art: [fill(oval(0, -20, 22), '#d39a66'), fill(oval(0, -50, 18), '#d39a66'), fill(`${oval(-14, -64, 7)}${oval(14, -64, 7)}`, '#b97b4b'), fill(oval(0, -44, 8, 6), '#f6e3bd'), fill(`${oval(-6, -54, 2.4)}${oval(6, -54, 2.4)}`, INK), line('M-4 -42q4 4 8 0', INK, 2), fill(oval(0, -18, 12), '#f6e3bd')] },
        { x: 150, y: G, art: [...(lit ? [fill(oval(0, -62, 52 * lit), 'glow')] : []), line('M-12 0H12M0 0V-30', '#b8863c', 5), fill(box(-5, -52, 10, 24, 2), '#fff3e4'), ...(lit ? [fill(`M0 -70Q${7 + Math.sin(t * 20)} -58 0 -52Q-7 -58 0 -70Z`, '#ffb43d')] : [])] },
      ]
    },
  },
  stairs: {
    seconds: 2.6,
    hero: [[0, WAIT], [0.5, 84], [1.5, 208, -92, { hop: 9, hops: 5 }], [1.6, 214, -92], [2.2, 306, 0, { r: 0 }], [2.6, END]],
    still: [1.55, 2.2],
    back: t => [
      ...[0, 1, 2, 3, 4].map((i) => {
        const k = drop(t, i, 0.12)
        const h = Math.max(4, (i + 1) * 18.4 * k)
        return { x: 112 + i * 22, y: G, art: [both(box(-11, -h, 22, h, 2), '#e0a56c', DARK, 2)] }
      }),
      { x: 200, y: G, art: [both('M11 0V-92H24L108 0Z', '#b0764a', DARK, 3), line('M22 -94L108 -3', '#ffd08a', 7)] },
    ],
  },
  chandelier: {
    seconds: 2.5,
    hole: [118, 290],
    hero: [[0, WAIT], [0.5, 104, 0], [0.7, 110, -46, { hop: 12 }], [1.1, 200, -16], [1.6, 296, -46], [1.9, 316, 0, { hop: 8 }], [2.5, END]],
    still: [0.6, 1.7],
    back: (t) => {
      const a = t < 0.7 ? -34 * ramp(t, 0.1, 0.6) : t < 1.6 ? -34 + 68 * ramp(t, 0.7, 1.6) : 34 * Math.cos((t - 1.6) * 3.4) * (1 - ramp(t, 1.6, 2.5) * 0.6)
      return [{ x: 204, y: -24, r: -a, art: [line('M0 0V126', '#b8863c', 4), both('M-44 132Q-40 152 0 152Q40 152 44 132Z', '#e0b04a', '#b8863c', 3), ...[-38, -13, 13, 38].flatMap(x => [fill(oval(x, 114, 15), 'glow'), fill(box(x - 3.5, 118, 7, 15, 2), '#fff3e4'), fill(oval(x, 113, 3, 5), '#ffb43d')])] }]
    },
  },
  ghost: {
    seconds: 2.5,
    hero: [[0, WAIT], [0.4, 106], [0.9, 106], [1.2, 106, 0, { hop: 22 }], [2.5, END]],
    back: (t) => {
      const away = ramp(t, 1.25, 2.1)
      return [{ x: 214 + Math.sin(away * 9) * 22, y: G - 6 + Math.sin(t * 4) * 3 - away * 250, r: away * 360, s: 1.15, art: ghost(t, t > 1.1 ? 'happy' : t > 0.3 ? 'boo' : 'calm') }]
    },
    front: t => [...shout('Бу!', 214, G - 92, t, 0.25, '#b5a0f0'), ...shout('БУ-У!', 110, G - 70, t, 0.95, '#ff8fb1', 34)],
  },
  portrait: {
    seconds: 2.5,
    hero: [[0, WAIT], [0.5, 138], [1.1, 138], [2.1, 330, 0, { hop: 58, r: 360 }], [2.11, 331], [2.5, END]],
    still: [1.1, 2.1],
    back: (t) => {
      const puff = t > 1 && t < 1.9 ? (t - 1) / 0.9 : 0
      const a = ramp(t, 0.4, 0.9) * (t < 1 ? 1 : 0)
      return [
        { x: 92, y: 96, r: t > 0.95 && t < 1.3 ? Math.sin(t * 50) * 4 : 0, art: [
          both(box(-40, -50, 80, 100, 6), '#6f8f8a', '#e0b04a', 8), fill('M-30 46Q-30 14 0 14Q30 14 30 46Z', '#4c4a86'), fill(oval(0, -6, 20, 22), '#ffe3cf'),
          fill('M-22 -14Q-20 -38 0 -36Q20 -38 22 -14Q10 -24 0 -22Q-10 -24 -22 -14Z', '#e7e2f2'),
          ...(t > 0.6 && t < 1.4 ? [line('M-11 -8q4 4 8 0M3 -8q4 4 8 0', INK, 2.4)] : [fill(`${oval(-7, -8, 2.6)}${oval(7, -8, 2.6)}`, INK)]),
          line('M0 4Q-12 12 -18 2M0 4Q12 12 18 2', '#e7e2f2', 6), fill(oval(0, 0, 4 + a * 4), '#ff9f9f'),
        ] },
        ...(puff ? [0, 1, 2, 3].map(i => ({ x: 130 + puff * (120 + i * 34), y: 130 + (i - 1.5) * 16, o: 0.8 * (1 - puff), s: 0.5 + puff, art: [fill(oval(0, 0, 14), '#fff')] })) : []),
      ]
    },
    front: t => shout('АП-ЧХИ!', 180, 70, t, 0.95, '#fff3c9', 32),
  },
  ball: {
    seconds: 2.4,
    hero: [[0, WAIT], [0.5, 96], [1.2, 206, 0, { hop: 74 }], [2.4, END]],
    back: (t) => {
      const x = 284 - Math.max(0, t - 0.15) * 190
      return [
        { x: 296, y: G, art: CABINET(48, 118, '#a8643f') },
        { x, y: G - 24, r: -x * 2.4, art: [both(oval(0, 0, 24), '#ff8fb1', '#e26b92', 2), line('M-22 -6Q0 -24 22 -6M-23 6Q0 -10 23 6M-16 17Q0 4 16 17M-10 -21Q-22 0 -8 22M8 -22Q20 0 10 21', '#ffc3d2', 2.5)] },
        { x: x + 24, y: G - 3, art: [line(`M0 0q${(272 - x) / 2} 6 ${272 - x} 0`, '#ff8fb1', 2.5)] },
      ]
    },
  },
  books: {
    seconds: 2.5,
    hole: [112, 300],
    hero: [[0, WAIT], [0.6, 92], [2.1, 316, 0, { hop: 52, hops: 5 }], [2.5, END]],
    back: t => [
      { x: 206, y: 40, art: [both(box(-84, 22, 168, 9, 3), WOOD, DARK, 2.5), ...[0, 1, 2, 3].filter(i => !drop(t, i)).map(i => fill(box(-64 + i * 36, -6, 14, 28, 2), candyColor(i)))] },
      ...[0, 1, 2, 3].map((i) => {
        const k = drop(t, i)
        return { x: 137 + i * 45, y: 60 + (G - 60 - 4) * k + Math.sin(t * 5 + i) * 3, o: k ? 1 : 0, r: (1 - k) * 200, art: BOOK(candyColor(i)) }
      }),
    ],
  },
  web: {
    seconds: 2.5,
    hero: [[0, WAIT], [0.8, 132], [1.3, 132], [2.5, END]],
    back: (t) => {
      const h = 152 * (1 - 0.83 * ramp(t, 0.5, 1.2)) + 6
      const rows = [0.2, 0.4, 0.6, 0.8, 1]
      return [
        { x: 218, y: 8, art: [line([-46, -23, 0, 23, 46].map(x => `M${x * 0.3} 0L${x} ${h}`).join('') + rows.map(k => `M${-14 - 32 * k} ${h * k}Q-20 ${h * k + 8} 0 ${h * k}T${14 + 32 * k} ${h * k}`).join(''), '#e7e2f2', 2.4)] },
        { x: 218, y: h + 24, art: [line(`M0 -16V${-h - 10}`, '#e7e2f2', 1.8), line('M-10 -4L-25 -14L-29 2M-10 2L-24 6L-25 16M10 -4L25 -14L29 2M10 2L24 6L25 16', '#5b4b7a', 3.2), fill(oval(0, 0, 14), '#7f6bc9'), fill(`${oval(-5, -2, 4.4)}${oval(5, -2, 4.4)}`, '#fff'), fill(`${oval(-4.4, -1, 2)}${oval(5.6, -1, 2)}`, INK), line('M-4 7q4 3 8 0', INK, 2), fill('M-9 -13H9V-16H5V-26H-5V-16H-9Z', INK)] },
      ]
    },
  },
  mirror: {
    seconds: 2.4,
    hero: [[0, WAIT], [0.7, 112], [0.95, 120, 0, { o: 0, s: 0.6 }], [1.25, 284, 0, { o: 0, s: 0.6 }], [1.5, 296], [2.4, END]],
    back: t => [
      { x: 204, y: G, art: CABINET(86, 150, '#8f6b9e') },
      { x: 120, y: G, s: 1 + 0.08 * Math.sin(Math.min(1, Math.max(0, (t - 0.7) / 0.4)) * Math.PI), art: MIRROR(t) },
      { x: 288, y: G, s: 1 + 0.08 * Math.sin(Math.min(1, Math.max(0, (t - 1.1) / 0.4)) * Math.PI), art: MIRROR(t + 2) },
    ],
  },
  piano: {
    seconds: 2.5,
    hero: [[0, WAIT], [0.3, 84], [2.1, 322, 0, { hop: 24, hops: 7 }], [2.5, END]],
    back: (t) => {
      const x = poseAt([[0, WAIT], [0.3, 84], [2.1, 322]], t).x
      const down = (c: number) => (t > 0.3 && t < 2.1 && Math.abs(x - c) < 16 ? 5 : 0)
      return [
        ...[0, 1, 2, 3, 4, 5, 6].map(i => ({ x: 102 + i * 34, y: G + down(102 + i * 34), art: [both(box(-16, -4, 32, 42, 3), down(102 + i * 34) ? candyColor(i) : '#fffaf0', INK, 2)] })),
        ...[0, 1, 3, 4, 5].map(i => ({ x: 119 + i * 34, y: G, art: [fill(box(-7, -5, 14, 24, 2), INK)] })),
        ...[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const k = (t - 0.35 - i * 0.26) / 0.9
          return { x: 102 + i * 34, y: G - 60 - k * 50, o: k > 0 && k < 1 ? 1 - k : 0, art: [{ text: i % 2 ? '♫' : '♪', size: 24, f: candyColor(i) }] }
        }),
      ]
    },
  },
  carpet: {
    seconds: 2.5,
    hole: [112, 300],
    hero: [[0, WAIT], [0.5, 84, -16, { hop: 16 }], [2, 322, -16, { hop: 62 }], [2.5, END, 0, { hop: 10 }]],
    still: [0.4, 2.1],
    back: (t) => {
      const p = poseAt([[0, 84, -8], [0.5, 84, -14], [2, 322, -14, { hop: 62 }], [2.5, 322, -4]], t)
      const w = (i: number) => Math.sin(t * 9 + i) * 4
      return [{ x: p.x, y: G + p.y, art: [line(`M-40 ${w(0)}Q-20 ${w(1) - 6} 0 ${w(2)}T40 ${w(4)}`, '#d9534f', 9), line(`M-36 ${w(0)}Q-18 ${w(1) - 6} 0 ${w(2)}T36 ${w(4)}`, '#ffd76b', 2.5), line(`M-42 ${w(0)}l-8 5M42 ${w(4)}l8 5`, '#ffd76b', 4)] }]
    },
  },
  sofa: {
    seconds: 2.5,
    hero: [[0, WAIT], [0.6, 134, -34, { hop: 34 }], [0.85, 134, -22], [1.8, 312, 0, { hop: 124 }], [2.5, END]],
    back: (t) => {
      const sag = 12 * Math.sin(ramp(t, 0.55, 1.05) * Math.PI)
      return [
        { x: 134, y: G, art: [fill(box(-50, -62, 100, 50, 14), '#5aa9a0'), fill(box(-42, -34 + sag, 84, 24 - sag, 8), '#8fd1c6'), fill(box(-58, -44, 18, 40, 8), '#458a82'), fill(box(40, -44, 18, 40, 8), '#458a82'), line('M-46 -4V2M46 -4V2', DARK, 6)] },
        { x: 234, y: G, art: CABINET(72, 104) },
        { x: 234, y: G - 104, art: [both('M-13 0Q-18 -22 -6 -26H6Q18 -22 13 0Z', '#5dbbea', '#fff', 2), line('M0 -26V-42M0 -34L-9 -44M0 -34L9 -44', '#4f9d74', 3)] },
      ]
    },
  },
  mice: {
    seconds: 2.5,
    hero: [[0, WAIT], [0.5, 92], [0.8, 108, -15, { hop: 20 }], [2.1, 318, -15], [2.5, END, 0, { hop: 14 }]],
    still: [0.6, 2.2],
    back: (t) => {
      const x = t < 0.6 ? 290 - 182 * ramp(t, 0, 0.6) : poseAt([[0.6, 108], [0.8, 108], [2.1, 318], [2.5, 318]], t).x
      return [
        { x: 292, y: G, art: [fill('M-17 0V-14A17 17 0 0 1 17 -14V0Z', '#2f2a55')] },
        ...[-22, 0, 22].map((dx, i) => ({ x: x + dx, y: G - Math.abs(Math.sin(t * 16 + i)) * 4, flip: t < 0.6, art: MOUSE })),
      ]
    },
  },
  crates: {
    seconds: 2.7,
    hero: [[0, WAIT], [0.7, 76], [1, 106, -32, { hop: 14 }], [1.3, 139, -64, { hop: 14 }], [1.6, 176, -98, { hop: 14 }], [1.9, 246, -98], [2.3, 318, 0, { hop: 16 }], [2.7, END]],
    back: t => [
      { x: 222, y: G, art: CABINET(104, 98, '#8f6b9e') },
      ...([[106, 0], [139, 0], [139, 1]] as const).map(([x, up], i) => {
        const k = drop(t, i, 0.2)
        return { x, y: G - up * 32 - (1 - k) * 170, o: k ? 1 : 0, r: (1 - k) * -50, art: [both(box(-16, -32, 32, 32, 3), '#e0a56c', DARK, 2.5), line('M-12 -28L12 -4M12 -28L-12 -4', DARK, 2)] }
      }),
    ],
  },
  toaster: {
    seconds: 2.5,
    hero: [[0, WAIT], [0.6, 130, -44, { hop: 40 }], [0.95, 130, -30], [1.9, 314, 0, { hop: 124, r: 360 }], [1.91, 315], [2.5, END]],
    still: [0.6, 1.9],
    back: (t) => {
      const pop = t > 0.95 ? Math.sin(Math.min(1, (t - 0.95) / 0.9) * Math.PI) * 96 : 0
      return [
        ...[0, 1].map(i => ({ x: 120 + i * 22 + pop * (i ? 0.2 : -0.5), y: G - 34 - pop * (0.8 + i * 0.2), r: pop * (i ? 2 : -2), art: [both(box(-12, -14, 24, 26, 7), '#f2c17d', '#c98a3c', 3)] })),
        { x: 130, y: G, r: t > 0.6 && t < 1.1 ? Math.sin(t * 60) * 2 : 0, art: [both(box(-36, -44, 72, 42, 12), '#ff8f7a', '#fff', 3), fill(box(-24, -44, 48, 5, 2), INK), fill(oval(22, -18, 5), '#ffe08a'), line('M-22 -2V2M22 -2V2', INK, 5)] },
        { x: 236, y: G, art: [[34, '#5dbbea'], [28, '#ffd76b'], [22, '#b38cff']].map(([w, c], i) => both(box(-(w as number), -34 - i * 33, (w as number) * 2, 32, 8), c as string, '#fff', 2.5)) },
      ]
    },
    front: t => shout('ДЗЕНЬ!', 130, G - 70, t, 0.95, '#ffe08a', 30),
  },
  teapot: {
    seconds: 2.6,
    hole: [186, 298],
    hero: [[0, WAIT], [0.5, 128, -62, { hop: 26 }], [0.8, 128, -60], [1.4, 170, -128], [2.2, 318, 0], [2.6, END]],
    still: [0.5, 2.15],
    back: (t) => {
      const lid = poseAt([[0, 128, -58], [0.8, 128, -58], [1.4, 170, -126], [2.2, 318, 0], [2.6, 318, 0]], t)
      return [
        ...(t > 0.7 && t < 2.2
          ? [0, 1, 2, 3, 4, 5].map((i) => {
              const k = (t * 1.6 + i / 6) % 1
              return { x: 128 + (lid.x - 128) * k + Math.sin(i * 2 + t * 4) * 8, y: G - 60 + (lid.y + 64) * k, o: 0.75 * (1 - k * 0.6), s: 0.6 + k * 0.8, art: [fill(oval(0, 0, 13), '#fff')] }
            })
          : []),
        { x: 128, y: G, r: t > 0.5 && t < 1 ? Math.sin(t * 60) * 2.5 : 0, art: [line('M-34 -42q-24 2 -14 24q6 8 16 6', '#5dbbea', 8), line('M32 -20Q52 -24 54 -46', '#5dbbea', 10), both('M-38 -6Q-46 -56 0 -58Q46 -56 38 -6Q0 4 -38 -6Z', '#5dbbea', '#fff', 2.5), ...[-18, 0, 18].map(x => fill(oval(x, -28, 5), '#fff', 0.9))] },
        { x: lid.x, y: G + lid.y, r: t > 0.8 && t < 2.2 ? Math.sin(t * 12) * 8 : 0, art: [both('M-24 2Q-20 -8 0 -8Q20 -8 24 2Z', '#3793c2', '#fff', 2)] },
      ]
    },
  },
  umbrella: {
    seconds: 2.6,
    hole: [120, 300],
    hero: [[0, WAIT], [0.6, 98], [1.3, 170, -96, { r: -6 }], [2.1, 316, 0, { r: 6 }], [2.2, 320], [2.6, END]],
    still: [0.65, 2.1],
    back: (t) => {
      const p = poseAt([[0, 138, -47], [0.2, 138, -47], [0.6, 104, -62], [1.3, 176, -158], [2.1, 322, -62], [2.6, 322, -47]], t)
      const gust = t > 0.5 && t < 1.8
      return [
        ...(gust ? [0, 1, 2].map(i => ({ x: 120 + i * 50, y: G - 10 - ((t * 120 + i * 40) % 110), o: 0.6, art: [line('M-14 0q8 -10 16 0t16 0', '#e7e2f2', 3)] })) : []),
        { x: p.x, y: G + p.y, art: [line('M0 -6V40q0 8 8 6', DARK, 3.5), ...[0, 1, 2, 3].map((i) => {
          const a = -44 + i * 22
          return both(`M0 -34C${a * 0.55} -34 ${a} -20 ${a} 0Q${a + 11} -7 ${a + 22} 0C${a + 22} -20 ${(a + 22) * 0.55} -34 0 -34Z`, candyColor(i), '#fff', 1.5)
        })] },
      ]
    },
  },
  jackbox: {
    seconds: 2.6,
    hero: [[0, WAIT], [0.6, 130, -46, { hop: 30 }], [0.9, 130, -40], [1.2, 134, -118], [2, 316, 0, { hop: 20 }], [2.6, END]],
    still: [0.6, 1.95],
    back: (t) => {
      const h = 74 * ramp(t, 0.9, 1.15) * (1 - 0.35 * ramp(t, 1.4, 2))
      return [
        { x: 130, y: G - 38, art: h > 2 ? [line(`M0 0${[0, 1, 2, 3, 4].map(i => `Q${i % 2 ? -16 : 16} ${-(i + 0.5) * h / 5} 0 ${-(i + 1) * h / 5}`).join('')}`, '#ffc94d', 4)] : [] },
        { x: 130, y: G - 34 - h, s: 0.55, o: h > 2 ? 1 : 0, art: ghost(t, 'happy', '#fff3c9') },
        { x: 130, y: G, art: [both(box(-34, -42, 68, 42, 4), '#b38cff', '#fff', 3), fill('M0 -32l4 8l9 1l-7 6l2 9l-8 -5l-8 5l2 -9l-7 -6l9 -1Z', '#ffe08a')] },
        { x: 240, y: G, art: [both(box(-40, -46, 80, 46, 8), '#a8643f', DARK, 3), line('M-40 -28H40M-20 -46V0M20 -46V0', '#e0b04a', 4), both(box(-30, -86, 60, 40, 8), '#5aa9a0', DARK, 3), line('M-30 -70H30', '#e0b04a', 4)] },
      ]
    },
    front: t => shout('Сюрприз!', 140, 52, t, 0.95, '#ff8fb1', 28),
  },
} satisfies Record<string, Obstacle>

/* ---------- Rooms ---------- */

const ROOMS = {
  hall: { wall: '#8f84c4', stripe: '#9a90cc', floor: '#a8714b', board: '#8a5a3a', decor: i => [{ x: 24, y: 128, s: 0.95, art: i % 2 ? PICTURE(candyColor(i)) : WINDOW }] },
  library: { wall: '#6f9c9b', stripe: '#7ba8a6', floor: '#9c6c48', board: '#7f5537', decor: i => [{ x: 18, y: 150, art: [both(box(-34, -92, 68, 92, 4), '#8a5a3a', '#6b4a38', 4), ...[0, 1].flatMap(r => [0, 1, 2, 3].map(c => fill(box(-27 + c * 14, -84 + r * 42, 11, 32, 2), candyColor(i + c + r * 2)))), line('M-32 -48H32', '#6b4a38', 4)] }] },
  kitchen: { wall: '#e8b98a', stripe: '#eec49a', floor: '#b5655a', board: '#964e46', decor: i => [i % 2 ? { x: 16, y: 122, s: 0.9, art: WINDOW } : { x: 16, y: 84, art: [line('M-40 0H40', DARK, 5), ...[-26, 0, 26].flatMap((x, c) => [line(`M${x} 0V14`, DARK, 3), both(oval(x, 28, 12), candyColor(i + c), '#fff', 2)])] }] },
  attic: { wall: '#6b6796', stripe: '#757199', floor: '#8f6548', board: '#735038', decor: i => [{ x: 20, y: 0, art: [line('M-70 0L-20 206M70 0L20 -10', '#54507c', 12)] }, i % 2 ? { x: 62, y: 126, s: 0.8, art: WINDOW } : { x: 34, y: G, o: 0.75, art: [both(box(-28, -34, 56, 34, 4), '#8a7a9e', '#54507c', 3), line('M-28 -20H28', '#54507c', 3)] }] },
} satisfies Record<string, Room>

/* ---------- Finales ---------- */

/** One of the sixteen big lanterns the wind has carried away, coming back on its rope; `on` — light, 0–1 */
export const bigLantern = (x: number, y: number, on: number, colour = '#ff8fb1'): Item => ({ x, y, art: [
  ...(on ? [fill(oval(0, 20, 120 * on), 'glow')] : []), line('M0 -120V-12', '#b8863c', 4),
  both(box(-26, -12, 52, 64, 18), on > 0.5 ? colour : '#8f84c4', '#fff', 4), fill(box(-14, -18, 28, 8, 3), '#e0b04a'),
  ...(on ? [fill(oval(0, 20, 10, 15), '#fff6cf')] : []),
] })

export const sparkle = (t: number, x: number, y: number, n = 6): Item[] => Array.from({ length: n }, (_, i) => {
  const k = (t * 0.7 + i / n) % 1
  const a = (i * 2 * Math.PI) / n + t
  return { x: x + Math.cos(a) * (16 + k * 60), y: y + Math.sin(a) * (12 + k * 44), o: 1 - k, art: [{ text: i % 2 ? '✨' : '⭐', size: 16 }] }
})

/** The ghost is afraid of the dark: the ant jumps at the cord, the light goes on, they dance */
const TABLE: Item = { x: 372, y: G, art: [both(box(-62, -84, 124, 12, 4), WOOD, DARK, 3), line('M-52 -72V0M52 -72V0', DARK, 7)] }
const lightOn: Finale = {
  night: t => 0.66 * (1 - ramp(t, 3.4, 3.8)),
  hero: [[0, WAIT], [1.4, 150], [2, 150, 0, { hop: 20 }], [2.2, 176], [2.7, 214, -52, { hop: 26 }], [3.4, 214, -34], [3.9, 214, 0], [5, 250], [6, 250, 0, { hop: 16, hops: 2 }], [8, 300, 0, { hop: 22, hops: 4 }], [11, 200, 0, { hop: 22, hops: 6 }]],
  still: [2.7, 3.8],
  back: (t) => {
    const on = t > 3.4
    const g = poseAt([[0, 372, 2], [3.6, 372, 2], [4.4, 372, -90], [5.4, 270, -96], [6.2, 320, -10], [8, 360, -20, { hop: 16, hops: 4 }], [11, 262, -20, { hop: 16, hops: 6 }]], t)
    const spook: Item = { x: g.x + (t < 3.4 ? Math.sin(t * 40) * 1.6 : 0), y: G + g.y, r: t > 4 && t < 5.4 ? Math.sin(t * 8) * 14 : 0, art: ghost(t, on ? 'happy' : 'scared') }
    return [
      { x: 98, y: 130, art: WINDOW },
      { x: 214, y: 0, art: [...(on ? [fill(oval(0, 62, 170), 'glow')] : []), line('M0 0V34', '#b8863c', 4), fill('M-46 74Q-40 30 0 30Q40 30 46 74Z', on ? '#ffe08a' : '#b0764a'), fill(oval(0, 76, 9), on ? '#fff' : '#d8d2ec'), line(`M26 72V${t > 2.6 && t < 3.6 ? 122 : 108}`, '#e7e2f2', 2.5), fill(oval(26, t > 2.6 && t < 3.6 ? 124 : 110, 5), '#ff8fb1')] },
      // under the table while it is dark, in front of it for the dance
      ...(on ? [TABLE, spook] : [spook, TABLE]),
    ]
  },
  front: t => t > 5 ? sparkle(t, 290, 120) : [],
}

/** The ghost without a blanket: the ant finds it on top of the shelf; the ghost takes the ant for a flight */
const blanket: Finale = {
  hero: t => (t < 5.8
    ? poseAt([[0, WAIT], [1, 70], [2.4, 128, -132, { hop: 16, hops: 4 }], [3, 128, -132, { hop: 10 }], [4.6, 128, -132], [5.4, 250, 0, { hop: 20 }], [5.8, 270]], t)
    : { x: 280 + Math.sin((t - 5.8) * 1.5) * 120, y: -58 - Math.sin((t - 5.8) * 1.2) * 46, r: Math.sin(t * 2) * 8, moving: false, face: Math.cos((t - 5.8) * 1.5) > 0 ? 1 : -1 }),
  back: (t) => {
    const cover = poseAt([[0, 128, -140], [3, 128, -140], [4.6, 352, -30, { hop: 30 }], [5, 352, -20]], t)
    const ride = { x: 280 + Math.sin((t - 5.8) * 1.5) * 120, y: G - 6 - Math.sin((t - 5.8) * 1.2) * 46 }
    const k = ramp(t, 5.2, 5.8)
    return [
      { x: 128, y: G, art: [both(box(-56, -132, 112, 132, 5), '#8a5a3a', '#6b4a38', 5), ...[0, 1, 2].flatMap(r => [0, 1, 2, 3, 4, 5].map(c => fill(box(-47 + c * 16, -122 + r * 42, 13, 30, 2), candyColor(c + r)))), line('M-54 -88H54M-54 -46H54', '#6b4a38', 5)] },
      ...(t < 4.8
        ? [{ x: 352 + Math.sin(t * 6) * 2, y: G, art: bareGhost(t) }, { x: cover.x, y: G + cover.y, r: Math.sin(t * 5) * (t > 3 ? 16 : 0), art: [both(t > 3 ? 'M-30 4Q-26 -20 0 -20Q26 -20 30 4Q20 -4 12 6T-8 4T-30 4Z' : 'M-34 8Q-34 -8 -14 -6Q0 -14 14 -6Q34 -8 34 8Z', '#fff', '#cfc6ea', 2)] }]
        : [{ x: 352 + (ride.x - 352) * k, y: G + (ride.y - G) * k, s: 1.2, r: t < 5.4 ? (t - 4.8) * 600 : Math.sin(t * 2) * 8, art: ghost(t, 'happy') }]),
    ]
  },
  front: t => [...shout('Ой!', 352, G - 66, t, 0.8, '#ff8fb1'), ...shout('Ура!', 352, G - 90, t, 5, '#ffe08a', 32), ...(t > 6.4 ? sparkle(t, 280, 110) : [])],
}

/** The porridge runs out of the pot: everybody surfs, the ant in a frying pan */
const porridge: Finale = {
  hero: t => (t < 2.2
    ? poseAt([[0, WAIT], [1, 130], [1.7, 130], [2.2, 150, -18, { hop: 30 }]], t)
    : { ...surf(t, 0), y: surf(t, 0).y - G - 4, moving: false }),
  back: (t) => {
    const shake = t < 2.4 ? Math.sin(t * 44) * ramp(t, 0.6, 2) * 4 : 0
    return [
      { x: 92, y: 126, art: WINDOW },
      { x: 392, y: G, art: [both(box(-58, -46, 116, 46, 5), '#6b6796', INK, 3), fill(box(-34, -34, 68, 26, 4), '#ffb43d'), line('M-22 -10q4 -14 8 0M-4 -10q4 -18 8 0M14 -10q4 -14 8 0', '#ff6f5c', 4)] },
      { x: 392, y: G - 46, r: shake, art: [both('M-48 -56H48L42 0H-42Z', '#5dbbea', '#fff', 3), line('M-50 -40h-12M50 -40h12', '#3793c2', 7), fill(`M-48 -54Q-40 ${-72 - ramp(t, 0.4, 1.8) * 34} 0 ${-70 - ramp(t, 0.4, 1.8) * 40}Q40 ${-72 - ramp(t, 0.4, 1.8) * 34} 48 -54Z`, '#fff0cf')] },
      ...[0, 1, 2].map(i => ghostCook(t, i)),
    ]
  },
  front: (t) => {
    const h = 62 * ramp(t, 1.8, 3.6) * (1 - 0.72 * ramp(t, 8.6, 10))
    if (h < 1) return []
    const top = (x: number) => G + 22 - h + Math.sin(x * 0.03 + t * 3) * 7
    const wave = Array.from({ length: 25 }, (_, i) => `L${i * 20} ${top(i * 20)}`).join('')
    return [
      { x: surf(t, 0).x, y: surf(t, 0).y, r: surf(t, 0).r, art: [line('M30 -2H66', INK, 7), both('M-34 -8H34Q30 8 16 8H-16Q-30 8 -34 -8Z', '#6b6796', INK, 2.5)] },
      { art: [fill(`M0 270${wave}V270Z`, '#fff0cf'), line(`M0 ${top(0)}${wave}`, '#f6d79a', 4)] },
      ...[60, 170, 290, 410].map((x, i) => ({ x, y: top(x) + 18 + (i % 2) * 8, art: [fill(oval(0, 0, 6), '#ff8fb1')] })),
      ...shout('БУЛЬ!', 392, 60, t, 1.7, '#fff3e4', 38),
      ...shout('Ням!', 250, 90, t, 9.2, '#ffe08a', 34),
    ]
  },
}
function surf(t: number, i: number): { x: number, y: number, r: number } {
  const h = 62 * ramp(t, 1.8, 3.6) * (1 - 0.72 * ramp(t, 8.6, 10))
  const k = t * (0.9 + i * 0.12) - 1.9 + i * 1.5
  const from = i ? 240 : 150
  const x = from + (240 + Math.sin(k) * (150 - i * 14) - from) * ramp(t, 2.2, 3.8)
  return { x, y: G + 16 - h + Math.sin(x * 0.03 + t * 3) * 7, r: Math.cos(x * 0.03 + t * 3) * 10 }
}
function ghostCook(t: number, i: number): Item {
  const home = { x: 252 + i * 34, y: G - 70 - (i % 2) * 30 + Math.sin(t * 3 + i) * 5 }
  const wave = surf(t, i + 1)
  const k = ramp(t, 2.2, 3.6)
  return { x: home.x + (wave.x - home.x) * k, y: home.y + (wave.y - 2 - home.y) * k, r: wave.r * k, s: 0.85, art: [...ghost(t + i, t > 3.4 ? 'happy' : t > 1.2 ? 'scared' : 'calm', ['#ffffff', '#ffe9f0', '#e6f3ff'][i]), fill('M-13 -60Q-24 -80 -8 -80Q0 -92 9 -80Q24 -80 13 -60Z', '#fff'), line('M-13 -61H13', '#cfc6ea', 3)] }
}

/** The scary voice of the attic is the frog, singing into an old gramophone; the big lantern is found */
const voice: Finale = {
  night: t => 0.5 * (1 - ramp(t, 4.6, 5.4)),
  hero: [[0, WAIT], [1, 96], [1.6, 84, 0, { hop: 8, face: 1 }], [3, 176], [3.4, 176], [3.8, 188, 0, { hop: 10 }], [5, 150, 0, { face: 1 }], [6, 150, 0, { hop: 14, hops: 2 }], [11, 150, 0, { hop: 18, hops: 7, face: 1 }]],
  friend: { who: 'frog', track: [[0, 300, -54, { o: 0, face: -1 }], [3.8, 300, -54, { o: 0, face: -1 }], [4, 300, -54, { face: -1 }], [6, 300, -54, { face: -1 }], [11, 300, -54, { hop: 12, hops: 7, face: -1 }]] },
  back: (t) => {
    const loud = 1 + 0.07 * Math.sin(t * 18) * (1 - ramp(t, 3.4, 3.8)) + 0.04 * Math.sin(t * 9)
    return [
      { x: 250, y: G, o: 0.75 * (1 - ramp(t, 3.4, 3.9)), s: loud, art: [fill('M-70 0Q-84 -80 -60 -118L-50 -164L-20 -134H20L50 -164L60 -118Q84 -80 70 0Z', '#2f2a55'), fill('M-34 -108l24 8l-22 10ZM34 -108l-24 8l22 10Z', '#ffe08a')] },
      { x: 300, y: G, art: [both(box(-44, -42, 88, 42, 5), '#a8643f', DARK, 3), fill(oval(0, -42, 34, 7), INK), fill(oval(0, -42, 9, 2.4), '#ff8fb1')] },
      { x: 348, y: G - 46, s: loud, art: [line('M-14 4Q4 4 4 -20', '#e0b04a', 8), both('M-8 -16Q-30 -44 -14 -74Q22 -82 46 -56Q34 -22 14 -14Z', '#ffd76b', '#e0b04a', 3), fill('M-14 -70Q18 -76 42 -55Q14 -44 -14 -70Z', '#e0a03c')] },
      ...[0, 1, 2].map((i) => {
        const k = ramp(t, 5 + i * 0.3, 6 + i * 0.3)
        return { x: [44, 138, 436][i]! + Math.sin(t * 2 + i) * 12, y: 270 + 90 - k * (230 + (i % 2) * 30) + Math.sin(t * 4 + i) * 8, s: 0.85, r: Math.sin(t * 3 + i * 2) * 12, art: ghost(t + i, 'happy', ['#ffffff', '#ffe9f0', '#e6f3ff'][i]) }
      }),
    ]
  },
  front: (t) => {
    const y = -70 + 130 * ramp(t, 7, 8.4)
    const on = ramp(t, 8.4, 8.8)
    return [
      ...(t < 3.4 ? shout('У-У-У!', 250, 70, t % 1.5, 0.1, '#e7e2f2', 34) : []),
      ...(t > 4.2
        ? [0, 1, 2].map((i) => {
            const k = (t * 0.5 + i / 3) % 1
            return { x: 372 + Math.sin(k * 6 + i) * 14, y: 110 - k * 80, o: Math.sin(k * Math.PI), art: [{ text: i % 2 ? '♫' : '♪', size: 26, f: candyColor(i) }] }
          })
        : []),
      ...(t > 7 ? [bigLantern(230, y, on)] : []),
      ...(t > 8.8 ? sparkle(t, 230, y + 20, 8) : []),
    ]
  },
}

/* ---------- Four lessons ---------- */

export const HOUSE_OBSTACLES = OBSTACLES as Record<keyof typeof OBSTACLES, Obstacle>
const o = HOUSE_OBSTACLES
export const HOUSE = {
  hall: { room: ROOMS.hall, finale: lightOn, obstacles: [o.door, o.gap, o.ghost, o.stairs, o.shadow, o.chandelier, o.portrait, o.ball] },
  library: { room: ROOMS.library, finale: blanket, obstacles: [o.books, o.sofa, o.web, o.piano, o.mirror, o.carpet, o.crates, o.mice] },
  kitchen: { room: ROOMS.kitchen, finale: porridge, obstacles: [o.toaster, o.ball, o.teapot, o.door, o.gap, o.ghost, o.chandelier, o.stairs] },
  attic: { room: ROOMS.attic, finale: voice, obstacles: [o.umbrella, o.mice, o.jackbox, o.web, o.books, o.mirror, o.crates, o.carpet] },
} satisfies Record<string, Run>

/** The way to the finale for a lesson with `n` right answers */
export function runKeys(run: Run, i: number): Obstacle {
  return run.obstacles[i % run.obstacles.length]!
}
