import type { Finale, Obstacle, Room, Run } from './run'
import type { Item, Key, Shape } from './stage'
import { HOUSE_OBSTACLES, bigLantern, sparkle } from './house'
import { candyColor } from './look'
import { MEADOW_OBSTACLES, RAINBOW, cloud, gust, lamp } from './meadow'
import { SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/**
 * The cloud city: the last four maths lessons. Here lives the Wind that carried the lanterns away in lesson 1 —
 * it only wanted to be invited to the festival.
 */
const G = STAGE.ground
const INK = '#3b2a4f'
const END = WAIT + SLOT
const BLUE = '#9db8e8'
const SOFT = '#cfdcf5'
const GOLD = '#ffd76b'

/* ---------- Who and what is here ---------- */

const eyes = (y: number, dx = 7, x = 0, r = 3): Shape => fill(`${oval(x - dx, y, r, r * 1.3)}${oval(x + dx, y, r, r * 1.3)}`, INK)
const shut = (y: number, dx = 7, x = 0): Shape => line(`M${x - dx - 4} ${y}q4 -6 8 0M${x + dx - 4} ${y}q4 -6 8 0`, INK, 2.6)
const asleep = (y: number, dx = 7, x = 0): Shape => line(`M${x - dx - 5} ${y}q5 6 10 0M${x + dx - 5} ${y}q5 6 10 0`, INK, 2.6)
const cheeks = (y: number, dx = 13, x = 0): Shape => fill(`${oval(x - dx, y, 4, 2.8)}${oval(x + dx, y, 4, 2.8)}`, '#ff8fb1', 0.7)
const star = (r: number, f = GOLD, stroke = '#e0a83c'): Shape => both(`${Array.from({ length: 10 }, (_, i) => {
  const a = (i * Math.PI) / 5 - Math.PI / 2
  const l = i % 2 ? r * 0.55 : r
  return `${i ? 'L' : 'M'}${Math.cos(a) * l} ${Math.sin(a) * l}`
}).join('')}Z`, f, stroke, 2)
const PUFF: Shape[] = [fill(oval(-22, -8, 18, 13), '#fff'), fill(oval(22, -8, 19, 13), '#fff'), fill(oval(0, -15, 24, 20), '#fff')]
const SHEEP: Shape[] = [
  line('M-12 -8V0M12 -8V0', INK, 5), ...[[-16, -20, 13], [0, -28, 15], [14, -20, 13], [-2, -14, 16]].map(([x, y, r]) => both(oval(x!, y!, r!), '#fff', SOFT, 1.5)),
  fill(`${oval(-14, -20, 11)}${oval(12, -20, 11)}`, '#fff'), fill(oval(0, -22, 15), '#fff'),
  both(oval(24, -26, 9, 11), '#8a7a9c', '#6d5f80', 1.5), fill(oval(15, -32, 6, 3.5), '#8a7a9c'), fill(`${oval(22, -29, 2.6)}${oval(28, -29, 2.6)}`, '#fff'), fill(`${oval(22.6, -29, 1.4)}${oval(28.6, -29, 1.4)}`, INK),
]
const sparrow = (c: string, wing: number): Shape[] => [
  line('M-5 -4V2M4 -4V2', '#e0954a', 2.5), fill('M-14 -14L-30 -22L-26 -10Z', '#8a6f86'), both(oval(0, -16, 17, 15), c, '#fff', 2), fill(oval(4, -11, 10, 8), '#fff6e4'),
  fill('M15 -20L26 -16L15 -13Z', '#ffb347'), fill(oval(8, -21, 2.6, 3.2), INK), both(`M-8 -18Q-14 ${-18 - wing} -24 ${-12 - wing * 1.4}Q-12 -2 2 -12Z`, '#8a6f86', '#fff', 1.5),
]
/** Feet at 0,0; `open` — the beak, `flap` — wings up, 0–1 */
function pelican(open: number, flap: number, full: boolean): Shape[] {
  return [
    line('M-8 -8V0h8M8 -8V0h8', '#ffab4c', 4), both('M-66 -40L-40 -44L-34 -22Z', '#fff', SOFT, 2), both('M-48 -32Q-40 -62 -4 -54Q26 -50 28 -30Q20 -6 -10 -6Q-40 -8 -48 -32Z', '#fff', SOFT, 2.5),
    line('M16 -36Q38 -48 26 -78', '#fff', 17), both(oval(30, -84, 16, 15), '#fff', SOFT, 2), line('M20 -96q-10 -8 -14 -4M24 -98q-6 -12 -12 -10', SOFT, 4),
    both(full ? `M38 -82L100 -80Q92 -34 62 -38Q36 -44 36 -76Z` : `M38 -78L98 -76Q84 ${-54 + open * 26} 58 ${-56 + open * 26}Q38 -62 36 -74Z`, '#ffc46b', '#f09a3e', 2.5),
    both(`M36 -90L102 ${-82 - open * 26}L38 -78Z`, '#ffab4c', '#f09a3e', 2.5),
    fill(oval(34, -88, 3.2, 4), INK), fill(oval(27, -79, 4, 3), '#ff8fb1', 0.7),
    both(`M-28 -42Q-34 ${-50 - flap * 60} -62 ${-30 - flap * 70}Q-58 ${-16 - flap * 20} 6 -24Z`, '#eaf1ff', SOFT, 2.5),
  ]
}
/** The Wind: a big curl with puffed cheeks */
export function windy(t: number, mood: 'sad' | 'happy' | 'blow'): Shape[] {
  const w = Math.sin(t * 4) * 5
  return [
    line(`M26 34Q64 46 70 ${18 + w}Q66 0 50 10M10 42Q34 ${66 + w} 64 ${60 + w}M-14 40Q-6 70 20 ${78 - w}`, '#bfe0fa', 8),
    both('M-44 8Q-46 -42 4 -44Q50 -42 48 4Q44 44 0 44Q-40 42 -44 8Z', '#dff1ff', BLUE, 3), line('M-10 -42Q-28 -70 2 -74Q24 -72 16 -56M8 -44Q18 -62 34 -58', BLUE, 5),
    ...(mood === 'happy' ? [shut(-6, 15, -6), fill('M-18 8Q-6 30 8 8Z', INK)] : [eyes(-6, 15, -6, 4), mood === 'sad' ? line('M-14 18q8 -9 16 0', INK, 3) : both(oval(-10, 16, 7, 8), INK, INK)]),
    fill(`${oval(-30, 8, 8, 6)}${oval(22, 8, 9, 6)}`, '#ff9fbd', 0.8), ...(mood === 'sad' ? [fill(oval(12, 10 + ((t * 18) % 22), 3.5, 5), '#6fb8ea')] : []),
  ]
}
const LETTER: Shape[] = [both(box(-22, -15, 44, 30, 4), '#fff8ec', '#e0b04a', 2.5), line('M-21 -13L0 4L21 -13', '#e0b04a', 2.5), fill(oval(0, 3, 5), '#ff8f9c')]

/* ---------- Obstacles ---------- */

const PLANE: Key[] = [[0, WAIT], [0.6, 108, -22, { hop: 26 }], [0.9, 112, -22, { r: -10 }], [1.5, 210, -96, { r: -4 }], [2.1, 312, -20, { r: 8 }], [2.3, 326, 0, { hop: 10 }], [2.6, END]]
const BUBBLE: Key[] = [[0, WAIT], [0.6, 98], [1.4, 180, -78], [2.05, 312, -62], [2.3, 322, 0], [2.7, END]]
const PELICAN: Key[] = [[0, WAIT], [0.55, 88], [0.95, 170, -42, { hop: 52 }], [1, 170, -40, { o: 0 }], [1.9, 336, -40, { o: 0 }], [1.95, 336, -40], [2.35, END, 0, { hop: 22 }], [2.7, END]]
const COMET: Key[] = [[0, WAIT], [0.55, 104, -24, { hop: 28 }], [0.8, 104, -24, { r: -8 }], [1.3, 180, -120, { r: -14 }], [1.9, 310, -26, { r: 14 }], [2.15, 328, 0, { r: 0, hop: 8 }], [2.5, END]]
const TRAIN: Key[] = [[0, WAIT], [0.6, 88, -50, { hop: 26 }], [0.9, 88, -50], [2.1, 314, -50], [2.35, 336, 0, { hop: 14 }], [2.7, END]]
const ROCKET: Key[] = [[0, WAIT], [0.5, 112], [0.55, 122, 0, { o: 0 }], [2.55, 336, 0, { o: 0 }], [2.6, 338], [2.8, END]]
const SNOW: Key[] = [[0, WAIT], [0.8, 110], [0.9, 112, 0, { o: 0 }], [2.05, 300, 0, { o: 0 }], [2.1, 300], [2.3, 312, 0, { hop: 22 }], [2.7, END]]

const SKY_OBSTACLES = {
  trampoline: {
    seconds: 2.6,
    hole: [112, 300],
    hero: [[0, WAIT], [0.4, 92], [0.8, 143, -8, { hop: 46 }], [1.3, 206, -8, { hop: 84 }], [1.8, 269, -8, { hop: 84 }], [2.15, 320, 0, { hop: 40 }], [2.6, END]],
    back: t => [0, 1, 2].map((i) => {
      const k = t - 0.8 - i * 0.5
      const squash = k > -0.06 && k < 0.5 ? Math.cos(k * 22) * Math.exp(-k * 6) * 0.34 : 0
      return { x: 143 + i * 63, y: G + 8 + squash * 24, s: 0.72 + (squash > 0 ? squash * 0.3 : 0), art: cloud(k > -0.05 ? 'happy' : 'sad') }
    }),
    front: t => [0, 1, 2].flatMap(i => shout('Боїнь!', 150 + i * 63, 130 - (i % 2) * 22, t, 0.78 + i * 0.5, candyColor(i), 24)),
  },
  sheep: {
    seconds: 2.7,
    hero: [[0, WAIT], [0.35, 84], [2.2, 330, 0, { hop: 70, hops: 3 }], [2.7, END]],
    back: t => [0, 1, 2].map((i) => {
      const k = Math.max(0, Math.min(1, (t - 0.45 - i * 0.6) / 0.4))
      return { x: 125 + i * 82, y: G - Math.sin(k * Math.PI) * 8, s: 0.92, r: Math.sin(k * Math.PI * 2) * 6, art: SHEEP }
    }),
    front: t => [0, 1, 2].flatMap(i => shout(String(i + 1), 125 + i * 82, 76, t, 0.5 + i * 0.6, candyColor(i), 42)),
  },
  plane: {
    seconds: 2.6,
    hole: [146, 290],
    hero: PLANE,
    still: [0.5, 2.15],
    back: (t) => {
      const p = poseAt([[0, 112, -14], [0.6, 112, -14], [0.9, 112, -14, { r: -10 }], [1.5, 210, -88, { r: -4 }], [2.1, 312, -12, { r: 8 }], [2.6, 420, -60, { r: -16 }]], t)
      return [{ x: p.x, y: G + p.y, r: p.r, art: [both('M-52 -14L58 -4L-34 12Z', '#fff', BLUE, 2.5), both('M-52 -14L58 -4L-40 2Z', '#eaf1ff', BLUE, 2), fill('M-26 4L2 2L-22 14Z', '#ff8fb1')] }]
    },
    front: t => [...(t > 0.9 && t < 2.1 ? [0, 1, 2].map(i => ({ x: poseAt(PLANE, t).x - 60, y: G + poseAt(PLANE, t).y - i * 14, o: 0.8, art: [line(`M-${26 + i * 10} 0H0`, '#fff', 3)] })) : []), ...shout('Вжух!', 180, 60, t, 1, '#8fd1f2', 30)],
  },
  giant: {
    seconds: 2.8,
    hero: [[0, WAIT], [0.5, 96], [0.9, 136, -62, { hop: 16 }], [1.5, 186, -96], [1.9, 246, -74, { hop: 30 }], [2.3, 324, 0, { hop: 12 }], [2.8, END]],
    back: (t) => {
      const breath = Math.sin(t * 5) * 3
      return [{ x: 206, y: G, art: [
        fill(oval(-58, -24, 34, 26), '#fff'), fill(oval(-20, -42, 46, 46 + breath), '#fff'), fill(oval(38, -40, 36, 34), '#fff'), fill(box(-86, -28, 172, 30, 15), '#fff'), line('M-72 -4H72', SOFT, 5),
        asleep(-42, 14, 44), cheeks(-30, 24, 44), both(oval(46, -32, 7, 5.5), '#ffd3df', '#f3adc2', 1.5), line('M40 -21q5 5 10 0', INK, 2.4), both('M18 -64Q34 -92 70 -78L84 -62L66 -60Q40 -72 18 -64Z', '#7cc4f2', '#fff', 2.5), fill(oval(88, -59, 7), '#fff'),
      ] }]
    },
    front: t => [0, 1].flatMap(i => shout('Хр-р-р…', 292, 100, t, 0.2 + i * 1.1, '#fff', 24)),
  },
  bubble: {
    seconds: 2.7,
    hole: [120, 296],
    hero: BUBBLE,
    still: [0.6, 2.3],
    back: () => [{ x: 108, y: G, art: [both('M-14 0L-10 -20H10L14 0Z', '#b59cf2', '#fff', 2), line('M0 -20V-34', '#8a6fc9', 4), line(oval(0, -44, 10), '#8a6fc9', 4)] }],
    front: (t) => {
      const p = poseAt(BUBBLE, t)
      const size = ramp(t, 0.35, 0.85)
      return [
        ...(size && t < 2.05 ? [{ x: p.x, y: G + p.y - 30, s: size * (1 + Math.sin(t * 9) * 0.02), art: [both(oval(0, 0, 47), 'none', '#fff', 3), fill(oval(0, 0, 46), '#bfe6fa', 0.35), line('M-32 -16Q-24 -34 -6 -38', '#fff', 5), line('M34 10Q28 30 10 37', '#ffb8d2', 4)] }] : []),
        ...[0, 1, 2].map(i => ({ x: 120 + i * 30 + t * 18, y: 120 - ((t * 40 + i * 34) % 100), art: [line(oval(0, 0, 5 + i * 2), '#fff', 2)] })),
        ...shout('Бульк!', 312, 84, t, 1.88, '#b59cf2', 30),
      ]
    },
  },
  sparrows: {
    seconds: 2.6,
    hole: [126, 288],
    hero: [[0, WAIT], [0.5, 116, -30, { hop: 14 }], [1.9, 298, -30], [2.2, 328, 0, { hop: 14 }], [2.6, END]],
    back: (t) => {
      const x = poseAt([[0, 60], [0.5, 116], [1.9, 298], [2.2, 340]], t).x
      return [
        { y: G, art: [line('M108 0V-72M304 0V-72', '#8a7a9c', 7), line('M98 -62H118M294 -62H314', '#8a7a9c', 5), t > 0.45 && t < 2 ? line(`M108 -32L${Math.max(109, Math.min(303, x))} -26L304 -32`, INK, 3) : line('M108 -32Q206 -22 304 -32', INK, 3)] },
        ...[0, 1, 2].map((i) => {
          const at = 160 + i * 48
          const d = Math.max(0, 1 - Math.abs(x - at) / 44)
          return { x: at, y: G - 28 - Math.sin(d * Math.PI / 2) * 82, art: sparrow(candyColor(i), d > 0.05 ? 8 + Math.sin(t * 40) * 10 : 0) }
        }),
      ]
    },
    front: t => [0, 1, 2].flatMap(i => shout('Цінь!', 166 + i * 48, 66, t, 0.75 + i * 0.36, '#fff', 20)),
  },
  pelican: {
    seconds: 2.7,
    hole: [150, 240],
    hero: PELICAN,
    back: () => [],
    front: (t) => {
      const p = poseAt([[0, 112], [1.1, 112], [1.5, 190, -60], [1.9, 272, 0], [2.15, 272], [2.7, 330, -330]], t)
      const open = t < 1 ? ramp(t, 0.2, 0.5) : ramp(t, 1.8, 1.95) * (1 - ramp(t, 2.1, 2.25))
      const inside = t > 0.98 && t < 1.9
      return [{ x: p.x, y: G + p.y, art: pelican(open, (t > 1.1 && t < 1.9) || t > 2.15 ? 0.5 + Math.sin(t * 24) * 0.5 : 0, inside) }, ...shout('Ам!', 190, 70, t, 0.98, '#ffc46b', 32), ...shout('Оп!', 340, 80, t, 1.88, '#fff', 30)]
    },
  },
  stars: {
    seconds: 2.5,
    hole: [116, 300],
    hero: [[0, WAIT], [0.5, 100], [2.1, 316, 0, { hop: 34, hops: 5 }], [2.5, END]],
    back: t => [0, 1, 2, 3].map((i) => {
      const on = t > 0.82 + i * 0.32
      return { x: 143 + i * 43, y: G + 16 + (on ? Math.sin(Math.min(1, (t - 0.82 - i * 0.32) * 5) * Math.PI) * 6 : 0), r: Math.sin(t * 3 + i) * 5, art: [...(on ? [fill(oval(0, 0, 40), 'glow')] : []), star(20, on ? GOLD : '#b9b6e6', on ? '#e0a83c' : '#8f8bd0'), ...(on ? [shut(1, 5)] : [asleep(0, 5)])] }
    }),
    front: t => [0, 1, 2, 3].flatMap(i => shout('♪', 146 + i * 43, 100 - i * 14, t, 0.82 + i * 0.32, candyColor(i), 34)),
  },
  moon: {
    seconds: 2.8,
    hole: [124, 290],
    hero: [[0, WAIT], [0.55, 112], [0.9, 166, -40, { hop: 24 }], [1.25, 148, -46, { r: -12 }], [1.65, 250, -46, { r: 14 }], [1.7, 252, -46, { r: 14 }], [2.15, 328, 0, { hop: 34, r: 360 }], [2.16, 328, 0, { r: 0 }], [2.8, END]],
    still: [0.85, 2.15],
    back: (t) => {
      const r = poseAt([[0, 0], [0.8, 0], [1.25, -20], [1.7, 22], [2.15, -12], [2.5, 6], [2.8, 0]], t).x
      return [{ x: 206, y: 20, r: -r, art: [line('M-58 108L0 -40L58 108', '#e0b04a', 2.5), both('M-78 98Q-62 176 0 176Q62 176 78 98Q52 142 0 142Q-52 142 -78 98Z', '#ffe9a6', '#f0c95a', 3), shut(158, 8, 34), line('M30 165q5 4 9 0', INK, 2.2)] }]
    },
    front: t => shout('Го-о-йда!', 206, 60, t, 1.25, '#ffe08a', 28),
  },
  comet: {
    seconds: 2.5,
    hole: [140, 290],
    hero: COMET,
    still: [0.5, 2.1],
    back: (t) => {
      const p = poseAt([[0, 104, -8], [0.8, 104, -8, { r: -8 }], [1.3, 180, -104, { r: -14 }], [1.9, 310, -10, { r: 14 }], [2.5, 440, 30, { r: 20 }]], t)
      const go = ramp(t, 0.75, 1)
      return [{ x: p.x, y: G + p.y, r: p.r, art: [...(go ? ['#ff8f9c', '#ffd76b', '#8fd1f2'].map((c, i) => line(`M-16 ${i * 8 - 8}Q${-60} ${i * 10 - 14 + Math.sin(t * 20 + i) * 4} ${-30 - 90 * go} ${i * 12 - 8}`, c, 6)) : []), fill(oval(0, 0, 44), 'glow'), star(25), shut(0, 7), cheeks(6, 12)] }]
    },
    front: t => shout('Ух ти-и-и!', 206, 36, t, 1.1, '#ffe08a', 28),
  },
  train: {
    seconds: 2.7,
    hole: [142, 282],
    hero: TRAIN,
    still: [0.5, 2.15],
    back: (t) => {
      const x = poseAt([[0, 96], [0.9, 96], [2.1, 322], [2.7, 322]], t).x
      const wheel = (at: number): Shape[] => [both(oval(at, -8, 9), '#8a7a9c', '#fff', 2), line(`M${at} -8L${at + Math.cos(x * 0.12) * 7} ${-8 + Math.sin(x * 0.12) * 7}`, '#fff', 2)]
      return [
        { art: [line('M60 208Q206 214 350 208', '#b59cf2', 4), line('M60 204Q206 210 350 204', '#7cc4f2', 4)] },
        ...[0, 1, 2].map((i) => {
          const k = (t * 1.4 + i / 3) % 1
          return { x: x + 24 - k * 46, y: G - 72 - k * 44, s: 0.2 + k * 0.5, o: t > 0.8 ? 1 - k : 0, art: PUFF }
        }),
        { x, y: G, art: [both(box(-42, -50, 40, 40, 6), '#ff8fb1', '#fff', 2.5), fill(box(-34, -42, 22, 16, 4), '#fff6cf'), both(box(-6, -38, 46, 28, 13), '#7cc4f2', '#fff', 2.5), both('M16 -38L12 -62H34L30 -38Z', GOLD, '#fff', 2.5), fill(oval(28, -27, 2.6, 3.4), INK), line('M24 -18q6 5 12 0', INK, 2.4), ...wheel(-30), ...wheel(-6), ...wheel(22)] },
      ]
    },
    front: t => shout('Ту-ту-у!', 190, 84, t, 0.9, '#ffe08a', 30),
  },
  rocket: {
    seconds: 2.8,
    hole: [160, 290],
    hero: ROCKET,
    back: (t) => {
      const go = (t - 1.45) / 1
      const p = go < 0 ? { x: 122, y: 0, r: 0 } : go > 1 ? { x: 336, y: 0, r: 0 } : { x: 122 + go * 214, y: -Math.sin(go * Math.PI) * 108, r: Math.sin(go * Math.PI * 2) * 34 }
      const fire = go > -0.15 && go < 1 ? 1 : 0
      return [
        ...(go > 0 && go < 1.4 ? [0, 1, 2, 3].map(i => ({ x: 122 + (i - 1.5) * 30 * (1 + go), y: G, s: 0.6, o: Math.max(0, 1 - go * 0.8), art: PUFF })) : []),
        { x: p.x + (fire ? Math.sin(t * 70) * 1.5 : 0), y: G + p.y, r: p.r, art: [
          ...(fire ? [fill(`M-13 -12Q0 ${28 + Math.sin(t * 50) * 9} 13 -12Z`, '#ff8f5a'), fill(`M-7 -12Q0 ${14 + Math.sin(t * 50) * 6} 7 -12Z`, '#ffe08a')] : []),
          both('M-22 -30L-38 -6L-18 -12ZM22 -30L38 -6L18 -12Z', '#ff8fb1', '#fff', 2.5), both('M-24 -14Q-32 -74 0 -106Q32 -74 24 -14Z', '#fff', BLUE, 2.5), fill('M-18 -82Q-10 -97 0 -106Q10 -97 18 -82Z', '#ff8fb1'),
          both(oval(0, -54, 17), '#bfe6fa', GOLD, 4),
          ...(t > 0.52 && t < 2.58 ? [fill(oval(0, -49, 11, 10), '#e8956d'), line('M-5 -59q-2 -7 -6 -8M5 -59q2 -7 6 -8', '#c9704e', 2.5), shut(-50, 4.5), line('M-3 -44q3 3 6 0', INK, 2)] : []),
        ] },
      ]
    },
    front: t => [...['3', '2', '1'].flatMap((n, i) => shout(n, 190, 110, t, 0.55 + i * 0.28, candyColor(i), 46).filter(() => t < 0.83 + i * 0.28)), ...shout('ПУСК!', 206, 66, t, 1.42, '#ffe08a', 38)],
  },
  snowball: {
    seconds: 2.7,
    hero: SNOW,
    back: t => [{ x: 112, y: 44, art: cloud('happy') }, ...(t > 0.2 && t < 1.3 ? Array.from({ length: 12 }, (_, i) => ({ x: 74 + (i * 31) % 78, y: 70 + ((t * 150 + i * 37) % 130), r: t * 90 + i * 30, art: [line('M-5 0H5M-2.5 -4.3L2.5 4.3M-2.5 4.3L2.5 -4.3', '#fff', 2)] })) : []), { x: 206, y: G, art: [fill('M-76 2Q0 -9 112 2Z', '#fff')] }],
    front: (t) => {
      const x = poseAt(SNOW, t).x
      const size = 22 + 22 * ramp(t, 0.8, 2)
      const pop = (t - 2.05) / 0.5
      return [
        ...(t > 0.75 && t < 2.05 ? [{ x, y: G - size * 0.95, r: (x - 112) * 2.2, art: [both(oval(0, 0, size), '#fff', SOFT, 3), line(`M${-size * 0.5} ${-size * 0.2}q6 -8 14 -6M${size * 0.1} ${size * 0.5}q8 2 12 -5`, SOFT, 3), line(`M-5 ${-size + 2}q-3 -9 -10 -11M5 ${-size + 2}q3 -9 10 -11`, '#c9704e', 3), shut(-2, 9), line('M-6 8q6 6 12 0', INK, 2.6), cheeks(6, 16)] }] : []),
        ...(pop > 0 && pop < 1 ? Array.from({ length: 9 }, (_, i) => ({ x: 300 + Math.cos(i * 0.7) * 74 * pop, y: G - 34 - Math.sin(i * 0.4) * 60 * pop + pop * pop * 40, o: 1 - pop, art: [fill(oval(0, 0, 9 - (i % 3) * 2), '#fff')] })) : []),
        ...shout('Бр-р-р!', 300, 84, t, 1.88, '#8fd1f2', 32),
      ]
    },
  },
} satisfies Record<string, Obstacle>

/* ---------- Places ---------- */

const sea = (shift: number, y: number, f: string, s: number): Item[] => {
  const step = 118 * s
  return Array.from({ length: Math.ceil(480 / step) + 3 }, (_, i) => ({ x: (i - 1) * step - (((shift % step) + step) % step), y, s, art: [fill(oval(0, 0, 50, 32), f), fill(oval(58, 8, 44, 24), f), fill(box(-70, 6, 200, 90), f)] }))
}
const TOWER = (c: string): Shape[] => [both(box(-17, -66, 34, 68, 5), '#fff', SOFT, 2), fill('M-23 -64L0 -100L23 -64Z', c), line('M0 -100V-114', '#8a7a9c', 2.5), fill('M0 -114L16 -109L0 -104Z', GOLD), fill('M-6 2V-14Q0 -24 6 -14V2Z', BLUE), fill(`${oval(0, -44, 6, 8)}`, '#ffe9a6')]
const TREE: Shape[] = [line('M0 2V-26', '#c9a3d9', 6), fill(`${oval(0, -42, 20, 18)}`, '#ffc3dc'), fill(oval(-14, -32, 12, 10), '#ffd6e6'), fill(oval(14, -32, 12, 10), '#ffb3d1')]
/** Little towers stand on the clouds of the horizon */
const town = (c: number): Item[] => [0, 1, 2, 3].map(i => ({ x: ((i * 170 - c * 0.2) % 680 + 680) % 680 - 80, y: 166 - (i % 2) * 8, s: 0.7 + (i % 2) * 0.16, art: TOWER(candyColor(i)) }))
const starry = (n: number): Item[] => Array.from({ length: n }, (_, i) => ({ x: (i * 83) % 480, y: 14 + (i * 47) % 116, art: [fill(oval(0, 0, 1.3 + (i % 3) * 0.6), '#fff', 0.9)] }))
const decor = (i: number): Item[] => [{ x: 8, y: G, s: 0.9, art: i % 2 ? TREE : TOWER(candyColor(i)) }]
const ROOMS = {
  clouds: { wall: '#a9dbf7', stripe: '', floor: '#f4f8ff', board: '#ffffff', pit: '#7fc1ea', far: c => [{ x: 400, y: 50, art: [fill(oval(0, 0, 72), 'glow'), fill(oval(0, 0, 23), GOLD)] }, ...town(c), ...sea(c * 0.2, 172, '#d3ebfb', 1), ...sea(c * 0.35 + 50, 192, '#e2f2fd', 0.8)], decor },
  rainbow: { wall: '#cfe6fb', stripe: '', floor: '#f6f1ff', board: '#ffffff', pit: '#a9bdf0', far: c => [...town(c + 90), ...sea(c * 0.2, 172, '#dcdcf8', 1), ...sea(c * 0.35 + 50, 192, '#e9e6fc', 0.8)], decor },
  stars: { wall: '#4a4a8c', stripe: '', floor: '#a9a6dc', board: '#c9c6ee', pit: '#2f2a5c', far: c => [...starry(18), ...town(c + 40), ...sea(c * 0.2, 172, '#63629f', 1), ...sea(c * 0.35 + 50, 192, '#7a78b6', 0.8)], decor },
  castle: { wall: '#ffd0d6', stripe: '', floor: '#fff3f0', board: '#ffffff', pit: '#f0a6b8', far: c => [{ x: 240, y: 132, art: [fill(oval(0, 0, 130), 'glow'), fill(oval(0, 0, 36), '#ffbd80')] }, ...town(c + 130), ...sea(c * 0.2, 172, '#f7bccb', 1), ...sea(c * 0.35 + 50, 192, '#fbd2da', 0.8)], decor },
} satisfies Record<string, Room>

/* ---------- Finales ---------- */

/** Behind the dark curtain the thunder turns out to be clouds bowling */
const pins = (hit: number, i: number): Item => {
  const x = 400 + (i % 3) * 22 - (i > 2 ? -11 : 0)
  const k = Math.max(0, hit)
  return { x: x + k * (40 + i * 22), y: G - (i > 2 ? 4 : 0) - Math.sin(Math.min(1, k) * Math.PI) * (70 + i * 15) + k * k * 20, r: k * (300 + i * 70), o: k > 0.95 ? 0 : 1, art: [both('M-8 0Q-12 -18 -5 -28Q-8 -42 0 -42Q8 -42 5 -28Q12 -18 8 0Z', '#fff', BLUE, 2), line('M-5 -29H5', '#ff8fb1', 4)] }
}
const ball = (x: number, c: string): Item => ({ x, y: G - 17, r: x * 3, art: [both(oval(0, 0, 17), c, '#fff', 2.5), fill(`${oval(-4, -7, 2.4)}${oval(4, -7, 2.4)}${oval(0, -1, 2.4)}`, INK)] })
const bowling: Finale = {
  night: t => 0.3 * (1 - ramp(t, 3, 4)),
  hero: [[0, WAIT], [1.2, 130], [1.5, 106, 0, { hop: 20, face: 1 }], [2.6, 106, 0, { face: 1 }], [3.2, 130], [6.6, 130], [7, 112, 0, { face: 1 }], [7.3, 150], [8.2, 150], [11, 150, 0, { hop: 26, hops: 6 }]],
  back: (t) => {
    const first = poseAt([[0, 300], [4, 300], [4.9, 396], [5.4, 470]], t).x
    const second = poseAt([[0, 166], [7.2, 166], [8.2, 396], [8.6, 470]], t).x
    const jump = t > 8.3 ? Math.abs(Math.sin(t * 6)) * 16 : t > 4.9 && t < 6 ? Math.abs(Math.sin(t * 7)) * 10 : 0
    return [
      { x: 236, y: G - 22 - jump - 84 * ramp(t, 5.6, 6.3), s: 0.95, art: cloud('happy') }, { x: 352, y: 76 - jump * 0.6, s: 0.7, art: cloud(t > 3.6 ? 'happy' : 'sad') },
      ...(t < 6.2 ? [0, 1, 2, 3, 4].map(i => pins((t - 4.9) / 0.9, i)) : [0, 1, 2, 3, 4].map(i => ({ ...pins((t - 8.2) / 0.9, i), s: ramp(t, 6.2, 6.5) }))),
      ...(t > 3.6 && t < 5.4 ? [ball(first, '#8a6fc9')] : []), ...(t > 6.2 && t < 8.6 ? [ball(second, '#ff8f9c')] : []),
    ]
  },
  front: (t) => {
    const k = ramp(t, 2.8, 3.8)
    return [
      ...(k < 1 ? [0, 1, 2, 3, 4, 5].map(i => ({ x: 236 + (i % 3) * 90 + (i % 3 ? 1 : -1) * k * 330, y: 76 + Math.floor(i / 3) * 88, s: 1.9, o: 1 - k * 0.5, art: [fill(oval(-20, 4, 26, 22), '#8d93b8'), fill(oval(20, 4, 26, 22), '#8289b0'), fill(oval(0, -8, 28, 26), '#989ec2')] })) : []),
      ...(t > 1.1 && t < 2.5 && t % 0.5 < 0.28 ? [{ x: 250, y: 150, art: [both('M0 -40L-22 6H-4L-14 44L24 -8H6L18 -40Z', '#ffe08a', '#fff', 3)] }] : []),
      ...shout('ГУР-Р-Р!', 290, 90, t, 1.1, '#ffe08a', 40), ...shout('ГУР-Р-Р!', 290, 90, t, 1.9, '#ffe08a', 46), ...shout('БАБАХ!', 350, 90, t, 4.9, '#8fd1f2', 36), ...shout('СТРАЙК!', 300, 70, t, 8.2, '#ffe08a', 44), ...(t > 8.4 ? sparkle(t, 320, 130, 8) : []),
    ]
  },
}

/** The rainbow has lost its colours: the ant pumps the paint, the ladybug flies along with the brush */
const ARCH = { x: 270, y: G, r: 158, step: 14 }
const sweep = (t: number) => {
  const i = Math.max(0, Math.min(5, Math.floor(t - 2.6)))
  const k = t < 2.6 ? 0 : t > 8.6 ? 1 : t - 2.6 - i
  return { i, k, at: i % 2 ? 1 - k : k }
}
const paint: Finale = {
  hero: [[0, WAIT], [1.4, 72], [2.4, 72], [8.6, 72, 0, { hop: 16, hops: 6, face: 1 }], [11, 72, 0, { hop: 26, hops: 5, face: 1 }]],
  friend: { who: 'ladybug', track: (t) => {
    const { i, at } = sweep(t)
    const a = Math.PI * (1 - at)
    const r = ARCH.r - i * ARCH.step
    const spot = { x: ARCH.x + Math.cos(a) * r, y: -Math.sin(a) * r }
    const come = ramp(t, 1, 2.5)
    const away = ramp(t, 8.6, 9.4)
    const x = -60 + (spot.x + 60) * come
    const y = -130 + (spot.y + 130) * come
    return { x: x + (270 - x) * away, y: Math.min(-4, y + (-60 - y) * away + (away ? Math.sin(t * 6) * 8 : 0)), face: away || i % 2 === 0 ? 1 : -1, moving: true }
  } },
  back: (t) => {
    const { i, k } = sweep(t)
    const arc = (b: number, from: number, to: number) => Array.from({ length: 21 }, (_, n) => {
      const a = Math.PI * (1 - (from + (to - from) * n / 20))
      const r = ARCH.r - b * ARCH.step
      return `${n ? 'L' : 'M'}${ARCH.x + Math.cos(a) * r} ${ARCH.y - Math.sin(a) * r}`
    }).join('')
    const press = t > 2.4 && t < 8.6 ? Math.abs(Math.sin((t - 2.4) * Math.PI * 6 / 6.2)) : 0
    return [
      { art: RAINBOW.flatMap((c, b) => [line(arc(b, 0, 1), b % 2 ? '#ffffff' : '#eceaf4', ARCH.step + 0.5), ...(b < i || t > 8.6 ? [line(arc(b, 0, 1), c, ARCH.step + 0.5)] : b === i && k > 0.01 ? [line(b % 2 ? arc(b, 1 - k, 1) : arc(b, 0, k), c, ARCH.step + 0.5)] : [])]) },
      ...[112, 428].map(x => ({ x: x + 35, y: G + 2, s: 1.5, art: PUFF })),
      { x: 72, y: G, art: [both(box(-32, -4 - press * 9, 64, 8, 4), '#ff8fb1', '#fff', 2), line(`M-18 0L18 ${-press * 8}M18 0L-18 ${-press * 8}`, '#8a7a9c', 3)] },
      { x: 270, y: 168, s: 0.8, art: cloud(t > 8.6 ? 'happy' : 'sad') },
    ]
  },
  front: t => [...(t > 2.6 && t < 8.6 ? shout('Хлюп!', 74, 96, (t - 2.6) % 1, 0.02, RAINBOW[sweep(t).i]!, 22) : []), ...shout('Ой, бліда…', 290, 120, t, 1.1, '#fff', 24), ...shout('ГОТОВО!', 270, 110, t, 8.7, '#ffe08a', 40), ...(t > 8.8 ? sparkle(t, 270, 70, 9) : [])],
}

/** The Moon cannot sleep, and the frog who was afraid to sing sings it a lullaby */
const lullaby: Finale = {
  night: t => 0.22 * ramp(t, 5, 8),
  hero: [[0, WAIT], [1.5, 120], [7.6, 120], [8, 120, 0, { face: 1 }], [9.6, 148], [11, 148]],
  friend: { who: 'frog', track: [[0, -60], [2.2, 206, 0, { hop: 30, hops: 4 }], [3, 206], [7, 206, 0, { hop: 6, hops: 6, face: 1 }], [11, 206, 0, { face: 1 }]] },
  back: (t) => {
    const sleepy = ramp(t, 4, 6.4)
    const r = 58
    const lid = -10 - 13 + sleepy * 13
    const cap = ramp(t, 6.6, 7.2)
    return [{ x: 356, y: 92 + Math.sin(t * 1.6) * 4, r: t < 3 ? Math.sin(t * 7) * 7 : Math.sin(t * 1.6) * 3, art: [
      fill(oval(0, 0, 112), 'glow'), both(oval(0, 0, r), '#fff0b8', '#f0c95a', 4), fill(`${oval(-34, 26, 7)}${oval(36, -26, 8)}${oval(22, 40, 5)}`, '#f7dc8c'),
      ...(sleepy > 0.9
        ? [asleep(-8, 20), fill(oval(0, 18, 5, 4 + Math.sin(t * 4) * 2), INK)]
        : [fill(`${oval(-20, -10, 12, 13)}${oval(20, -10, 12, 13)}`, '#fff'), fill(`${oval(-20, -8, 5, 6)}${oval(20, -8, 5, 6)}`, INK), fill(`${box(-34, -25, 28, lid + 26, 2)}${box(6, -25, 28, lid + 26, 2)}`, '#fff0b8'), line(`M-32 ${lid + 1}H-8M8 ${lid + 1}H32`, '#e0b95a', 2.5), sleepy > 0.2 ? line('M-6 18q6 4 12 0', INK, 3) : line('M-9 22q9 -9 18 0', INK, 3)]),
      fill(`${oval(-36, 10, 8, 5)}${oval(36, 10, 8, 5)}`, '#ffb38a', 0.7),
      ...(cap ? [{ ...both(`M-46 ${-38 - (1 - cap) * 90}Q-18 ${-104 - (1 - cap) * 90} 46 ${-78 - (1 - cap) * 90}Q70 ${-60 - (1 - cap) * 90} 72 ${-34 - (1 - cap) * 90}Q52 ${-58 - (1 - cap) * 90} 40 ${-44 - (1 - cap) * 90}Q0 ${-66 - (1 - cap) * 90} -46 ${-38 - (1 - cap) * 90}Z`, '#8a9bf0', '#fff', 3), o: cap }, { ...fill(oval(73, -28 - (1 - cap) * 90, 9), '#fff'), o: cap }] : []),
    ] }]
  },
  front: t => [
    ...shout('Не спиться!', 330, 190, t, 0.8, '#ffe08a', 28), ...shout('Ла-ла-ла…', 190, 96, t, 3, '#8fd98f', 26),
    ...(t > 3 && t < 7.4
      ? [0, 1, 2, 3].map((i) => {
          const k = (t * 0.45 + i / 4) % 1
          return { x: 236 + k * 80, y: 140 - k * 60 + Math.sin(k * 9 + i) * 9, o: Math.sin(k * Math.PI), art: [{ text: i % 2 ? '♫' : '♪', size: 26, f: candyColor(i) }] }
        })
      : []),
    ...(t > 7
      ? [0, 1, 2].map((i) => {
          const k = (t * 0.4 + i / 3) % 1
          return { x: 300 - k * 40, y: 86 - k * 60, s: 0.6 + k * 0.7, o: Math.sin(k * Math.PI), art: [{ text: 'Хр-р', size: 17, f: '#fff' }] }
        })
      : []), ...shout('Тс-с-с!', 130, 110, t, 8, '#fff', 28),
  ],
}

/** The Wind cries over the lantern it took: nobody had invited it. The ant does — and all the lanterns come home */
const invite: Finale = {
  night: t => 0.22 * ramp(t, 6.4, 8),
  hero: [[0, WAIT], [1.4, 120], [2.9, 120], [3.2, 120, 0, { hop: 14 }], [4.6, 120], [5.4, 120, 0, { hop: 20 }], [7.2, 150], [11, 150, 0, { hop: 22, hops: 8, face: 1 }]],
  friend: [
    { who: 'snail', track: [[0, -80], [1.8, 52], [7, 52], [7.8, 72], [11, 72, 0, { hop: 12, hops: 8, face: 1 }]] },
    { who: 'frog', track: [[0, -140], [2.2, 4, 0, { hop: 24, hops: 4 }], [6.6, 4], [7.8, 228, 0, { hop: 46, hops: 3 }], [11, 228, 0, { hop: 30, hops: 6, face: 1 }]] },
    { who: 'ladybug', track: t => ({ x: -60 + 130 * ramp(t, 0.6, 2.2) + 42 * ramp(t, 6.8, 8), y: -92 + Math.sin(t * 5) * 8, moving: true }) },
  ],
  back: (t) => {
    const mood = t < 4.5 ? 'sad' : t < 5.5 || t > 7.6 ? 'happy' : 'blow'
    const spin = t > 4.7 && t < 5.5 ? (t - 4.7) * 450 : 0
    const rope = ramp(t, 6, 6.8)
    return [
      ...(rope ? [{ o: rope, art: [line('M14 44Q240 74 466 44', '#fff', 3)] }, { x: 8, y: 48, s: 0.8, art: PUFF }, { x: 472, y: 48, s: 0.8, art: PUFF }] : []),
      ...[0, 1, 2, 3, 4, 5].map((i) => {
        const k = ramp(t, 6.2 + i * 0.22, 7.4 + i * 0.22)
        const x = [52, 104, 156, 324, 376, 428][i]!
        return { x: x + (1 - k) * 420, y: 62 - Math.abs(i - 2.5) * 2.4 + (1 - k) * 60 + Math.sin(k * 9) * 12 * (1 - k), r: (1 - k) * 200 + Math.sin(t * 2 + i) * 5, o: k ? 1 : 0, art: lamp(candyColor(i)) }
      }),
      { x: 356, y: 128 + Math.sin(t * 2.4) * 5 - (t > 8 ? Math.abs(Math.sin(t * 5)) * 10 : 0), r: spin, s: 0.95, art: windy(t, mood) },
    ]
  },
  front: (t) => {
    const p = poseAt([[0, 298, 148], [5.2, 298, 148], [6.4, 240, 74]], t)
    const on = ramp(t, 6.4, 7)
    const fly = poseAt([[0, 146, 150], [3.2, 146, 150], [4.3, 300, 130]], t)
    return [
      ...(t > 5.5 && t < 7.8 ? gust(t, ramp(t, 5.5, 5.9) * (1 - ramp(t, 7.2, 7.8))) : []),
      ...(on ? [bigLantern(p.x, p.y, on, '#ff8f9c')] : [{ x: p.x, y: p.y, s: 0.9, art: [both(box(-24, -8, 48, 58, 17), '#8f84c4', '#fff', 4), fill(box(-12, -13, 24, 7, 3), '#e0b04a')] }]),
      ...[0, 1, 2, 3, 4, 5].filter(i => t > 7.4 + i * 0.22).map(i => ({ x: [52, 104, 156, 324, 376, 428][i]!, y: 76 - Math.abs(i - 2.5) * 2.4, art: [fill(oval(0, 0, 34), 'glow')] })),
      ...(t > 2.8 && t < 4.5 ? [{ x: fly.x, y: fly.y - Math.sin(ramp(t, 3.2, 4.3) * Math.PI) * 40, r: Math.sin(t * 8) * 10, art: LETTER }] : []),
      ...shout('А я?..', 400, 70, t, 1.4, '#8fd1f2', 30), ...shout('Ходи з нами!', 190, 96, t, 3, '#ffe08a', 28), ...shout('УР-Р-РА!', 340, 60, t, 4.7, '#fff', 40), ...shout('СВЯТО!', 240, 170, t, 8, '#ffe08a', 46), ...(t > 8 ? sparkle(t, 240, 110, 10) : []),
    ]
  },
}

/* ---------- Four lessons ---------- */

const s = SKY_OBSTACLES as Record<keyof typeof SKY_OBSTACLES, Obstacle>
const m = MEADOW_OBSTACLES as Record<keyof typeof MEADOW_OBSTACLES, Obstacle>
const h = HOUSE_OBSTACLES
export const SKY = {
  clouds: { room: ROOMS.clouds, finale: bowling, obstacles: [s.trampoline, s.sheep, s.plane, s.giant, s.bubble, s.sparrows, m.rainbow, s.pelican] },
  rainbow: { room: ROOMS.rainbow, finale: paint, obstacles: [s.train, m.laundry, s.rocket, m.butterflies, s.snowball, h.umbrella, h.carpet, m.windmill] },
  stars: { room: ROOMS.stars, finale: lullaby, obstacles: [s.stars, s.giant, s.moon, s.sheep, s.comet, h.ghost, m.dandelion, s.trampoline] },
  castle: { room: ROOMS.castle, finale: invite, obstacles: [s.bubble, s.rocket, s.sparrows, s.train, h.umbrella, s.snowball, s.plane, s.pelican] },
} satisfies Record<string, Run>
