import type { Actor, Item, Key, Scene, Shape } from './stage'
import { candyColor } from './look'
import { STAGE, both, box, fill, line, oval, pieceX, poseAt, ramp } from './stage'

/**
 * The scenes of the story (texts are in story.ts). Every scene is drawn and played its own way; none repeats.
 * Seconds 0–16, a new line of the text every four seconds, so the action follows the words.
 * x and y are places on the 480 × 270 stage; an actor's y is counted from the ground (negative = up).
 */
const G = STAGE.ground
const INK = '#3b2a4f'
const WOOD = '#d39a66'
const BARK = '#9c6238'

/* ---------- Things met in several stories ---------- */

const DUCK: Shape[] = [
  fill('M-22 -6Q-26 -18 -12 -14Q0 -12 6 -16Q22 -14 20 -2Q12 10 -6 8Q-20 6 -22 -6Z', '#ffd76b'),
  fill(oval(14, -20, 10), '#ffd76b'),
  fill('M22 -22l12 4l-12 4Z', '#f2934a'),
  fill(oval(16, -22, 2), INK),
  line('M-12 -4q8 6 14 -2', '#e8b23f', 3),
]
const FISH: Shape[] = [
  fill('M-16 0Q0 -15 16 0Q0 15 -16 0Z', '#ff9f6b'),
  fill('M-12 0L-26 -10V10Z', '#ff8fb1'),
  fill(oval(8, -3, 2.4), INK),
]
const CLOUD: Shape[] = [fill('M-40 10Q-52 -8 -32 -14Q-24 -34 -2 -26Q18 -38 28 -18Q50 -16 42 6Q40 12 30 12H-32Z', '#fff', 0.9)]
const FLOWER = (c: string): Shape[] => [
  line('M0 0V-22', '#4f9d74', 3),
  ...[0, 72, 144, 216, 288].map((a) => {
    const k = (a * Math.PI) / 180
    return fill(oval(Math.cos(k) * 6, -26 + Math.sin(k) * 6, 5), c)
  }),
  fill(oval(0, -26, 4), '#ffe08a'),
]
const POPPIES = [38, 70, 410, 446]
/** Rain over the whole stage, `o` strong */
function rain(t: number, o: number): Item[] {
  const drops = Array.from({ length: 34 }, (_, i) => {
    const x = (i * 71) % 480
    const y = ((i * 97 + t * 330) % 300) - 20
    return `M${x} ${y}l-3 13`
  }).join('')
  return [{ art: [line(drops, '#7fb4dc', 2.5)], o }]
}
/** Signs that rise from a point and fade: notes of a song, hearts */
function rising(t: number, signs: string[], x: number, y: number, o = 1): Item[] {
  return signs.map((text, i) => {
    const k = (t * 0.4 + i / signs.length) % 1
    return {
      x: x + Math.sin(k * 6 + i * 2) * 10 + (i - (signs.length - 1) / 2) * 16,
      y: y - k * 62,
      o: o * Math.sin(k * Math.PI),
      art: [{ text, size: 20, f: candyColor(i) }],
    }
  })
}
const between = (t: number, from: number, to: number) => ramp(t, from, from + 0.5) * (1 - ramp(t, to - 0.5, to))

/* ---------- Chapter 1: the snail ---------- */

function sun(): Scene {
  const at = { x: 330, y: 84 }
  return {
    place: 'meadow',
    noSun: true,
    night: t => 0.42 * (1 - ramp(t, 0.2, 3)),
    cam: [[0, 240, 135], [4, 190, 170, { s: 1.35 }], [8, 190, 170, { s: 1.35 }], [12, 240, 135]],
    back: t => [
      { house: 'ant', x: 92, y: G, s: 0.8 },
      ...[222, 262, 300, 392, 430].map((x, i) => ({ art: FLOWER(candyColor(i)), x, y: G + 4 + (i % 2) * 8, s: 0.3 + 0.8 * ramp(t, 2 + i * 0.3, 3.2 + i * 0.3) })),
    ],
    mid: (t, m) => [{
      ...at,
      art: [
        fill(oval(0, 0, 34), '#ffd76b'),
        fill(oval(-18, 8, 5, 3.5), '#ff9f6b', 0.8),
        fill(oval(18, 8, 5, 3.5), '#ff9f6b', 0.8),
        line('M-7 10q7 7 14 0', INK),
        ...(m.live && t > 0.6 ? [fill(oval(-11, -4, 3.4), INK), fill(oval(11, -4, 3.4), INK)] : [line('M-16 -4q5 4 10 0M6 -4q5 4 10 0', INK)]),
      ],
    }],
    piece: (i, n) => ({ ...at, r: (i * 360) / n, art: [both('M-9 -42L0 -68L9 -42Q0 -46 -9 -42Z', '#ffb43d', '#fff')] }),
    move: (i, n, t) => ({ r: (i * 360) / n + t * 9, s: 1 + 0.08 * Math.sin(t * 3) }),
    cast: [{
      who: 'ant',
      track: [[0, 176], [4.6, 176], [5.6, 176, 0, { hop: 26, hops: 2 }], [12, 176], [12.8, 176, 0, { hop: 18 }], [16, 470]],
      happy: 4.4,
      says: [[-1, 3, '💤'], [4.4, 7, '❗'], [8.3, 11.6, '🏮']],
    }],
  }
}

function stones(): Scene {
  const jump = (t: number) => {
    const k = Math.min(1, Math.max(0, (t - 7.6) / 1.2))
    return { x: 292 - 24 * k, y: G + 44 - Math.sin(k * Math.PI) * 92, r: -70 + 140 * k }
  }
  return {
    place: 'meadow',
    ground: 'pond',
    cam: [[0, 240, 135], [4, 240, 135], [6, 250, 160, { s: 1.4 }], [11, 250, 160, { s: 1.4 }], [14, 240, 135]],
    back: () => [{ art: CLOUD, x: 110, y: 50, s: 0.8 }, { art: CLOUD, x: 300, y: 38, s: 0.6 }],
    mid: t => t > 7.6 && t < 8.8 ? [{ ...jump(t), art: FISH, flip: true }] : [],
    piece: (i, n) => ({ x: pieceX(i, n), y: G + 8, art: [both(oval(0, 0, Math.min(17, 90 / n - 1.5), 8), '#a9a3b8', '#7d778f')] }),
    front: t => t > 8.8 && t < 13 ? [{ x: 268, y: G + 38 + Math.sin(t * 3) * 2, s: 0.8, art: FISH, flip: true }] : [],
    cast: [{
      who: 'ant',
      lift: 'stones',
      track: [[0, 70], [1, 70], [4.6, 218], [5.2, 218, 0, { r: -13 }], [5.8, 218, 0, { r: 12 }], [6.4, 218, 0, { r: -8 }], [7, 218], [10, 218], [13, 400], [16, 400]],
      happy: 9,
      says: [[4.8, 7, '❗'], [14, 17, '👂']],
    }],
  }
}

