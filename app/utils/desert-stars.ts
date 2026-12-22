import type { Obstacle, Room } from './run'
import type { Item, Key, Shape, Track } from './stage'
import { FENNEC, GOLD, INK, JERBOA, ding, dunes, heap, on, rolling } from './desert-kit'
import { hill, leaf, slideX } from './desert-dawn'
import { ARMADILLO, BALL } from './desert-morning'
import { DOMES, NEAR_GRASS, NEAR_STONES, near } from './desert-tale/near'
import { RUG } from './desert-town'
import { mix, pulse } from './forest-kit/draw'
import { snail } from './forest-night'
import { FOLLOW, SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/** Desert, lesson 8 (docs/worlds/desert-tale.md): night, starry dunes */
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
const LETTER: Shape[] = [both(box(-11, -8, 22, 16, 2), '#fffaf0', '#c9b8a0', 1.8), line('M-10 -6L0 2L10 -6', '#c9b8a0', 1.8), line('M0 5Q-1 0 1 -3M1 -3q-6 -2 -7 3M1 -3q6 -2 7 3M1 -3q-3 -4 -6 -2M1 -3q3 -4 6 -2', '#3f9960', 1.6)]
const SATCHEL: Shape[] = [line('M-18 -14Q0 -34 16 -8', '#7a4d35', 3.4), both(box(-15, -10, 30, 22, 5), '#c9794a', '#7a4d35', 2.2), fill(oval(-7, 3, 3), '#f2a35c'), fill(oval(0, 3, 3), '#5dbbea'), fill(oval(7, 3, 3), '#ef6f7a'), line('M-15 -3H15', '#7a4d35', 2)]

/* ---------- 4. Under one blanket ---------- */

const SLEEPERS = [128, 170, 212, 254]
const below: Track = [[0, WAIT], [0.35, 84], [0.5, 100], [0.51, 100, 0, { o: 0 }], [1.8, 284, 0, { o: 0 }], [1.81, 284], [2.95, END]]
const below2: Track = [[0, FOLLOW], [0.6, 72], [0.78, 96], [0.79, 96, 0, { o: 0 }], [2.15, 284, 0, { o: 0 }], [2.16, 284], [2.95, REST]]
const bump = (x: number, at: number, h: number, wide: number) => h * Math.exp(-(((x - at) / wide) ** 2))

/* ---------- 5. The drum dune ---------- */

const drum = (x: number) => -52 * Math.max(0, Math.cos(((x - 192) / 214) * Math.PI)) ** 0.7
const DRUMS = [[112, 0.5], [152, 0.86], [196, 1.22], [240, 1.58]] as const
const drummer = (late: number, from: number, last: number): Track => [[0, from], [0.22 + late, 62 + (from - WAIT) * 0.4], ...DRUMS.map(([x, at]): Key => [at + late, x, drum(x), { hop: 24 }]), [2.05 + late, 312 + (last - END) * 0.5, 0, { hop: 30 }], [2.95, last]]

/* ---------- 6. The carpet is back ---------- */

const flying: Track = [[0, 128, -4], [0.8, 128, -4], [1.35, 162, -84], [2, 238, -92], [2.45, 276, -14], [2.95, 276, -8]]
const onRug = (dx: number, t: number) => ({ x: poseAt(flying, t).x + dx, y: poseAt(flying, t).y - 7, moving: false })
const NIGHT_TOWN: Shape[] = DOMES.map((shape, i) => ({ ...shape, f: shape.f && ['#4a5299', '#3d86ab', '', '#5a62a8'][i], stroke: shape.stroke && '#8b95d8' }))
/** Six little ones on their way through the dunes, far below */
const WALKERS: Shape[] = [fill(Array.from({ length: 6 }, (_, i) => `${oval(i * 13, -3 - (i % 2) * 1.5, 3.4, 3)}${oval(i * 13 + 2, -8 - (i % 2) * 1.5, 2.2)}`).join(''), '#2f3a7c')]

/* ---------- 7. Two hold the string ---------- */

const GUSTS = [[0.8, 1.25], [1.75, 2.2]] as const
const gust = (t: number) => GUSTS.reduce((sum, [a, b]) => sum + pulse(t, a - 0.1, b + 0.1), 0)
const pulledBack: Track = [[0, WAIT], [0.75, 138], [0.95, 134, 0, { r: -12, face: 1 }], [1.2, 130, 0, { r: -12, face: 1 }], [1.35, 136, 0, { face: 1 }], [1.7, 232], [1.9, 228, 0, { r: -14, face: 1 }], [2.15, 223, 0, { r: -14, face: 1 }], [2.3, 232, 0, { face: 1 }], [2.95, END]]
/** The wind pushes him back, but he still looks forward */
const held: Track = t => ({ ...poseAt(pulledBack, t), face: 1 })
const held2: Track = [[0, FOLLOW], [0.75, 80], [1.35, 80], [1.7, 174], [2.3, 174], [2.95, REST]]
const blown: Track = t => ({ x: held(t).x - 18 - 52 * gust(t) + Math.sin(t * 21) * 3 * gust(t), y: -96 - 34 * gust(t) })

/* ---------- 8. The silver thread ---------- */

const EDGES = [92, 304] as const
const sagging = (x: number, a: number, b: number) => {
  const k = (x - EDGES[0]) / (EDGES[1] - EDGES[0])
  if (k <= 0 || k >= 1) return 0
  const dent = (v: number, deep: number) => deep * Math.max(0, 1 - Math.abs(x - v) / (x < v ? Math.max(12, v - EDGES[0]) : Math.max(12, EDGES[1] - v)))
  return Math.max(dent(a, 15 * Math.sin(ramp((a - EDGES[0]) / 212, 0, 1) * Math.PI)), dent(b, 15 * Math.sin(ramp((b - EDGES[0]) / 212, 0, 1) * Math.PI)))
}
const wire: Track = [[0, WAIT], [0.4, 88], [2.2, 306], [2.95, END]]
const wire2: Track = [[0, FOLLOW], [0.6, 46], [2.55, 262], [2.95, REST]]
const balancing = (track: Track): Track => (t) => {
  const p = poseAt(track, t)
  const on = p.x > EDGES[0] && p.x < EDGES[1]
  return { x: p.x, y: on ? sagging(p.x, poseAt(wire, t).x, poseAt(wire2, t).x) : 0, r: on ? Math.sin(t * 9) * 7 : 0, moving: p.moving }
}

export const STARS = {
  slide: {
    seconds: 2.9,
    hero: pulled,
    still: [1.3, 2.35],
    wind: [1.4, 2.4],
    friend: snail(puller),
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
    friend: snail(hops2),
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
    friend: snail([[0, FOLLOW], [0.55, 70], [1.2, 74], [2.4, 238], [2.95, REST]]),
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
    friend: snail(below2),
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
  // every step sounds like a hand drum, and behind the dune somebody answers
  drum: {
    seconds: 2.95,
    hero: drummer(0, WAIT, END),
    friend: snail(drummer(0.18, FOLLOW, REST)),
    back: (t, w) => {
      const hit = DRUMS.reduce((sum, [, at]) => sum + pulse(t, at - 0.02, at + 0.2) + 0.6 * pulse(t, at + 0.16, at + 0.36), 0)
      const up = ramp(t, 1.7, 1.95)
      return [
        // the one who answers
        { x: 272, y: G + 24 - up * 36 - 5 * pulse(t, 0.66, 0.84) - 5 * pulse(t, 1.02, 1.2) - 5 * pulse(t, 1.38, 1.56) + Math.sin(w * 1.3) * 1.5, r: up ? Math.sin(t * 14) * 5 : 0, art: FENNEC(Math.sin(w * 1.8) * 0.5 + hit) },
        { y: hit * 4, art: heap(drum, 86, 320, NIGHT.light, '#dfe5ff') }, { y: hit * 4, art: [line(`M112 ${G - 8}q24 -8 48 0M186 ${G - 14}q26 -8 52 0M140 ${G - 30}q18 -7 34 0`, NIGHT.edge, 2.3, 0.5)] },
        ...DRUMS.flatMap(([x, at]): Item[] => {
          const k = (t - at) / 0.5
          return k <= 0 || k >= 1 ? [] : [{ x, y: G + drum(x) + 4, o: 1 - k, art: [line(oval(0, 0, 12 + k * 34, 4 + k * 10), '#fff', 3)] }]
        }),
      ]
    },
    front: t => [...DRUMS.flatMap(([x, at], i) => [...shout(i % 2 ? 'Там!' : 'Тум!', x, 92 - (i % 2) * 14, t, at - 0.06, '#fff', 24), ...shout(i % 2 ? 'та-ам' : 'ту-ум', 292, 138 - i * 8, t, at + 0.14, GOLD, 18)]), ...dust(306, G, t, 2.05, 9)],
  },
  // the carpet from the bazaar has not forgotten them
  carpet: {
    seconds: 2.95,
    look: [[0, WAIT], [0.8, 128], [2, 238], [2.95, END]],
    hero: t => (t < 0.75 ? poseAt([[0, WAIT], [0.4, 96], [0.7, onRug(24, 0).x, onRug(24, 0).y, { hop: 20 }], [0.75, onRug(24, 0).x, onRug(24, 0).y]], t) : t < 2.45 ? onRug(24, t) : poseAt([[2.45, onRug(24, 2.45).x, onRug(24, 2.45).y], [2.65, 336, 0, { hop: 10 }], [2.95, END]], t)),
    still: [0.7, 2.6],
    wind: [1, 2.4],
    friend: snail(t => (t < 0.85 ? poseAt([[0, FOLLOW], [0.5, 56], [0.82, onRug(-24, 0).x, onRug(-24, 0).y, { hop: 16 }], [0.85, onRug(-24, 0).x, onRug(-24, 0).y]], t) : t < 2.5 ? onRug(-24, t) : poseAt([[2.5, onRug(-24, 2.5).x, onRug(-24, 2.5).y], [2.75, REST - 4, 0, { hop: 16 }], [2.95, REST]], t))),
    back: (t, w) => {
      const p = poseAt(flying, t)
      return [
        // the town they have come from, with its lights, and those who walk to the oasis
        { x: 230 - t * 8, y: G - 6, s: 0.92, art: [...NIGHT_TOWN, fill(`${box(-108, -14, 6, 8, 2)}${box(-80, -26, 6, 8, 2)}${box(-14, -30, 6, 8, 2)}${box(8, -30, 6, 8, 2)}${box(70, -28, 6, 8, 2)}${box(104, -12, 6, 8, 2)}`, '#ffe28a')] },
        { x: 150 + t * 7, y: G + 3 + Math.sin(w * 6) * 0.6, art: WALKERS },
        { x: p.x, y: G + p.y, r: -8 * pulse(t, 0.8, 1.4) + 8 * pulse(t, 1.95, 2.45), art: RUG(t, w, 1) },
      ]
    },
    front: t => [...shout('Це ти!', 150, 122, t, 0.1, '#fff', 26), ...shout('О-о-ох…', 196, 34, t, 1.3, GOLD, 30)],
  },
  // the wind wants to take her away
  string: {
    seconds: 2.95,
    hero: held,
    friend: snail(held2),
    float: { track: blown, k: t => ramp(t, 0.2, 0.6) * (1 - ramp(t, 2.4, 2.9)) },
    back: (t, w) => wind(w * 1.1 + t * 1.6, 0.4 + 0.55 * gust(t)),
    front: (t) => {
      const s = poseAt(held2, t)
      const c = blown(t)
      const k = ramp(t, 0.35, 0.6) * (1 - ramp(t, 2.4, 2.6))
      // Тихон holds the string too
      return [...(k > 0 ? [{ o: k, art: [line(`M${s.x + 22} ${G + s.y - 16}Q${(s.x + c.x) / 2 + 14} ${G - 40} ${c.x} ${G + c.y - 2}`, '#e0655f', 2)] }] : []), ...shout('Ой, тікає!', 176, 134, t, 0.4, '#fff', 22), ...shout('Тримаю!', 186, 104, t, 1.05, GOLD, 26), ...shout('І я!', 104, 146, t, 1.4, SKY, 24), ...shout('Міцно-міцно!', 268, 112, t, 1.95, '#fff', 24), ...GUSTS.flatMap(([a]) => dust(150, G, t, a, 8))]
    },
  },
  // a silver thread over the dark leads to the moon. But is it the moon?
  thread: {
    seconds: 2.95,
    hole: [EDGES[0], EDGES[1]],
    hero: balancing(wire),
    friend: snail(balancing(wire2)),
    back: (t, w) => {
      const a = poseAt(wire, t).x
      const b = poseAt(wire2, t).x
      const d = `M${EDGES[0] - 8} ${G - 1}L${Array.from({ length: 27 }, (_, i) => EDGES[0] + i * 8).map(x => `${x} ${(G + sagging(x, a, b) + Math.sin(w * 3 + x * 0.05) * 0.8).toFixed(1)}`).join('L')}L${EDGES[1] + 8} ${G - 1}Q352 ${G - 40} 350 ${G - 118}`
      const shine = (w * 0.5 + t * 0.4) % 1
      return [
        { x: 350, y: G - 136, art: [fill(oval(0, 0, 40), 'glow', 0.8), both(`${oval(-8, 4, 14, 11)}${oval(9, 4, 14, 11)}${oval(0, -7, 15, 12)}`, '#fff9e6', '#e4dcf5', 3), fill(`${oval(-8, 4, 14, 11)}${oval(9, 4, 14, 11)}${oval(0, -7, 15, 12)}`, '#fff9e6')] },
        { art: [line(d, '#8b95d8', 6, 0.45), line(d, '#f1f4ff', 2.6)] }, { x: mix(EDGES[0], EDGES[1], shine), y: G + sagging(mix(EDGES[0], EDGES[1], shine), a, b), s: 0.8, art: [line('M0 -7V7M-7 0H7', '#fff', 2.4)] },
      ]
    },
    front: t => [...shout('Тихенько…', 116, 122, t, 0.4, '#fff', 22), ...shout('Який місяць!', 240, 74, t, 1.2, GOLD, 24), ...shout('М\'який?', 292, 112, t, 1.95, SKY, 24)],
  },
} satisfies Record<string, Obstacle>

/** Where stars stay for ever: [x, y, size] */
const HEAVEN = Array.from({ length: 46 }, (_, i): [number, number, number] => [((i * 137) % 900) - 210, ((i * 71) % 215) - 70, 1 + ((i * 5) % 4) * 0.55])
/** The same thing at night */
function moonlit(shape: Shape): Shape {
  return { ...shape, f: shape.f && '#56639f', stroke: shape.stroke && '#36427f' }
}
/** No moon in this sky: they look for it all night (the last finale) */
export const STARS_ROOM: Room = {
  wall: '#2b3a86', sky: ['#131844', '#2a3784', '#6468bd'], stripe: '', floor: NIGHT.main, board: '#aab6f2', pit: NIGHT.dark,
  far: (c, w): Item[] => [
    ...HEAVEN.map(([x, y, r], i) => ({ x, y, o: 0.6 + Math.sin(w * 1.3 + i * 1.7) * 0.35, art: [fill(i % 7 ? oval(0, 0, r) : star(r * 2.6), i % 5 ? '#fff6d6' : '#bfe3ff')] })),
    ...dunes(c, '#3d4a9c', '#4c5ab0', '#5d6bc0'),
  ],
  near: near([[], [394, NEAR_STONES.map(moonlit)], [], [392, NEAR_GRASS.map(moonlit)], []]),
  decor: i => [
    { x: 24, y: G + 26, art: [line('M-26 0q9 -6 18 0t18 0t18 0', NIGHT.edge, 2.4, 0.7), line('M-12 9q8 -5 16 0t16 0', NIGHT.edge, 2.2, 0.5)] }, { x: 140 + (i % 3) * 40, y: G + 42, art: [line('M-26 0q9 -6 18 0t18 0t18 0', NIGHT.edge, 2.4, 0.7)] },
    { x: 260 - (i % 2) * 60, y: G + 24, art: [fill(`${oval(-8, -2, 2)}${oval(6, 3, 1.6)}${oval(20, -3, 1.4)}`, '#fff3c4', 0.85)] }, { x: 70 + (i % 2) * 170, y: G + 72, s: 1.2, art: [line('M-26 0q9 -6 18 0t18 0t18 0', NIGHT.edge, 2.4, 0.6)] },
  ],
}
