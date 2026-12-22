import type { Item, Shape } from './stage'
import { STAGE, both, box, fill, line, oval } from './stage'

/**
 * Grandma's glade and everybody of the forest tale «Бабусина ложка» (docs/worlds/forest-tale.md): grandma ant, the magpie,
 * her five children, the spoon. The tale begins and ends here, under the same tall pine; forest-opening.ts and
 * forest-ending.ts tell its two halves, and at the end of the finales the magpie flies by with something in the spoon.
 */
const G = STAGE.ground
const INK = '#3b2a4f'
const DARK = '#7a4f35'
const BLACK = '#2e2c4a'
const PORRIDGE = '#ffdc8c'
const PORRIDGE_LIGHT = '#fff0c2'
const RED = '#e5484d'

export const MOSS: Shape[] = [fill(`${oval(-34, 0, 26, 14)}${oval(36, 0, 28, 13)}${oval(0, -2, 40, 19)}`, '#6fb35f'), fill(`${oval(-20, -8, 14, 6)}${oval(16, -11, 16, 6)}`, '#95cc78')]

/** A word that stays long enough to be read, unlike a shout */
export const word = (text: string, x: number, y: number, o: number, f: string, size: number): Item[] => (o > 0.01 ? [{ x, y, s: 0.6 + o * 0.4, o, art: [{ text, size, f, stroke: INK, w: 6 }] }] : [])

/* ---------- The tallest pine ---------- */

/** From the foot of the pine: the middle of the nest, its bottom lies on the bough */
export const NEST = { x: 58, y: -160 }
const DAY_PINE = { trunk: '#c08358', edge: '#8f5a3c', crown: '#5fae7c', light: '#8fd0a0' }
const NIGHT_PINE = { trunk: '#6b4f6e', edge: '#4d3a58', crown: '#2f6a60', light: '#4a8a7a' }
/** The crown is far over the picture; the bough with the nest goes to the right */
export const TALL_PINE = (night = false): Shape[] => {
  const c = night ? NIGHT_PINE : DAY_PINE
  return [
    line('M-4 -116Q-22 -128 -44 -128', c.trunk, 6), line('M2 -146Q40 -160 124 -160', c.trunk, 8),
    both('M-17 6Q-9 -40 -9 -130L-6 -460H6L9 -130Q9 -40 18 6Z', c.trunk, c.edge, 3), line('M-3 -34q-4 -18 0 -36M4 -84q4 -16 0 -30M-2 -188v-26', c.edge, 2, 0.6),
    fill(`${oval(-52, -132, 25, 11)}${oval(-36, -141, 19, 10)}${oval(128, -166, 21, 10)}${oval(112, -174, 14, 7)}`, c.crown),
    fill(`${oval(-44, -262, 44, 22)}${oval(46, -268, 46, 22)}${oval(0, -290, 62, 32)}${oval(-26, -334, 44, 28)}${oval(28, -340, 44, 28)}${oval(0, -384, 46, 38)}`, c.crown),
    fill(`${oval(-50, -270, 17, 6)}${oval(40, -278, 19, 6)}${oval(-8, -306, 24, 8)}${oval(-40, -146, 10, 4)}${oval(124, -171, 9, 3.5)}`, c.light),
  ]
}
/** The chicks sit between the two halves of the nest */
export const NEST_BACK: Shape[] = [fill(oval(0, -18, 34, 7), '#5f4034')]
export const NEST_FRONT: Shape[] = [both('M-36 -19Q-35 3 0 3Q35 3 36 -19Q0 -7 -36 -19Z', '#a8764f', DARK, 2), line('M-29 -11L-6 -3M-16 -13L14 -1M2 -11L27 -7M30 -14L12 -4M-34 -19L-41 -24M35 -19L43 -23M-24 -2L-31 3', '#d3a06c', 2.4)]

/* ---------- The chicks ---------- */

