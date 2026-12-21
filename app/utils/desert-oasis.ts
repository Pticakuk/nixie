import type { Finale, Obstacle, Room } from './run'
import type { Item, Shape, Track } from './stage'
import { GOLD, GRASS, INK, ROSE, STONES, along, deck, ding, dunes, mirage } from './desert-kit'
import { TURTLE } from './desert-dawn'
import { SHELL, snail } from './forest-night'
import { blade, drop, mix, pulse, splash } from './forest-kit/draw'
import { FOLLOW, SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/** Desert, lesson 4 (docs/worlds/desert.md): midday in the oasis. The finale: Крапка the ladybird is afraid to come down from the palm */
const G = STAGE.ground
const END = WAIT + SLOT
const REST = FOLLOW + SLOT
const LEAF = '#3f9960'
const LIGHT = '#7ccb6b'
const WATER = '#58bfe0'
const WAVE = '#d3f3fb'
const BARK = '#c08f5c'

const smile = (x: number, y: number, k = 1): Shape => line(`M${x - 5 * k} ${y}q${5 * k} ${5 * k} ${10 * k} 0`, INK, 2.2)
const dots = (x: number, y: number, dx: number, k = 1): Shape => fill(`${oval(x - dx, y, 3 * k, 4 * k)}${oval(x + dx, y, 3 * k, 4 * k)}`, INK)
const arcs = (x: number, y: number, dx: number): Shape => line(`M${x - dx - 4} ${y}q4 -6 8 0M${x + dx - 4} ${y}q4 -6 8 0`, INK, 2.4)
const lids = (x: number, y: number, dx: number): Shape => line(`M${x - dx - 4} ${y}q4 4 8 0M${x + dx - 4} ${y}q4 4 8 0`, INK, 2.2)

/** A round shore instead of a straight cut */
const bank = (x: number, k: number): Shape[] => [fill(`M${x - k * 3} ${G + 3}Q${x + k * 20} ${G + 8} ${x + k * 15} ${G + 34}Q${x + k * 10} ${G + 66} ${x + k * 24} ${G + 100}V${G + 900}H${x - k * 3}Z`, '#a9d67d'), line(`M${x - k * 1} ${G + 4}Q${x + k * 20} ${G + 8} ${x + k * 15} ${G + 34}Q${x + k * 10} ${G + 66} ${x + k * 24} ${G + 100}`, '#86bd62', 3)]
/** Water in the hole between `a` and `b`, the near waves hide what stands in it */
const pond = (a: number, b: number): Shape[] => [fill(`M${a} ${G - 1}H${b}V${G + 900}H${a}Z`, WATER), fill(`M${a} ${G - 1}H${b}V${G + 8}H${a}Z`, '#8bd8ec')]
const waves = (a: number, b: number, w: number, y = 12): Item => {
  const n = Math.floor((b - a) / 24)
  const step = (b - a) / n
  return { art: [fill(`M${a} ${G + y}${Array.from({ length: n }, () => `q${step / 2} -7 ${step} 0`).join('')}V${G + y + 60}H${a}Z`, WATER), line(`M${a + 4} ${G + y}${Array.from({ length: n }, (_, i) => `q${step / 2 - (i ? 0 : 2)} ${-7 + Math.sin(w * 2 + i)} ${step - (i ? 0 : 4)} 0`).join('')}`, WAVE, 2.6), line(`M${a + 30} ${G + y + 18}h26M${b - 70} ${G + y + 26}h32`, WAVE, 2.6, 0.7), ...bank(a, 1), ...bank(b, -1)] }
}

/** A palm: the crown's middle is at `lean`, −h. Seven wide leaves, dates in a heavy bunch on one side */
const crown = (sway: number, s = 1): Shape[] => [[-66, 8], [-58, -26], [-30, -48], [8, -54], [42, -40], [64, -14], [60, 18]].flatMap(([x, y], i) => blade([0, 0], [x! * 0.55 * s, (y! - 30) * 0.8 * s], [(x! + sway) * s, (y! + Math.abs(x!) * 0.24) * s], 8 * s, i % 2 ? LIGHT : '#62b967', LEAF))
const dates = (x: number, y: number): Shape[] => [line(`M${x - 4} ${y - 14}L${x} ${y - 2}`, '#b8863c', 2.4), fill([[-7, 0], [0, -2], [7, 0], [-4, 6], [4, 6], [-8, 8], [8, 8], [0, 12]].map(([a, b]) => oval(x + a!, y + b!, 4, 4.6)).join(''), '#b8652f'), fill([[-7, -1], [1, 4], [6, -1]].map(([a, b]) => oval(x + a!, y + b!, 1.4)).join(''), '#f0a868')]
const trunk = (h: number, lean: number, w = 8): Shape[] => {
  const n = Math.round(h / 17)
  const at = (k: number) => ({ x: lean * k * k, y: -h * k })
  return [
    both(`M${-w * 1.5} 4Q${-w} ${-h * 0.5} ${lean - w * 0.7} ${-h}H${lean + w * 0.7}Q${w} ${-h * 0.5} ${w * 1.5} 4Z`, BARK, '#94683d', 2.2),
    line(Array.from({ length: n }, (_, i) => {
      const p = at((i + 0.6) / n)
      return `M${(p.x - w * 0.8).toFixed(1)} ${(p.y - 2).toFixed(1)}q${w * 0.8} 5 ${w * 1.6} 0`
    }).join(''), '#94683d', 2, 0.75),
  ]
}
const PALM = (h: number, lean: number, sway = 0, s = 1): Shape[] => [...trunk(h, lean, 8 * s), ...dates(lean + 13, -h + 16), ...crown(sway, s).map(shape => ({ ...shape, d: moved(shape.d!, lean, -h) }))]
/** Moves a path made of absolute M and Q only */
function moved(d: string, x: number, y: number): string {
  let i = 0
  return d.replace(/-?\d+(?:\.\d+)?(?:e-?\d+)?/g, v => String(Number(v) + (i++ % 2 ? y : x)))
}

/* ---------- 1. The hammock ---------- */

const HAMMOCK = (sag: number): Shape[] => [
  line(`M-58 -20Q-50 -10 -40 -4M58 -20Q50 -10 40 -4`, '#a4764a', 3), both(`M-44 -8Q0 ${sag} 44 -8Q34 ${sag + 22} 0 ${sag + 24}Q-34 ${sag + 22} -44 -8Z`, '#ff9fbd', '#d96d92', 2.4), line(`M-34 2Q0 ${sag + 8} 34 2M-28 10Q0 ${sag + 16} 28 10`, '#fff', 4, 0.75),
]
/** Twisted like a sweet; `turn` moves the stripes */
const CANDY = (turn: number): Shape[] => [
  line('M-58 -20L-36 -4M58 -20L36 -4', '#a4764a', 3.4), both('M-36 -6L-48 -16V14ZM36 -6L48 -16V14Z', '#ffc2d4', '#d96d92', 2), both(oval(0, 0, 36, 17), '#ff9fbd', '#d96d92', 2.4),
  line([0, 1, 2, 3].map((i) => {
    const k = ((i / 4 + turn) % 1 + 1) % 1
    const x = -32 + k * 64
    const h = 15 * Math.sqrt(Math.max(0, 1 - (x / 36) ** 2))
    return `M${x.toFixed(1)} ${(-h).toFixed(1)}q7 ${h.toFixed(1)} 0 ${(h * 2).toFixed(1)}`
  }).join(''), '#fff', 5, 0.85),
]

/* ---------- 2. Flamingos ---------- */

/** Asleep on one leg. `leg` −1 or 1 — which one is down, 0 — both */
const FLAMINGO = (leg: number, change: number, awake: boolean): Shape[] => {
  const limb = (x: number, up: boolean) => (up ? `M${x} -58L${x + 13} -44L${x - 4} ${-40 - change * 6}` : `M${x} -58V8`)
  return [
    line(limb(6, leg < 0), '#e58aa2', 4), line(limb(-7, leg > 0), '#f29db3', 4),
    fill('M-30 -80Q-38 -62 -20 -60Z', '#ff8fae'), fill(oval(-2, -72, 23, 17), '#ffb3c8'), fill(oval(-6, -74, 14, 10), '#ff9ab8'), line('M-15 -74q5 7 10 0M-5 -74q5 7 10 0', '#f27a9e', 2.4),
    line('M14 -78Q36 -82 26 -104Q16 -120 26 -128', '#ffb3c8', 9.5), fill(oval(29, -129, 11, 9.5), '#ffc3d4'), both('M37 -133Q52 -130 48 -116Q42 -120 36 -123Z', '#fff3e4', '#e0a58a', 1.5), fill('M48 -123Q50 -118 48 -115Q44 -118 43 -121Z', INK),
    ...(awake ? [fill(oval(30, -131, 4, 5), '#fff'), fill(oval(31, -130, 2.4), INK), fill(oval(25, -124, 4.5, 3), '#ff5f86')] : [line('M25 -131q4 4 8 0', INK, 2.2)]),
  ]
}
const BIRDS = [104, 160, 216, 272]
const BEAT = [0.45, 0.92, 1.34, 1.72]
const legAt = (t: number, i: number): number => {
  const turns = BEAT.filter(b => t >= b).length
  return i === 3 && turns === 4 ? 0 : turns % 2 ? -1 : 1
}

/* ---------- 3. The sleepy hippo ---------- */

const HIPPO: Shape[] = [fill(oval(-8, 8, 66, 24), '#a79bc9'), fill(oval(-14, -2, 46, 9), '#b9aed8'), line('M-70 0q-9 -5 -8 -13', '#a79bc9', 5)]
const MUZZLE = (open: number, awake: boolean): Shape[] => [
  fill(oval(0, 12, 26, 15 + open * 5), '#9a8dbf'), ...(open > 0.1 ? [fill(oval(6, 6 - open * 2, 21, 4 + open * 15), '#e57f95'), fill(oval(5, 12 + open * 4, 13, 5), '#f7a9b6'), fill(`${box(-5, -8 * open - 6, 7, 9 * open, 2)}${box(13, -8 * open - 6, 7, 9 * open, 2)}${box(-5, 13 * open, 7, 8 * open, 2)}${box(13, 13 * open, 7, 8 * open, 2)}`, '#fff')] : []),
  fill(`${oval(-18, -22 - open * 14, 6, 7)}`, '#8f80b8'), fill(`${oval(0, -24 - open * 14, 6, 7)}`, '#8f80b8'), fill(oval(0, -8 - open * 16, 26, 15), '#a79bc9'), fill(oval(15, -6 - open * 18, 17, 12), '#bcb1da'), fill(`${oval(12, -11 - open * 18, 2.4, 1.8)}${oval(23, -11 - open * 18, 2.4, 1.8)}`, '#6d5f96'),
  awake ? fill(`${oval(-13, -13 - open * 16, 3, 4)}${oval(-1, -14 - open * 16, 3, 4)}`, INK) : lids(-7, -12 - open * 16, 6), fill(oval(-10, -4 - open * 14, 4.5, 3), ROSE, 0.7),
]
const DRAGONFLY = (flap: number): Shape[] => [fill(`M0 -2L-15 ${-12 - flap * 5}L-9 ${-1 - flap * 3}ZM0 -2L13 ${-13 - flap * 5}L12 ${-2 - flap * 3}Z`, '#fff', 0.85), line('M-13 1L9 -2', '#3aa6a0', 4), fill(oval(11, -3, 4), '#3aa6a0'), fill(oval(12.5, -4, 1.4), '#fff')]
const swim = (t: number) => mix(164, 214, ramp(t, 0.8, 2.35))
const rise = (t: number) => 15 * (1 - ramp(t, 0.05, 0.4)) + Math.sin(t * 5) * 1.4 * pulse(t, 0.4, 2.6)

/* ---------- 4. The water wheel ---------- */

const HUB = { x: 196, y: G - 62, r: 56 }
/** Degrees; the first bucket waits low on the left */
const spin = (t: number, w = 0) => Math.sin(w * 0.8) * 5 * (1 - ramp(t, 0, 0.35)) + 300 * Math.min(1, Math.max(0, (t - 0.55) / 1.95))
const bucket = (i: number, t: number, w = 0) => {
  const a = ((150 - i * 60 + spin(t, w)) * Math.PI) / 180
  return { x: HUB.x + Math.cos(a) * HUB.r, y: HUB.y + Math.sin(a) * HUB.r }
}
const seated = (i: number, t: number) => ({ x: bucket(i, t).x - 2, y: bucket(i, t).y + 15 - G, moving: false })
const PAIL: Shape[] = [both('M-21 -3L-17 17H17L21 -3Z', '#d98e4e', '#94683d', 2.2), line('M-19 5H19', '#f3c48a', 3)]
const SPOKES: Shape[] = [line(oval(0, 0, 52), '#a4764a', 7), line(oval(0, 0, 36), BARK, 3), line([0, 60, 120].map((a) => {
  const x = Math.cos((a * Math.PI) / 180) * 54
  const y = Math.sin((a * Math.PI) / 180) * 54
  return `M${-x} ${-y}L${x} ${y}`
}).join(''), BARK, 5), both(oval(0, 0, 9), '#f3c48a', '#94683d', 2.4)]
const FROGLET: Shape[] = [fill(oval(0, -4, 11, 9), '#6fd08a'), fill(`${oval(-6, -13, 5)}${oval(6, -13, 5)}`, '#6fd08a'), fill(`${oval(-6, -13, 3.2)}${oval(6, -13, 3.2)}`, '#fff'), fill(`${oval(-5, -13, 1.7)}${oval(7, -13, 1.7)}`, INK), smile(0, -5), line('M-10 -2L-17 -14M10 -2L17 -14', '#6fd08a', 4)]

/* ---------- 5. The juggler ---------- */

const APE = { x: 196, y: G - 58 }
const MONKEY = (reach: number, mood: 'happy' | 'oops'): Shape[] => [
  line('M13 -6Q34 2 30 -18Q28 -28 36 -28', '#a4694a', 4.5), line(`M-11 -20Q-26 -18 -30 ${-34 - reach * 8}M11 -20Q26 -18 30 ${-34 + reach * 8}`, '#a4694a', 6), fill(oval(0, -14, 16, 16), '#b9785a'), fill(oval(0, -11, 10, 11), '#f3d3b3'), line('M-10 -2q-8 2 -10 6M10 -2q8 2 10 6', '#a4694a', 6),
  fill(`${oval(-18, -41, 7)}${oval(18, -41, 7)}`, '#b9785a'), fill(`${oval(-18, -41, 4)}${oval(18, -41, 4)}`, '#f3d3b3'), fill(oval(0, -41, 18, 16), '#b9785a'), fill(oval(0, -37, 13.5, 11.5), '#f3d3b3'), line('M-5 -56q4 -8 9 -5', '#a4694a', 3.4),
  mood === 'happy' ? arcs(0, -40, 6) : dots(0, -41, 6, 0.9), ...(mood === 'happy' ? [smile(0, -34)] : [fill(oval(0, -32, 3, 3.6), INK)]), fill(`${oval(-10, -35, 3.4, 2.4)}${oval(10, -35, 3.4, 2.4)}`, ROSE, 0.7),
]
const COCONUT: Shape[] = [both(oval(0, 0, 11), '#9a6a43', '#6d4729', 2), line('M-6 -5q5 -4 10 -1M-5 4q4 3 9 1', '#c9986a', 2)]
const BANANA: Shape[] = [both('M-11 -7Q-5 8 12 5Q14 8 9 11Q-11 14 -15 -5Z', '#ffd84d', '#d9a62b', 1.8)]
/** The ring the things fly in */
const ring = (k: number) => ({ x: APE.x - Math.cos(k * Math.PI * 2) * 47, y: APE.y - 83 - Math.sin(k * Math.PI * 2) * 26 })

/* ---------- 6. The crocodile's smile ---------- */

const TEETH = Array.from({ length: 9 }, (_, i) => 98 + i * 19)
/** Looks to the left, the smile is as long as the road */
const CROCODILE = (clean: number, joy: boolean): Shape[] => [
  both(`M230 ${G + 3}Q226 ${G - 78} 266 ${G - 82}Q310 ${G - 80} 344 ${G - 32}Q360 ${G - 14} 384 ${G - 10}Q356 ${G + 4} 320 ${G + 3}Z`, '#6dbb63', '#418a49', 2.6),
  fill(`M278 ${G - 82}l8 -11l8 13l11 -8l5 14l12 -5l3 14Z`, '#418a49'),
  both(`M86 ${G - 17}Q90 ${G - 2} 112 ${G}H262V${G - 22}Z`, '#8fd07c', '#418a49', 2.6), fill(`M92 ${G - 50}H262V${G - 14}H92Z`, '#b9475f'), fill(`M110 ${G - 18}Q180 ${G - 34} 252 ${G - 18}Z`, '#ee8a9c'),
  both(`M82 ${G - 52}Q78 ${G - 74} 100 ${G - 74}Q160 ${G - 66} 214 ${G - 78}Q232 ${G - 104} 258 ${G - 96}Q280 ${G - 84} 270 ${G - 48}Q170 ${G - 54} 82 ${G - 52}Z`, '#6dbb63', '#418a49', 2.6),
  ...TEETH.flatMap((x, i) => {
    const f = clean > i ? '#ffffff' : '#ecd58d'
    const edge = clean > i ? '#b9d3e6' : '#c9a957'
    return [both(`M${x - 8} ${G - 52}Q${x} ${G - 30} ${x + 8} ${G - 52}Z`, f, edge, 1.5), both(`M${x - 8} ${G - 14}Q${x} ${G - 33} ${x + 8} ${G - 14}Z`, f, edge, 1.5)]
  }),
  line(`M86 ${G - 14}H262`, '#8fd07c', 6), fill(`${oval(95, G - 68, 3.4, 2.4)}${oval(107, G - 69, 3.4, 2.4)}`, '#418a49'),
  fill(oval(240, G - 92, 13, 14), '#8fd07c'), ...(joy ? [line(`M232 ${G - 92}q8 -10 16 0`, INK, 3)] : [fill(oval(239, G - 93, 8.5, 9.5), '#fff'), fill(oval(236, G - 92, 4.6), INK)]), fill(oval(250, G - 66, 8, 5), ROSE, 0.7),
]
const BRUSH: Shape[] = [line('M-20 16L12 -14', '#5dbbea', 6), { ...both(box(-12, -7, 24, 10, 3), '#fff', '#a9c9e0', 1.8) }]
const PLOVER = (wing: number): Shape[] => [line('M-3 -2v6M4 -2v6', '#e0903f', 2.4), both(oval(0, -10, 13, 9), '#fff', '#8f9fd0', 2), fill(`M-6 -14Q-22 ${-16 - wing * 12} -20 ${-4 - wing * 10}Q-10 -4 2 -8Z`, '#8f9fd0'), fill(oval(10, -18, 7.5), '#fff'), fill('M4 -22Q10 -29 17 -21Z', '#5f6fa8'), fill(oval(12, -18, 1.9), INK), fill('M16 -18l9 3l-9 2Z', '#ffb43d')]
const cleaner: Track = [[0, WAIT], [0.4, 78], [0.62, 84], [2.1, 262], [2.9, END]]

/* ---------- 7. The turtles again ---------- */

const ROWS = [144, 188, 232]
const LAST = 276
const hops: Track = [[0, WAIT], [0.6, 92], [0.95, 144, -9, { hop: 24 }], [1.28, 188, -9, { hop: 26 }], [1.61, 232, -9, { hop: 26 }], [1.98, LAST, -9, { hop: 26 }], [2.3, 326, 0, { hop: 22 }], [2.9, END]]

/* ---------- 8. Somebody up there ---------- */

const BOOT: Shape[] = [both('M-6 -12H4V-3Q12 -3 12 2Q12 5 8 5H-6Z', '#f0505f', '#b92f43', 1.8), line('M-6 -11H4', '#fff', 3)]
/** Two leaves of the low palm bend down: up one, down the other */
const bent = (t: number) => ramp(t, 0.85, 1.1) * (1 - ramp(t, 2.55, 2.85))
const arch = (x: number) => 0 + (x <= 186 ? -82 * Math.sin((Math.min(1, Math.max(0, (x - 96) / 90)) * Math.PI) / 2) : -82 * Math.cos((Math.min(1, (x - 186) / 108) * Math.PI) / 2) ** 1.15)
const over = (track: Track) => (t: number) => {
  const p = poseAt(track, t)
  const slope = (arch(p.x + 4) - arch(p.x - 4)) / 8
  return { x: p.x, y: arch(p.x), r: Math.max(-34, Math.min(34, Math.atan(slope) * 57.3)) * ramp(p.x, 92, 110) * (1 - ramp(p.x, 276, 294)), moving: p.moving }
}
const climb: Track = [[0, WAIT], [0.45, 88], [1.15, 88], [1.75, 186], [2.35, 300], [2.95, END]]
const climb2: Track = [[0, FOLLOW], [0.5, 32], [1.1, 40], [1.95, 160], [2.5, 278], [2.95, REST]]

export const OASIS = {
  hammock: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.25, 78], [0.6, 160, -30, { hop: 44 }], [0.62, 160, -30, { o: 0 }], [1.58, 160, -34, { o: 0 }], [1.6, 160, -34, { o: 1 }], [2.2, 316, 0, { hop: 66, r: 360 }], [2.21, 316], [2.95, END]],
    still: [0.4, 2.2],
    friend: snail([[0, FOLLOW], [0.8, 76], [1.1, 104], [1.25, 96, 0, { face: 1 }], [2.05, 264], [2.95, REST]]),
    back: (t, w) => {
      const turns = t < 1.1 ? (t - 0.62) * 3.4 : 1.6 - (t - 1.1) * 5.5
      const twisted = t > 0.62 && t < 2.8
      const rock = Math.sin(w * 1.3) * 5 * (1 - ramp(t, 0, 0.4)) + Math.sin(t * 13) * 5 * pulse(t, 1.1, 2.8)
      return [
        { x: 94, y: G, art: PALM(112, -10, Math.sin(w) * 3) }, { x: 228, y: G, art: PALM(118, 12, Math.sin(w + 1) * 3) },
        { x: 160 + rock * 0.5, y: G - 44, r: rock, art: twisted ? CANDY(turns) : HAMMOCK(t > 0.5 && t < 0.62 ? 22 : 10) },
        ...(t > 0.62 && t < 1.58 ? [{ x: 160, y: G - 60, r: Math.sin(t * 30) * 9, art: [line('M-5 0Q-9 -11 -4 -18M6 0Q10 -11 15 -16', '#a84a28', 2.4), fill(`${oval(-4, -19, 3)}${oval(15, -17, 3)}`, '#ff8fb1')] }] : []),
      ]
    },
    front: t => [...shout('Гоп!', 160, 92, t, 0.35, '#fff', 26), ...shout('Ой, голова…', 296, 112, t, 2.1, '#a9d8ff', 24)],
  },
  flamingos: {
    seconds: 2.9,
    hero: [[0, WAIT], [0.4, 78], [0.8, 136, 2, { hop: 16 }], [1.22, 192, 2, { hop: 16 }], [1.62, 248, 2, { hop: 16 }], [2, 312, 0, { hop: 18 }], [2.9, END]],
    friend: snail([[0, FOLLOW], [0.6, 60], [2.35, 270], [2.9, REST]]),
    back: (t, w) => [
      { art: [fill(`M74 ${G + 1}H310Q322 ${G + 20} 296 ${G + 26}H92Q62 ${G + 20} 74 ${G + 1}Z`, WATER), line(`M100 ${G + 16}h30M176 ${G + 20}h34M250 ${G + 15}h26`, WAVE, 2.8)] },
      ...BIRDS.map((x, i) => {
        const b = Math.max(0, ...BEAT.map(v => pulse(t, v - 0.08, v + 0.22)))
        return { x, y: G + 3 - b * 5, r: Math.sin(w * 0.9 + i) * 1.6, art: FLAMINGO(legAt(t, i), b, i === 3 && t > BEAT[3]!) }
      }),
    ],
    front: t => [...BIRDS.flatMap((x, i) => splash(x + (i % 2 ? 7 : -7), G + 6, t, BEAT[i]!, 5, WAVE)), ...shout('Ой…', 302, 56, t, 1.8, '#ffc3d4', 24)],
  },
  hippo: {
    seconds: 2.95,
    hole: [84, 304],
    hero: (t) => {
      if (t < 0.8) return poseAt([[0, WAIT], [0.3, 72], [0.72, swim(0) + 16, -4, { hop: 28 }], [0.8, swim(0) + 16, -4]], t)
      if (t < 2.3) return { x: swim(t) + 16, y: -4 + rise(t) * 0.8, moving: false }
      return poseAt([[2.3, swim(2.3) + 16, -4], [2.65, 326, 0, { hop: 30 }], [2.95, END]], t)
    },
    still: [0.5, 2.6],
    friend: snail((t) => {
      if (t < 0.85) return poseAt([[0, FOLLOW], [0.45, 60], [0.82, swim(0) - 32, -3, { hop: 20 }], [0.85, swim(0) - 32, -3]], t)
      if (t < 2.38) return { x: swim(t) - 32, y: -3 + rise(t) * 0.8 }
      return poseAt([[2.38, swim(2.38) - 32, -3], [2.75, 304, 0, { hop: 34 }], [2.95, REST]], t)
    }),
    back: (t, w) => {
      const x = swim(t)
      const open = pulse(t, 1.15, 2.2) ** 0.7
      const y = G + rise(t)
      const away = ramp(t, 1.15, 1.7)
      return [
        { art: pond(84, 304) }, { x, y: y + 2, art: HIPPO }, { x: x + 56, y: y - 4, r: open * -8, art: MUZZLE(open, t > 0.4 && t < 1.1) },
        { x: x + 72 + away * 34 + Math.sin(t * 9) * 5 * away, y: y - 24 - away * 62 + Math.sin(w * 2) * 1.2, art: DRAGONFLY(away ? Math.sin(t * 50) : Math.sin(w * 2) * 0.3) },
      ]
    },
    front: (t, w) => [
      waves(84, 304, w),
      ...[0, 1, 2].map((i) => {
        const k = (w * 0.6 + i / 3) % 1
        return { x: swim(t) + 70 + i * 8, y: G + 8 - k * 16, s: 0.5 + k * 0.6, o: 1 - k, art: [line(oval(0, 0, 4.5), '#fff', 2)] }
      }),
      ...shout('А-а-а-ах…', swim(1.5) + 60, 92, t, 1.25, '#e6dcff', 26), ...splash(swim(0.75), G + 8, t, 0.72, 7, WAVE),
    ],
  },
  wheel: {
    seconds: 2.95,
    hole: [126, 266],
    hero: (t) => {
      const a = seated(0, 0.55)
      if (t < 0.55) return poseAt([[0, WAIT], [0.22, 88], [0.5, a.x, a.y, { hop: 22 }], [0.55, a.x, a.y]], t)
      const b = seated(0, 2.15)
      return t < 2.15 ? seated(0, t) : poseAt([[2.15, b.x, b.y], [2.4, 300, 0, { hop: 12 }], [2.95, END]], t)
    },
    still: [0.3, 2.35],
    friend: snail((t) => {
      const at = 0.95
      const a = seated(1, at)
      if (t < at) return poseAt([[0, FOLLOW], [0.5, 84], [0.62, 92], [0.92, a.x, a.y, { hop: 16 }], [at, a.x, a.y]], t)
      const b = seated(1, 2.5)
      return t < 2.5 ? seated(1, t) : poseAt([[2.5, b.x, b.y], [2.75, 300, 0, { hop: 10 }], [2.95, REST]], t)
    }),
    back: (t, w) => [
      { art: pond(126, 266) }, { art: [both(`M${HUB.x - 5} ${HUB.y}L${HUB.x - 44} ${G + 4}H${HUB.x - 32}L${HUB.x} ${HUB.y + 14}L${HUB.x + 32} ${G + 4}H${HUB.x + 44}L${HUB.x + 5} ${HUB.y}Z`, '#b98050', '#94683d', 2)] },
      { x: HUB.x, y: HUB.y, r: spin(t, w) + 30, art: SPOKES }, { ...bucket(3, t, w), y: bucket(3, t, w).y - 1, art: FROGLET },
    ],
    front: (t, w) => [
      ...[0, 1, 2, 3, 4, 5].flatMap((i): Item[] => {
        const p = bucket(i, t, w)
        return [{ x: p.x, y: p.y, r: Math.sin(t * 6 + i) * 4, art: PAIL }, ...(t > 0.6 && t < 2.5 && i % 2 ? [{ x: p.x - 10, y: p.y + 26, o: 0.8, art: [drop(0, 0, 3, WAVE)] }] : [])]
      }),
      waves(126, 266, w, 10), ...shout('Як видно!', 196, 40, t, 1.25, GOLD, 26), ...splash(266, G + 4, t, 2.15, 7, WAVE), ...splash(268, G + 4, t, 2.45, 6, WAVE), ...shout('Хлюп!', 292, 118, t, 2.2, '#a9d8ff', 26),
    ],
  },
  juggler: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.5, 92], [1, 100], [1.75, 270], [1.85, 282], [2.35, 282], [2.95, END]],
    friend: snail([[0, FOLLOW], [0.5, 46], [0.55, 46], [0.56, 46, 0, { o: 0 }], [2.5, 286, 0, { o: 0 }], [2.51, 286], [2.95, REST]]),
    back: (t, w) => [
      { x: APE.x, y: G, art: [...trunk(58, 0, 13), ...[[-58, 6], [-40, -14], [40, -14], [58, 6]].flatMap(([x, y], i) => blade([0, -56], [x! * 0.5, y! - 78], [x!, y! - 46], 7, i % 2 ? LIGHT : '#62b967', LEAF))] },
      { x: APE.x, y: APE.y + 2, r: Math.sin(w * 2) * 2, art: MONKEY(Math.sin(w * 7 + t * 4), t > 1.2 && t < 2 ? 'oops' : 'happy') },
      ...[0, 1, 2, 3].map((i) => {
        const p = ring((w * 0.42 + t * 0.2 + i / 4) % 1)
        return { ...p, r: w * 160 + i * 70, art: COCONUT }
      }),
    ],
    front: (t) => {
      const k1 = ramp(t, 0.68, 1)
      const k2 = ramp(t, 1.6, 2.05)
      const start = { x: 42, y: G - 22 }
      const lap = ring(0.12 + (t - 1) * 1.3)
      const top = ring(0.12 + 0.78)
      const paw = { x: 292, y: G - 46 }
      const p = t < 1 ? { x: mix(start.x, ring(0.12).x, k1), y: mix(start.y, ring(0.12).y, k1) - Math.sin(k1 * Math.PI) * 34 } : t < 1.6 ? lap : t < 2.2 ? { x: mix(top.x, paw.x, k2), y: mix(top.y, paw.y, k2) - Math.sin(k2 * Math.PI) * 30 } : { x: mix(paw.x, 282, ramp(t, 2.2, 2.45)), y: mix(paw.y, G - 22, ramp(t, 2.2, 2.45)) }
      const b = ramp(t, 2.15, 2.6)
      return [
        ...(t > 0.56 && t < 2.51 ? [deck(mix(46, 286, ramp(t, 1, 2.3))), { ...p, r: t > 0.68 && t < 2.1 ? (t - 0.68) * 500 : 0, art: SHELL }] : []),
        ...(t > 2.15 && t < 2.9 ? [{ x: mix(APE.x + 30, 316, b), y: mix(APE.y - 36, G - 8, b) - Math.sin(b * Math.PI) * 26, r: b * 300, art: BANANA }] : []),
        ...shout('Це мій друг!', 130, 124, t, 1.08, '#fff', 26), ...shout('Ой!', 250, 84, t, 1.5, '#ffe1c9', 24), ...ding(292, 130, t, 2.02),
      ]
    },
  },
  crocodile: {
    seconds: 2.9,
    hero: cleaner,
    friend: snail([[0, FOLLOW], [0.6, 44], [2.2, 214], [2.45, 246], [2.9, REST]]),
    back: (t, w) => {
      const p = poseAt(cleaner, t)
      const clean = t < 0.62 ? 0 : t > 2.35 ? 9 : Math.min(8, Math.max(0, (p.x + 10 - 98) / 19))
      return [
        { y: Math.sin(w * 1.2) * 0.8, art: CROCODILE(clean, t > 2.2) },
        { x: 112 + Math.sin(w) * 2 + ramp(t, 0.4, 1) * 40, y: G - 78 - pulse(t, 0.35, 1.1) * 18, art: PLOVER(t > 0.35 && t < 1.1 ? Math.sin(t * 40) : 0) },
      ]
    },
    front: (t, w) => {
      const p = poseAt(cleaner, t)
      const hand = { x: p.x + 14, y: G - 34 + Math.sin(t * 30) * 9 }
      return [
        ...(t < 0.42 ? [{ x: mix(138, 92, ramp(t, 0.15, 0.42)), y: mix(G - 88 + Math.sin(w * 2) * 2, G - 34, ramp(t, 0.15, 0.42)), r: -20, art: BRUSH }] : t < 2.2 ? [{ ...hand, r: Math.sin(t * 30) * 8, art: BRUSH }] : t < 2.6 ? [{ x: mix(hand.x, 150, ramp(t, 2.2, 2.6)), y: hand.y - ramp(t, 2.2, 2.6) * 50, r: t * 500, o: 1 - ramp(t, 2.4, 2.6), art: BRUSH }] : []),
        ...TEETH.flatMap((x, i) => {
          const from = 0.68 + i * 0.165
          const k = (t - from) / 0.75
          return k <= 0 || k >= 1 ? [] : [{ x, y: G - 34 - k * 22, s: 0.7 + k * 0.5, o: 1 - k * k, art: [both(oval(-7, 4, 7), '#fff', '#b9dff0', 1.4), both(oval(6, 0, 8.5), '#fff', '#b9dff0', 1.4), both(oval(-1, -9, 5.5), '#fff', '#b9dff0', 1.4)] }]
        }),
        ...shout('Шур-шур-шур!', 170, 106, t, 0.8, '#fff', 24), ...ding(104, G - 78, t, 2.15), ...ding(196, G - 84, t, 2.3), ...shout('Дзинь!', 180, 100, t, 2.08, GOLD, 30),
      ]
    },
  },
  turtles: {
    seconds: 2.9,
    hole: [104, 312],
    hero: hops,
    friend: snail([[0, FOLLOW], [0.75, 88], [0.95, 118, -10, { hop: 10 }], [1.55, 190, -10], [2.35, 284, -10], [2.55, 300, 0, { hop: 8 }], [2.9, REST]]),
    back: (t, w) => {
      const fall = ramp(t, 0.1, 0.55)
      const dive = ramp(t, 1.45, 1.6)
      const up = ramp(t, 1.72, 1.94)
      return [
        { art: pond(104, 312) },
        ...ROWS.map((x, i) => {
          const press = pulse(t, 0.9 + i * 0.33, 1.2 + i * 0.33) + pulse(t, 1.1 + i * 0.35, 1.5 + i * 0.35) * 0.6
          // the smallest one sits on the top, falls nearest and swims on to be the last one
          const level = 2 - i
          if (i === 0) {
            const at = dive < 1 ? x : LAST
            return { x: mix(188, at, t < 1.6 ? fall : 1), y: G + 5 - level * 20 * (1 - fall) - pulse(t, 0.1, 0.55) * 26 + dive * 34 * (1 - up) + press * 4 + pulse(t, 1.94, 2.2) * 4, s: 0.94, r: Math.sin(w * 1.5) * 3 * (1 - fall), art: TURTLE(t > 2.2 ? 1 : Math.sin(w)) }
          }
          return { x: mix(188, x, fall), y: G + 5 - level * 20 * (1 - fall) + press * 4 + Math.sin(w * 1.2 + i) * 1.2, r: Math.sin(w * 1.5 + i) * 2 * (1 - fall), art: TURTLE(Math.sin(w + i) * 0.5) }
        }),
      ]
    },
    front: (t, w) => [waves(104, 312, w, 18), ...splash(144, G + 14, t, 0.48, 6, WAVE), ...splash(232, G + 14, t, 0.5, 6, WAVE), ...splash(LAST, G + 14, t, 1.8, 7, WAVE), ...shout('Привіт!', 188, 108, t, 0.12, '#d8ffd0', 26), ...shout('І ще раз!', 262, 100, t, 1.85, GOLD, 24)],
  },
  above: {
    seconds: 2.95,
    hero: over(climb),
    still: [1.8, 2.35],
    friend: snail(over(climb2)),
    back: (t, w) => {
      const k = bent(t)
      const sway = Math.sin(w) * 4 * (1 - k)
      const tip = { x: mix(112, 90, k) + sway, y: mix(G - 92, G + 2, k) }
      const tip2 = { x: mix(262, 300, k) + sway, y: mix(G - 94, G + 2, k) }
      return [
        { x: 186, y: G, art: trunk(80, 0, 10) },
        { x: 186, y: G - 80, art: [[-46, -34], [-18, -50], [18, -50], [46, -34]].flatMap(([x, y], i) => blade([0, 0], [x! * 0.6, y! * 1.2], [x! + sway, y!], 8, i % 2 ? LIGHT : '#62b967', LEAF)) },
        { art: [both(`M186 ${G - 84}C${mix(160, 150, k)} ${mix(G - 122, G - 84, k)} ${mix(130, 108, k)} ${mix(G - 116, G - 48, k)} ${tip.x} ${tip.y}C${mix(128, 122, k)} ${mix(G - 88, G - 16, k)} ${mix(158, 160, k)} ${mix(G - 84, G - 62, k)} 186 ${G - 70}Z`, LIGHT, LEAF, 2.5), both(`M186 ${G - 84}C${mix(212, 232, k)} ${mix(G - 122, G - 82, k)} ${mix(244, 272, k)} ${mix(G - 116, G - 42, k)} ${tip2.x} ${tip2.y}C${mix(246, 262, k)} ${mix(G - 88, G - 12, k)} ${mix(214, 220, k)} ${mix(G - 84, G - 62, k)} 186 ${G - 70}Z`, LIGHT, LEAF, 2.5)] },
      ]
    },
    front: (t, w) => {
      const k = ramp(t, 0.08, 0.5)
      const p = poseAt(climb, t)
      return [
        ...(t < 0.62 ? [{ x: mix(214, 106, k), y: mix(26 + Math.sin(w * 2) * 2, G - 38, k), r: k * 380, s: 1.3, art: BOOT }] : t < 1.1 ? [{ x: 88 + 12, y: G - 52 - pulse(t, 0.62, 0.9) * 8, r: Math.sin(t * 20) * 14, s: 1.3, art: BOOT }] : t < 1.3 ? [{ x: p.x + 4, y: G + arch(p.x) - 44, s: 1 - ramp(t, 1.1, 1.3), art: BOOT }] : []),
        ...shout('Агов…', 262, 46, t, 0.55, '#ffd3d8', 22), ...shout('Чий це?', 96, 116, t, 0.68, '#fff', 24), ...shout('Вжух!', 250, 84, t, 1.9, GOLD, 28),
      ]
    },
  },
} satisfies Record<string, Obstacle>