const LEAF_COLOURS = ['#f2a541', '#e8703f', '#d9534f', '#f7c948', '#c98a3c', '#ef8e5b']
const leafArt = (c: string): Shape[] => [
  both('M-25 4Q-12 -23 25 -5Q10 22 -25 4Z', c, '#fffaf0'),
  line('M-25 4Q0 2 18 -4', '#8f5a34', 2, 0.5),
]
function leaves(): Scene {
  return {
    place: 'forest',
    clears: true,
    cam: [[0, 240, 135], [1.2, 265, 165, { s: 1.5 }], [4, 265, 165, { s: 1.5 }], [7, 235, 165, { s: 1.5 }], [16, 235, 165, { s: 1.6 }]],
    piece: (i, n) => ({
      x: pieceX(i, n, 180, 330),
      y: G - 6 - (i % 2) * 17,
      r: ((i * 47) % 70) - 35,
      s: n > 4 ? 1 : 1.6,
      art: leafArt(LEAF_COLOURS[i % LEAF_COLOURS.length]!),
    }),
    front: (t, m) => m.live && t < 5
      ? [{ x: 272 + ramp(t, 2, 4.6) * 130, y: G - 34 - ramp(t, 2, 3.4) * 90 + Math.sin(t * 5) * 4, r: ramp(t, 2, 4.6) * 320, s: 0.55, art: leafArt('#e8703f') }]
      : [],
    cast: [
      { who: 'snail', footUntil: 99, happy: 12, track: [[0, 262, 0, { face: -1 }], [1.6, 262, 0, { r: 8 }], [2, 262, 0, { r: -10, hop: 8 }], [2.6, 262], [16, 262]], says: [[1.8, 3.6, '💨'], [4.4, 7.6, '😔'], [12.2, 17, '💛']] },
      { who: 'ant', happy: 8, track: [[0, 70], [3, 70], [8, 200], [8.6, 200, 0, { hop: 14 }], [16, 200]], says: [[8.2, 11.6, '👋']] },
    ],
  }
}

function house(): Scene {
  const down = (t: number) => -110 * (1 - ramp(t, 0, 1.2))
  return {
    place: 'meadow',
    cam: [[0, 240, 135], [4, 240, 135], [6, 190, 170, { s: 1.4 }], [10.5, 190, 170, { s: 1.4 }], [12, 240, 135]],
    mid: (t, m) => m.live ? [] : [{ x: 250, y: G, o: 0.35, art: [line('M-72 -78Q-62 -140 0 -142Q62 -140 72 -78Z', '#8f8577', 2)] }],
    piece: (i, n) => {
      const rows = Math.ceil(n / 2)
      const h = 78 / rows
      return { x: i % 2 ? 280 : 220, y: G - Math.floor(i / 2) * h, art: [both(box(-29, -h + 1, 58, h - 2, 4), candyColor(Math.floor(i / 2) + (i % 2) * 2), '#fff')] }
    },
    front: (t, m) => m.live
      ? [{
          x: 250, y: G, art: [
            { ...fill('M-18 0V-28A18 18 0 0 1 18 -28V0Z', '#ffcf70'), stroke: '#3580a8', w: 4, o: ramp(t, 1, 1.8) },
          ],
        }, {
          x: 250, y: G + down(t), o: ramp(t, 0, 0.6), art: [
            fill('M-74 -76Q-64 -142 0 -144Q64 -142 74 -76Z', '#5dbbea'),
            line('M4 -100q6 -7 10 2q1 12 -11 12q-16 -2 -15 -17q3 -18 20 -17q20 4 19 23', '#fff', 5),
          ],
        }]
      : [],
    cast: [
      { who: 'snail', footUntil: 11.6, happy: 11.6, track: [[0, 352], [0.5, 352, 0, { face: -1 }], [4, 180, 18], [11.6, 180, 18, { face: 1 }], [12, 180, 18, { hop: 14 }], [13.4, 440, 18], [14.8, 40, 18], [16, 300, 18]], says: [[4.4, 7.6, '😔'], [11.6, 13, '🛹']] },
      { who: 'ant', happy: 8, track: [[0, 110], [8, 110], [8.6, 110, 0, { hop: 10, hops: 2 }], [9.4, 110], [10.4, 110, 0, { hop: 10, hops: 2 }], [16, 110]], says: [[8, 11.4, '🔨'], [13, 17, '😄']] },
    ],
  }
}

/* ---------- Chapter 2: the ladybug ---------- */

function bridge(): Scene {
  const swim = (late: number) => (t: number) => {
    const x = 160 + (t - 7 - late) * 24
    return { x, o: Math.min(1, Math.max(0, (x - 158) / 14)) * Math.min(1, Math.max(0, (326 - x) / 14)) }
  }
  return {
    place: 'meadow',
    ground: 'pond',
    cam: [[0, 240, 135], [4, 240, 135], [7, 245, 185, { s: 1.5 }], [14, 245, 185, { s: 1.5 }], [16, 240, 150, { s: 1.15 }]],
    back: () => [{ art: CLOUD, x: 90, y: 48, s: 0.7 }],
    piece: (i, n) => ({ x: pieceX(i, n), y: G + 2, art: [both(box(-90 / n + 1.5, -7, 180 / n - 3, 14, 4), WOOD, BARK)] }),
    move: (i, n, t) => ({ y: G + 2 + (Math.abs(poseAt([[0, 100], [4, 360]], t).x - pieceX(i, n)) < 14 && t < 4 ? 2.5 : 0) }),
    front: t => [0, 1.6, 2.7, 3.8].map((late, i) => ({ ...swim(late)(t), y: G + 46 + Math.sin(t * 4 + i) * 1.5, s: i ? 0.5 : 0.95, art: DUCK })),
    cast: [
      { who: 'ant', happy: 10, track: [[0, 100], [3.4, 365], [4.6, 365, 0, { face: -1 }], [7.4, 284], [16, 284, 0, { face: -1 }]], says: [[3.8, 5, '❓']] },
      { who: 'snail', happy: 8, track: [[0, 46], [3.8, 215], [16, 215]], says: [[4.2, 7.6, '🤫'], [12.4, 17, '💛']] },
    ],
  }
}