const TUFTS = ['M-4 -9L-6 -15M0 -10V-17M4 -9L6 -15', 'M0 -10q-1 -8 5 -7q4 2 0 4', 'M-2 -10L-5 -17M2 -10L5 -17', 'M-5 -9Q2 -17 8 -12', '']
const DOWN = ['#5d5a80', '#70658f', '#566a8e', '#66607f', '#8a86a8']
/** One of the five: a ball of down, the middle at 0,0; every one has a tuft of its own, only the smallest (`i` = 4) has none */
export function chick(i: number, open: number, sad = false): Shape[] {
  const mouth = open > 0.15
  return [
    ...(TUFTS[i] ? [line(TUFTS[i], DOWN[i]!, 2.6)] : []),
    fill(`${oval(0, 0, 10, 10.5)}${oval(-9, 3, 4, 5.5)}${oval(9, 3, 4, 5.5)}`, DOWN[i]!), fill(oval(0, 5, 6.5, 5.5), '#f6f2fb'),
    ...(sad ? [fill(`${oval(-4, -3, 3, 3.6)}${oval(4, -3, 3, 3.6)}`, '#fff'), fill(`${oval(-4, -1.8, 1.7, 2.2)}${oval(4, -1.8, 1.7, 2.2)}`, INK)] : [fill(`${oval(-4.4, -4.5, 1.7, 2.3)}${oval(4.4, -4.5, 1.7, 2.3)}`, INK)]),
    ...(mouth
      ? [both(`M-5.500 0Q0 ${-9 * open} 5.500 0Q0 ${10 * open} -5.500 0Z`, '#ffb43d', '#d98a2b', 1.2), fill(`M-3 0Q0 ${-5 * open} 3 0Q0 ${6 * open} -3 0Z`, '#e8596b')]
      : [both('M-3.500 0.500H3.500L0 5Z', '#ffb43d', '#d98a2b', 1)]),
  ]
}
/** The five in the nest, `out` 0–1 for each: how far it looks over the edge */
export const brood = (x: number, y: number, out: (i: number) => number, open: (i: number) => number): Item[] => [
  { x, y, art: NEST_BACK },
  ...[-22, -11, 0, 11, 22].map((dx, i): Item => ({ x: x + dx, y: y - 8 - out(i) * 17, s: i === 4 ? 0.74 : 0.86, o: out(i) > 0.02 ? 1 : 0, art: chick(i, open(i)) })),
  { x, y, art: NEST_FRONT },
]

/* ---------- The spoon ---------- */