/* ---------- The finale: Крапка ---------- */

const TOP = { x: 336, y: G - 138 }
/** The leaf that becomes a lift: its tip goes down slowly */
const lower = (t: number) => ramp(t, 7, 8.9)
const lift = (t: number) => {
  const k = lower(t)
  return { bend: { x: mix(286, 246, k), y: mix(TOP.y - 22, TOP.y - 6, k) }, tip: { x: mix(222, 208, k), y: mix(TOP.y + 14, G + 4, k) } }
}
/** A place on that leaf: u from the palm (0) to the tip (1) */
const along2 = (t: number, u: number) => {
  const { bend, tip } = lift(t)
  const v = 1 - u
  return { x: v * v * TOP.x + 2 * v * u * bend.x + u * u * tip.x, y: v * v * TOP.y + 2 * v * u * bend.y + u * u * tip.y - G }
}
const seat = (t: number) => {
  const u = mix(0.36, 1, ramp(t, 7.1, 8.9))
  const p = along2(t, u)
  return { x: p.x, y: t > 8.88 ? 0 : p.y - 2, r: -14 * pulse(t, 7.2, 8.8) }
}
const trunkX = (y: number) => TOP.x - 14 - 14 * (1 - y / (TOP.y - G)) ** 1.5
const climber = (t: number) => {
  if (t < 3.6) return poseAt([[0, FOLLOW], [1.8, 138], [3, 138], [3.6, 296]], t)
  if (t < 6) {
    const k = ramp(t, 3.6, 4)
    const y = -112 * Math.min(1, Math.max(0, (t - 3.8) / 1.9))
    return { x: mix(296, trunkX(y) - 2, k), y: y - 12 * k, r: -86 * k }
  }
  if (t < 6.4) return poseAt([[6, trunkX(-112) - 2, -124, { r: -86 }], [6.4, along2(6.4, 0.36).x, along2(6.4, 0.36).y - 2, { hop: 10 }]], t)
  const p = seat(t)
  return { ...p, moving: false, face: t > 9 || t < 7 ? 1 as const : -1 as const }
}
const dot = (t: number) => {
  const home = { x: TOP.x + 10, y: TOP.y - G - 8 }
  if (t < 6.65) {
    const no = t > 2.4 && t < 3.3
    return { x: home.x + Math.sin(t * 42) * 1.1 * (1 - ramp(t, 5.6, 6.2)), y: home.y, r: 0, face: no && Math.floor(t * 7) % 2 ? 1 as const : -1 as const, moving: false }
  }
  const s = seat(Math.max(7, t))
  const on = { x: s.x + (t > 9 ? -4 : 4), y: s.y - 33 }
  if (t < 7) {
    const k = ramp(t, 6.65, 7)
    return { x: mix(home.x, on.x, k), y: mix(home.y, on.y, k) - Math.sin(k * Math.PI) * 12, r: 0, face: -1 as const, moving: false }
  }
  return { ...on, r: s.r, face: t > 9 ? 1 as const : -1 as const, moving: false, y: on.y - Math.abs(Math.sin(t * 9)) * 7 * ramp(t, 10, 10.1) }
}
const owner: Track = [[0, WAIT], [1.6, 206], [2.1, 206], [2.4, 214, 0, { hop: 22 }], [3.1, 214], [3.5, 164, 0, { face: 1 }], [8.8, 164], [10, 164], [10.3, 164, 0, { hop: 22 }], [10.7, 164, 0, { hop: 22 }], [11, 164]]
export const palmFinale: Finale = {
  hero: owner,
  still: [8.9, 11],
  friend: [snail(climber, t => t > 3.4), { who: 'ladybug', track: dot, onFoot: true }],
  back: (t) => {
    const { bend, tip } = lift(t)
    const shake = Math.sin(t * 1.6) * 3
    return [
      ...mirage(92, 92, t, 8.8),
      { art: [fill(`M392 ${G + 12}Q440 ${G + 2} 560 ${G + 8}V${G + 40}Q430 ${G + 44} 392 ${G + 12}Z`, WATER), line(`M420 ${G + 18}h30M450 ${G + 28}h34`, WAVE, 2.8)] },
      { x: 322, y: G, art: trunk(138, 14, 11) },
      { x: TOP.x, y: TOP.y, art: [...[[-44, -52], [-6, -64], [40, -52], [78, -22], [80, 22]].flatMap(([x, y], i) => blade([0, 0], [x! * 0.55, y! * 1.05 - 12], [x! + shake, y! + 4], 10, i % 2 ? LIGHT : '#62b967', LEAF)), ...dates(18, 18)] },
      { art: blade([TOP.x, TOP.y], [bend.x, bend.y], [tip.x, tip.y], 10) },
      ...(t > 3.4 ? [deck(mix(296, 246, ramp(t, 8.8, 9.6)))] : []),
      // before the finale starts only something red is seen between the leaves
      ...(t === 0 ? [{ x: TOP.x + 8, y: TOP.y - 8, art: [fill('M-15 0A14 15 0 0 1 15 0Z', '#ff6f7d'), fill(`${oval(-6, -5, 2.4)}${oval(2, -9, 2.4)}${oval(7, -4, 2.4)}`, '#4a4560')] }] : []),
    ]
  },
  front: (t) => {
    const l = dot(t)
    const k = ramp(t, 9.05, 9.4)
    return [
      { x: TOP.x + 6, y: TOP.y, art: [...blade([-12, 8], [6, -6], [34, 8], 6, '#62b967', LEAF)] },
      ...(t > 8.6 ? [t < 9.4 ? { x: mix(176, l.x - 4, k), y: mix(G - 36, G + l.y - 2, k) - Math.sin(k * Math.PI) * 22, s: mix(1, 0.62, k) * ramp(t, 8.6, 8.8), r: k * 360, art: BOOT } : { x: l.x - 5, y: G + l.y - 1, s: 0.62, art: BOOT }] : []),
      ...shout('Я боюся літати…', 352, 40, t, 1.1, '#ffd3d8', 22), ...shout('Стрибай!', 214, 112, t, 2.05, '#fff', 28), ...shout('Ні-ні-ні!', 356, 40, t, 2.6, '#ffd3d8', 24),
      ...shout('Я поволі…', 250, 112, t, 4.1, '#a9d8ff', 24), ...shout('Я теж боявся', 268, 36, t, 6, '#a9d8ff', 24), ...shout('А тут гарно!', 232, 74, t, 7.9, '#ffd3d8', 26),
      ...shout('Ходімо з нами?', 140, 126, t, 9, '#fff', 22), ...shout('А можна не літати?', 262, 98, t, 9.6, '#ffd3d8', 22), ...shout('Можна!', 160, 112, t, 10.2, GOLD, 30), ...ding(l.x + 4, G + l.y - 40, t, 9.4),
    ]
  },
}