function fireflies(): Scene {
  return {
    place: 'forest',
    noSun: true,
    night: (t, m) => 0.62 - 0.22 * (m.live ? ramp(t, 4, 9) : (m.built / m.n) * 0.4),
    piece: (i, n) => ({
      x: 70 + ((i * 137) % 340),
      y: 48 + ((i * 59) % 96),
      art: [fill(oval(0, 0, 26), 'glow'), both(oval(0, 0, 8, 6), '#ffe96b', '#fff'), fill(oval(8, -1, 4), '#6b5a7f')],
      s: n > 4 ? 1 : 1.3,
    }),
    move: (i, n, t) => {
      const k = ramp(t, 7, 10)
      const wild = { x: 70 + ((i * 137) % 340) + Math.sin(t * 1.3 + i) * 16, y: 48 + ((i * 59) % 96) + Math.cos(t * 1.7 + i * 2) * 12 }
      const row = { x: 60 + (i * 370) / Math.max(1, n - 1), y: 132 + Math.sin(t * 2 + i * 0.8) * 6 }
      return { x: wild.x + (row.x - wild.x) * k, y: wild.y + (row.y - wild.y) * k, o: 0.72 + 0.28 * Math.sin(t * 5 + i * 1.7) }
    },
    cast: [
      { who: 'ant', happy: 5, track: [[0, 112], [9, 112], [14, 356], [16, 356]], says: [[13.4, 17, '👂']] },
      { who: 'snail', happy: 6, track: [[0, 56], [1, 70, 0, { r: 4 }], [1.4, 70, 0, { r: -4 }], [1.8, 70, 0, { r: 4 }], [2.2, 70, 0, { r: -4 }], [2.6, 70], [9.3, 70], [14.4, 300], [16, 300]], says: [[0.4, 3.8, '😨'], [5, 8, '✨']] },
    ],
  }
}

function steps(): Scene {
  return {
    place: 'forest',
    noSun: true,
    cam: [[0, 240, 135], [1, 370, 90, { s: 1.5 }], [6, 370, 90, { s: 1.5 }], [7.5, 350, 90, { s: 1.4 }], [12, 350, 90, { s: 1.4 }], [14, 240, 135]],
    back: () => [
      { art: [both(`M${STAGE.to} 290V${G - STAGE.top}H490V290Z`, '#b97b4b', '#b97b4b'), line(`M${STAGE.to} ${G - STAGE.top}H486`, '#ecc99c', 12), line('M366 270V136M422 270V160', BARK, 5)] },
    ],
    piece: (i, n) => {
      const h = (STAGE.top * (i + 1)) / n
      return { x: pieceX(i, n), y: G, art: [both(box(-90 / n + 1, -h, 180 / n - 2, h, 4), '#ffd08a', '#c98a3c')] }
    },
    cast: [
      { who: 'ladybug', lift: 'steps', happy: 12, track: [[0, 418, 0, { face: -1 }], [12, 418, 0, { face: -1 }], [16, 150]], says: [[-1, 8, '😢'], [9, 11.8, '❓']] },
      { who: 'ant', lift: 'steps', happy: 12, track: [[0, 110], [4, 110], [8, 372], [12, 372, 0, { face: 1 }], [15.6, 96]], says: [[8.6, 11.4, '💛']] },
      { who: 'snail', happy: 13, track: [[0, 46], [16, 46]], says: [[13.6, 17, '👋']] },
    ],
  }
}

function umbrella(): Scene {
  const at = { x: 240, y: G - 66 }
  return {
    place: 'meadow',
    noSun: true,
    night: t => 0.22 * (1 - ramp(t, 8, 10)),
    cam: [[0, 240, 135], [4, 240, 135], [6, 240, 160, { s: 1.35 }], [16, 240, 160, { s: 1.35 }]],
    back: t => [
      { art: [fill(oval(0, 0, 20), '#ffd76b')], x: 420, y: 42, o: ramp(t, 9, 11) },
      ...[60, 170, 290, 400].map((x, i) => ({ art: CLOUD.map(c => ({ ...c, f: '#a9b6c9' })), x: x + ramp(t, 8, 12) * 420, y: 34 + (i % 2) * 14, s: 1.2 })),
    ],
    mid: () => [{ ...at, art: [line('M0 -70V66', BARK, 5), line('M0 -72V-80', BARK, 5)] }],
    piece: (i, n) => {
      const a = -124 + (248 * i) / n
      const b = -124 + (248 * (i + 1)) / n
      return { ...at, art: [both(`M0 -70C${a * 0.55} -70 ${a} -44 ${a} 0Q${(a + b) / 2} -12 ${b} 0C${b} -44 ${b * 0.55} -70 0 -70Z`, candyColor(i), '#fff')] }
    },
    front: (t, m) => m.live ? rain(t, 1 - ramp(t, 7.6, 9)) : [],
    cast: [
      { who: 'snail', happy: 4, track: [[0, 60], [1.6, 168], [16, 168]], says: [[12.4, 17, '👏']] },
      { who: 'ant', happy: 4, track: [[0, 110], [1.4, 226], [12, 226], [16, 226, 0, { hop: 12, hops: 4 }]], says: [[4.4, 7, '☔']] },
      { who: 'ladybug', happy: 4, wings: [8.6, 12], track: [[0, 420, 0, { face: -1 }], [1.8, 300, 0, { face: -1 }], [9.6, 300, 0, { face: -1 }], [10.6, 300, -26, { face: -1 }], [12, 300, 0, { face: -1 }], [16, 300, 0, { face: -1 }]], says: [[12, 17, '❗']] },
    ],
  }
}

function kite(): Scene {
  const at = (t: number) => ({ x: 318 + Math.sin(t * 0.9) * 26, y: 78 + Math.sin(t * 1.7) * 12 })
  const tail = (i: number, n: number, t: number) => {
    const k = (i + 1) / n
    return { x: -112 * k, y: 34 + 52 * k + Math.sin(k * 7 - t * 4) * 9 }
  }
  return {
    place: 'meadow',
    cam: [[0, 240, 135], [8, 240, 135], [10, 290, 115, { s: 1.3 }], [13, 290, 115, { s: 1.3 }], [15, 240, 135]],
    back: t => [{ art: CLOUD, x: 100 + t * 5, y: 46, s: 0.8 }, { art: CLOUD, x: 420 + t * 4, y: 66, s: 0.6 }],
    mid: (t, m) => {
      const k = at(t)
      const points = Array.from({ length: 13 }, (_, i) => tail(i, 13, t))
      return [
        { art: [line(`M134 ${G - 22}Q${(134 + k.x) / 2} ${k.y + 96} ${k.x} ${k.y}`, '#7d778f', 1.8)] },
        { ...k, art: [line(`M0 34${points.map(p => `L${p.x} ${p.y}`).join('')}`, '#7d778f', 2, m.live ? 1 : 0.5)] },
        { ...k, art: [fill('M0 -42L30 -4L0 36L-30 -4Z', '#b38cff'), fill('M0 -42L30 -4L0 -4Z', '#ff8fb1'), fill('M0 36L-30 -4L0 -4Z', '#5dbbea'), line('M0 -42V36M-30 -4H30', '#fff', 2)] },
      ]
    },
    piece: (i, n) => {
      const p = tail(i, n, 0)
      return { x: at(0).x + p.x, y: at(0).y + p.y, r: -25, art: [both('M0 0L-11 -8V8ZM0 0L11 -8V8Z', candyColor(i), '#fff', 1.5)] }
    },
    move: (i, n, t) => {
      const p = tail(i, n, t)
      return { x: at(t).x + p.x, y: at(t).y + p.y, r: -25 + Math.sin(t * 4 + i) * 18 }
    },
    cast: [
      { who: 'ant', happy: 1, track: [[0, 112], [16, 112]] },
      { who: 'snail', happy: 4, track: [[0, 52], [16, 52]], says: [[5.6, 7.8, '🌬️']] },
      { who: 'ladybug', happy: 10, wings: [8.6, 13], track: [[0, 214], [8.6, 214], [9.2, 214, -4], [11.4, 258, -66], [12.6, 264, -60], [14.4, 230, 0], [16, 230]], says: [[4.2, 7, '❓'], [14.2, 17, '💛']] },
    ],
  }
}