/** Everything the magpie carries in the spoon through the day; the child collects guesses */
export type Loot = 'grains' | 'carrot' | 'nuts' | 'water' | 'apple' | 'bowls' | 'porridge' | 'nothing'
export const GRAIN: Shape[] = [both('M-6 0Q-4 -5 1 -4.500Q7 -4 7 0Q7 4 1 4.500Q-4 5 -6 0Z', '#f3b93f', '#b57a24', 1.3), line('M-3 0H4', '#b57a24', 1.2)]
const NUT = (x: number, y: number): Shape[] => [fill(oval(x, y, 5, 5.6), '#c98a55'), fill(`M${x - 5.5} ${y - 2.5}q5.500 -7 11 0q-5.500 2.500 -11 0Z`, DARK)]
/** It lies in the bowl of the spoon, whose middle is at 0,0 */
const LOOT: Record<Loot, Shape[]> = {
  nothing: [],
  grains: [[-6, -7], [0, -9], [6, -7], [-3, -12], [3, -12]].map(([x, y]) => both(oval(x!, y!, 3.6, 2.7), '#f3b93f', '#b57a24', 1)),
  carrot: [both('M-12 -13Q-8 -18 -2 -15L18 -5Q2 -3 -8 -6Q-13 -8 -12 -13Z', '#ff9440', '#d9692a', 1.4), line('M-4 -13l2 3M3 -11l1 3', '#d9692a', 1.3), line('M-11 -12L-20 -17M-11 -13L-16 -21M-11 -12L-21 -11', '#58b06a', 2.8)],
  nuts: [...NUT(-6, -8), ...NUT(6, -8), ...NUT(0, -14)],
  water: [fill('M-11 -3Q0 -13 11 -3Q0 3 -11 -3Z', '#7cc9f0'), line('M-5 -6q4 -3 8 -2', '#fff', 1.8)],
  apple: [fill('M0 -18Q-6 -22 -10 -16Q-13 -7 -4 -3Q0 -5 4 -3Q13 -7 10 -16Q6 -22 0 -18Z', '#ef5d5d'), fill(oval(-5.5, -13, 2, 3), '#ffb3a8'), line('M0 -18q1 -5 4 -6', DARK, 2), fill('M2 -21q5 -5 9 -1q-4 4 -9 1Z', '#5cb978')],
  bowls: [0, 1, 2, 3, 4].map(i => both(`M-9 ${-8 - i * 4.4}h18q-1 6 -9 6q-8 0 -9 -6Z`, i % 2 ? '#f7dcb8' : '#d98a5c', '#8f5a3c', 1.2)),
  porridge: [fill('M-12 -2Q-11 -13 0 -14Q11 -13 12 -2Q0 3 -12 -2Z', PORRIDGE), fill(oval(-3, -9, 5, 2.4), PORRIDGE_LIGHT)],
}
/** Grandma's painted spoon: the middle at 0,0, the bowl to the right. Its red paint is seen from far away */
export const SPOON: Shape[] = [
  both('M-31 -3.800Q-35 0 -31 3.800L9 2.800V-2.800Z', '#e9b673', '#9c6440', 1.8), both(oval(20, 0, 12.5, 8.5), '#e9b673', RED, 2.6), fill(oval(20, 0.6, 8, 4.8), '#c98f52'),
  fill([0, 1, 2, 3, 4].map(i => oval(-21 + Math.cos(i * 1.257) * 3.2, Math.sin(i * 1.257) * 3.2, 2.6)).join(''), RED), fill(oval(-21, 0, 1.9), '#ffe08a'), fill(oval(-8, 0, 3), RED), fill('M-15 0q3 -4 5 0q-3 3 -5 0ZM-2 0q3 -4 6 0q-3 3 -6 0Z', '#3f9a5c'),
]
const SPOON_SIZE = 0.76
export interface Held { x: number, y: number, r: number }
/** The spoon in the picture; what is in it always lies on top, however it is turned; `k` — how much of it is left */
export function spoonItems(p: Held, loot: Loot = 'nothing', k = 1, s = SPOON_SIZE): Item[] {
  const a = (p.r * Math.PI) / 180
  return [
    { x: p.x, y: G + p.y, r: p.r, s, art: SPOON },
    ...(loot !== 'nothing' && k > 0.02 ? [{ x: p.x + Math.cos(a) * 20 * s, y: G + p.y + Math.sin(a) * 20 * s, s: s * k, art: LOOT[loot] }] : []),
  ]
}
/** Where a paw holds it */
export const grip = (p: Held) => ({ x: p.x - Math.cos((p.r * Math.PI) / 180) * 11, y: p.y - Math.sin((p.r * Math.PI) / 180) * 11 })

/* ---------- The magpie ---------- */

const EYE = (x: number, y: number, mood: 'calm' | 'afraid' | 'happy'): Shape[] => mood === 'happy'
  ? [line(`M${x - 4} ${y + 1}q4 -5 8 0`, '#fff', 2.2)]
  : [fill(oval(x, y, mood === 'afraid' ? 5 : 4.2), '#fff'), fill(oval(x + 1, y, 2.2), INK), fill(oval(x + 1.8, y - 1, 0.8), '#fff')]