const REEDS: Shape[] = [line('M-12 2Q-13 -22 -20 -34M-4 2Q-5 -28 -3 -42M5 2Q6 -20 14 -32M12 2Q14 -10 22 -16', LEAF, 3.4)]
const FLOWER: Shape[] = [line('M0 2V-14', LEAF, 2.6), fill([0, 1, 2, 3, 4].map(i => oval(Math.cos(i * 1.257) * 5, -18 + Math.sin(i * 1.257) * 5, 3.8)).join(''), '#ff9fbd'), fill(oval(0, -18, 3), GOLD)]
const FAR_PALMS: Shape[][] = [PALM(86, 12, 0, 0.9), PALM(70, -10, 0, 0.8), PALM(96, -4, 0, 1)]
export const OASIS_ROOM: Room = {
  wall: '#bfeaf0', sky: ['#4fb9e6', '#a6e2ea', '#f2f7cd'], stripe: '', floor: '#a9d67d', board: '#cfeda0', pit: WATER,
  far: (c, w) => [
    { x: 196 - c * 0.02, y: 22, art: [fill(oval(0, 0, 76), 'glow'), fill(oval(0, 0, 24), '#fff3b8')] },
    ...dunes(c, '#f2dcae', '#eed594', '#c9dc93'),
    ...along(c * 0.3, 190, 0.72, FAR_PALMS, G - 14).map(item => ({ ...item, o: 0.55 })),
    { x: ((320 - c * 0.5 + w * 8) % 900 + 900) % 900 - 160, y: 96 + Math.sin(w * 1.7) * 10, s: 0.7, art: DRAGONFLY(Math.sin(w * 30)) },
  ],
  decor: i => [{ x: 16, y: G + 34, art: i % 2 ? FLOWER : GRASS }, { x: 110 + (i % 3) * 40, y: G + 50, art: i % 2 ? REEDS : FLOWER }, { x: 268 - (i % 2) * 50, y: G + 34, art: i % 2 ? STONES : FLOWER }, { x: 60 + (i % 2) * 170, y: G + 84, s: 1.3, art: i % 2 ? GRASS : REEDS }],
}