function balloons(): Scene {
  const BASKET: Key[] = [[0, 104, G], [0.6, 104, G], [3.4, 170, G - 70], [12, 330, G - 78], [14.6, 384, G], [16, 384, G]]
  const bunch = (i: number, n: number) => {
    const k = n === 1 ? 0.5 : i / (n - 1)
    return { x: (k - 0.5) * 104, y: -76 - Math.sin(k * Math.PI) * 18 - (i % 2) * 18 }
  }
  /** One balloon breaks away at 4.6 s and is back at 11 s */
  const away = (t: number) => ramp(t, 4.6, 8) * (1 - ramp(t, 8.6, 11))
  const loose = (t: number, n: number) => {
    const b = poseAt(BASKET, t)
    const p = bunch(n - 1, n)
    return { x: b.x + p.x + away(t) * 130, y: b.y + p.y - away(t) * 22 + Math.sin(t * 3) * 3 }
  }
  const basket = (t: number) => poseAt(BASKET, t)
  const rider = (dx: number) => (t: number) => ({ x: basket(t).x + dx, y: basket(t).y - G - 13, s: 0.78, moving: false })
  return {
    place: 'meadow',
    back: t => [
      { art: CLOUD, x: 300 - t * 4, y: 40, s: 0.7 },
      { x: 240, y: G, art: [fill('M-38 0V-44Q-38 -66 -18 -62Q0 -76 18 -62Q38 -64 38 -44V0Z', '#4bbd84'), fill(oval(-16, -34, 4), '#ff8fb1'), fill(oval(10, -46, 4), '#ff8fb1'), fill(oval(18, -18, 4), '#ff8fb1')] },
    ],
    mid: (t, m) => {
      const b = basket(t)
      const ropes = Array.from({ length: m.n }, (_, i) => {
        const p = i === m.n - 1 ? { x: loose(t, m.n).x - b.x, y: loose(t, m.n).y - b.y } : bunch(i, m.n)
        return i === m.n - 1 && away(t) > 0.02 ? `M${p.x} ${p.y + 16}q-6 16 0 30` : `M${p.x} ${p.y + 16}L${p.x * 0.28} -32`
      }).join('')
      return [{ x: b.x, y: b.y, art: [line(ropes, '#7d778f', 1.5, 0.8)] }]
    },
    piece: (i, n) => {
      const p = bunch(i, n)
      return { x: 104 + p.x, y: G + p.y, art: [both(oval(0, 0, 15, 18), candyColor(i), '#fff'), line('M-6 -8q2 -5 6 -5', '#fff', 2, 0.8)] }
    },
    move: (i, n, t) => {
      if (i === n - 1) return loose(t, n)
      const p = bunch(i, n)
      return { x: basket(t).x + p.x, y: basket(t).y + p.y }
    },
    front: t => [{ x: basket(t).x, y: basket(t).y, art: [both('M-36 -32H36L28 2Q0 8 -28 2Z', WOOD, BARK, 3), line('M-33 -20H33M-31 -9H31', BARK, 2, 0.6)] }],
    cast: [
      { who: 'snail', happy: 1, track: rider(-21) },
      { who: 'ant', happy: 1, track: rider(10), says: [[5, 7.6, '❗']] },
      {
        who: 'ladybug',
        happy: 10.4,
        track: (t) => {
          const near = { x: basket(t).x + 74, y: Math.min(-4, basket(t).y - G + 14) }
          const to = loose(t, 8)
          const k = ramp(t, 7.6, 8.8) * (1 - ramp(t, 11, 12.4))
          return { x: near.x + (to.x - near.x) * k, y: near.y + (to.y + 52 - G - near.y) * k + Math.sin(t * 4) * 3 }
        },
        says: [[12.4, 17, '✨']],
      },
    ],
  }
}

function rainbow(): Scene {
  return {
    place: 'meadow',
    cam: [[0, 240, 135], [16, 240, 135]],
    back: () => [{ art: CLOUD, x: 70, y: 60, s: 0.7 }, { art: CLOUD, x: 420, y: 70, s: 0.6 }, ...POPPIES.slice(2).map(x => ({ art: FLOWER('#ff6f7d'), x, y: G + 4 }))],
    piece: (i, n) => {
      const band = 84 / n
      const r = 152 - band * (i + 0.5)
      return { x: 240, y: G, art: [line(`M${-r} 0A${r} ${r} 0 0 1 ${r} 0`, ['#ff7b7b', '#ffa85c', '#ffd95c', '#8fdc7c', '#5fd1c3', '#5dbbea', '#7f8cf0', '#b38cff'][Math.floor((i * 8) / n)]!, band + 0.5)] }
    },
    move: (i, n, t) => ({ o: 0.86 + 0.14 * Math.sin(t * 2 + i) }),
    cast: [
      { who: 'ant', happy: 12, track: [[0, 78], [12.6, 78], [16, 270]], says: [[12.8, 15, '👍']] },
      { who: 'snail', happy: 12, track: [[0, 30], [12.8, 30], [16, 212]], says: [[4.2, 7.8, '❓']] },
      {
        who: 'ladybug',
        happy: 9,
        track: (t) => {
          const up = ramp(t, 7.4, 8.6)
          const k = ramp(t, 8.2, 12)
          const a = Math.PI * (1 - k)
          const arc = { x: 240 + Math.cos(a) * 178, y: -Math.sin(a) * 160 }
          const back = ramp(t, 13.4, 15.6)
          const x = 124 + (arc.x - 124) * up
          const y = arc.y * up - 16 * ramp(t, 12, 12.6)
          return { x: x + (330 - x) * back, y: y - 40 * back, face: t > 12.2 ? -1 : 1, moving: up > 0 }
        },
        says: [[12, 15, '🌺']],
      },
    ],
  }
}