/** In the air, looks to the right; the middle of the body at 0,0, the tip of the beak at 52,-7 */
const MAGPIE_FLYING = (t: number, mood: 'calm' | 'afraid' | 'happy'): Shape[] => {
  const f = Math.sin(t * 15)
  const up = -10 - f * 40
  return [
    // the far wing, the long tail with a blue shine
    both(`M12 -9Q4 ${up * 0.7 - 12} -14 ${up - 12}Q-22 ${up * 0.6} -8 -5Z`, '#454a78', '#fff', 1.4),
    both('M-17 -7Q-52 -10 -90 2Q-94 8 -86 12Q-50 12 -15 8Z', BLACK, '#fff', 1.4), line('M-24 -2Q-54 -4 -84 5', '#4f8fe0', 4), line('M-24 4Q-52 5 -80 9', '#3aa894', 2.6),
    fill(oval(0, 0, 25, 15.5), BLACK), fill('M-16 4Q0 0 20 3Q18 15 0 15.500Q-14 14 -16 4Z', '#fff'),
    fill(oval(24, -10, 13.5, 12.5), BLACK), both('M34 -14L53 -8L34 -2Z', '#6a6684', '#fff', 1), ...EYE(28, -13, mood),
    // the near wing with its white shoulder
    both(`M16 -8Q4 ${up * 0.8} -26 ${up}Q-34 ${up * 0.5 + 2} -12 0Q4 5 16 -8Z`, '#363a68', '#fff', 1.6), fill(`M12 -7Q4 ${up * 0.4} -8 ${up * 0.5}Q-12 ${up * 0.2} -4 -2Z`, '#fff', 0.95), line(`M-9 ${up * 0.5}L-26 ${up * 0.86}`, '#4f8fe0', 3.4),
  ]
}
export interface MagpieLook { t: number, mood?: 'calm' | 'afraid' | 'happy', loot?: Loot, s?: number, face?: 1 | -1 }
/** Flies at x, y (from the ground) with the spoon in her beak, if there is `loot` */
export function magpie(x: number, y: number, { t, mood = 'calm', loot, s = 1, face = 1 }: MagpieLook): Item[] {
  const bird: Item = { x, y: G + y, s, flip: face < 0, r: face * -6, art: MAGPIE_FLYING(t, mood) }
  if (!loot) return [bird]
  const hand = { x: x + face * 62 * s, y: y - 13 * s }
  return [
    bird,
    { x: hand.x, y: G + hand.y, s: s * 0.8, flip: face < 0, r: face * 4, art: SPOON },
    { x: hand.x + face * 16 * s, y: G + hand.y + s, s: s * 0.8, flip: face < 0, art: LOOT[loot] },
    // the beak is closed over the handle
    { x, y: G + y, s, flip: face < 0, r: face * -6, art: [both('M34 -14L53 -8L36 -7Z', '#6a6684', '#fff', 1)] },
    ...(loot === 'water'
      ? [0, 1, 2].map((i): Item => {
          const k = (t * 1.1 + i / 3) % 1
          return { x: hand.x + face * (14 - k * 10) * s, y: G + hand.y + (8 + k * k * 74) * s, s, o: 1 - k * 0.8, art: [fill('M0 -6Q5 0 0 4Q-5 0 0 -6Z', '#7cc9f0')] }
        })
      : []),
  ]
}
/** Sits, looks to the right, the feet at 0,0, the tip of the beak at 36,-45; `cover` 0–1: a wing is stretched over the children */
/** The wing over her children, drawn in front of them at the same place as the magpie */
export const MAGPIE_WING = (cover: number): Shape[] => cover > 0.05
  ? [both(`M-8 -36Q${20 + cover * 14} ${-44 - cover * 6} ${14 + cover * 58} ${-26 + cover * 8}Q${20 + cover * 38} ${-8 + cover * 6} 0 ${-14}Z`, '#363a68', '#fff', 1.6), line(`M8 -30Q${22 + cover * 16} -32 ${14 + cover * 46} ${-23 + cover * 8}`, '#4f8fe0', 3.4), fill('M-6 -34Q6 -38 12 -30Q4 -24 -4 -26Z', '#fff')]
  : []
