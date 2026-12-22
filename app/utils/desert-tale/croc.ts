import type { Mood } from './friends'
import type { Item, Shape } from '../stage'
import { mix } from '../forest-kit/draw'
import { INK, ROSE } from '../desert-kit'
import { STAGE, both, box, fill, line, oval, ramp } from '../stage'

/** The desert tale: Бовть the little crocodile who dreams of one good jump, his diving board, and the other funny things of the oasis */
const G = STAGE.ground
const SKIN = '#7fd06e'
const EDGE = '#4a9a4e'
const BELLY = '#f0f6c0'

/** The head, looking right; x, y — its middle */
const head = (x: number, y: number, mood: Mood): Shape[] => [
  both(`M${x - 12} ${y}q0 -12 13 -12q11 0 13 7q12 -2 20 2q6 5 -1 10q-15 4 -31 4q-14 -1 -14 -11Z`, SKIN, EDGE, 2.2), both(oval(x + 31, y - 5, 3.4, 2.8), SKIN, EDGE, 1.6),
  // round eyes on top, in swimming goggles
  line(`M${x - 11} ${y - 6}L${x - 6} ${y - 11}`, '#2f7fc4', 3), both(`${oval(x - 3, y - 12, 5.8, 6)}${oval(x + 8, y - 12, 5.8, 6)}`, '#fff', '#2f7fc4', 2.6),
  ...(mood === 'happy' ? [line(`M${x - 6} ${y - 11}q3 -4 6 0M${x + 5} ${y - 11}q3 -4 6 0`, INK, 2)] : [fill(`${oval(x - 2, y - 11.500 + (mood === 'sad' ? 1.5 : 0), 2.4, 3)}${oval(x + 9, y - 11.500 + (mood === 'sad' ? 1.5 : 0), 2.4, 3)}`, INK)]),
  fill(oval(x + 1, y + 2, 3.4, 2.3), ROSE, 0.85),
  line(mood === 'sad' ? `M${x + 9} ${y + 6}q12 -5 23 -2` : mood === 'wow' ? `M${x + 12} ${y + 4}q10 2 21 -1` : `M${x + 8} ${y + 3}q12 7 25 -1`, INK, 1.8), fill(`M${x + 16} ${y + (mood === 'sad' ? 3.500 : 5)}l2.500 4l2.500 -4ZM${x + 25} ${y + (mood === 'sad' ? 3 : 4)}l2.500 4l2.500 -4Z`, '#fff'),
]
const TRUNKS = '#ff7f6a'
/** `arms` 0 — down, 1 — up; `step` moves the legs */
export const CROC = (mood: Mood = 'calm', arms = 0, step = 0): Shape[] => {
  const s = Math.sin(step) * 4
  const hand = { x: mix(17, 19, arms), y: mix(-19, -50, arms) }
  return [
    both('M-8 -17Q-26 -17 -40 -2Q-24 2 -6 -5Z', SKIN, EDGE, 2), fill('M-15 -15.500l-3 -6l7 4ZM-23 -12.500l-4 -5l7 2ZM-31 -8l-5 -4l7 1Z', EDGE), line(`M-6 -8L${-7 + s} -2M6 -8L${7 - s} -2`, '#6dbb5e', 8),
    both(oval(0, -23, 14, 17), SKIN, EDGE, 2.2), fill(oval(4, -25, 8.500, 12), BELLY), both('M-14 -19Q0 -14 14 -19L13 -9Q0 -3 -13 -9Z', TRUNKS, '#c9543f', 1.6), fill(`${oval(-7, -13, 1.700)}${oval(1, -10.500, 1.700)}${oval(8, -14, 1.700)}`, '#fff'),
    line(`M-10 -31L${-hand.x} ${hand.y}M10 -31L${hand.x} ${hand.y}`, EDGE, 7), line(`M-10 -31L${-hand.x} ${hand.y}M10 -31L${hand.x} ${hand.y}`, SKIN, 4), ...head(0, -46, mood),
  ]
}
/** In the air: the knees at the chin; the middle at 0,0 */
export const CROC_BALL: Shape[] = [
  both('M-12 8Q-30 8 -27 -8Q-16 -6 -10 0Z', SKIN, EDGE, 2), both(oval(0, 2, 18, 17), SKIN, EDGE, 2.2), both('M-17.500 4Q-14 19 2 19Q-2 8 -17.500 4Z', TRUNKS, '#c9543f', 1.6), fill(`${oval(-10, 11, 1.700)}${oval(-4, 15, 1.700)}`, '#fff'),
  both(oval(9, 10, 7, 9), '#6dbb5e', EDGE, 1.8), line('M-3 -2Q0 9 13 8', EDGE, 7), line('M-3 -2Q0 9 13 8', SKIN, 4), ...head(0, -14, 'happy'),
]
/**
 * As in nature: only the eyes, the nostrils and the back are over the water (the water at 0). `under` shows the rest of him, on the dry
 * bottom, the paws at 16; `row` moves them
 */