function cake(): Scene {
  const spot = (i: number, n: number) => ({ x: 222 + ((i + 0.5) * 96) / n, y: G - 76 })
  return {
    place: 'meadow',
    cam: [[0, 240, 135], [5, 270, 145, { s: 1.3 }], [16, 270, 145, { s: 1.3 }]],
    back: () => [{ house: 'ladybug', x: 92, y: G, s: 0.85 }, ...POPPIES.slice(1).map(x => ({ art: FLOWER('#ff6f7d'), x, y: G + 6 }))],
    mid: () => [{
      x: 270, y: G, art: [
        fill(box(-72, -42, 144, 44, 10), '#ffe3cf'),
        fill('M-72 -34Q-72 -44 -62 -44H62Q72 -44 72 -34Q62 -20 52 -32Q42 -18 30 -32Q18 -18 6 -32Q-6 -18 -18 -32Q-30 -18 -42 -32Q-54 -18 -72 -34Z', '#ff8fb1'),
        fill(box(-54, -74, 108, 32, 9), '#fff3e4'),
        fill('M-54 -66Q-54 -76 -44 -76H44Q54 -76 54 -66Q44 -54 34 -64Q22 -52 12 -64Q0 -52 -12 -64Q-22 -52 -34 -64Q-44 -54 -54 -66Z', '#ff6f7d'),
        ...[-50, -18, 18, 50].map(x => fill(oval(x, -10, 5), '#ff6f7d')),
      ],
    }],
    piece: (i, n) => ({ ...spot(i, n), art: [both(box(-3.5, -20, 7, 21, 2), candyColor(i + 2), '#fff', 1)] }),
    front: (t, m) => {
      const out = m.live ? ramp(t, 12.6, 13.1) : 0
      return [
        ...Array.from({ length: m.built }, (_, i) => ({
          ...spot(i, m.n), o: 1 - out, art: [
            fill(oval(0, -28, 13), 'glow'),
            fill(`M0 -38Q${6 + Math.sin(t * 9 + i) * 1.5} -28 0 -21Q-6 -28 0 -38Z`, '#ffb43d'),
          ],
        })),
        ...(m.live && t > 13 ? rising(t, ['💛', '✨', '💛'], 270, G - 100) : []),
      ]
    },
    cast: [
      { who: 'ant', happy: 1, track: [[0, 168], [5, 168], [6.4, 168, 0, { hop: 12, hops: 2 }], [16, 168]] },
      { who: 'snail', happy: 1, track: [[0, 440, 0, { face: -1 }], [2, 376, 0, { face: -1 }], [16, 376, 0, { face: -1 }]] },
      { who: 'ladybug', happy: 8, wings: [11.8, 13.6], track: [[0, 112, 26], [4, 112, 26], [7, 212, 26], [11.6, 212, 26], [12.4, 208, -44], [13.4, 208, -44], [16, 216, 26]], says: [[8, 11.6, '❓']] },
    ],
  }
}

/* ---------- Chapter 3: the frog ---------- */

function notes(): Scene {
  const at = (i: number, n: number) => ({ x: 372 - (i * 290) / Math.max(1, n - 1), y: 96 + Math.sin(i * 1.1) * 22 - i * 2 })
  const reeds: Shape[] = [
    fill('M-58 8Q-64 -40 -44 -34Q-40 -62 -20 -46Q-4 -68 12 -46Q34 -62 38 -36Q60 -38 56 8Z', '#4f9d74'),
    line('M-36 -30V-76M-8 -44V-92M22 -40V-82M44 -30V-66', '#4f9d74', 4),
    line('M-36 -76V-92M-8 -92V-110M22 -82V-98M44 -66V-80', '#a87a52', 9),
  ]
  return {
    place: 'swamp',
    noSun: true,
    night: () => 0.3,
    cam: [[0, 240, 135], [7, 240, 135], [8.6, 350, 150, { s: 1.5 }], [12, 350, 150, { s: 1.5 }], [14, 320, 140, { s: 1.2 }]],
    back: () => [{ art: [fill(oval(0, 0, 18), '#fff3c9')], x: 86, y: 40 }],
    piece: (i, n) => ({ ...at(i, n), s: 1.25, art: [both('M5 -24V2A8 6 0 1 1 1 -3V-30L16 -25V-17Z', candyColor(i), '#fff', 1.2)] }),
    move: (i, n, t) => ({ y: at(i, n).y + Math.sin(t * 3.4 + i * 0.9) * 8, r: Math.sin(t * 3 + i) * 12, o: t > 7.6 && t < 13 ? 0.25 : 1 }),
    front: () => [{ x: 410, y: G + 6, art: reeds }],
    cast: [
      { who: 'frog', happy: 13, track: [[0, 408, 14, { face: -1 }], [8, 408, 14, { face: -1 }], [8.6, 408, -34, { face: -1 }], [9.8, 408, -34, { face: -1 }], [10.2, 408, 14, { face: -1 }], [12.8, 408, 14, { face: -1 }], [13.6, 408, -36, { face: -1 }], [16, 408, -36, { face: -1 }]], says: [[8.7, 10, '❗'], [13.6, 17, '🎵']] },
      { who: 'ant', happy: 13, track: [[0, 130], [3.6, 130], [8, 316], [12, 316], [12.2, 316, 0, { face: -1 }], [16, 316, 0, { face: -1 }]], says: [[4.2, 7.6, '🤫']] },
      { who: 'snail', happy: 13, track: [[0, 84], [3.8, 84], [8, 266], [12.2, 266], [12.4, 266, 0, { face: -1 }], [16, 266, 0, { face: -1 }]] },
      { who: 'ladybug', happy: 13, track: [[0, 60, -70], [3.6, 60, -70], [8, 282, -74], [12.3, 282, -74], [12.5, 282, -74, { face: -1 }], [16, 282, -70, { face: -1 }]] },
    ],
  }
}

function boat(): Scene {
  const BOAT: Key[] = [[0, 150], [4.6, 236], [8.4, 240], [16, 344]]
  const at = (t: number) => ({ x: poseAt(BOAT, t).x, y: G + 4 + Math.sin(t * 1.8) * 2, r: Math.sin(t * 1.3) * 1.6 })
  const aboard = (dx: number, dance = 0) => (t: number) => ({ x: at(t).x + dx, y: -5 + Math.sin(t * 1.8) * 2 - (t > 12 ? Math.abs(Math.sin(t * 5)) * dance : 0), moving: false })
  return {
    place: 'swamp',
    ground: 'lake',
    cam: [[0, 240, 135], [4, 240, 135], [7, 225, 165, { s: 1.25 }], [12, 250, 165, { s: 1.25 }], [16, 300, 160, { s: 1.2 }]],
    back: t => [{ art: CLOUD, x: 380 - t * 3, y: 46, s: 0.8 }, { art: CLOUD, x: 120 - t * 3, y: 60, s: 0.6 }],
    mid: t => [{ ...at(t), art: [line('M0 -8V-152', BARK, 6), fill('M2 -164L26 -156L2 -148Z', '#ff8fb1')] }],
    piece: (i, n) => {
      const h = 92 / n
      const wide = (y: number) => 78 - y * 0.5
      const a = wide(i * h)
      const b = wide((i + 1) * h)
      return { x: 150, y: G + 4, art: [both(`M${-a} ${-52 - i * h}H${a}L${b} ${-52 - (i + 1) * h + 1}H${-b}Z`, candyColor(i), '#fff', 1.5)] }
    },
    move: (i, n, t) => ({ ...at(t) }),
    front: t => [
      { ...at(t), art: [both('M-88 -10H88L64 22Q0 30 -64 22Z', WOOD, BARK, 3), line('M-78 2H78', BARK, 2, 0.5)] },
      { art: [fill(`M0 ${G + 18}${Array.from({ length: 24 }, (_, i) => `q10 ${i % 2 ? 6 : -6} 20 0`).join('')}V270H0Z`, '#5dbbea', 0.75)] },
    ],
    cast: [
      { who: 'frog', happy: 9, track: t => ({ x: at(t).x - 112 + (1 - ramp(t, 6.8, 8.4)) * 8, y: 22 - ramp(t, 7.6, 8.4) * 6 + Math.abs(Math.sin(t * 2.4)) * -4, moving: false }), says: [[8.4, 15.6, '🎵']] },
      { who: 'snail', happy: 8, track: aboard(-46, 9) },
      { who: 'ant', happy: 8, track: aboard(0), says: [[4.6, 7.4, '❓'], [12.4, 15, '🤫']] },
      { who: 'ladybug', happy: 8, track: t => ({ x: at(t).x + 46, y: -7 + Math.sin(t * 1.8) * 2, moving: false }) },
    ],
  }
}