export const MAGPIE_SITTING = (mood: 'calm' | 'afraid' | 'happy' = 'calm', cover = 0, talk = 0): Shape[] => [
  both('M-10 -18Q-24 -2 -46 22Q-46 29 -38 29Q-16 10 -2 -8Z', BLACK, '#fff', 1.4), line('M-14 -9Q-26 6 -40 22', '#4f8fe0', 3.6),
  line('M-1 -3V2M6 -3V2', '#6a6684', 3),
  fill('M-14 -20Q-16 -46 6 -46Q22 -42 19 -20Q16 -2 2 -2Q-12 -4 -14 -20Z', BLACK), fill('M2 -27Q18 -30 18.500 -18Q16 -2 3 -2Q-5 -6 2 -27Z', '#fff'),
  fill(oval(10, -46, 13.5, 12.5), BLACK), both(`M20 -50L37 ${-46 - talk * 3}L21 -45Z`, '#6a6684', '#fff', 1), both(`M20 -45L${35 - talk * 3} ${-45 + talk * 5}L20 -40Z`, '#5a5674', '#fff', 1), ...EYE(14, -49, mood),
  ...(cover > 0.05
    ? []
    : [both('M-9 -37Q-25 -22 -23 0Q-6 -4 1 -18Q4 -34 -9 -37Z', '#363a68', '#fff', 1.6), fill('M-9 -35Q0 -34 0 -24Q-8 -20 -13 -26Z', '#fff'), line('M-14 -20Q-19 -11 -19 -4', '#4f8fe0', 3.2)]),
]
/** She flies by at the end of a finale with something new in the spoon, and stays in the picture when it stops */
export function flyBy(t: number, from: number, to: number, way: { x: [number, number], y: [number, number] }, loot: Loot, s = 0.86): Item[] {
  if (t < from) return []
  const k = Math.min(1, (t - from) / (to - from))
  const soft = 1 - (1 - k) ** 1.6
  return magpie(way.x[0] + (way.x[1] - way.x[0]) * soft, way.y[0] + (way.y[1] - way.y[0]) * soft + Math.sin(t * 3) * 5, { t, loot, s, face: way.x[1] < way.x[0] ? -1 : 1 })
}
/** One feather, black and white: the quill at 0,0, the tip up */
export const MAGPIE_FEATHER: Shape[] = [both('M0 -4Q-8 -16 -3 -34Q0 -38 3 -34Q8 -16 0 -4Z', BLACK, '#fff', 1.4), fill('M-3.500 -12Q-5 -18 -3.500 -24L3.500 -24Q5 -18 3.500 -12Z', '#fff'), line('M0 0V-33', '#8f9ccf', 1.6)]

/* ---------- Grandma ---------- */

const LEGS = [{ x: -20, shift: 2.1 }, { x: 4, shift: 4.2 }, { x: 22, shift: 0 }, { x: -24, shift: 5.2 }, { x: 8, shift: 1 }]
export interface GrandmaLook { x: number, y?: number, face?: 1 | -1, r?: number, o?: number, /** Walks: the phase of the legs */ step?: number, mood?: 'calm' | 'happy' | 'sad', /** What a paw reaches for, on the stage from the ground */ arm?: { x: number, y: number } }
const GRANDMA_SIZE = 0.52
/** An ant like the hero, in a flowered kerchief, with glasses and an apron */
export function grandma({ x, y = 0, face = -1, r = 0, o = 1, step, mood = 'calm', arm }: GrandmaLook): Item {
  const paw = arm ? { x: ((arm.x - x) * face) / GRANDMA_SIZE, y: (arm.y - y) / GRANDMA_SIZE } : undefined
  const leg = ({ x: at, shift: s }: { x: number, shift: number }) => {
    const swing = step === undefined ? 0 : Math.sin(step + s) * 12
    return `M${at * 0.45} -27Q${at * 0.8 + swing * 0.3} -20 ${at + swing} ${step === undefined ? -3 : -3 - Math.max(0, Math.cos(step + s)) * 7}`
  }
  return { x, y: G + y - (step === undefined ? 0 : Math.abs(Math.sin(step)) * 1.5), s: GRANDMA_SIZE, r, o, flip: face < 0, art: [
    line(LEGS.slice(0, 3).map(leg).join(''), '#a5613f', 6.5),
    fill(oval(-34, -34, 27, 21), '#e8a37c'), line('M-47 -49q-7 13 0 28M-33 -54q-7 18 1 39', '#c9805a', 3, 0.6), fill(oval(1, -32, 15, 14), '#e8a37c'),
    line(LEGS.slice(3).map(leg).join(''), '#c9805a', 6.5),
    both('M-13 -43Q8 -50 17 -33Q21 -13 5 -7Q-15 -5 -18 -24Z', '#fff8ea', '#e6d3b4', 2), line('M-12 -13q5 -4 9 0t9 -1', RED, 2.4),
    line('M25 -78Q20 -96 30 -103M43 -80Q48 -97 59 -99', '#a5613f', 4), fill(`${oval(31, -104, 5)}${oval(60, -99, 5)}`, '#ffb3c9'),
    fill(oval(36, -57, 25), '#f0ae88'), line('M36 -75q8 -6 17 0', '#efeaf5', 6),
    both('M57 -76Q42 -91 20 -81Q3 -68 9 -47Q14 -33 34 -31Q23 -43 26 -58Q31 -72 57 -76Z', RED, '#fff', 2), both('M33 -32L22 -22L33 -25L42 -18L39 -32Z', RED, '#fff', 1.6),
    ...[[20, -70], [14, -54], [34, -81], [22, -40]].flatMap(([a, b]) => [fill([0, 1, 2, 3, 4].map(i => oval(a! + Math.cos(i * 1.257) * 3, b! + Math.sin(i * 1.257) * 3, 2.3)).join(''), '#fff'), fill(oval(a!, b!, 1.8), '#ffd24d')]),
    ...(mood === 'happy' ? [line('M28 -58q5 -8 10 0M46 -58q5 -7 9 0', INK, 3.2)] : [fill(`${oval(33.5, mood === 'sad' ? -57 : -59, 3.8, 4.6)}${oval(50.5, mood === 'sad' ? -57 : -59, 3.6, 4.4)}`, INK)]),
    line(`${oval(33, -59, 9)}${oval(51, -59, 8)}M42 -60q1 -2 2 0`, '#7d6bb0', 2.2), fill(oval(30, -45, 5, 3.6), '#ff8fb1', 0.75),
    line(mood === 'sad' ? 'M38 -42q6 -5 12 0' : 'M37 -45q6 7 13 0', INK, 2.8),
    paw ? line(`M12 -34Q${(12 + paw.x) / 2 + 3} ${(paw.y - 34) / 2 + 12} ${paw.x} ${paw.y}`, '#c9805a', 6.5) : line(leg({ x: 27, shift: 3.1 }), '#c9805a', 6.5),
  ] }
}

