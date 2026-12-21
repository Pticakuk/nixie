import type { Finale, Obstacle, Room } from './run'
import type { Item, Shape, Track } from './stage'
import { ABOVE, BLUE_LANTERN, GOLD, INK, SAND, camel, ding, dunes, heap, on, pair, perch, rolling } from './desert-kit'
import { WHALE } from './desert-canyon'
import { JERBOA, crest, hill, leaf, slideX, wave, waveX } from './desert-dawn'
import { OSTRICH } from './desert-heat'
import { ARMADILLO, BALL, FATHER, LLAMA, ROWS, SNAKE_FACE } from './desert-morning'
import { KITTEN } from './desert-pyramid'
import { SPHINX } from './desert-town'
import { mix, pulse } from './forest-kit/draw'
import { FOLLOW, SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/** Desert, lesson 8 (docs/worlds/desert.md): night, starry dunes. The finale: the ladybug flies higher than the storm */
const G = STAGE.ground
const END = WAIT + SLOT
const REST = FOLLOW + SLOT
const SKY = '#bfe3ff'
const PINK = '#ffd3d8'
/** Sand under the moon */
const NIGHT = { light: '#8c9be0', main: '#7180cb', edge: '#4d5aa6', dark: '#3e4a91' }
const star = (r: number) => `M${Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5
  const k = i % 2 ? r * 0.52 : r
  return `${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`
}).join('L')}Z`
const STAR = (r = 14, look = true): Shape[] => [fill(oval(0, 0, r * 2), 'glow'), { ...both(star(r), '#ffe28a', '#fff3c4', 3) }, ...(look ? [fill(`${oval(-r * 0.24, -r * 0.04, 1.5, 2)}${oval(r * 0.24, -r * 0.04, 1.5, 2)}`, INK), line(`M${-r * 0.16} ${r * 0.22}q${r * 0.16} ${r * 0.16} ${r * 0.32} 0`, INK, 1.5)] : [])]
const dust = (x: number, y: number, t: number, from: number, n = 9): Item[] => {
  const k = (t - from) / 0.7
  return k <= 0 || k >= 1 ? [] : Array.from({ length: n }, (_, i) => ({ x: x + (i - (n - 1) / 2) * 12 * (0.4 + k), y: y - Math.sin(k * Math.PI) * (14 + (i * 7) % 18) + k * 8, o: 1 - k * 0.8, art: [fill(oval(0, 0, 2 + (i % 3)), i % 2 ? NIGHT.light : '#dfe5ff')] }))
}
/** Streaks of wind from the right to the left; `o` — how strong */
const wind = (w: number, o: number, gap?: (x: number, y: number) => boolean): Item[] => o < 0.03
  ? []
  : Array.from({ length: 9 }, (_, i) => {
      const x = 390 - ((w * 260 + i * 97) % 440)
      const y = G - 12 - ((i * 41) % 118)
      return { x, y, o: gap?.(x, y) ? 0 : o * Math.min(1, (390 - x) / 60, (x + 50) / 60), art: [line(i % 3 ? 'M0 0h-34' : 'M0 0q-10 -7 -22 0t-20 0', '#cfd8ff', i % 2 ? 2.4 : 3.4)] }
    })

/* ---------- The scarf for three ---------- */

interface Spot { x: number, y: number, face?: 1 | -1 }
const cloth = (d: string): Shape[] => [line(d, '#d9638a', 7), line(d, '#ff8fb1', 5), line(d, '#fff3c4', 1.5)]
const knot = (p: Spot) => both(oval(p.x, p.y, 4.6, 3.6), '#ff8fb1', '#d9638a', 1.4)
/** From `a` to `b`, soft even when it is pulled: never a straight stick */
const ribbon = (a: Spot, b: Spot, w: number, sag: number) => {
  const m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }
  const k = Math.sin(w * 9) * 5
  return `Q${(a.x + m.x) / 2 + k} ${(a.y + m.y) / 2 + sag - k} ${m.x} ${m.y + sag * 0.6}Q${(b.x + m.x) / 2 - k} ${(b.y + m.y) / 2 + sag * 0.4 + k} ${b.x} ${b.y}`
}
const antNeck = (a: Spot): Spot => ({ x: a.x + 8 * (a.face ?? 1), y: G + a.y - 22 })
/** From the ant over the ladybug's neck to the snail, and a loose end with a fringe */
export const scarf = (a: Spot, c: Spot | undefined, s: Spot, w: number, blow = 0.4): Item[] => {
  const neck = antNeck(a)
  const end = { x: s.x + 3, y: G + s.y - 8 }
  const sway = Math.sin(w * 6) * (2 + blow * 3)
  const via = c && { x: c.x + 4, y: G + c.y - 7 }
  const from = via ?? neck
  const d = `M${neck.x} ${neck.y}${via ? ribbon(neck, via, w * 0.3, 7 - blow * 12) : ''}${via ? `Q${from.x - 16} ${(from.y + end.y) / 2} ${end.x} ${end.y}` : ribbon(neck, end, w * 0.3, 9)}`
  return [{ art: [...cloth(`M${end.x} ${end.y}q-6 ${4 - blow * 4} ${-12 - blow * 6} ${5 - blow * 8 + sway}`), ...cloth(d), knot(neck), knot(end)] }]
}
const trio = (hero: Track, snail: Track, t: number) => {
  const s = poseAt(snail, t)
  return [poseAt(hero, t), poseAt(perch(snail), t), s] as const
}

/* ---------- 1. The starry slide ---------- */

const DRY = leaf('#b9925c', '#7d5c3a')
const pulled: Track = (t) => {
  if (t < 0.45) return { x: WAIT, y: 0, moving: false }
  if (t < 1.1) return on(hill, mix(WAIT, 116, ramp(t, 0.45, 1.1)), 0.7)
  if (t < 1.35) return poseAt([[1.1, 116, hill(116), { r: -38 }], [1.35, 180, -90, { hop: 34 }]], t)
  if (t < 2.3) return { x: slideX(t) + 22 * (1 - ramp(t, 2, 2.3)), y: hill(slideX(t) + 16) - 8, r: on(hill, slideX(t) + 8).r, moving: false }
  return poseAt([[2.3, 306, -8], [2.9, END]], t)
}
const puller: Track = (t) => {
  if (t < 0.35) return poseAt([[0, FOLLOW], [0.35, 72]], t)
  if (t < 1.1) return on(hill, mix(72, 160, ramp(t, 0.35, 1.1)), 0.8)
  if (t < 2.3) return { x: slideX(t) - 20 * ramp(t, 1.1, 1.35), y: hill(slideX(t) - 12) - 6, r: on(hill, slideX(t) - 4).r, moving: true }
  return poseAt([[2.3, 286, -6], [2.9, REST]], t)
}

/* ---------- 2. Falling stars ---------- */

const FALLEN = [96, 144, 192, 240]
const hops: Track = [[0, WAIT], [0.3, 70], ...FALLEN.map((x, i): [number, number, number, { hop: number }] => [0.5 + i * 0.24, x, -18, { hop: 18 }]), [1.4, 240, -15], [1.85, 296, -92, { hop: 6 }], [2.35, 336, 0], [2.95, END]]
const hops2: Track = [[0, FOLLOW], [0.55, 66], ...FALLEN.map((x, i): [number, number, number, { hop: number }] => [0.78 + i * 0.24, x - (i === 3 ? 20 : 0), -18, { hop: 16 }]), [1.65, 222, -18], [2.1, 252, -64, { hop: 6 }], [2.6, REST - 2, 0], [2.95, REST]]

/* ---------- 3. The postman ---------- */

const post: Track = [[0, 176], [1.05, 176], [1.2, 182], [2.25, 292], [2.6, 306], [2.95, 306]]
const circus: Track = [[0, WAIT], [0.45, 124], [0.95, 128], [1.25, 182, -35, { hop: 24 }], [2.2, 288, -35], [2.5, 338, 0, { hop: 16 }], [2.95, END]]
const LETTER: Shape[] = [both(box(-11, -8, 22, 16, 2), '#fffaf0', '#c9b8a0', 1.8), line('M-10 -6L0 2L10 -6', '#c9b8a0', 1.8), fill(oval(0, 2, 3), '#5db4f0')]
const SATCHEL: Shape[] = [line('M-18 -14Q0 -34 16 -8', '#7a4d35', 3.4), both(box(-15, -10, 30, 22, 5), '#c9794a', '#7a4d35', 2.2), fill(oval(-7, 3, 3), '#f2a35c'), fill(oval(0, 3, 3), '#5dbbea'), fill(oval(7, 3, 3), '#ef6f7a'), line('M-15 -3H15', '#7a4d35', 2)]

/* ---------- 4. Under one blanket ---------- */

const SLEEPERS = [128, 170, 212, 254]
const below: Track = [[0, WAIT], [0.35, 84], [0.5, 100], [0.51, 100, 0, { o: 0 }], [1.8, 284, 0, { o: 0 }], [1.81, 284], [2.95, END]]
const below2: Track = [[0, FOLLOW], [0.6, 72], [0.78, 96], [0.79, 96, 0, { o: 0 }], [2.15, 284, 0, { o: 0 }], [2.16, 284], [2.95, REST]]
const bump = (x: number, at: number, h: number, wide: number) => h * Math.exp(-(((x - at) / wide) ** 2))

/* ---------- 5. The wave again ---------- */

/** The three on one skateboard: the ant on the shell, the ladybug in front of it */
const surf: Track = (t) => {
  if (t < 0.65) return poseAt([[0, WAIT], [0.15, WAIT], [0.5, WAIT, ABOVE, { hop: 26 }]], t)
  if (t < 2.4) {
    const p = crest(t)
    const a = (p.r * Math.PI) / 180
    return { x: p.x - 4 - Math.sin(a) * ABOVE, y: p.y + Math.cos(a) * ABOVE, r: p.r, moving: false }
  }
  return poseAt([[2.4, waveX(2.4) + 4, crest(2.4).y + ABOVE], [2.7, 334, 0, { hop: 12 }], [2.95, END]], t)
}
const board: Track = (t) => {
  if (t < 0.65) return poseAt([[0, FOLLOW], [0.5, 40]], t)
  return t < 2.5 ? crest(t) : poseAt([[2.5, waveX(2.5) + 8], [2.95, REST]], t)
}
/** For a moment there is air under her, and she does not even notice */
const floats: Track = (t) => {
  const seat = poseAt(perch(board), t)
  const k = ramp(t, 0.2, 0.5) * (1 - ramp(t, 2.55, 2.8))
  const up = pulse(t, 1.2, 2.15)
  return { x: seat.x + k * 26 + up * 16, y: seat.y + k * 14 - up * 20, r: seat.r, face: 1, moving: false }
}

/* ---------- 6. The llama ---------- */

const wrapped: Track = [[0, WAIT], [0.5, 98], [0.75, 104], [1.75, 228], [2.5, 232], [2.95, END]]
const wrapped2: Track = [[0, FOLLOW], [0.55, 44], [0.8, 52], [1.85, 178], [2.5, 182], [2.95, REST]]
const llamaX = (t: number) => 178 + 122 * ramp(t, 0.75, 1.75)

/* ---------- 7. The rope of friends ---------- */

const GUSTS = [[0.85, 1.25], [1.8, 2.2]] as const
const pulledBack: Track = [[0, WAIT], [0.8, 138], [0.95, 136, 0, { r: -12, face: 1 }], [1.2, 132, 0, { r: -12, face: 1 }], [1.35, 136, 0, { face: 1 }], [1.75, 236], [1.9, 234, 0, { r: -14, face: 1 }], [2.15, 229, 0, { r: -14, face: 1 }], [2.3, 236, 0, { face: 1 }], [2.95, END]]
/** The wind pushes him back, but he still looks forward */
const rope: Track = t => ({ ...poseAt(pulledBack, t), face: 1 })
const rope2: Track = [[0, FOLLOW], [0.8, 80], [1.35, 80], [1.75, 178], [2.3, 178], [2.95, REST]]
const gust = (t: number) => GUSTS.reduce((sum, [a, b]) => sum + pulse(t, a - 0.1, b + 0.1), 0)

/* ---------- 8. The wall of sand ---------- */

const behind: Track = [[0, WAIT], [0.5, 94], [1.8, 96], [2.95, END]]
const behind2: Track = [[0, FOLLOW], [0.6, 42], [1.95, 44], [2.95, REST]]
const OLD = (k: number): Shape[] => [
  ...(k > 0.02 ? [line(`M-52 -14L${-52 - 22 * k} ${-20 - 12 * k}`, '#9fb7a8', 17), both(oval(-56 - 24 * k, -24 - 14 * k, 17, 14), '#9fb7a8', '#5d7a78', 2.2), line(`M${-70 - 24 * k} ${-28 - 14 * k}q4 4 8 0M${-57 - 24 * k} ${-28 - 14 * k}q4 4 8 0`, INK, 2.2), line(`M${-68 - 24 * k} ${-17 - 14 * k}q5 4 10 0`, INK, 2), line(`M${-73 - 24 * k} ${-36 - 14 * k}l9 -4M${-56 - 24 * k} ${-40 - 14 * k}l9 3`, '#eef3ff', 4)] : []),
  both('M-66 3Q-70 -40 -34 -62Q0 -80 36 -62Q72 -40 66 3Z', '#6c7aa8', '#3e4a7f', 3), ...(k > 0.02 ? [] : [line('M-40 -40q10 -8 22 -4', '#8f9ccb', 5, 0.8)]),
  { ...line('M-30 -62L-18 -36L18 -36L30 -62M-18 -36L-30 0M18 -36L30 0M-62 -22L-24 -18M62 -22L24 -18', '#3e4a7f', 3), o: 0.35 + k * 0.6 }, fill(`${oval(-30, -66, 10, 4)}${oval(14, -71, 14, 4)}`, '#7fb08a', 0.8),
]
/** The whirl of sand; its foot is at 0,0 and `k` is its strength */
const storm = (t: number, k: number, lantern = true): Item[] => {
  const rings = 9
  const at = (i: number) => ({ x: Math.sin(t * 3 + i * 0.7) * (2 + i), y: -i * 21 * (0.5 + k * 0.5), r: (13 + i * 9.5) * (0.35 + k * 0.65) })
  const side = (d: 1 | -1) => Array.from({ length: rings }, (_, i) => at(d > 0 ? i : rings - 1 - i)).map((p, i) => ({ x: p.x + d * p.r, y: p.y, i }))
  const outline = [...side(-1).reverse().map(p => p), ...side(1).reverse()]
  return [
    { o: k, art: [fill(`M${outline.map(p => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L')}Z`, '#9c8fc9', 0.55)] },
    ...(lantern ? [{ x: Math.sin(t * 3 + 3) * 14, y: -98 + Math.sin(t * 2) * 8, s: 0.52, r: Math.sin(t * 4) * 16, o: k, art: BLUE_LANTERN() }] : []),
    ...Array.from({ length: rings }, (_, i): Item => {
      const p = at(i)
      const a = t * (9 - i * 0.4) + i * 2
      return { x: p.x, y: p.y, o: k, art: [line(`M${-p.r} 0A${p.r} ${p.r * 0.26} 0 0 0 ${p.r} 0`, i % 2 ? '#e3d4f2' : '#c7b4e0', 5, 0.75), fill(oval(Math.cos(a) * p.r, Math.abs(Math.sin(a)) * p.r * 0.26, 3), SAND.light)] }
    }),
  ]
}
const NET: Shape[] = [line('M-28 -8L-36 -16M28 -8L36 -16', '#c9b8a0', 2), both('M-28 -8Q0 2 28 -8Q20 18 0 19Q-20 18 -28 -8Z', '#ffd76b', '#b9822f', 2), line('M-18 -5L-6 18M-6 -3L10 17M18 -5L6 18M6 -3L-10 17', '#b9822f', 1.6)]
const WOOL: Shape[] = [fill(oval(0, 0, 10), '#ff9fbd'), line('M-8 -4Q0 -10 8 -3M-9 3Q0 -4 9 4', '#e26f95', 1.8)]
const things = (t: number, k: number): Item[] => [NET, WOOL, SNAKE_FACE.slice(5), LETTER].map((art, i) => {
  const a = t * 4.2 + i * 1.57
  return { x: Math.cos(a) * (44 + i * 10), y: -62 - i * 30 + Math.sin(a) * 9, r: t * 130 + i * 70, s: 0.85, o: k * (Math.sin(a) > 0 ? 1 : 0.45), art }
})

export const STARS = {
  slide: {
    seconds: 2.9,
    hero: pulled,
    still: [1.3, 2.35],
    wind: [1.4, 2.4],
    friend: pair(puller),
    back: (t, w) => {
      const x = slideX(t)
      const at = t < 1.35 ? { ...on(hill, 158), r: Math.sin(w * 1.3) * 3 } : { ...on(hill, x, 1), y: hill(x) }
      return [
        { art: heap(hill, 56, 312, NIGHT.light, '#dfe5ff') }, { art: [line(`M84 ${G - 6}q22 -8 44 0M176 ${G - 10}q26 -8 52 0M112 ${G - 28}q18 -7 34 0`, NIGHT.edge, 2.3, 0.5)] },
        // the sand shines behind them
        ...(t > 1.45 ? [176, 192, 208, 224, 240, 256, 272, 288].filter(v => v < x - 8).map((v, i) => ({ x: v, y: G + hill(v) + 3 - (i % 3) * 3, s: 0.35 + 0.2 * Math.abs(Math.sin(t * 8 + i)), r: i * 30, o: 1 - ramp(t, 2.5, 2.9) * 0.6, art: STAR(13, false) })) : []),
        { x: at.x, y: G + at.y, r: at.r, o: 1 - ramp(t, 2.55, 2.85), art: DRY },
      ]
    },
    front: t => [...shout('Тепер я тягну!', 110, 84, t, 0.35, SKY, 24), ...shout('Ї-ха…', 240, 84, t, 1.5, GOLD, 28), ...dust(300, G, t, 2.1, 11)],
  },
  stars: {
    seconds: 2.95,
    hero: hops,
    look: [[0, WAIT], [1.3, 240], [1.85, 290], [2.95, END]],
    friend: pair(hops2),
    back: (t, w) => {
      const drop = (w * 0.16) % 1
      const home = ramp(t, 2, 2.9)
      const press = (i: number) => 3 * (pulse(t, 0.48 + i * 0.24, 0.68 + i * 0.24) + pulse(t, 0.76 + i * 0.24, 0.96 + i * 0.24))
      const ride = t > 1.4 ? { x: mix(240, 274, ramp(t, 1.4, 1.95)), y: -8 - 70 * ramp(t, 1.4, 1.9) } : { x: 240, y: -6 + press(3) }
      return [
        ...(t === 0 && drop < 0.5 ? [{ x: 330 - drop * 100, y: 20 + drop * 340, r: drop * 300, s: 0.6, o: 1 - ramp(drop, 0.38, 0.5), art: STAR(12, false) }] : []),
        ...FALLEN.slice(0, 3).map((x, i) => ({ x, y: G - 6 + press(i), r: (i - 1) * 9 + Math.sin(w * 1.5 + i) * 3, s: 1 + Math.sin(w * 2 + i) * 0.03, art: STAR(17) })),
        { x: mix(ride.x, 250, home), y: mix(G + ride.y, 34, home), r: home * 360, s: 1.35 - home * 0.75, art: STAR(19) },
      ]
    },
    front: t => [...FALLEN.flatMap((x, i) => ding(x, G - 26, t, 0.5 + i * 0.24, '#fff3c4')), ...shout('Загадую… тс-с!', 150, 92, t, 0.75, PINK, 22), ...shout('Ого-о!', 286, 62, t, 1.55, GOLD, 30)],
  },
  postman: {
    seconds: 2.95,
    hero: circus,
    friend: pair([[0, FOLLOW], [0.55, 70], [1.2, 74], [2.4, 238], [2.95, REST]]),
    back: (t, w) => {
      const p = poseAt(post, t)
      const ball = t > 1.05 && t < 2.5
      const walk = t === 0 ? Math.abs(Math.sin(w * 3)) * 2 : 0
      const give = ramp(t, 0.35, 0.65)
      const away = ramp(t, 2.2, 2.95)
      return [
        ball ? { ...rolling(post, t), y: G - 17, r: (p.x / 17) * 57.3, art: BALL } : { x: p.x, y: G - walk, art: ARMADILLO(t > 0.3 ? 'happy' : 'calm') },
        ...(ball ? [] : [{ x: p.x + 8, y: G - 20 - walk, s: 0.9, art: SATCHEL }]),
        ...(t > 0.35 && t < 1.15 ? [0, 1, 2].map(i => ({ x: mix(p.x - 6, [134, 84, 70][i]!, give), y: mix(G - 24, G - [46, 34, 66][i]!, give) - 26 * pulse(t, 0.35, 0.65), r: -12 + i * 12 + give * 360, s: 0.8, o: 1 - ramp(t, 1, 1.15), art: LETTER })) : []),
        // one letter cannot wait
        ...(t > 1.3 ? [{ x: mix(200, 430, ramp(t, 1.3, 2.95)), y: 126 - 34 * Math.sin(t * 3) - away * 50, r: Math.sin(t * 5) * 18, s: 0.85, o: 1 - ramp(t, 2.6, 2.95), art: LETTER }] : []),
      ]
    },
    front: t => [...shout('Пошта!', 188, 112, t, 0.05, GOLD, 28), ...shout('Запрошення!', 116, 88, t, 0.65, SKY, 24), ...shout('Котимось!', 232, 96, t, 1.4, '#fff', 26), ...dust(306, G, t, 2.45, 7)],
  },
  blanket: {
    seconds: 2.95,
    hero: below,
    look: [[0, WAIT], [0.5, 100], [1.8, 284], [2.95, END]],
    friend: pair(below2),
    back: (t, w) => {
      const a = poseAt(below, t).x
      return SLEEPERS.map((x, i) => {
        const near = Math.exp(-(((x - a) / 26) ** 2)) * (t > 0.5 && t < 1.8 ? 1 : 0)
        return { x, y: G - 20 - near * 8 + Math.sin(w * 1.3 + i * 1.3) * 1.2, r: Math.sin(w * 0.9 + i) * 3 + near * 8, s: 1.05, art: JERBOA.slice(3) }
      })
    },
    front: (t, w) => {
      const a = poseAt(below, t).x
      const b = poseAt(below2, t).x
      const c = mix(286, 96, ramp(t, 0.9, 2.25))
      const lift = 22 * pulse(t, 0.3, 0.95)
      const n = 46
      const top = (x: number) => {
        const edge = Math.min(1, (x - 98) / 9, (292 - x) / 9)
        return edge * (27 + Math.sin(w * 1.3 + x * 0.03) * 1.5 + (t > 0.5 && t < 1.81 ? bump(x, a, 12, 18) : 0) + (t > 0.78 && t < 2.16 ? bump(x, b, 25, 17) : 0) + (t > 0.9 && t < 2.25 ? bump(x, c, 8, 11) : 0)) + lift * Math.max(0, 1 - (x - 98) / 34)
      }
      const xs = Array.from({ length: n + 1 }, (_, i) => 98 + (194 * i) / n)
      const d = xs.map(x => `${x.toFixed(1)} ${(G + 3 - top(x)).toFixed(1)}`)
      return [
        { art: [
          both(`M${d.join('L')}L292 ${G + 6}L${98 + lift * 0.6} ${G + 6 - lift * 0.6}Z`, '#e0798f', '#fff3c4', 3),
          ...[[130, '#ffd76b'], [172, '#8fd1f2'], [214, '#b59cf2'], [256, '#ffd76b']].map(([x, f]) => line(`M${x} ${(G - top(Number(x)) + 9).toFixed(1)}V${G + 2}`, String(f), 11, 0.9)),
        ] },
        ...(t > 2.2 ? [{ x: 84, y: G + 2, s: 0.55, o: ramp(t, 2.2, 2.3), r: Math.sin(t * 12) * 5, art: JERBOA }] : []),
        ...shout('Бр-р… Сюди!', 188, 108, t, 0.05, '#fff', 24), ...shout('Хі-хі!', 168, 112, t, 0.9, PINK, 22), ...shout('Хі-хі-хі!', 232, 104, t, 1.4, GOLD, 24), ...shout('Ой, не туди!', 110, 128, t, 2.15, SKY, 20),
      ]
    },
  },
  wave: {
    seconds: 2.95,
    hero: surf,
    still: [0.15, 2.45],
    wind: [1, 2.3],
    friend: [pair(board)[0]!, { who: 'ladybug', track: floats, onFoot: t => t < 1.25 || t > 2.1 }],
    back: (t, w) => {
      const k = (1 + Math.sin(w * 1.4) * 0.03 * (1 - ramp(t, 0, 0.5))) * (1 - ramp(t, 2.05, 2.5)) + 0.001
      return [
        { x: waveX(t) - 34, y: G, s: 1.2, o: 0.75, art: wave(k, NIGHT.main, NIGHT.edge) }, { x: waveX(t), y: G, art: wave(k, NIGHT.light, NIGHT.edge) },
        // the moon lies on the crest
        { x: waveX(t) + 22, y: G - 66 * k, o: ramp(k, 0.3, 0.7), art: [line('M-34 11Q-18 -1 2 -2M8 -1q9 2 13 8', '#fffbe0', 4, 0.9), line('M-28 25q12 -7 24 -8', '#fffbe0', 3, 0.55)] },
      ]
    },
    front: t => [...(t > 1.1 && t < 2.3
      ? Array.from({ length: 7 }, (_, i) => {
          const k = (t * 2.2 + i / 7) % 1
          return { x: waveX(t) + 66 - k * 30, y: G - 46 + k * 44, o: 1 - k, art: [fill(oval(0, 0, 3.5), '#dfe5ff')] }
        })
      : []), ...shout('Усі на борт!', 80, 100, t, 0.05, SKY, 24), ...shout('Ш-ш-шух!', 112, 112, t, 1.2, '#fff', 28), ...shout('Вона ж летіла!', 250, 60, t, 1.9, GOLD, 22), ...dust(300, G, t, 2.1, 12)],
  },
  llama: {
    seconds: 2.95,
    hero: wrapped,
    friend: pair(wrapped2),
    back: (t, w) => {
      const x = llamaX(t)
      const step = t > 0.75 && t < 1.75 ? t * 15 : 0
      return [...wind(w + t, 0.75 * (1 - ramp(t, 2.6, 2.95)), v => v < x - 10), { x, y: G, s: 1.08, r: t === 0 ? Math.sin(w * 3) * 1.2 : 0, art: LLAMA(0, step) }]
    },
    front: (t) => {
      const k = ramp(t, 1.85, 2.15)
      return [...(t > 1.85 && t < 2.15 ? [{ x: mix(llamaX(t) - 40, 214, k), y: mix(112, G - 24, k), r: k * 200, s: 1 - k * 0.3, art: WOOL }] : []), ...shout('Сховайтеся за мною!', 176, 62, t, 0.15, '#fff', 22), ...shout('Це вам на трьох!', 214, 64, t, 1.95, PINK, 24), ...ding(232, G - 34, t, 2.15)]
    },
    wear: (t) => {
      if (t < 2.15) return []
      const [a, c, s] = trio(wrapped, wrapped2, t)
      return scarf(a, c, s, t, 0.3)
    },
  },
  rope: {
    seconds: 2.95,
    hero: rope,
    friend: pair(rope2),
    back: (t, w) => {
      const x = poseAt(rope2, t).x - 22
      return [
        ...wind(w * 1.1 + t * 1.6, 0.45 + 0.5 * gust(t)),
        // their trail: the wind blows it away, the scarf draws it again
        ...Array.from({ length: 24 }, (_, i) => -30 + i * 14).filter(v => v < x).map((v, i) => ({ x: v, y: G + 12 + Math.sin(i * 1.1) * 3, o: Math.max(0, 1 - (x - v) / 150) * (1 - 0.8 * gust(t)), art: [line('M-6 0q6 -4 12 0', '#dfe5ff', 3)] })),
      ]
    },
    front: t => [...shout('Раз, два, три…', 100, 108, t, 0.15, '#fff', 22), ...shout('Тримаймося!', 120, 88, t, 0.85, PINK, 26), ...shout('Раз, два, три…', 196, 104, t, 1.35, '#fff', 22), ...shout('Є!', 296, 100, t, 2.35, GOLD, 32), ...GUSTS.flatMap(([a]) => dust(150, G, t, a, 8))],
    wear: (t, w) => scarf(...trio(rope, rope2, t), w + t, 0.45 + 0.55 * gust(t)),
  },
  wall: {
    seconds: 2.95,
    hero: behind,
    friend: pair(behind2),
    back: (t, w) => {
      const c = w * 0.8 + t
      const blink = t > 0 ? pulse(t, 1.55, 2.4) : Math.max(0, Math.sin(w * 1.2) - 0.75) * 3
      const far = 1 - ramp(t, 2.2, 2.9)
      return [
        ...[...storm(c, 1, false), ...things(c, 1)].map(i => ({ ...i, x: 326 + (i.x ?? 0) * 0.62, y: G - 8 + (i.y ?? 0) * 0.7, s: (i.s ?? 1) * 0.62, o: (i.o ?? 1) * 0.85 * far })),
        { x: 326, y: G - 78, s: 0.4, o: blink * far, art: BLUE_LANTERN() },
        ...wind(w + t * 1.4, 0.7 * far, (x, y) => x < 222 && y > G - 66), { x: 222, y: G, art: OLD(ramp(t, 0.95, 1.3)) },
      ]
    },
    front: t => [...shout('За камінь!', 96, 112, t, 0.1, '#fff', 24), ...shout('Він там, усередині…', 150, 72, t, 1.25, '#d8ffe6', 24), ...shout('Ходімо!', 250, 104, t, 2.05, GOLD, 28)],
    wear: (t, w) => scarf(...trio(behind, behind2, t), w + t, 0.6 - 0.4 * pulse(t, 0.4, 2)),
  },
} satisfies Record<string, Obstacle>

/* ---------- The finale: higher than the storm ---------- */

const SX = 338
const twirl = (t: number): Spot & { r: number, face: 1 | -1 } => {
  const a = -1.6 + (t - 1.9) * 5
  const wide = 12 + 30 * ramp(t, 1.9, 3.6)
  return { x: SX + Math.cos(a) * wide, y: mix(-44, -112, ramp(t, 1.9, 4)) + Math.sin(a) * 10, r: Math.sin(a * 0.7) * 28, face: Math.sin(a) > 0 ? -1 : 1 }
}
const LAND = { x: 236, at: 7.25 }
const caught: Track = (t) => {
  if (t < 1.9) return poseAt([[0, WAIT], [1.3, 244], [1.5, 248], [1.9, twirl(1.9).x, twirl(1.9).y, { hop: 24 }]], t)
  if (t < 6.2) return { ...twirl(t), moving: false }
  const p = twirl(6.2)
  return poseAt([[6.2, p.x, p.y, { r: p.r, face: -1 }], [LAND.at, LAND.x, 0, { hop: 26, face: 1 }], [11, LAND.x, 0, { face: 1 }]], t)
}
const anchor: Track = [[0, FOLLOW], [1.5, 186], [2.2, 206], [6.1, 206, 0, { face: 1 }], [7, 160, 0, { face: 1 }], [11, 160, 0, { face: 1 }]]
/** The loose end of the scarf, in the whirl */
const loose = (t: number): Spot => {
  const p = twirl(t)
  return { x: p.x - 44 + Math.sin(t * 8) * 5, y: p.y - 4 + Math.cos(t * 7) * 7 }
}
const flight: Track = (t) => {
  const seat = poseAt(perch(anchor), t)
  if (t < 4) return { ...seat, r: t > 2.9 ? Math.sin(t * 16) * 3 : seat.r }
  const reach = loose(Math.min(t, 6.2))
  if (t < 5.6) {
    const k = ramp(t, 4.5, 5.6)
    const rise = { x: 202 + Math.sin(t * 6) * 4, y: seat.y - 50 * ramp(t, 4, 4.6) + Math.sin(t * 9) * 3 }
    return { x: mix(rise.x, reach.x, k), y: mix(rise.y, reach.y + 8, k) - 46 * Math.sin(k * Math.PI), moving: true, face: 1 }
  }
  if (t < 6.2) return { x: reach.x - 14 * ramp(t, 5.7, 6.2), y: reach.y + 8 - 20 * ramp(t, 5.7, 6.2), moving: true, face: -1 }
  if (t < 8.4) return poseAt([[6.2, reach.x - 14, reach.y - 12, { face: -1 }], [7.2, 196, -118, { face: -1 }], [8.4, 206, -112, { face: 1 }]], t)
  const a = -Math.PI + (t - 8.4) * 2.7
  const k = ramp(t, 8.4, 9.2)
  return { x: mix(206, 250 + Math.cos(a) * 92, k), y: mix(-112, -128 - Math.sin(a) * 20, k), moving: true, face: Math.sin(a) < 0 ? 1 : -1 }
}
const LAMP_AT = { x: 296, y: -32 }
const lamp = (t: number): Spot & { r: number } => {
  const x = SX + Math.sin(t * 3 + 3) * 14
  const y = -98 + Math.sin(t * 2) * 8
  if (t < 6.2) return { x, y, r: Math.sin(t * 4) * 16 }
  const k = ramp(t, 6.2, LAND.at)
  return { x: mix(x, LAMP_AT.x, k), y: mix(y, LAMP_AT.y, k) - 30 * Math.sin(k * Math.PI), r: 14 * (1 - k) }
}
const hold: Track = t => (t < 7.9 ? { x: 0, y: 0 } : { x: 34 * ramp(t, 7.9, 8.4), y: 0 })
const finaleHero: Track = (t) => {
  const p = poseAt(caught, t)
  return { ...p, x: p.x + poseAt(hold, t).x * (t > 7.9 ? 0.6 : 0), moving: t > 7.9 && t < 8.35 ? true : p.moving }
}
/** Everybody whom they have met comes for the light */
const GUESTS: { x: number, y: number, s: number, from: number, flip?: boolean, art: (t: number) => Shape[] }[] = [
  { x: 104, y: -34, s: 0.46, from: -1, art: t => WHALE(t > 9 ? 'happy' : 'open', 0) },
  { x: 398, y: -32, s: 0.5, from: -1, art: t => SPHINX('kind', { blush: 0, paw: 0, tail: Math.sin(t * 4), shake: 0 }) },
  { x: 34, y: 2, s: 0.6, from: -120, art: () => OSTRICH(1, 0, 'happy') },
  { x: 446, y: 2, s: 0.5, from: 640, flip: true, art: (t) => {
    const c = camel(46, t < 10 ? t * 9 : 0, { small: true, eyes: 'happy', ears: [0.5, 0.5] })
    return [...c.far, ...c.near]
  } },
  { x: 368, y: 6, s: 0.48, from: 560, art: () => FATHER('happy', 0.9, ROWS, 1) },
  { x: 92, y: 8, s: 0.7, from: -60, art: t => KITTEN('happy', Math.sin(t * 5)) },
]
export const stormFinale: Finale = {
  hero: finaleHero,
  still: [1.9, 7.2],
  friend: [pair(anchor)[0]!, { who: 'ladybug', track: flight, onFoot: t => t < 4 }],
  back: (t) => {
    const k = 1 - ramp(t, 6.5, 7.5)
    const on = ramp(t, 8.5, 9.2)
    const p = lamp(t)
    const come = (i: number) => ramp(t, 8.9 + i * 0.12, 9.9 + i * 0.12)
    return [
      ...(on > 0 ? [{ x: LAMP_AT.x, y: G - 30, art: Array.from({ length: 12 }, (_, i) => fill(oval(0, 0, (340 - i * 26) * on, (200 - i * 15) * on), '#8fd0ff', 0.05)) }] : []),
      ...GUESTS.map((g, i): Item => ({ x: g.from === -1 ? g.x : mix(g.from, g.x, come(i)), y: G + g.y + (g.from === -1 ? 34 * (1 - come(i)) : -Math.abs(Math.sin(t * 7 + i)) * 5), s: g.s, flip: g.flip, o: g.from === -1 ? come(i) : 1, art: t > 8.8 ? g.art(t) : [] })).slice(0, 2),
      // the dunes hide the feet of the big ones
      ...(t > 8.8 ? [{ o: ramp(t, 8.8, 9.2), art: [fill(`M-10 ${G + 2}Q104 ${G - 66} 226 ${G + 2}ZM290 ${G + 2}Q398 ${G - 64} 500 ${G + 2}Z`, NIGHT.edge), line(`M-10 ${G + 2}Q104 ${G - 66} 226 ${G + 2}M290 ${G + 2}Q398 ${G - 64} 500 ${G + 2}`, NIGHT.light, 2.5, 0.7)] }] : []),
      ...GUESTS.slice(2).map((g, j): Item => ({ x: mix(g.from, g.x, come(j + 1)), y: G + g.y - Math.abs(Math.sin(t * 7 + j)) * 5, s: g.s, flip: g.flip, art: t > 8.8 ? g.art(t) : [] })),
      ...(k > 0.01 ? [...storm(t, k, false), ...things(t, k)].map(i => ({ ...i, x: SX + (i.x ?? 0), y: G + (i.y ?? 0) })) : []),
      { x: p.x, y: G + p.y, r: p.r, s: t < 6.2 ? 0.56 : mix(0.56, 0.95, ramp(t, 6.2, 7.25)), art: BLUE_LANTERN(t < 6.4 ? 1 : t < 8.5 ? 1 - ramp(t, 6.4, 7) : on) },
      ...wind(t * 1.4, 0.6 * k),
    ]
  },
  front: (t) => {
    const calm = ramp(t, 6.6, 8.6)
    return [
      // the storm falls down as warm sand
      ...(calm > 0 && calm < 1 ? Array.from({ length: 34 }, (_, i) => ({ x: SX - 130 + ((i * 47) % 260), y: 30 + calm * 190 * (0.6 + (i % 5) * 0.12) + ((i * 31) % 40), o: (1 - calm) * 1.6, art: [fill(oval(0, 0, 2.2 + (i % 3)), i % 2 ? SAND.light : GOLD)] })) : []),
      ...shout('Справжній!', 246, 96, t, 0.9, SKY, 28), ...shout('А-а-ай!', 340, 46, t, 2.1, '#fff', 28), ...shout('Не дістаю!', 190, 112, t, 2.95, SKY, 24), ...shout('Я… лечу!', 190, 74, t, 4.15, PINK, 32), ...shout('Тримаю!', 250, 46, t, 5.6, PINK, 28), ...shout('Тягну-у!', 150, 112, t, 6.2, SKY, 26),
      ...shout('Погас…', 262, 112, t, 7.45, '#fff', 22), ...ding(LAMP_AT.x - 18, G - 44, t, 8.45, '#fff'), ...shout('Світи!', 284, 92, t, 8.55, GOLD, 32), ...shout('Ура-а-а!', 240, 40, t, 9.7, GOLD, 34),
    ]
  },
  wear: (t) => {
    const a = poseAt(finaleHero, t)
    const s = poseAt(anchor, t)
    const c = poseAt(flight, t)
    if (t < 1.75) return scarf(a, c, s, t, 0.6)
    const neck = antNeck(a)
    if (t < 5.6) {
      const end = loose(t)
      const tip = { x: end.x, y: G + end.y }
      return [{ art: [...cloth(`M${neck.x} ${neck.y}${ribbon(neck, tip, t, 10)}`), knot(neck)] }]
    }
    if (t < 7.3) {
      // the three hold on to one another: through the sky and down to the ground
      const her = { x: c.x + 4, y: G + c.y - 4 }
      const his = { x: s.x + 8, y: G + s.y - 10 }
      return [{ art: [...cloth(`M${neck.x} ${neck.y}${ribbon(neck, her, t, 8)}${ribbon(her, his, t + 1, 10)}`), knot(neck), knot(his)] }]
    }
    return scarf(a, undefined, s, t, 0.25)
  },
}

/** Where stars stay for ever: [x, y, size] */
const HEAVEN = Array.from({ length: 46 }, (_, i): [number, number, number] => [((i * 137) % 900) - 210, ((i * 71) % 215) - 70, 1 + ((i * 5) % 4) * 0.55])
export const STARS_ROOM: Room = {
  wall: '#2b3a86', sky: ['#131844', '#2a3784', '#6468bd'], stripe: '', floor: NIGHT.main, board: '#aab6f2', pit: NIGHT.dark,
  far: (c, w): Item[] => [
    ...HEAVEN.map(([x, y, r], i) => ({ x, y, o: 0.6 + Math.sin(w * 1.3 + i * 1.7) * 0.35, art: [fill(i % 7 ? oval(0, 0, r) : star(r * 2.6), i % 5 ? '#fff6d6' : '#bfe3ff')] })),
    { x: 92 - c * 0.012, y: 62, r: -18, art: [fill(oval(0, 0, 58), 'glow', 0.7), fill('M8 -27A27 27 0 1 0 20 20A22 22 0 0 1 8 -27Z', '#fff3c4')] },
    // the dark wall of sand grows on the horizon
    { x: 560 - c * 0.13, y: G - 20, art: [fill('M-150 30Q-130 -30 -86 -44Q-70 -84 -20 -80Q20 -116 76 -92Q140 -104 170 -60Q260 -70 700 -60V30Z', '#4b4684', 0.75), line(`M-60 -30q30 ${-10 + Math.sin(w) * 4} 60 0t60 0M20 -62q26 -9 52 0`, '#7a72b4', 4, 0.5)] },
    ...dunes(c, '#3d4a9c', '#4c5ab0', '#5d6bc0'),
  ],
  decor: i => [
    { x: 24, y: G + 26, art: [line('M-26 0q9 -6 18 0t18 0t18 0', NIGHT.edge, 2.4, 0.7), line('M-12 9q8 -5 16 0t16 0', NIGHT.edge, 2.2, 0.5)] }, { x: 140 + (i % 3) * 40, y: G + 42, art: [line('M-26 0q9 -6 18 0t18 0t18 0', NIGHT.edge, 2.4, 0.7)] },
    { x: 260 - (i % 2) * 60, y: G + 24, art: [fill(`${oval(-8, -2, 2)}${oval(6, 3, 1.6)}${oval(20, -3, 1.4)}`, '#fff3c4', 0.85)] }, { x: 70 + (i % 2) * 170, y: G + 72, s: 1.2, art: [line('M-26 0q9 -6 18 0t18 0t18 0', NIGHT.edge, 2.4, 0.6)] },
  ],
}