function xylophone(): Scene {
  const ANT: Key[] = [[0, 70], [0.4, 70], [4, 350, 0, { hop: 22, hops: 8 }], [16, 350]]
  const SNAIL: Key[] = [[0, 30], [5, 30], [7.2, 306], [16, 306]]
  return {
    place: 'swamp',
    cam: [[0, 240, 135], [7.4, 240, 135], [9, 345, 160, { s: 1.45 }], [16, 345, 160, { s: 1.45 }]],
    back: () => [{ art: CLOUD, x: 200, y: 50, s: 0.8 }],
    piece: (i, n) => {
      const w = 220 / n
      const long = 46 - (i * 22) / n
      return { x: pieceX(i, n, 96, 316), y: G, art: [both(box(-w / 2 + 2, -7, w - 4, long, 5), candyColor(i), '#fff'), fill(oval(0, long - 15, 2.5), '#fff')] }
    },
    move: (i, n, t) => {
      const x = pieceX(i, n, 96, 316)
      const near = [poseAt(ANT, t), poseAt(SNAIL, t)].some(p => p.moving && Math.abs(p.x - x) < 130 / n)
      return { y: G + (near ? 5 : 0), s: near ? 1.06 : 1 }
    },
    front: t => t < 7.4 ? rising(t, ['♪', '♫'], (t < 4.4 ? poseAt(ANT, t) : poseAt(SNAIL, t)).x, G - 60, t < 4.2 || t > 5.2 ? 1 : 0) : [],
    cast: [
      { who: 'frog', happy: 8.6, track: [[0, 420, 0, { face: -1 }], [8, 420, 0, { face: -1 }], [11.6, 420, 0, { hop: 8, hops: 5, face: -1 }], [13, 420, 0, { face: -1 }], [13.4, 428, 4, { face: -1 }], [16, 428, 4, { face: -1 }]], says: [[8.2, 11.8, '🎵'], [12.2, 14, '😳'], [14.4, 17, '🎶']] },
      { who: 'ant', happy: 1, track: ANT, says: [[14, 17, '👏']] },
      { who: 'snail', happy: 5, track: SNAIL },
      { who: 'ladybug', happy: 5, track: t => ({ x: 356 + Math.sin(t) * 8, y: -82 + Math.sin(t * 3) * 5 }) },
    ],
  }
}

function train(): Scene {
  const width = (n: number) => Math.min(38, 300 / n)
  const wagonX = (i: number, n: number) => 366 - i * width(n)
  const way = (t: number) => 46 * Math.max(0, t - 3.6) * ramp(t, 3.6, 6)
  const shake = (t: number, i: number) => (t > 4 ? Math.sin(t * 14 + i * 1.6) * 1.1 : 0)
  const ride = (i: number): Key[] => [[0, wagonX(i, 8), 34], [0.6 + i * 0.2, wagonX(i, 8), 34], [1.6 + i * 0.2, wagonX(i, 8), -17, { hop: 40 }], [16, wagonX(i, 8), -17]]
  const still = (track: Key[]): Actor['track'] => t => ({ ...poseAt(track, t), face: 1, moving: false, s: 0.86 })
  return {
    place: 'forest',
    cam: [[0, 240, 135], [8, 240, 135], [9.6, 300, 160, { s: 1.35 }], [12, 300, 160, { s: 1.35 }], [13.4, 240, 135]],
    back: t => [60, 210, 330, 480, 560].map((x, i) => ({
      x: ((((x - way(t)) % 600) + 600) % 600) - 60,
      y: G - 4,
      s: 0.8 + (i % 2) * 0.25,
      art: [line('M0 0V-70', '#a87a52', 11), fill('M-34 -48Q-44 -82 -18 -92Q-14 -128 6 -124Q32 -124 28 -92Q46 -78 34 -50Q0 -34 -34 -48Z', '#6cc79a')],
    })),
    mid: t => [
      { art: [line(Array.from({ length: 26 }, (_, i) => `M${i * 20 - (way(t) % 20)} ${G + 8}v8`).join(''), BARK, 5), line(`M0 ${G + 8}H480`, '#7d778f', 3)] },
      {
        x: 418, y: G + 6 + shake(t, 0), art: [
          fill(box(-28, -34, 60, 26, 8), '#ff8fb1'),
          fill(box(-28, -60, 26, 34, 6), '#5dbbea'),
          fill(box(-22, -54, 14, 14, 3), '#fff6cf'),
          fill('M14 -34L10 -54H28L24 -34Z', '#b38cff'),
          fill('M32 -12L44 -2H28Z', '#ffcf70'),
          ...[-16, 2, 20].map(x => both(oval(x, -4, 7), '#3d3a4f', '#fff')),
        ],
      },
      ...(t > 3.6
        ? [0, 1, 2, 3].map((i) => {
            const k = (t * 0.6 + i / 4) % 1
            return { x: 437 - k * 120, y: G - 56 - k * 44, s: 0.5 + k, o: 0.8 * (1 - k), art: [fill(oval(0, 0, 12), '#fff')] }
          })
        : []),
    ],
    piece: (i, n) => {
      const w = width(n)
      return { x: wagonX(i, n), y: G + 6, art: [both(box(-w / 2 + 2, -26, w - 4, 20, 5), candyColor(i + 1), '#fff'), both(`${oval(-w / 4, -4, 5)}${oval(w / 4, -4, 5)}`, '#3d3a4f', '#fff', 1.5)] }
    },
    move: (i, n, t) => ({ y: G + 6 + shake(t, i + 1) }),
    front: t => t > 12 && t < 16
      ? [0, 1, 2, 3, 4, 5].map(i => ({ x: 380 - (t - 12) * 70 - i * 46, y: 70 + Math.sin(t * 4 + i) * 22 + i * 6, r: t * 160 + i * 50, s: 0.4, o: between(t, 12, 16), art: leafArt('#8fdc7c') }))
      : [],
    cast: [
      { who: 'ant', happy: 2, track: still(ride(0)), says: [[8.2, 10, '❓']] },
      { who: 'snail', happy: 2, track: still(ride(2)) },
      { who: 'frog', happy: 13, track: still(ride(4)), says: [[10, 11.8, '😳'], [12, 15.6, '📣']] },
      { who: 'ladybug', happy: 2, track: t => ({ ...poseAt(ride(6), t), face: 1, moving: false, s: 0.86 }) },
    ],
  }
}