/* ---------- The kitchen under the pine ---------- */

/** Where everything stands on the glade, in both halves of the tale */
export const GLADE = { pine: 66, table: 155, pot: 280, moss: 366, house: 420, bowls: [100, 122, 144, 166, 188, 210] } as const
/** The top of the table, in front of everybody */
export const TABLE_Y = 10

const FIRE = (t: number): Shape[] => [
  fill(oval(0, -12, 46 + Math.sin(t * 9) * 3, 30), 'glow'), line('M-22 1L15 -6M22 1L-15 -6', DARK, 6.5),
  ...[-12, 0, 12].map((x, i) => fill(`M${x - 6.5} -2Q${x - 8} -10 ${x + Math.sin(t * 7 + i) * 2} ${-18 - Math.sin(t * 11 + i * 2) * 4}Q${x + 8} -10 ${x + 6.5} -2Z`, i === 1 ? '#ffc94d' : '#ff9440')), fill(`M-4 -2Q-5 -7 0 ${-11 - Math.sin(t * 13) * 2}Q5 -7 4 -2Z`, '#fff0a8'),
]
/** `level` 0–1 of porridge; the bottom of the pot at -10, its edge at -38 */
export const POT = (level: number): Shape[] => [
  both('M-31 -38Q-38 -9 0 -9Q38 -9 31 -38Z', '#55507a', '#3b3659', 2.5), line('M-24 -30Q-26 -19 -17 -15', '#8b86b5', 3.5), both(oval(0, -38, 32, 6.5), '#6d6896', '#3b3659', 2.5),
  fill(oval(0, -37.5, 27, 4.4), '#3b3659'), ...(level > 0.02 ? [fill(oval(0, -38, 27 * Math.min(1, level + 0.1), 4.4), PORRIDGE), fill(`${oval(-10, -39, 7, 1.8)}${oval(9, -37.5, 5, 1.4)}`, PORRIDGE_LIGHT)] : []),
  line('M-32 -35q-9 3 -5 10M32 -35q9 3 5 10', '#3b3659', 3),
]
export const fire = (t: number): Item => ({ x: GLADE.pot, y: G, art: FIRE(t) })
/** The good smell of the porridge */
export const steam = (t: number, x: number, y: number, k = 1): Item[] => [0, 1, 2].map((i) => {
  const a = (t * 0.32 + i / 3) % 1
  return { x: x - 10 + i * 10 + Math.sin(t * 1.4 + i * 2) * 5, y: G + y - a * 44, s: 0.6 + a * 0.8, o: Math.sin(a * Math.PI) * 0.55 * k, art: [line('M0 6Q-6 0 0 -5Q6 -10 0 -15', '#fff', 4)] }
})
/** A clay bowl, its bottom at 0,0; `full` 0–1, and more than 1 makes a mountain */
export const BOWL = (full: number): Shape[] => [
  ...(full > 1 ? [both(`M${-8 - full * 3} -7Q${-6 - full * 2} ${-8 - full * 12} 0 ${-9 - full * 13}Q${6 + full * 2} ${-8 - full * 12} ${8 + full * 3} -7Z`, PORRIDGE, '#f0bd62', 1.4), fill(`${oval(-4, -8 - full * 7, 5, 2.6)}${oval(5, -7 - full * 4, 4, 2)}`, PORRIDGE_LIGHT)] : []),
  both('M-9.500 -9Q-9 0 -3.500 0H3.500Q9 0 9.500 -9Z', '#d98a5c', '#8f5a3c', 1.6), line('M-7.500 -5q2.500 3 5 0t5 0t5 0', '#fff3d9', 1.5), both(oval(0, -9, 9.5, 2.7), '#8f5a3c', '#8f5a3c', 1.4),
  ...(full > 0.05 && full <= 1 ? [fill(`M-8 -8.500Q-6 ${-10 - full * 7} 0 ${-10 - full * 7}Q6 ${-10 - full * 7} 8 -8.500Q0 -6 -8 -8.500Z`, PORRIDGE), fill(oval(-2, -10 - full * 3, 3, 1.4), PORRIDGE_LIGHT)] : []),
]
/** Long and low, with an embroidered cloth; stands nearer than the heroes */
export const TABLE: Shape[] = [
  line('M-56 0V24M56 0V24', '#8f5a3c', 7), both(box(-70, -2, 140, 8, 3), '#c99468', '#8f5a3c', 2), both('M-60 -2H60V11Q50 15 40 11T20 11T0 11T-20 11T-40 11T-60 11Z', '#fffaf0', '#eadcc4', 1.4),
  line(Array.from({ length: 11 }, (_, i) => `M${-54 + i * 10.4} 3l2 2l2 -2l-2 -2Z`).join(''), RED, 1.6), line('M-58 8H58', RED, 1.2, 0.7),
]
export const table = (): Item => ({ x: GLADE.table, y: G + TABLE_Y, art: TABLE })
/** What is always here, behind the heroes */
export const gladeBack = (night: boolean): Item[] => [
  { house: 'ant', x: GLADE.house, y: G, s: 0.72 },
  { x: GLADE.moss, y: G + 2, art: MOSS },
  { x: GLADE.pine, y: G, art: TALL_PINE(night) },
]

/** A thought in pictures, for a child who cannot read yet; the tail goes down to the head it belongs to */
export function thought(x: number, y: number, k: number, inside: (x: number, y: number) => Item[]): Item[] {
  if (k < 0.02) return []
  return [
    { x, y: G + y, s: k, art: [fill(`${oval(-22, 2, 24, 17)}${oval(22, 1, 25, 18)}${oval(0, -8, 30, 20)}${oval(0, 9, 28, 13)}`, '#fff'), fill(`${oval(-10, 28, 5, 4)}${oval(-15, 38, 3, 2.4)}`, '#fff')] },
    ...(k > 0.8 ? inside(x, y) : []),
  ]
}
/** 0 → 1, stays, → 0 */
export const during = (t: number, from: number, to: number, soft = 0.3) => (t <= from || t >= to ? 0 : Math.min(1, (t - from) / soft, (to - t) / soft))