export const CROC_LOW = ({ look = 0, mood = 'calm', under = false, row = 0 }: { look?: number, mood?: Mood, under?: boolean, row?: number } = {}): Shape[] => {
  const s = Math.sin(row) * 6
  const eye = (x: number, y: number, r: number): Shape[] => [both(oval(x, y, r, r * 1.05), SKIN, EDGE, 2), ...(mood === 'happy' ? [line(`M${x - 3.500} ${y + 0.500}q3.500 -4.500 7 0`, INK, 2)] : [fill(oval(x + 0.500, y, r * 0.66, r * 0.72), '#fff'), fill(oval(x + 1 + look, y + (mood === 'sad' ? 1 : 0), 2, mood === 'wow' ? 2 : 2.800), INK)])]
  return [
    ...(under ? [both('M-40 -3Q-60 2 -76 13Q-54 18 -34 12Z', SKIN, EDGE, 2), line(`M12 9L${20 - s} 15M-24 9L${-32 + s} 15`, '#5aa84f', 7)] : []),
    both('M-50 2Q-43 -7 -31 -8Q-19 -8 -12 2Z', SKIN, EDGE, 2), fill('M-43 -4l2 -7l6 4ZM-34 -7l3 -7l5 6Z', EDGE),
    ...eye(10, -11, 5.800), both('M-15 2Q-15 -9 0 -10Q11 -10 17 -6Q28 -4 37 -6Q47 -7 47 2Z', SKIN, EDGE, 2), both(oval(40, -6, 4.600, 3.200), SKIN, EDGE, 1.600), fill(oval(41.500, -6.500, 1.500, 1.100), EDGE), ...eye(-2, -12, 6.800),
    ...(under
      ? [
          fill('M-49 -1Q-48 14 -30 14H16Q40 14 46 5V-1Z', SKIN), line('M-49 2Q-47 14 -30 14H16Q40 14 47 4V1', EDGE, 2), fill('M-32 12Q-6 6 18 12Q-6 15 -32 12Z', BELLY), fill(oval(4, 1, 3.400, 2.200), ROSE, 0.8),
          line(mood === 'sad' ? 'M14 8Q28 2 45 5' : 'M14 4Q30 8 45 3', INK, 1.800), fill('M26 4.500l2.500 4l2.500 -4ZM36 4l2.500 4l2.500 -4Z', '#fff'), line(`M6 10L${14 + s} 16M-32 10L${-41 - s} 16`, '#6dbb5e', 7.500),
        ]
      : []),
  ]
}
/** In the water up to the chest; the water at 0 */
export const CROC_SWIMS = (arms: number, mood: Mood = 'happy'): Shape[] => {
  const hand = { x: mix(24, 20, arms), y: mix(-2, -34, arms) }
  return [both('M-14 3Q-15 -20 0 -20Q15 -20 14 3Z', SKIN, EDGE, 2.2), fill('M-4 3Q-5 -15 4 -15Q12 -15 11 3Z', BELLY), line(`M-10 -14L${-hand.x} ${hand.y}M10 -14L${hand.x} ${hand.y}`, EDGE, 7), line(`M-10 -14L${-hand.x} ${hand.y}M10 -14L${hand.x} ${hand.y}`, SKIN, 4), ...head(0, -28, mood)]
}

/* ---------- The diving board ---------- */