function berries(): Scene {
  const at = (i: number, n: number) => {
    const a = i * 2.4
    const r = 18 + (i * 42) / n
    return { x: 322 + Math.cos(a) * r * 1.15, y: G - 70 + Math.sin(a) * r * 0.8 }
  }
  const shaking = (t: number) => (t > 0.8 && t < 5 ? Math.sin(t * 22) * 2.4 : 0)
  return {
    place: 'meadow',
    cam: [[0, 240, 135], [7, 240, 135], [9, 240, 160, { s: 1.25 }], [16, 250, 160, { s: 1.3 }]],
    mid: t => [{ x: 322, y: G + 6, r: shaking(t), art: [fill('M-92 0Q-112 -56 -72 -82Q-66 -130 -12 -126Q44 -144 66 -98Q108 -78 90 0Z', '#5fbf86'), fill('M-60 -40q14 -16 28 0q-14 14 -28 0M20 -104q14 -12 26 2q-14 12 -26 -2M34 -30q14 -14 28 0q-14 14 -28 0', '#4bae75')] }],
    piece: (i, n) => ({ ...at(i, n), art: [both(oval(0, 0, 9), '#8e6bd8', '#fff', 1.5), fill('M-4 -9l4 4l4 -4l-1 -4h-6Z', '#4f9d74'), fill(oval(-3, -2, 2), '#fff', 0.7)] }),
    move: (i, n, t) => {
      const from = at(i, n)
      // the last berry misses the basket
      const lost = i === n - 1
      const to = lost ? { x: 420, y: G - 12 } : { x: 138 + (i % 4) * 12 - (i > 3 ? 4 : 0), y: G - 38 - (i % 2) * 5 - (i > 3 ? 7 : 0) }
      const start = lost ? 6 : 1.4 + i * 0.5
      const k = Math.min(1, Math.max(0, (t - start) / 1.1))
      return { x: from.x + (to.x - from.x) * k + (lost ? 0 : shaking(t) * (k ? 0 : 1)), y: from.y + (to.y - from.y) * k * k - Math.sin(k * Math.PI) * 34, r: k * 360, o: lost ? 1 - ramp(t, 7.4, 7.8) : 1 }
    },
    front: () => [{ x: 154, y: G + 4, art: [both('M-32 -38H32L26 0Q0 6 -26 0Z', WOOD, BARK, 3), line('M-30 -26H30M-28 -13H28', BARK, 2, 0.6), line('M-30 -38Q0 -84 30 -38', BARK, 4)] }],
    cast: [
      { who: 'ant', happy: 13, track: [[0, 84], [9, 84], [10, 84, 0, { hop: 8 }], [16, 84]], says: [[8.4, 11.8, '🤔'], [13, 17, '😂']] },
      { who: 'snail', happy: 5, track: [[0, 226, 22, { face: -1 }], [16, 226, 22, { face: -1 }]], says: [[4.6, 7.4, '👍'], [13.2, 17, '😂']] },
      { who: 'ladybug', happy: 1, track: t => ({ x: 322 + Math.sin(t * 9) * (t < 5 ? 10 : 2), y: -136 + Math.sin(t * 5) * 4, face: -1 }) },
      { who: 'frog', happy: 12.6, track: [[0, 438, 6, { face: -1 }], [7, 438, 6, { face: -1 }], [7.8, 430, 6, { hop: 26, face: -1 }], [12, 430, 6, { face: -1 }], [13, 380, 16, { hop: 20, face: -1 }], [16, 380, 16, { face: -1 }]], says: [[7.8, 10.4, '😋'], [10.6, 13, '😳'], [13.2, 17, '💜']] },
    ],
  }
}

function planes(): Scene {
  const at = (i: number, n: number) => ({ x: pieceX(i, n, 150, 420), y: G + 14 + (i % 2) * 26 })
  return {
    place: 'meadow',
    cam: [[0, 240, 135], [12, 240, 135], [14, 170, 150, { s: 1.5 }], [16, 170, 150, { s: 1.5 }]],
    back: t => [{ art: CLOUD, x: 130 + t * 3, y: 50, s: 0.8 }, { art: CLOUD, x: 340 + t * 3, y: 36, s: 0.7 }],
    piece: (i, n) => ({ ...at(i, n), r: -8, art: [both('M-17 -7L18 0L-17 8L-9 0Z', candyColor(i), '#fff', 1.6), line('M-9 0H18', '#fff', 1.6)] }),
    move: (i, n, t) => {
      const start = 0.6 + (i * 6) / n
      const u = Math.max(0, t - start)
      const from = at(i, n)
      // the first one comes back with the answer
      if (i === 0 && t > 11) {
        const k = ramp(t, 11, 13.4)
        return { x: 500 - 344 * k, y: 30 + (G - 84) * k + Math.sin(k * 9) * 10, r: 180 - 18 * Math.cos(k * 9), s: 1.3 }
      }
      const side = i % 3 === 1 ? -1 : 1
      const fly = u * u * 26
      return { x: from.x + side * fly, y: from.y - Math.min(u, 2.4) * 78 - Math.sin(u * 3) * 10, r: side > 0 ? -22 + Math.sin(u * 3) * 14 : 202 + Math.sin(u * 3) * 14, o: 1 - ramp(u, 3.6, 4.2) }
    },
    cast: [
      { who: 'ant', happy: 13.4, track: [[0, 112], [6, 112, 0, { hop: 8, hops: 6 }], [13.6, 112], [16, 112, 0, { hop: 16, hops: 4 }]], says: [[8.6, 11.6, '❓'], [13.6, 17, '💌']] },
      { who: 'snail', happy: 13.6, track: [[0, 58], [13.8, 58], [16, 58, 0, { hop: 8, hops: 4 }]], says: [[9, 11.6, '😟']] },
      { who: 'ladybug', happy: 13.6, track: t => ({ x: 66 + Math.sin(t * 1.4) * 8, y: -82 + Math.sin(t * 4) * 5 }) },
      { who: 'frog', happy: 13.6, track: [[0, 190, -2, { face: 1 }], [13.6, 190, -2, { face: 1 }], [13.8, 190, -2, { face: -1 }], [16, 190, -2, { hop: 18, hops: 3, face: -1 }]] },
    ],
  }
}

