import type { Finale, Obstacle, Room, Run } from './run'
import type { Item, Shape, Track } from './stage'
import { HOUSE_OBSTACLES, bigLantern, drop, sparkle } from './house'
import { candyColor } from './look'
import { SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/**
 * The desert: four lessons (dunes, canyon, inside the pyramid, the night storm). Everybody here only looks
 * dangerous: the cactus wants a hug, the mummy is a kitten. At the end the ladybug flies for the first time.
 */
const G = STAGE.ground
const INK = '#3b2a4f'
const END = WAIT + SLOT
const GREEN = '#5cb978'
const LEAF = '#459a60'
const SAND = '#e9bd74'
const ROCK = '#c98a5a'
const DARK = '#8a5a3a'

/* ---------- Who lives here ---------- */

type Mood = 'calm' | 'happy' | 'sad'
function face(y: number, mood: Mood, dx = 7, x = 0): Shape[] {
  return [
    ...(mood === 'happy'
      ? [line(`M${x - dx - 4} ${y}q4 -6 8 0M${x + dx - 4} ${y}q4 -6 8 0`, INK, 2.6)]
      : [fill(`${oval(x - dx, y, 3, 4)}${oval(x + dx, y, 3, 4)}`, INK)]),
    line(mood === 'sad' ? `M${x - 4} ${y + 13}q4 -5 8 0` : `M${x - 4} ${y + 9}q4 5 8 0`, INK, 2.4),
    fill(`${oval(x - dx - 5, y + 7, 3.4, 2.4)}${oval(x + dx + 5, y + 7, 3.4, 2.4)}`, '#ff8fb1', 0.7),
  ]
}
/** 92 high; `open` — arms spread for a hug, 0–1 */
function cactus(mood: Mood, open = 0, blooms = 1): Shape[] {
  const lift = 22 - open * 18
  return [
    line(`M-8 -42H${-28 - open * 8}V${-42 - lift}M8 -52H${28 + open * 8}V${-52 - lift}`, GREEN, 13),
    both(box(-16, -92, 32, 92, 16), GREEN, LEAF, 2),
    line('M-9 -30V-6M0 -34V-4M9 -30V-6', LEAF, 2),
    line('M-18 -72l-5 -2M18 -76l5 -2M-18 -24l-5 -2M18 -30l5 -2M-6 -88l-2 -5M7 -88l2 -5', '#fff', 1.8),
    ...Array.from({ length: blooms }, (_, i) => fill(oval([0, -34, 34, -10, 11][i]!, [-95, -62, -74, -90, -90][i]!, 6), ['#ff8fb1', '#ffd76b', '#ffb0d8', '#ffffff', '#ffd76b'][i]!)),
    ...face(-64, mood, 6),
  ]
}
function camel(step: number): Shape[] {
  const s = Math.sin(step) * 8
  return [
    line(`M-26 -36L${-26 + s} -2M26 -36L${26 - s} -2`, '#b97b4b', 8),
    line(`M-18 -36L${-18 - s} -2M18 -36L${18 + s} -2`, '#d39a66', 8),
    line('M-36 -48q-12 4 -10 20', '#b97b4b', 4),
    line('M34 -44Q56 -44 54 -78', '#d39a66', 13),
    fill(`${oval(0, -44, 39, 18)}${oval(-21, -58, 15, 14)}${oval(21, -58, 15, 14)}`, '#d39a66'),
    fill(oval(62, -82, 16, 10), '#d39a66'), fill(oval(50, -92, 4, 6), '#b97b4b'),
    both(box(-14, -60, 28, 22, 5), '#d9534f', '#ffd76b', 2.5),
    fill(oval(60, -86, 2.4), INK), line('M66 -77q5 3 9 -1', INK, 2),
  ]
}
const THORNS: Shape[] = [line('M-14 0L-18 -13M-8 0L-8 -18M0 0L2 -14M7 0L12 -19M13 0L20 -10', LEAF, 4)]
/** Flat stones piled up */
const ROCKS = (h: number): Shape[] => [
  both(`M-46 0L-42 ${-h * 0.36}L38 ${-h * 0.4}L46 0Z`, ROCK, DARK, 3),
  both(`M-34 ${-h * 0.37}L-38 ${-h * 0.68}L30 ${-h * 0.72}L36 ${-h * 0.39}Z`, '#d9a06e', DARK, 3),
  both(`M-26 ${-h * 0.69}L-20 ${-h}L24 ${-h * 0.96}L22 ${-h * 0.71}Z`, ROCK, DARK, 3),
  line(`M-28 ${-h * 0.18}h22M4 ${-h * 0.54}h16`, DARK, 2.5),
]
const FENNEC = (squash: number): Shape[] => [
  fill(oval(-22, -8, 17, 8), '#f0b36a'), fill(oval(-34, -10, 6), '#fff3e4'),
  both(`M-20 -38L-30 ${-72 + squash}L-4 -50ZM20 -38L30 ${-72 + squash}L4 -50Z`, '#f0b36a', '#d08f45', 2),
  fill(`M-18 -44L-25 ${-64 + squash}L-9 -50ZM18 -44L25 ${-64 + squash}L9 -50Z`, '#ffc3d2'),
  fill(oval(0, -12, 17, 13), '#f0b36a'), fill(oval(0, -34, 21, 17), '#f0b36a'), fill(oval(0, -28, 10, 8), '#fff3e4'),
  fill(`${oval(-8, -36, 3, 4)}${oval(8, -36, 3, 4)}`, INK), fill(oval(0, -30, 3, 2.2), INK), line('M-4 -26q4 4 8 0', INK, 2),
]
const TURTLE: Shape[] = [fill(oval(25, 4, 8, 7), '#a8d98a'), fill(oval(28, 2, 1.8), INK), both('M-22 10Q-22 -12 0 -12Q22 -12 22 10Z', GREEN, LEAF, 2.5), line('M-10 8L-6 -8M10 8L6 -8M-18 2H18', LEAF, 2)]
const WEED: Shape[] = [line(`${oval(0, 0, 17)}M-15 -6Q0 -18 13 8M-12 11Q-2 -14 16 -4M-4 16Q-16 2 4 -16M8 15Q14 0 -8 -14`, '#b0804a', 3)]
/** A snake's head, looking left */
const SNAKE_HEAD: Shape[] = [line('M-18 2h-9l-4 -3m4 3l-4 3', '#ff6f7d', 2), fill(oval(-4, 0, 17, 11), '#8fd16a'), fill(oval(-8, -6, 4), '#fff'), fill(oval(-9, -6, 2), INK), line('M-17 4q6 4 11 0', INK, 2)]
const KITTEN = (t: number): Shape[] => [
  line(`M20 -8Q38 -10 ${34 + Math.sin(t * 5) * 6} -36`, '#f0a35a', 8),
  fill(oval(0, -14, 21, 15), '#f0a35a'), both('M-17 -46L-18 -64L-5 -53H5L18 -64L17 -46Z', '#f0a35a', '#f0a35a', 2),
  fill(oval(0, -40, 21, 17), '#f0a35a'), line('M-4 -56v7M4 -56v7M0 -57v9', '#d07f38', 2.5), fill(oval(0, -12, 10, 9), '#fff3e4'),
  ...face(-42, 'happy', 8), line('M-18 -34l-10 -2M-18 -31l-10 2M18 -34l10 -2M18 -31l10 2', '#fff', 1.6),
]
/** Sand or bricks that fly out of the ground */
const spray = (t: number, x: number, h: number): Item[] => Array.from({ length: 9 }, (_, i) => {
  const k = (t * 1.5 + i / 9) % 1
  return { x: x + Math.sin(i * 2.4) * 20 * k, y: G - h * k, o: 1 - k * 0.5, s: 0.6 + k * 0.6, art: [fill(oval(0, 0, 12), i % 2 ? '#f6d79a' : SAND)] }
})

/* ---------- Obstacles ---------- */

const SAIL: Track = [[0, 124, -14], [0.5, 124, -14], [1.9, 310, -14, { hop: 18, hops: 3 }], [2.5, 316, -14]]
export const DESERT_OBSTACLES = {
  camel: {
    seconds: 2.6,
    hero: [[0, WAIT], [0.6, 126, -58, { hop: 34 }], [2, 312, -58], [2.6, END, 0, { hop: 18 }]],
    still: [0.5, 2.1],
    back: (t) => {
      const x = poseAt([[0, 126], [0.6, 126], [2, 312]], t).x
      return [...[180, 218, 256].map(at => ({ x: at, y: G, art: THORNS })), { x, y: G, art: camel(t > 0.6 && t < 2 ? t * 13 : 0) }]
    },
  },
  turtles: {
    seconds: 2.4,
    hole: [122, 280],
    hero: [[0, WAIT], [0.7, 104], [2, 300, 0, { hop: 26, hops: 4 }], [2.4, END]],
    back: t => [
      { art: [fill(`M122 ${G + 16}q20 -8 40 0t40 0t40 0t38 0V270H122Z`, '#d9a65a')] },
      ...[0, 1, 2].map(i => ({ x: 153 + i * 49, y: G + 10 + (1 - drop(t, i)) * 26, art: TURTLE })),
      { art: [fill(`M122 ${G + 26}q20 ${-8 + Math.sin(t * 5) * 3} 40 0t40 0t40 0t38 0V270H122Z`, '#c98f45')] },
    ],
  },
  geyser: {
    seconds: 2.5,
    hero: [[0, WAIT], [0.6, 128], [0.9, 128], [1.35, 138, -128], [2.1, 320, 0, { hop: 26 }], [2.5, END]],
    still: [0.9, 2.05],
    back: t => [
      { x: 236, y: G, art: ROCKS(100) },
      ...(t > 0.75 && t < 2 ? spray(t, 130, 128 * ramp(t, 0.75, 1.3) * (1 - ramp(t, 1.6, 2))) : []),
      { x: 130, y: G, r: t > 0.3 && t < 0.9 ? Math.sin(t * 60) * 3 : 0, art: [both('M-26 0Q-14 -12 0 -10Q14 -12 26 0Z', SAND, DARK, 2)] },
    ],
    front: t => shout('ПШШШ!', 150, 60, t, 0.95, '#fff3c9', 30),
  },
  cactus: {
    seconds: 2.4,
    hero: [[0, WAIT], [0.4, 96], [1.1, 96], [2.4, END]],
    back: (t) => {
      const bow = ramp(t, 0.4, 1) * (1 - ramp(t, 2, 2.4))
      return [
        { x: 190, y: G, r: -bow * 58, art: cactus(t > 0.4 ? 'happy' : 'calm') },
        { x: 246, y: G, s: 1.1, r: bow * 58, art: cactus(t > 0.4 ? 'happy' : 'calm') },
      ]
    },
    front: t => shout('Прошу!', 218, 70, t, 0.6, '#ffe08a', 28),
  },
  mirage: {
    seconds: 2.4,
    hero: [[0, WAIT], [0.8, 116], [1.2, 116], [2.4, END]],
    back: (t) => {
      const gone = ramp(t, 0.8, 1.4)
      return [{ x: 222 + Math.sin(t * 30) * 4 * gone, y: G - gone * 26, s: 1 + gone * 0.2, o: 1 - gone, art: [
        both(box(-58, -92, 116, 92, 3), '#f0c98a', '#c98f45', 3), both('M-30 -92Q-34 -128 0 -146Q34 -128 30 -92Z', '#5dbbea', '#fff', 3), fill(oval(0, -150, 5), '#ffd76b'),
        both('M-72 0V-112L-60 -128L-48 -112V0ZM48 0V-112L60 -128L72 -112V0Z', '#f6d79a', '#c98f45', 3), fill('M-20 0V-40Q-20 -62 0 -62Q20 -62 20 -40V0Z', '#8f6b9e'),
        line('M-64 -100v12M56 -100v12M-34 -78v10M34 -78v10', '#8f6b9e', 6),
      ] }]
    },
    front: t => shout('Пуф!', 222, 80, t, 0.85, '#fff', 32),
  },
  sail: {
    seconds: 2.5,
    hero: [[0, WAIT], [0.5, 124, -18, { hop: 18 }], [1.9, 310, -18, { hop: 18, hops: 3 }], [2.5, END, 0, { hop: 12 }]],
    still: [0.4, 2],
    back: (t) => {
      const p = poseAt(SAIL, t)
      const wind = 8 + 14 * ramp(t, 0.5, 0.8) * (1 - ramp(t, 1.9, 2.3))
      return [
        ...[155, 217, 279].map(x => ({ x, y: G, art: [fill('M-26 0Q-12 -18 0 -18Q12 -18 26 0Z', '#d9a65a')] })),
        { x: p.x, y: G + p.y, art: [line('M-12 -4V-104', DARK, 4), both(`M-9 -102Q${26 + wind} -78 ${14 + wind} -48L-9 -44Z`, '#ff8fb1', '#fff', 2.5), both('M-38 -6H38L28 6H-28Z', ROCK, DARK, 2.5)] },
        ...[-22, 22].map(dx => ({ x: p.x + dx, y: G + p.y + 7, r: p.x * 6, art: [both(oval(0, 0, 8), '#5dbbea', INK, 2.5), line('M-7 0H7', INK, 2)] })),
      ]
    },
  },
  fennec: {
    seconds: 2.5,
    hero: [[0, WAIT], [0.6, 130, -66, { hop: 32 }], [0.9, 130, -52], [1.8, 318, 0, { hop: 112, r: 360 }], [1.81, 319], [2.5, END]],
    still: [0.5, 1.8],
    back: t => [{ x: 130, y: G, art: FENNEC(t > 0.6 && t < 0.9 ? 18 : t > 0.9 && t < 1.1 ? -10 : 0) }, { x: 236, y: G, art: ROCKS(96) }],
    front: t => shout('Гоп!', 130, 80, t, 0.9, '#ffe08a', 30),
  },
  weeds: {
    seconds: 2.5,
    hero: [[0, WAIT], [0.3, 84], [2.1, 318, 0, { hop: 58, hops: 3 }], [2.5, END]],
    back: t => [0, 1, 2].map(i => ({ x: 159 + i * 114 - t * 60, y: G - 17 - Math.abs(Math.sin(t * 5 + i)) * 4, r: -t * 220, art: WEED })),
  },
  snake: {
    seconds: 2.5,
    hole: [122, 296],
    hero: [[0, WAIT], [0.7, 88], [0.95, 112, -9, { hop: 8 }], [2, 322, -9], [2.5, END, 0, { hop: 8 }]],
    back: (t) => {
      const x = 316 - 206 * ramp(t, 0.05, 0.75)
      const w = Math.sin(t * 12) * 2
      return [
        { x: 330, y: G, art: [line('M-18 -6H18M-13 -17H13M-8 -27H8', '#8fd16a', 12), line('M-12 -6h4M6 -6h4M-4 -17h4', '#ffd76b', 4)] },
        { art: [line(`M330 ${G - 3}Q${(x + 330) / 2 + 30} ${G - 3 + w} ${(x + 330) / 2} ${G - 3}T${x} ${G - 3}`, '#8fd16a', 13), line(`M${x + 22} ${G - 3}H322`, '#ffd76b', 3)] },
        { x, y: G - 5, art: SNAKE_HEAD },
      ]
    },
  },
  slide: {
    seconds: 2.6,
    hero: [[0, WAIT], [0.3, 84], [1.1, 190, -96], [1.25, 198, -97], [1.4, 212, -88, { r: 38 }], [2, 318, 0, { r: 38 }], [2.15, 330, 0, { r: 0 }], [2.6, END]],
    still: [1.15, 2.15],
    back: (t) => {
      const p = poseAt([[0, 198, -97], [1.25, 198, -97], [1.4, 212, -88, { r: 38 }], [2, 318, 0, { r: 38 }], [2.15, 330, 0, { r: 0 }]], t)
      return [
        { y: G, art: [both('M84 0L188 -95Q200 -102 212 -88L318 0Z', SAND, '#d9a65a', 3), line('M128 -22q16 -10 30 0M206 -50q18 -10 34 2', '#d9a65a', 3)] },
        { x: p.x, y: G + p.y, r: p.r, art: [both('M-30 -5H30Q24 5 0 5Q-24 5 -30 -5Z', '#e0b04a', '#fff3c9', 2)] },
      ]
    },
    front: t => shout('Ю-ху-у!', 262, 70, t, 1.35, '#fff', 30),
  },
  basket: {
    seconds: 2.7,
    hero: [[0, WAIT], [0.6, 130, -46, { hop: 30 }], [1.5, 132, -134], [1.7, 150, -134], [2.2, 320, 0, { hop: 16 }], [2.7, END]],
    still: [0.5, 2.2],
    back: (t) => {
      const h = 88 * ramp(t, 0.6, 1.5) * (1 - 0.5 * ramp(t, 1.9, 2.6))
      const body = Array.from({ length: 5 }, (_, i) => `Q${(i % 2 ? -14 : 14) * Math.min(1, h / 50)} ${-(i + 0.5) * h / 5} 0 ${-(i + 1) * h / 5}`).join('')
      return [
        { x: 236, y: G, art: [both(box(-34, -108, 68, 108, 3), '#d9a65a', DARK, 3), line('M-34 -81H34M-34 -54H34M-34 -27H34M0 -108V-81M-16 -81V-54M16 -54V-27M-8 -27V0', DARK, 2)] },
        { x: 130, y: G - 34, art: [line(`M0 0${body}`, '#8fd16a', 13)] },
        { x: 132, y: G - 36 - h, art: SNAKE_HEAD },
        { x: 130, y: G, art: [both('M-28 -36H28Q36 -16 24 0H-24Q-36 -16 -28 -36Z', '#e0a56c', DARK, 2.5), line('M-31 -24H31M-31 -12H31', DARK, 2)] },
        ...(t > 0.5 && t < 1.8 ? [0, 1].map(i => ({ x: 172 + i * 12, y: 130 - ((t * 60 + i * 24) % 50), art: [{ text: '♪', size: 22, f: candyColor(i + 1) }] })) : []),
      ]
    },
  },
  scarab: {
    seconds: 2.6,
    hero: [[0, WAIT], [0.6, 150, -58, { hop: 30 }], [2, 304, -58], [2.6, END, 0, { hop: 18 }]],
    back: (t) => {
      const x = poseAt([[0, 150], [0.6, 150], [2, 304], [2.6, 312]], t).x
      const leg = Math.sin(t * 24) * 4
      return [
        { x: x + 44, y: G, art: [line(`M-10 -8l${-6 + leg} 8M0 -8l${leg} 8M10 -8l${6 - leg} 8`, INK, 3), both(oval(2, -15, 17, 12), '#4c8fd6', '#2f5fa0', 2), line('M4 -26V-4', '#2f5fa0', 2), fill(oval(-13, -17, 8), '#2f5fa0'), fill(oval(-16, -19, 3), '#fff'), fill(oval(-17, -19, 1.5), INK)] },
        { x, y: G - 29, r: x * 2, art: [both(oval(0, 0, 29), '#d9a65a', DARK, 3), line('M-18 -10q8 -8 16 0M4 12q8 -8 16 0M-14 14q6 -6 12 0', DARK, 2.5)] },
      ]
    },
  },
  pillars: {
    seconds: 2.6,
    hole: [110, 302],
    hero: [[0, WAIT], [0.6, 92], [0.9, 137, -24, { hop: 16 }], [1.2, 182, -50, { hop: 16 }], [1.5, 228, -50, { hop: 16 }], [1.8, 273, -24, { hop: 16 }], [2.1, 318, 0, { hop: 16 }], [2.6, END]],
    back: t => [[137, 24], [182, 50], [228, 50], [273, 24]].map(([x, up], i) => ({ x: x!, y: G - up! + (1 - ramp(t, i * 0.2, 0.4 + i * 0.25)) * (up! + 34), art: [both(box(-14, 0, 28, 150), '#f0d09a', DARK, 2.5), line('M-5 14V150M5 14V150', '#c98f45', 2), both(box(-20, 0, 40, 11, 3), SAND, DARK, 2.5)] })),
  },
  sphinx: {
    seconds: 2.7,
    hero: [[0, WAIT], [0.4, 92], [1.3, 92], [2.7, END]],
    back: (t) => {
      const up = 72 * ramp(t, 1.05, 1.45)
      return [
        { x: 228, y: G, art: [fill(`M-60 0V${-up - 8}H-40V0ZM36 0V${-up - 8}H56V0Z`, '#d9a65a'), line('M-62 -4H-38M34 -4H58', '#c98f45', 8)] },
        { x: 228, y: G - up, art: [
          both('M-64 0V-18Q-60 -44 -20 -42H40Q66 -40 66 0Z', SAND, '#c98f45', 3), line('M64 -8q18 -4 14 -30', SAND, 8),
          both('M-74 -22L-62 -86Q-40 -104 -18 -86L-6 -22Z', '#5dbbea', '#ffd76b', 3), line('M-70 -36H-58M-66 -54H-58M-22 -36H-10M-22 -54H-14', '#ffd76b', 4),
          both(oval(-40, -58, 20, 23), '#f6d79a', '#c98f45', 2), ...face(-62, t > 1 ? 'happy' : 'calm', 8, -40),
        ] },
      ]
    },
    front: t => [...shout('Пароль?', 190, 80, t, 0.1, '#ffe08a', 28), ...shout('Привіт!', 104, 110, t, 0.65, '#8fd1f2', 26)],
  },
  jar: {
    seconds: 2.7,
    hero: [[0, WAIT], [0.6, 126, 0, { hop: 78 }], [2, 312], [2.2, 312], [2.7, END, 0, { hop: 74 }]],
    back: (t) => {
      const jar = poseAt([[0, 126], [0.7, 126], [2, 312]], t).x
      const look = Math.max(-3, Math.min(3, (jar - 226) / 18))
      return [{ x: 226, y: G, art: [
        both(box(-38, -20, 76, 20, 3), '#c98f45', DARK, 3), both('M-24 -20V-64Q-24 -84 0 -84Q24 -84 24 -64V-20Z', '#6b6796', INK, 3), both('M-25 -96L-26 -130L-8 -116H8L26 -130L25 -96Z', '#6b6796', INK, 3),
        both(oval(0, -98, 26, 21), '#6b6796', INK, 3), fill(`${oval(-10, -101, 7, 6)}${oval(10, -101, 7, 6)}`, '#ffe08a'), fill(`${oval(-10 + look, -101, 2.2, 5)}${oval(10 + look, -101, 2.2, 5)}`, INK),
        line('M-5 -88q5 4 10 0', '#ffe08a', 2), line('M-22 -72Q0 -60 22 -72', '#ffd76b', 5),
      ] }]
    },
    front: (t) => {
      const p = poseAt([[0, 126], [0.7, 126], [2, 312, 0, { hop: 5, hops: 7 }]], t)
      const walk = t > 0.7 && t < 2
      return [{ x: p.x, y: G + p.y - (walk ? 8 : 0), r: walk ? Math.sin(t * 16) * 4 : 0, art: [both('M-22 -84H22V-74Q44 -56 38 -24Q34 -2 22 0H-22Q-34 -2 -38 -24Q-44 -56 -22 -74Z', '#d9784f', DARK, 3), line('M-39 -46H39M-39 -30H39', '#ffe08a', 4), line('M-32 -38l8 -5l8 5l8 -5l8 5l8 -5l8 5l8 -5l8 5', '#fff3e4', 2.5)] }]
    },
  },
} satisfies Record<string, Obstacle>

/* ---------- Places ---------- */

/** A row of dunes far away, moving slower than the road */
function dunes(shift: number, y: number, colour: string, h = 40): Item {
  const step = 240
  return { x: -(((shift % step) + step) % step), y, art: [fill(`M0 120${[0, 1, 2].map(i => `L${i * step} ${h * 0.4}Q${i * step + 70} ${-h} ${i * step + 150} 0T${(i + 1) * step} ${h * 0.4}`).join('')}V120Z`, colour)] }
}
const PALM: Shape[] = [line('M0 0Q8 -34 -2 -70', '#b97b4b', 8), line('M-2 -70Q-24 -84 -36 -62M-2 -70Q-18 -62 -22 -46M-2 -70Q20 -86 34 -64M-2 -70Q16 -62 20 -48M-2 -70Q0 -90 14 -96', GREEN, 7), fill(`${oval(-6, -64, 4)}${oval(4, -64, 4)}`, '#b97b4b')]
const STONES: Shape[] = [fill(oval(-10, -5, 13, 8), '#d39a66'), fill(oval(9, -4, 9, 6), '#b97b4b')]
const GLYPHS = (i: number): Shape[] => [
  both(box(-30, -34, 60, 68, 3), '#e9c88e', '#b8863c', 3),
  ...(i % 2
    ? [line('M-18 -14Q0 -28 18 -14Q0 0 -18 -14Z', INK, 2.5), fill(oval(0, -14, 5), INK), line('M-18 14l6 -6l6 6l6 -6l6 6l6 -6l6 6', '#4c8fd6', 3)]
    : [fill(`${oval(-12, 0, 7, 5)}${oval(0, -2, 4)}${oval(10, -5, 6)}`, '#b5573c'), line('M-14 4v8M-6 3v9M2 2v10M13 -11l4 -7', '#b5573c', 2), fill(oval(0, -22, 5), '#ffb43d'), line('M-18 22H18', '#4c8fd6', 3)]),
]
const ROOMS = {
  dunes: {
    wall: '#a9def2', floor: SAND, board: '#f6d79a', stripe: '', pit: '#b97b4b',
    far: c => [{ x: 396, y: 48, art: [fill(oval(0, 0, 70), 'glow'), fill(oval(0, 0, 24), '#ffd76b')] }, dunes(c * 0.12, 130, '#f3d6a0', 50), dunes(c * 0.3 + 90, 168, '#eecb8b', 34)],
    decor: i => [{ x: 8, y: G, s: 0.9, art: i % 3 === 1 ? PALM : STONES }],
  },
  canyon: {
    wall: '#ffd0a8', floor: '#d98f5f', board: '#eda876', stripe: '', pit: '#8f4f3f',
    far: c => [{ x: 350, y: 120, art: [fill(oval(0, 0, 110), 'glow'), fill(oval(0, 0, 34), '#ff9f6b')] }, ...[0, 1, 2].map(i => ({ x: ((i * 230 - c * 0.14) % 690 + 690) % 690 - 100, y: G, art: [fill('M-74 0L-58 -104H48L70 0Z', '#e8a07a'), fill('M-64 -62H60L64 -44H-68Z', '#d98f6b')] })), dunes(c * 0.32, 176, '#e39a6a', 24)],
    decor: i => [{ x: 10, y: G, art: i % 2 ? STONES : THORNS }],
  },
  pyramid: {
    wall: '#cfa25f', stripe: '#d6ab69', floor: '#a8714b', board: '#8a5a3a',
    decor: i => [{ x: 26, y: 104, art: GLYPHS(i) }],
  },
  night: {
    wall: '#4a4685', floor: '#a98a86', board: '#c2a49a', stripe: '', pit: '#2f2a55',
    far: c => [...Array.from({ length: 14 }, (_, i) => ({ x: (i * 83) % 480, y: 14 + (i * 47) % 110, art: [fill(oval(0, 0, 1.2 + (i % 3) * 0.6), '#fff', 0.9)] })), { x: 400, y: 46, art: [fill(oval(0, 0, 50), 'glow'), fill(oval(0, 0, 20), '#fff3c9')] }, dunes(c * 0.12, 136, '#5d5796', 50), dunes(c * 0.3 + 90, 172, '#736aa3', 34)],
    decor: i => [{ x: 8, y: G, s: 0.9, art: i % 3 === 1 ? PALM : STONES }],
  },
} satisfies Record<string, Room>

/* ---------- Finales ---------- */

/** Nobody hugs the cactus because of its thorns; the ant knits it a sweater */
const hug: Finale = {
  hero: [[0, WAIT], [1.6, 236], [2.1, 276], [2.5, 176, 0, { hop: 40, face: 1 }], [5, 176, 0, { face: 1 }], [5.8, 300], [7, 302], [11, 302, 0, { hop: 18, hops: 8, face: 1 }]],
  back: (t) => {
    const knit = ramp(t, 3, 5) * 5
    const bounce = t > 7 ? Math.abs(Math.sin((t - 7) * 2 * Math.PI)) * -10 : 0
    const arms = t < 2.2 ? ramp(t, 0.6, 1.2) : ramp(t, 5, 5.5)
    return [
      { x: 350, y: G + bounce, s: 1.25, art: [
        ...cactus(t > 5 ? 'happy' : 'sad', arms, t > 6.4 ? 5 : 0),
        ...[0, 1, 2, 3, 4].filter(i => i < knit).map(i => fill(box(-19, -10 - i * 8, 38, 8.5, 2), i % 2 ? '#fff3e4' : '#ff8fb1')),
        ...(t > 2.4 && t < 5 ? [fill(oval(-8, -54 + ((t * 30) % 22), 2.4, 3.4), '#5dbbea')] : []),
      ] },
      ...(t > 2.8 && t < 5.1 ? [{ x: 210, y: G - 12, r: t * 500, art: [both(oval(0, 0, 12), '#ff8fb1', '#e26b92', 2), line('M-11 -3Q0 -12 11 -3M-11 4Q0 -5 11 4', '#ffc3d2', 2)] }, { x: 210, y: G - 14, art: [line(`M6 0Q60 ${30 + Math.sin(t * 9) * 12} 120 ${-knit * 9}`, '#ff8fb1', 3)] }] : []),
    ]
  },
  front: t => [...shout('Обійми?', 350, 60, t, 0.7, '#8fd98f', 26), ...shout('Ой, колюче!', 220, 110, t, 2.1, '#ff8fb1', 26), ...(t > 6
    ? [0, 1, 2].map((i) => {
        const k = (t * 0.5 + i / 3) % 1
        return { x: 326 + Math.sin(k * 5 + i * 2) * 26, y: 110 - k * 80, o: 1 - k, art: [{ text: '❤️', size: 18 + i * 3 }] }
      })
    : [])],
}

/** The hill under the ant is a sleeping whale; its fountain is the best swing in the desert */
const whale: Finale = {
  hero: [[0, WAIT], [1.6, 214], [2.4, 214], [3.5, 214, -82], [4.4, 214, -82], [5, 214, -140], [8.8, 214, -140, { hop: 26, hops: 6, r: 720 }], [8.81, 214, -140], [9.4, 214, -82], [10.2, 70, 0, { hop: 10, face: 1 }], [11, 70, 0, { hop: 16, hops: 2, face: 1 }]],
  still: [2.4, 9.4],
  back: (t) => {
    const up = 112 * (1 - ramp(t, 2.3, 3.5))
    const jet = ramp(t, 4.4, 5) * (1 - ramp(t, 8.8, 9.3))
    return [
      ...(jet ? spray(t, 214, 60 * jet).map(item => ({ ...item, y: item.y! - 80 })) : []),
      { x: 230, y: G + up, art: [
        both('M120 -16Q140 -40 134 -72Q150 -84 158 -66Q172 -86 186 -70Q180 -44 156 -38Q150 -10 130 4Z', '#4c8fd6', '#2f5fa0', 3),
        both('M-134 10Q-140 -84 -20 -84Q90 -84 140 10Z', '#5da4e6', '#2f5fa0', 3), fill('M-132 10Q-126 -26 -70 -22Q10 -14 40 10Z', '#dcefff'), line('M-104 -2q30 -8 70 4M-84 -12q30 -4 60 4', '#a9cdee', 2.5),
        ...(t > 4.2 ? [line('M-92 -40q6 -8 12 0', INK, 3)] : t > 3 ? [fill(oval(-86, -42, 5, 6), INK), fill(oval(-84, -44, 1.8), '#fff')] : [line('M-92 -42q6 6 12 0', INK, 3)]),
        line('M-126 -22Q-104 -12 -84 -22', INK, 3), fill(oval(-72, -30, 7, 4), '#ff8fb1', 0.7),
      ] },
    ]
  },
  front: t => [
    { art: [fill(box(-320, G - 2, 1000, 80), '#d98f5f'), fill(box(-320, G - 2, 1000, 6), '#eda876')] },
    ...(t > 1.8 && t < 3.6 ? [0, 1, 2, 3].map(i => ({ x: 110 + i * 76, y: G - Math.abs(Math.sin(t * 14 + i)) * 16, art: [fill(oval(0, 0, 8), '#eda876')] })) : []),
    ...shout('Хр-р-р…', 130, 120, t, 0.6, '#8fd1f2', 26), ...shout('ФУХ!', 214, 90, t, 4.4, '#8fd1f2', 38), ...(t > 5 && t < 9 ? sparkle(t, 214, 60) : []),
  ],
}

/** The terrible mummy is a kitten that got tangled in a bandage */
const mummy: Finale = {
  night: t => 0.42 * (1 - ramp(t, 4.8, 5.4)),
  hero: [[0, WAIT], [1.4, 150], [1.8, 120, 0, { hop: 12, face: 1 }], [2.6, 196], [3, 196], [4.8, 60], [5.2, 60, 0, { face: 1 }], [6.2, 180], [11, 180, 0, { hop: 20, hops: 8, face: 1 }]],
  back: (t) => {
    const off = ramp(t, 3, 4.8)
    const x = 330 + Math.sin(t * 3) * 8 * (1 - off)
    const ant = poseAt([[2.6, 196], [3, 196], [4.8, 60]], t).x
    const top = -100 + 100 * off
    const ball = poseAt([[0, 256], [5.6, 256], [11, 256, 0, { hop: 46, hops: 8 }]], t)
    return [
      { x: 330, y: G - (t > 6 ? Math.abs(Math.sin((t - 6) * 5)) * 12 : 0), o: ramp(t, 3, 3.4), art: KITTEN(t) },
      ...(off < 1
        ? [{ x, y: G, art: [
            both(`M-26 0V${top + 22}Q-26 ${top} 0 ${top}Q26 ${top} 26 ${top + 22}V0Z`, '#fff6e6', '#d9c6a0', 2.5),
            line(Array.from({ length: 9 }, (_, i) => -8 - i * 11 + ((t * (off ? 60 : 0)) % 11)).filter(y => y > top + 8 && y < -2).map(y => `M-25 ${y}l50 -7`).join('') || 'M0 0', '#d9c6a0', 2.5),
            ...(off < 0.1 ? [line('M-22 -56H-52M-22 -48H-50', '#fff6e6', 10), fill(`${oval(-10, -80, 7)}${oval(10, -80, 7)}`, INK), fill(`${oval(-10, -80, 3)}${oval(10, -80, 3)}`, '#ffe08a')] : []),
          ] }]
        : []),
      ...(t < 5.2 ? [{ y: G - 10, art: [line(`M${x - 22} ${t > 2.8 ? top * 0.5 : 6}Q${(x + ant) / 2} ${14 + Math.sin(t * 12) * 8} ${t > 2.8 ? ant + 14 : 218} ${t > 2.8 ? -12 : 7}`, '#fff6e6', 8)] }] : [{ x: ball.x, y: G - 12 + ball.y, r: t * 300, art: [both(oval(0, 0, 13), '#fff6e6', '#d9c6a0', 2.5), line('M-11 -4Q0 -14 11 -4M-12 4Q0 -6 12 4', '#d9c6a0', 2.5)] }]),
    ]
  },
  front: t => [...shout('У-у-у!', 330, 80, t, 0.8, '#e7e2f2', 32), ...shout('Няв!', 330, 110, t, 4.9, '#ffd76b', 36), ...(t > 6.4 ? sparkle(t, 256, 110) : [])],
}

/** The storm carries the ant away; the ladybug forgets that she is afraid to fly */
const whirl = (t: number) => ({ x: 206 + Math.cos(t * 5) * 34, y: -104 - Math.sin(t * 2.5) * 14 })
const storm: Finale = {
  hero: (t) => {
    if (t < 2.6) return poseAt([[0, WAIT], [1.4, 150], [2, 150], [2.6, 240, -100, { hop: 20 }]], t)
    if (t < 5.4) return { ...whirl(t), r: t * 220, moving: false }
    const from = whirl(5.4)
    return poseAt([[5.4, from.x, from.y], [6.2, 250, -128], [7.6, 130, 0], [8, 130, 0, { face: 1 }], [11, 130, 0, { hop: 18, hops: 6, face: 1 }]], t)
  },
  still: [2, 7.5],
  friend: {
    who: 'ladybug',
    track: (t) => {
      const from = whirl(5.4)
      return poseAt([[0, 340, 0, { face: -1 }], [3.6, 340, 0, { face: -1 }], [4, 340, 0, { hop: 10, face: -1 }], [5.4, from.x, from.y - 34], [6.2, 250, -164], [7.6, 136, -38], [8.4, 330, -70], [9.6, 360, -110, { face: -1 }], [11, 300, -84, { face: -1 }]], t)
    },
  },
  back: (t) => {
    const x = 206 + 330 * (1 - ramp(t, 0.6, 2.2)) - 480 * ramp(t, 6, 7.6)
    return [{ x, y: G, art: Array.from({ length: 8 }, (_, i) => line(`M${-12 - i * 8 + Math.sin(t * 9 + i) * 7} ${-8 - i * 21}q${12 + i * 8} 14 ${24 + i * 16} 0`, i % 2 ? '#c2a49a' : '#e9d3bd', 11, 0.85)) }]
  },
  front: (t) => {
    const y = -70 + 130 * ramp(t, 7.8, 9)
    const on = ramp(t, 9, 9.4)
    return [...shout('Ой-ой-ой!', 210, 60, t, 2.7, '#ffe08a', 28), ...shout('Я лечу!', 330, 110, t, 4, '#ff8fb1', 32), ...(t > 7.8 ? [bigLantern(230, y, on, '#5dbbea')] : []), ...(t > 9.4 ? sparkle(t, 230, y + 20, 8) : [])]
  },
}

/* ---------- Four lessons ---------- */

const d = DESERT_OBSTACLES as Record<keyof typeof DESERT_OBSTACLES, Obstacle>
const h = HOUSE_OBSTACLES
export const DESERT = {
  dunes: { room: ROOMS.dunes, finale: hug, obstacles: [d.camel, d.turtles, d.geyser, d.cactus, d.sail, d.mirage, d.weeds, d.fennec] },
  canyon: { room: ROOMS.canyon, finale: whale, obstacles: [d.snake, d.slide, d.sphinx, d.pillars, d.basket, h.carpet, d.scarab, h.gap] },
  pyramid: { room: ROOMS.pyramid, finale: mummy, obstacles: [d.jar, d.turtles, h.web, d.fennec, h.mirror, d.geyser, h.crates, d.mirage] },
  night: { room: ROOMS.night, finale: storm, obstacles: [d.weeds, d.snake, d.camel, h.carpet, d.sail, d.basket, d.cactus, d.scarab] },
} satisfies Record<string, Run>