/** Where it stands, and where somebody stands on its end */
export const BOARD_AT = { x: 392, y: 28 }
export const BOARD_TIP = { x: BOARD_AT.x - 50, y: BOARD_AT.y - 34 }
/** The foot at 0,0, the end looks left; `bend` pushes the end down */
export const DIVING_BOARD = (bend = 0): Shape[] => {
  const plank = `M34 -29Q4 -30 -58 ${-31 + bend}`
  return [both('M4 0L9 -27H27L32 0Z', '#ffd35c', '#c99b48', 2), line('M8 -18H28M6 -9H30', '#c99b48', 2), line(plank, '#2f8fa6', 9.5), line(plank, '#86e0ec', 5.5)]
}

/* ---------- The chain of the cloud ---------- */

/** As over an old cistern: links and a wooden handle, `n` links long. It hangs from 0,0; the handle ends at `CHAIN_LINK * n + 20` */
export const CHAIN_LINK = 8
export const CHAIN = (n: number): Shape[] => {
  const links = Array.from({ length: Math.max(0, Math.round(n)) }, (_, i) => (i % 2 ? `M0 ${i * CHAIN_LINK - 2}v${CHAIN_LINK + 4}` : oval(0, i * CHAIN_LINK + CHAIN_LINK / 2, 3.4, 5.6))).join('')
  const y = Math.max(0, Math.round(n)) * CHAIN_LINK
  return [line(links, '#6f7fa6', 4), line(links, '#dfe7f7', 1.8), both(`M-3 ${y}H3L6.500 ${y + 13}Q6.500 ${y + 21} 0 ${y + 21}Q-6.500 ${y + 21} -6.500 ${y + 13}Z`, '#e8955a', '#a8602f', 2), line(`M-4 ${y + 6}H4`, '#ffd35c', 2.6), fill(oval(-2, y + 13, 1.500, 3.500), '#ffd0a3')]
}
/* ---------- The net for clouds ---------- */

/**
 * A light net on a bamboo stick, as for butterflies; the hand holds it at 0,0. `up` 0 — the hoop looks to the right and the bag flies
 * behind it, 1 — the hoop lies flat and carries something from below. `wave` moves the bag
 */
export const net = (up = 0, wave = 0): Shape[] => {
  const c = { x: mix(0, 17, up), y: mix(-61, -50, up) }
  const rx = mix(7, 19, up)
  const ry = mix(17, 6, up)
  const a = { x: c.x - rx * up, y: c.y - ry * (1 - up) }
  const b = { x: c.x + rx * up, y: c.y + ry * (1 - up) }
  const tip = { x: mix(-40, c.x, up) + wave * 0.4, y: mix(-50 + wave, -20, up) }
  const bow = (from: { x: number, y: number }, k: number, side: number) => ({ x: mix(mix(from.x, tip.x, 0.6), mix(from.x, tip.x, 0.1), up) * k + tip.x * (1 - k), y: mix(from.y + side * 2 + wave * 0.6, mix(from.y, tip.y, 0.75), up) * k + tip.y * (1 - k) })
  const c1 = bow(a, 1, -1)
  const c2 = bow(b, 1, 1)
  const on = (from: { x: number, y: number }, bend: { x: number, y: number }, k: number) => `${((1 - k) ** 2 * from.x + 2 * k * (1 - k) * bend.x + k * k * tip.x).toFixed(1)} ${((1 - k) ** 2 * from.y + 2 * k * (1 - k) * bend.y + k * k * tip.y).toFixed(1)}`
  const long = [0.25, 0.5, 0.75].map(k => `M${mix(a.x, b.x, k)} ${mix(a.y, b.y, k)}Q${mix(c1.x, c2.x, k)} ${mix(c1.y, c2.y, k)} ${tip.x} ${tip.y}`).join('')
  const across = [0.25, 0.48, 0.7].map(k => `M${on(a, c1, k)}L${on(b, c2, k)}`).join('')
  const bag = `M${a.x} ${a.y}Q${c1.x} ${c1.y} ${tip.x} ${tip.y}Q${c2.x} ${c2.y} ${b.x} ${b.y}Z`
  return [
    fill(bag, '#f3fcff', 0.62), line(long + across, '#8cc9dd', 1.2, 0.9), line(bag, '#8cc9dd', 1.6),
    line('M0 12V-45', '#a8743f', 4.8), line('M0 12V-45', '#f3d79c', 2.6), line('M-1.6 -4h3.2M-1.6 -24h3.2', '#a8743f', 1.4),
    line(oval(c.x, c.y, rx, ry), '#3f9fb5', 4.4), line(oval(c.x, c.y, rx, ry), '#b5eef5', 2.2),
  ]
}