function flags(): Scene {
  const rope = (x: number) => 62 + 18 * Math.sin(((x - 130) / 220) * Math.PI)
  return {
    place: 'meadow',
    cam: [[0, 240, 135], [3.6, 240, 135], [5, 240, 140, { s: 1.5 }], [8, 240, 140, { s: 1.5 }], [9, 240, 150, { s: 1.15 }], [12, 240, 135], [16, 240, 135]],
    mid: () => [{
      art: [
        fill(box(138, 64, 204, 128, 6), '#7f6bc9', 0.35),
        fill('M130 58Q172 70 160 192H130Z', '#ff8fb1'),
        fill('M350 58Q308 70 320 192H350Z', '#ff8fb1'),
        line('M138 72Q150 130 142 188M342 72Q330 130 338 188', '#e26b92', 3, 0.7),
        line(`M128 ${G + 10}V50M352 ${G + 10}V50`, BARK, 7),
        both(box(116, G - 20, 248, 32, 5), WOOD, BARK, 3),
        line(`M178 ${G - 18}v28M240 ${G - 18}v28M302 ${G - 18}v28`, BARK, 2, 0.6),
        line('M128 62Q240 98 352 62', '#7d778f', 2.5),
      ],
    }],
    piece: (i, n) => {
      const x = pieceX(i, n, 134, 346)
      const w = Math.min(12, 92 / n)
      return { x, y: rope(x) - 1, art: [both(`M${-w} 0H${w}L0 24Z`, candyColor(i), '#fff', 1.5)] }
    },
    move: (i, _n, t) => ({ r: Math.sin(t * 3 + i * 0.8) * 10 }),
    front: t => t > 12.6 ? rising(t, ['♪', '♫', '♪', '♫'], 240, G - 70) : [],
    cast: [
      { who: 'frog', happy: 12.6, track: [[0, 330, -20], [4, 330, -20], [5, 240, -20, { face: 1 }], [5.6, 240, -20, { r: 3 }], [6, 240, -20, { r: -3 }], [6.4, 240, -20, { r: 3 }], [6.8, 240, -20, { r: -3 }], [7.2, 240, -20, { r: 3 }], [7.6, 240, -20], [12.4, 240, -20], [16, 240, -20, { hop: 8, hops: 5 }]], says: [[5.2, 8.6, '💓']] },
      { who: 'ant', happy: 12, track: [[0, 70, 26], [12.6, 70, 26], [16, 70, 26, { hop: 12, hops: 5 }]], says: [[13, 17, '👏']] },
      { who: 'snail', happy: 12, track: [[0, 420, 26, { face: -1 }], [16, 420, 26, { face: -1 }]], says: [[13.4, 17, '👏']] },
      { who: 'ladybug', happy: 8, track: [[0, 110, -60], [7.6, 110, -60], [9, 176, -70], [12, 176, -70], [13, 110, -80], [16, 110, -90]], says: [[8.8, 11.8, '💛']] },
    ],
  }
}

function lanterns(): Scene {
  const ropeY = (x: number) => 50 + 24 * Math.sin(((x - 40) / 400) * Math.PI)
  const burst = (t: number, at: number, x: number, y: number, c: string): Item[] => {
    const k = (t - at) / 1.6
    if (k < 0 || k > 1) return []
    const rays = Array.from({ length: 12 }, (_, i) => {
      const a = (i * Math.PI) / 6
      const r = 46 * (1 - (1 - k) ** 2)
      return `M${Math.cos(a) * r * 0.6} ${Math.sin(a) * r * 0.6}L${Math.cos(a) * r} ${Math.sin(a) * r}`
    }).join('')
    return [{ x, y, o: 1 - k, art: [line(rays, c, 4)] }]
  }
  return {
    place: 'meadow',
    noSun: true,
    night: (_t, m) => 0.62 - 0.3 * (m.built / m.n),
    cam: [[0, 240, 135], [12, 240, 135], [16, 240, 150, { s: 1.12 }]],
    back: () => (['ant', 'snail', 'ladybug', 'frog'] as const).map((who, i) => ({ house: who, x: 74 + i * 111, y: G - 6, s: 0.62 })),
    mid: () => [{ art: [line(`M40 50Q240 98 440 50M40 ${G}V44M440 ${G}V44`, '#8f5a34', 4)] }],
    piece: (i, n) => {
      const x = pieceX(i, n, 40, 440)
      return { x, y: ropeY(x), art: [both(box(-12, 5, 24, 30, 10), candyColor(i), '#fff', 2.5), fill(oval(0, 20, 40), 'glow'), fill(oval(0, 20, 5, 8), '#fff6cf')] }
    },
    move: (i, _n, t) => ({ r: Math.sin(t * 1.6 + i) * 7 }),
    front: t => [
      ...[0, 1, 2, 3].map(i => ({ x: -40 - i * 30 + ramp(t, 3.4, 8) * 152, y: G + 48 - Math.abs(Math.sin(t * 6 + i)) * 4, s: i ? 0.5 : 0.95, art: DUCK })),
      ...[0, 1, 2, 3, 4].map(i => ({ x: 500 - ramp(t, 4, 8) * (90 + i * 74) + Math.sin(t * 1.4 + i) * 12, y: 124 + Math.sin(t * 2 + i * 2) * 14, art: [fill(oval(0, 0, 18), 'glow'), fill(oval(0, 0, 5, 4), '#ffe96b')] })),
      ...burst(t, 9, 120, 60, '#ff8fb1'), ...burst(t, 10, 350, 50, '#ffe08a'), ...burst(t, 11.2, 230, 66, '#8fdc7c'),
      ...burst(t, 12.6, 90, 70, '#b38cff'), ...burst(t, 13.4, 390, 64, '#5dbbea'), ...burst(t, 14.2, 240, 50, '#ffa85c'),
    ],
    cast: [
      { who: 'frog', happy: 0.5, track: [[0, 330, 12, { face: -1 }], [8, 330, 12, { face: -1 }], [12, 330, 12, { hop: 12, hops: 6, face: -1 }], [16, 330, 12, { face: -1 }]], says: [[8, 16, '🎵']] },
      { who: 'snail', happy: 0.5, track: [[0, 120, 26], [8, 120, 26], [9.6, 430, 26], [11.4, 60, 26], [13, 130, 26], [16, 130, 26]] },
      { who: 'ladybug', happy: 0.5, track: t => ({ x: 240 + Math.cos(t * 1.3) * 70, y: -78 + Math.sin(t * 1.3) * 22, face: Math.sin(t * 1.3) > 0 ? -1 : 1 }) },
      { who: 'ant', happy: 0.5, track: [[0, 220, 14], [1.6, 220, 14, { hop: 18, hops: 2 }], [12, 220, 14], [16, 220, 14]], says: [[12.4, 17, '💛']] },
    ],
  }
}

export const SCENES = {
  sun, stones, leaves, house, bridge, fireflies, steps, umbrella, kite, balloons, rainbow, cake,
  notes, boat, xylophone, train, berries, planes, flags, lanterns,
} satisfies Record<string, () => Scene>
export type SceneName = keyof typeof SCENES