/** A red string wound round the stick: later they lead the cloud by it */
export const WOUND: Shape[] = [line('M-3 -12L3 -13.500M-3 -15.500L3 -17M-3 -19L3 -20.500', '#e0655f', 2.8), line('M3 -12Q9 -11 7 -5Q5 -1 9 2', '#e0655f', 1.8)]

/* ---------- The sign on the shell ---------- */

/** What she waits for: a cloud with drops. The middle at 0,0 */
export const SIGN: Shape[] = [
  line('M-15 -10L0 -24L15 -10', '#94683d', 1.8), both(box(-21, -11, 42, 24, 4), '#fff6e0', '#b98455', 2),
  both('M-11 3Q-17 3 -16 -2Q-15 -6 -10 -5Q-7 -10 0 -9Q7 -10 9 -5Q15 -6 16 -1Q16 3 11 3Z', '#fff', '#6f9fd6', 1.800), fill([-8, 0, 8].map(x => oval(x, 7.500, 1.800, 2.600)).join(''), '#4fb0e4'),
]

/* ---------- Sand and water ---------- */

/** Somebody runs under the sand: the bump at 0,0 */
export const MOUND = (t: number): Shape[] => [both(`M-30 4Q-18 ${-13 + Math.sin(t * 22) * 2} 0 -15Q18 ${-13 - Math.sin(t * 22) * 2} 30 4Z`, '#efc887', '#c4924f', 2), line('M-9 -6q5 -4 10 0M4 0q4 -3 8 0', '#c4924f', 1.8)]
/** Something flies up from one point and falls down again */
export const spray = (x: number, y: number, t: number, from: number, n: number, up: number, wide: number, art: (i: number) => Shape[], life = 1.2): Item[] => {
  const k = (t - from) / life
  if (k <= 0 || k >= 1) return []
  return Array.from({ length: n }, (_, i): Item => {
    const a = ((i * 37) % n) / n - 0.5
    const h = up * (0.45 + ((i * 53) % 100) / 180)
    return { x: x + a * 2 * wide * k ** 0.8, y: G + y - 4 * h * k * (1 - k), o: Math.min(1, (1 - k) * 4), art: art(i) }
  })
}
/** The crown of a big splash: round fountains to all sides with a drop at every end; `k` 0–1 */
export function crown(x: number, y: number, k: number): Item[] {
  if (k <= 0 || k >= 1) return []
  const h = Math.sin(Math.min(1, k * 1.1) * Math.PI) ** 0.6
  const jets = [[-74, 62], [-52, 104], [-27, 138], [2, 112], [29, 142], [54, 100], [76, 60]].map(([a, b]) => ({ a: a! * (0.75 + k * 0.5), b: b! * h }))
  const d = jets.map(({ a, b }) => `M${a * 0.35} 0Q${a * 0.55} ${-b * 0.9} ${a} ${-b}`).join('')
  const ends = (g: number) => jets.map(({ a, b }, i) => oval(a + Math.sign(a) * 4, -b + 2, (8 + (i % 3) * 2) * h + g, (8 + (i % 3) * 2) * h + g)).join('')
  const foot = (g: number) => oval(0, 2, 70 + k * 22 + g, 14 * h + g) + oval(0, -8 * h, 44 + g, 26 * h + g)
  return [{ x, y: G + y, o: 1 - ramp(k, 0.8, 1), art: [
    line(d, '#43b7df', 15 * h + 4), fill(ends(2.4), '#43b7df'), fill(foot(2.4), '#43b7df'), line(d, '#a9e8f8', 15 * h), fill(ends(0), '#a9e8f8'), fill(foot(0), '#a9e8f8'),
    line(d, '#e9fbff', 5 * h), fill(jets.map(({ a, b }) => oval(a + 1, -b, 3 * h)).join(''), '#fff'), fill(oval(-10, -10 * h, 24, 10 * h), '#e9fbff', 0.8),
  ] }]
}
