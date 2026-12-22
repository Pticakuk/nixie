import type { Item, Shape } from '../stage'
import { cumulus, face } from '../cloud-kit'
import { INK, JERBOA, ROSE } from '../desert-kit'
import { STAGE, both, box, fill, line, oval, ramp } from '../stage'

/** The desert tale «Хмаринка з клаптиків» (docs/worlds/desert-tale.md): who lives in the oasis. Feet at 0,0, looking right */

/** From one colour to another */
export function blend(a: string, b: string, k: number): string {
  const part = (c: string, i: number) => Number.parseInt(c.slice(1 + i * 2, 3 + i * 2), 16)
  return `#${[0, 1, 2].map(i => Math.round(part(a, i) + (part(b, i) - part(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join('')}`
}
export type Mood = 'calm' | 'happy' | 'asleep' | 'wow' | 'sad'
/** Two eyes at x ± dx */
const eyes = (x: number, y: number, dx: number, mood: Mood, k = 1): Shape[] => (mood === 'happy'
  ? [line(`M${x - dx - 3} ${y}q3 -4 6 0M${x + dx - 3} ${y}q3 -4 6 0`, INK, 2)]
  : mood === 'asleep'
    ? [line(`M${x - dx - 3} ${y}q3 4 6 0M${x + dx - 3} ${y}q3 4 6 0`, INK, 2)]
    : [fill(`${oval(x - dx, y, 2.1 * k, 2.9 * k)}${oval(x + dx, y, 2.1 * k, 2.9 * k)}`, INK), fill(`${oval(x - dx + 0.7, y - 1, 0.8 * k)}${oval(x + dx + 0.7, y - 1, 0.8 * k)}`, '#fff'), ...(mood === 'sad' ? [line(`M${x - dx - 3} ${y - 4.5}l5 -2.5M${x + dx + 3} ${y - 4.5}l-5 -2.5`, INK, 1.5)] : [])])
const grin = (x: number, y: number, w: number, mood: Mood): Shape => (mood === 'wow' ? fill(oval(x, y + 1, 1.8, 2.2), INK) : line(mood === 'sad' ? `M${x - w / 2} ${y + 2}q${w / 2} ${-w / 2} ${w} 0` : `M${x - w / 2} ${y}q${w / 2} ${w / 2} ${w} 0`, INK, 1.8))

/* ---------- The cloud ---------- */

/** One tuft of the cloud; no two are alike */
export const TUFT_OF = (i: number): Shape[] => cumulus(24 + (i % 3) * 4, 17 + (i % 2) * 3, '#fff', '#c3cfe8')
const W = 124
const H = 56
/** The pieces it is made of, every one with a colour of its own */
const PIECES = [[-44, -13, 14, 11, '#ffc2d6'], [-26, -29, 16, 14, '#ffe6a3'], [-4, -45, 15, 11, '#c9eeb8'], [21, -39, 15, 13, '#bfe3fb'], [40, -24, 14, 12, '#d9c9f8'], [45, -11, 13, 8, '#ffd3b0'], [16, -14, 17, 11, '#ffc2d6'], [-15, -11, 17, 9, '#c4f0e6']] as const
/** `life` 0 — pale and asleep, 1 — white and rosy. `tint` 1 — the pieces are still seen by their colours, 0 — all one. `full` 1 — blue with water */
export function mriaka({ life = 1, tint = 0, mood = 'happy', wave = 0, full = 0 }: { life?: number, tint?: number, mood?: Mood, wave?: number, full?: number } = {}): Shape[] {
  const f = blend(blend('#e4eaf6', '#ffffff', life), '#c3dcf5', full)
  const edge = blend(blend('#b3c1dd', '#ffc9da', life), '#86aedb', full)
  // the colours run into each other: the piece spreads as it fades
  const spread = 1 + (1 - tint) * 0.35
  return [
    ...(wave ? [both(oval(-W / 2 - 5, -24 - wave * 14, 10, 8), f, edge, 2), both(oval(W / 2 + 5, -24 - (1 - wave) * 14, 10, 8), f, edge, 2)] : []),
    ...cumulus(W, H, f, edge),
    ...(tint > 0.02 ? [1, 0.72, 0.42].flatMap(k => PIECES.map(([x, y, rx, ry, c]) => fill(oval(x, y, rx * k * Math.min(spread, 1.1), ry * k * Math.min(spread, 1.1)), c, 0.42 * tint))) : []),
    ...face(-24, mood, 11, -6, 1.15).map((shape, i) => (i === 1 ? { ...shape, o: 0.25 + life * 0.55 } : shape)),
  ]
}

/* ---------- Пані Поволі ---------- */

export const HAT_AT = { x: 37, y: -48 }
export const STRAW_HAT: Shape[] = [both(oval(0, 0, 25, 6), '#f8dd92', '#c99b48', 2), both('M-13 -2Q-13 -19 0 -19Q13 -19 13 -2Q0 3 -13 -2Z', '#f8dd92', '#c99b48', 2), line('M-13 -5Q0 0 13 -5', '#ff8f7a', 4), line('M-19 1q5 2 9 2M10 3q5 0 9 -2', '#dcb35e', 1.4)]
/** `tuck` 0–1: she draws the head and the legs into the shell */
export const POVOLI = (mood: Mood = 'calm', step = 0, tuck = 0): Shape[] => {
  const s = Math.sin(step) * 4
  const up = tuck * 7
  const h = { x: 38 - tuck * 22, y: -37 + tuck * 17, k: 1 - tuck * 0.3 }
  const neck = both(`M14 -10Q${26 - tuck * 6} -12 ${h.x - 10} ${h.y + 7}H${h.x + 8}Q${46 - tuck * 20} -8 20 -2Z`, '#b9db94', '#86a964', 2)
  const face = [both(oval(h.x, h.y, 12 * h.k, 10.5 * h.k), '#b9db94', '#86a964', 2), ...eyes(h.x + 2, h.y - 1, 4.5, mood), fill(`${oval(h.x - 7, h.y + 4, 3, 2)}${oval(h.x + 9, h.y + 4, 3, 2)}`, ROSE, 0.7), grin(h.x + 2, h.y + 5, 6, mood)]
  return [
    line(`M-24 ${-8 - up}L${-26 + s} ${-2 - up}M12 ${-8 - up}L${14 - s} ${-2 - up}`, '#8fb56c', 9), line(`M${-36 + tuck * 12} -8L${-45 + tuck * 16} -3`, '#a9cc84', 5),
    ...(tuck < 0.98 ? [neck] : []), ...(tuck > 0.05 && tuck < 0.98 ? face : []),
    both('M-38 -7Q-40 -40 -6 -42Q26 -40 26 -7Q-6 -1 -38 -7Z', '#cf9560', '#94623a', 2.4), fill('M-28 -27Q-20 -38 -6 -38Q-14 -30 -18 -22Z', '#e6b684', 0.8),
    line('M-20 -9L-16 -26L-6 -40M10 -9L6 -26L-6 -40M-16 -26H6M-36 -20L-16 -26M24 -20L6 -26', '#94623a', 2, 0.8), line(`M-14 ${-8 - up}L${-16 - s} ${-2 - up}M2 ${-8 - up}L${4 + s} ${-2 - up}`, '#a9cc84', tuck > 0.9 ? 0.01 : 9),
    ...(tuck > 0.05 ? [] : face),
    // the dark door of the shell
    ...(tuck > 0.6 ? [fill(oval(21, -14, 4.5, 6.5), '#5f3d25', (tuck - 0.6) * 2.5)] : []),
  ]
}

/** «Хр-р» over somebody who sleeps */
export const snores = (t: number, x: number, y: number, o = 1): Item[] => [0, 1].map((i): Item => {
  const k = (t * 0.42 + i / 2) % 1
  return { x: x - k * 12 + Math.sin(k * 6) * 3, y: y - k * 40, s: 0.7 + k * 0.5, o: Math.sin(k * Math.PI) * o, art: [{ text: 'хр-р', size: 16, f: '#fff', stroke: '#6b5cae', w: 4 }] }
})
/** A butterfly from above its flower; `flap` 0–1 closes the wings */
export const BUTTERFLY = (flap: number): Shape[] => {
  const w = 12 - flap * 8
  return [-1, 1].flatMap(k => [both(`M0 -1Q${k * w * 0.5} -15 ${k * w} -11Q${k * (w + 3)} -3 0 1Z`, '#ff9a4f', '#c9543f', 1.6), both(`M0 1Q${k * w} 0 ${k * w * 0.8} 8Q${k * w * 0.4} 12 0 3Z`, '#ffc95c', '#c9543f', 1.6), fill(oval(k * w * 0.62, -7, 2.2 * (1 - flap * 0.5), 2.2), '#fff')])
    .concat([line('M0 -5V7', INK, 3), line('M0 -5Q-2 -11 -5 -12M0 -5Q2 -11 5 -12', INK, 1.4)])
}

/* ---------- The friends ---------- */

/** Туманчик the beetle, from the front */
export const BEETLE = (mood: Mood = 'calm', kick = 0): Shape[] => [
  line(`M-6 -4L${-8 + kick * 3} 1M6 -4L${8 + kick * 3} 1M-12 -14L-20 ${-12 - kick * 4}M12 -14L20 ${-12 + kick * 4}M-12 -22L-20 -27M12 -22L20 -27`, '#2b4f6b', 3.4),
  both(oval(0, -17, 14, 15), '#4d86ab', '#2b4f6b', 2), line('M0 -30V-3', '#2b4f6b', 1.8), fill(`${oval(-6, -23, 3.4, 5)}${oval(5, -24, 2.4, 3.6)}`, '#a9d4ec', 0.8),
  line('M-5 -43Q-9 -51 -15 -50M5 -43Q9 -51 15 -50', '#2b4f6b', 2.2), both(oval(0, -36, 11, 9), '#ffe0c2', '#2b4f6b', 2), ...eyes(0, -37, 4.4, mood), fill(`${oval(-8, -33, 2.4, 1.7)}${oval(8, -33, 2.4, 1.7)}`, ROSE, 0.8), grin(0, -32.5, 5, mood),
]
/** Гоца the lizard; `dance` moves the paws two by two */
export const GOTSA = (dance: number, mood: Mood = 'happy'): Shape[] => {
  const a = Math.max(0, Math.sin(dance)) * 7
  const b = Math.max(0, -Math.sin(dance)) * 7
  return [
    line('M-6 -10Q-24 -2 -31 -14Q-35 -25 -26 -27', '#ff9a62', 6.5), line(`M-5 -10L${-7 - a * 0.4} ${-2 - a}M5 -10L${8 + b * 0.4} ${-2 - b}`, '#e67f46', 5.5),
    line(`M-8 -26L-18 ${-27 - a}M8 -26L18 ${-27 - b}`, '#ff9a62', 4.6), both(oval(0, -20, 10.5, 14), '#ff9a62', '#d96f3c', 2), fill(oval(2, -17, 6.5, 10), '#ffe8c4'),
    both('M-12 -40Q-12 -50 2 -50Q17 -50 18 -41Q18 -32 3 -32Q-11 -32 -12 -40Z', '#ff9a62', '#d96f3c', 2), fill(`${oval(-7, -46, 2)}${oval(0, -48, 1.6)}${oval(-9, -40, 1.6)}`, '#ffd76b'),
    ...eyes(5, -43, 5, mood, 1.1), fill(`${oval(-3, -38, 2.6, 1.8)}${oval(14, -38, 2.6, 1.8)}`, ROSE, 0.8), grin(6, -37, 10, mood),
  ]
}
/** Бульк the sandgrouse; `flap` 0–1, undefined — the wings are folded */
export const BULK = (mood: Mood = 'calm', flap?: number): Shape[] => [
  line('M-3 -5V1M6 -5V1M-3 1h5M6 1h5', '#c9855a', 2.4), both('M-13 -17L-31 -14L-14 -7Z', '#c99657', '#a3743c', 2), both(oval(0, -18, 18, 15), '#e8bd7e', '#b8864a', 2),
  fill(`${oval(-6, -8, 6, 5)}${oval(3, -6, 7, 5.5)}${oval(11, -10, 6, 6)}${oval(4, -13, 10, 7)}`, '#fff5e2'), both(oval(12, -34, 10.5, 9.5), '#e8bd7e', '#b8864a', 2), line('M4 -26Q12 -22 21 -27', '#7a5a3a', 2.4),
  both('M21.500 -36L31 -32.500L21.500 -30Z', '#8f7358', '#6b523c', 1.2), ...eyes(14, -36, 4, mood, 0.95), fill(oval(8, -31, 2.4, 1.8), ROSE, 0.8),
  both(flap === undefined ? 'M-14 -23Q-2 -28 3 -16Q-6 -8 -20 -11Z' : `M-8 -22Q${-26} ${-30 - flap * 24} ${-30} ${-14 - flap * 34}Q${-6} ${-34 - flap * 14} 6 -20Z`, '#cf9e60', '#a3743c', 2),
]
/** Штрик the porcupine: a fan of long striped quills */
export const SHTRYK = (mood: Mood = 'calm', shake = 0): Shape[] => {
  const quills = Array.from({ length: 13 }, (_, i) => {
    const a = ((196 + i * 8.6 + Math.sin(shake + i) * 2) * Math.PI) / 180
    const n = 36 + (i % 3) * 5
    const at = (k: number) => `${(-4 + Math.cos(a) * n * k).toFixed(1)} ${(-13 + Math.sin(a) * n * k).toFixed(1)}`
    return { all: `M${at(0.3)}L${at(1)}`, light: `M${at(0.52)}L${at(0.7)}M${at(0.86)}L${at(1)}` }
  })
  return [
    line(quills.map(q => q.all).join(''), '#5f4a3c', 3.4), line(quills.map(q => q.light).join(''), '#fff3dc', 3), line('M-10 -4V0M8 -4V0', '#7d5a44', 5.5), both('M-22 -10Q-22 -30 0 -30Q20 -29 21 -12Q18 -2 0 -2Q-20 -2 -22 -10Z', '#a87d5e', '#7d5a44', 2),
    both(oval(15, -17, 12, 11), '#f0d2ae', '#7d5a44', 2), fill(oval(25, -16, 3.6, 3), INK), ...eyes(15, -20, 4.4, mood), fill(oval(9, -14, 2.6, 1.8), ROSE, 0.8), grin(18, -11.5, 6, mood),
  ]
}
/** A swallow; `flap` 0–1, undefined — it sits */
export const SWALLOW = (throat: string, flap?: number, mood: Mood = 'calm'): Shape[] => [
  line('M-14 -7L-30 -13M-14 -6L-31 -4', '#33499a', 3.6), both('M-18 -6Q-6 -18 9 -16Q14 -4 2 0Q-10 1 -18 -6Z', '#fff', '#33499a', 1.8), both('M-18 -7Q-8 -20 8 -18Q6 -10 -4 -9Q-12 -8 -18 -7Z', '#4a66c4', '#33499a', 1.8),
  both(oval(9, -18, 8, 7.4), '#4a66c4', '#33499a', 1.8), fill(oval(12, -14.5, 5, 3.4), throat), fill('M16 -20L24 -18L16 -15.500Z', '#5b4a3c'), mood === 'happy' ? line('M7 -20q3 -4 6 0', '#fff', 2) : fill(oval(10, -20, 2.6), '#fff'), ...(mood === 'happy' ? [] : [fill(oval(10.8, -20, 1.5), INK)]),
  both(flap === undefined ? 'M-2 -15Q-14 -14 -23 -4Q-8 -4 1 -9Z' : `M4 -15Q${-8} ${-24 - flap * 20} ${-20} ${-12 - flap * 30}Q-12 -10 -4 -9Z`, '#33499a', '#28397c', 1.6), ...(flap === undefined ? [line('M-1 0V4M4 -1V4', '#7a5a4a', 2)] : []),
]
/** Дзень the jerboa with a curled moustache and a bazaar sash */
export const DZEN: Shape[] = [...JERBOA.slice(0, -1), both('M-16 -13Q0 -3 16 -13L15 -7Q0 3 -14 -7Z', '#4fb6a8', '#358c81', 1.6), line('M7 -13Q12 -9 17 -13Q19 -17 16 -18M7 -13Q2 -9 -3 -13Q-5 -17 -2 -18', '#6b4a35', 2.4)]
/** Шурх the bat; `open` 0–1 spreads the wings. Turned by 180 he hangs */
export const BAT = (open: number, mood: Mood = 'calm'): Shape[] => {
  const wing = (k: 1 | -1) => {
    const x = (v: number) => (k * v).toFixed(1)
    const far = 15 + open * 40
    return both(`M${x(5)} -27Q${x(far * 0.6)} ${(-34 - open * 14).toFixed(1)} ${x(far)} ${(-20 - open * 10).toFixed(1)}Q${x(far * 0.86)} ${-13} ${x(far * 0.72)} -10Q${x(far * 0.56)} -17 ${x(far * 0.46)} -8Q${x(far * 0.3)} -14 ${x(5)} -7Z`, '#7c69ba', '#5b4a96', 2)
  }
  return [
    line('M-4 -5V1M4 -5V1', '#5b4a96', 2.6), wing(-1), wing(1), both(oval(0, -17, 9.5, 12), '#a08fd8', '#5b4a96', 2), fill(oval(0, -15, 5.5, 7.5), '#d3c8f4'),
    both('M-11 -36L-15 -55L-2 -43ZM11 -36L15 -55L2 -43Z', '#a08fd8', '#5b4a96', 2), fill('M-10 -40L-12 -49L-5 -43ZM10 -40L12 -49L5 -43Z', '#ffc3d2'), both(oval(0, -34, 12, 10.5), '#a08fd8', '#5b4a96', 2), ...eyes(0, -35, 5, mood, 1.1), fill(`${oval(-9, -31, 2.6, 1.8)}${oval(9, -31, 2.6, 1.8)}`, ROSE, 0.8), grin(0, -30, 5, mood),
  ]
}
/** Мережка the spider, the middle at 0,0; the thread goes up from her */
export const SPIDER = (mood: Mood = 'calm', wiggle = 0): Shape[] => [
  line([-1, 1].map(k => [0, 1, 2, 3].map((i) => {
    const y = -6 + i * 4.5
    const tip = -13 + i * 9 + Math.sin(wiggle + i * 1.4) * 2.4
    return `M${k * 9} ${y}Q${k * 21} ${(tip - 9).toFixed(1)} ${k * 24} ${tip.toFixed(1)}`
  }).join('')).join(''), '#8d4f9e', 2.6),
  both(oval(0, 0, 13.5, 12.5), '#d79be0', '#8d4f9e', 2), fill(`${oval(-5, -8, 2)}${oval(4, -9, 1.6)}${oval(0, -6.5, 1.3)}`, '#fff', 0.8), ...eyes(0, -1, 5, mood, 1.25), fill(`${oval(-9, 4, 2.6, 1.9)}${oval(9, 4, 2.6, 1.9)}`, ROSE, 0.85), grin(0, 4.500, 6, mood),
]

/** Where her thread is tied, far over the picture */
export const SKY_HIGH = -470
/**
 * Her thread is a soft rope from `top` down to her at `y`; `to` is the x of its top. `pull` 0–1 — she climbs and it trembles; `coil` 0–1 — the
 * part she has already climbed is wound into a ball behind her, with a loose end
 */
export function rope(x: number, y: number, top: number, t: number, { to = x, pull = 0, coil = 0, o = 1 }: { to?: number, pull?: number, coil?: number, o?: number } = {}): Item[] {
  const long = y - 8 - top
  if (o < 0.02 || long < 2) return []
  const wind = Math.sin(t * 1.7) * Math.min(20, long * 0.06)
  const shake = Math.sin(t * 20) * 6 * pull
  const d = `M${x} ${y - 8}C${x + (to - x) * 0.3 + shake - wind * 0.4} ${y - 8 - long * 0.3} ${x + (to - x) * 0.65 + wind - shake} ${y - 8 - long * 0.65} ${to} ${top}`
  const r = 3 + coil * 6
  const end = Math.sin(t * 9) * 5
  const ball = { x: x + 11, y: y + 9 }
  return [{ y: STAGE.ground, o, art: [
    line(d, '#8b86c4', 3, 0.45), line(d, '#fff', 1.6),
    ...(coil > 0.02
      ? [
          line(`M${ball.x} ${ball.y + r}q${end * 0.5} 7 ${end} 13q${-end * 0.6} 4 ${end * 0.4} 9`, '#fff', 1.6), both(oval(ball.x, ball.y, r), '#fff', '#8b86c4', 1.4),
          line(`M${ball.x - r * 0.8} ${ball.y - r * 0.3}Q${ball.x} ${ball.y + r * 0.6} ${ball.x + r * 0.8} ${ball.y - r * 0.4}M${ball.x - r * 0.6} ${ball.y + r * 0.5}Q${ball.x - r * 0.1} ${ball.y - r * 0.8} ${ball.x + r * 0.5} ${ball.y - r * 0.8}`, '#b9b5e0', 1.2),
        ]
      : []),
  ] }]
}

/**
 * Her house: a web in the corner between the trunk and the leaf, the corner at 0,0. One thread: first the far edge from the leaf to the trunk,
 * then back and forth, nearer and nearer to the corner
 */
const WALLS = [[-76, 26], [-65, 49], [-45, 66], [-21, 75], [5, 76]] as const
const row = (k: number, back = false): [number, number][] => (back ? [4, 3, 2, 1, 0] : [0, 1, 2, 3, 4]).map(i => [WALLS[i]![0] * k, WALLS[i]![1] * k])
const THREAD: [number, number][] = [...row(1), ...row(0.78, true), ...row(0.55), ...row(0.32, true), [-35, 38]]
const PARTS = THREAD.slice(1).map((p, i) => Math.hypot(p[0] - THREAD[i]![0], p[1] - THREAD[i]![1]))
const LONG = PARTS.reduce((sum, part) => sum + part, 0)
/** The corner of the web: where the leaf of the near palm grows out of its trunk */
export const HOUSE = { x: 427, y: -114 }
/** These threads break first */
const WEAK = [2, 6, 12, 17]
/**
 * The web woven to `k` 0–1, and where the spider is now. `shift` — how far the leaf that holds its left end has gone aside. `torn` 0–1: it comes
 * off the leaf, hangs down the trunk, falls and is gone
 */
export function web(k: number, { dew = 0, shift = 0, torn = 0 }: { dew?: number, shift?: number, torn?: number } = {}): { at: { x: number, y: number }, o: number, art: Shape[] } {
  const down = 1.62
  const fall = Math.max(0, (torn - 0.5) / 0.5) ** 2 * 120
  const place = ([x, y]: readonly [number, number]): [number, number] => {
    const px = x + shift * Math.max(0, -x / 76)
    if (torn <= 0) return [px, y]
    const u = ramp(torn, ((x + 76) / 81) * 0.16, 0.42 + ((x + 76) / 81) * 0.1)
    const a = Math.atan2(y, px)
    const turn = a + (down + (a - down) * 0.14 - a) * u + Math.sin(torn * 16) * 0.16 * u * (1 - torn)
    const r = Math.hypot(px, y) * (1 + u * 0.1)
    return [Math.cos(turn) * r, Math.sin(turn) * r + fall]
  }
  let left = Math.min(1, Math.max(0, k)) * LONG
  let at = { x: THREAD[0]![0], y: THREAD[0]![1] }
  const start = place(THREAD[0]!)
  let d = `M${start[0].toFixed(1)} ${start[1].toFixed(1)}`
  let corners = 1
  for (const [i, part] of PARTS.entries()) {
    if (left <= 0) break
    const [x0, y0] = THREAD[i]!
    const [x1, y1] = THREAD[i + 1]!
    const f = Math.min(1, left / part)
    at = { x: x0 + (x1 - x0) * f, y: y0 + (y1 - y0) * f }
    // the last step is hers alone, without a thread
    if (i === PARTS.length - 1) break
    const [ax, ay] = place([x0, y0])
    const [bx, by] = place([at.x, at.y])
    // every thread hangs towards the corner; a torn one hangs loose
    d += torn > 0.06 && WEAK.includes(i) ? `M${bx.toFixed(1)} ${by.toFixed(1)}` : `Q${((ax + bx) / 2 * 0.88).toFixed(1)} ${((ay + by) / 2 * 0.88 + torn * 12 + fall * 0.12).toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`
    if (f === 1 && i < 4) corners++
    left -= part
  }
  const root = `M${(Math.sin(torn * 20) * fall * 0.03).toFixed(1)} ${fall.toFixed(1)}`
  const beams = WALLS.slice(0, corners).map(p => `${root}L${place(p).map(v => v.toFixed(1)).join(' ')}`).join('')
  const all = d + (k > 0 ? beams : '')
  const wet = WALLS.flatMap(([x, y], i) => [1, 0.78, 0.55].map((q, n) => ({ p: place([x * q, y * q]), r: (i + n) % 2 ? 2.3 : 3.2 })))
  const drops = wet.map(({ p: [px, py], r }) => oval(px, py + 2.5, r * dew, r * 1.25 * dew)).join('')
  const shine = wet.map(({ p: [px, py], r }) => oval(px - r * 0.3, py + 1.8, r * 0.34 * dew)).join('')
  const [sx, sy] = place([at.x, at.y])
  return { at: torn > 0 ? at : { x: sx, y: sy }, o: 1 - ramp(torn, 0.82, 1), art: k <= 0 || torn >= 1 ? [] : [line(all, '#8b86c4', 3.6, 0.55), line(all, '#fff', 1.8), ...(dew > 0.02 ? [both(drops, '#a9e4fa', '#3f9fd0', 1.3), fill(shine, '#fff')] : [])] }
}

/* ---------- The striped sock ---------- */

const SOCK = { main: '#ff7f6a', cream: '#fff3d6', teal: '#3fb3aa', edge: '#c9543f' }
/** Hangs from its top edge at 0,0 */
export const sock = (main = SOCK.main, cream = SOCK.cream, teal = SOCK.teal, edge = SOCK.edge): Shape[] => [
  both('M-5.500 0H5.500V15Q14 16 14 22Q14 27 6 27H0Q-5.500 27 -5.500 21Z', main, edge, 1.6), fill('M-4.800 4H4.800V8H-4.800Z', cream), fill('M-4.800 11H4.800V15H-4.800Z', teal), fill(oval(9.500, 21.700, 3.4, 4), cream),
]
/* ---------- Вітерець ---------- */

/** The little Wind: a curl, a cold red nose, one striped sock and one bare foot */
export const WIND = (mood: Mood = 'wow'): Shape[] => [
  line('M7 -8V-3', '#a5d9f4', 6), both(oval(10, -1, 8, 4), '#d8f1ff', '#8ec7e8', 1.8), line('M13 -3v3M16 -2v2', '#8ec7e8', 1.3),
  line('M-8 -8V-6', '#a5d9f4', 6), both('M-12.500 -11H-3.500V-4Q4 -4 4 0Q4 4 -3 4H-8Q-12.500 4 -12.500 -1Z', SOCK.main, SOCK.edge, 1.6), fill('M-11.800 -8.500H-4.200V-6H-11.800Z', SOCK.cream), fill('M-11.800 -4H-4.200V-1.500H-11.800Z', SOCK.teal),
  line('M3 -45Q-9 -58 4 -66Q20 -71 23 -59Q23 -51 15 -52', '#8ec7e8', 8.5), line('M3 -45Q-9 -58 4 -66Q20 -71 23 -59Q23 -51 15 -52', '#d8f1ff', 5),
  both('M-19 -20Q-22 -48 2 -49Q25 -49 23 -21Q20 -8 2 -8Q-16 -8 -19 -20Z', '#d8f1ff', '#8ec7e8', 2.2), line('M-12 -14Q-4 -20 4 -14Q10 -10 16 -15', '#a5d9f4', 2.4),
  ...eyes(3, -33, 7, mood, 1.4), fill(`${oval(-10, -26, 3.4, 2.4)}${oval(16, -26, 3.4, 2.4)}`, ROSE, 0.8), fill(oval(3, -27, 3.8, 3.2), '#ff7f7f'), fill(oval(3, -20, 2.6, 2.2), INK),
]

/* ---------- The city in the clouds ---------- */

/** A house with a sharp roof and two shutters at the window; `shut` 0–1 */
export const cloudHouse = (w: number, h: number, roof: string, shut: number, wall = '#fff6ea', trim = '#dcc4a8'): Shape[] => {
  const windows = Math.max(1, Math.floor(h / 40))
  const k = 1 - shut
  return [
    both(box(-w / 2, -h, w, h + 6, 3), wall, trim, 2), both(`M${-w / 2 - 6} ${-h + 1}L0 ${-h - w * 0.95}L${w / 2 + 6} ${-h + 1}Z`, roof, '#fff', 2.4),
    ...Array.from({ length: windows }, (_, i) => {
      const y = -h + 10 + i * 36
      return [
        both(box(-7, y, 14, 17, 2), '#ffe48a', trim, 1.6), line(`M0 ${y}v17M-7 ${y + 8.5}h14`, trim, 1.4),
        // the shutters turn on their outer edges
        ...[-1, 1].map((side) => {
          const inner = side * (7 - 7 * shut + 7 * k * 0.9)
          return both(`M${side * 7} ${y}L${inner} ${y + 1.5 * k}V${y + 17 - 1.5 * k}L${side * 7} ${y + 17}Z`, roof, '#fff', 1.4)
        }),
      ]
    }).flat(),
    both(`M-6 6V-8Q-6 -16 0 -16Q6 -16 6 -8V6Z`, roof, trim, 1.6),
  ]
}
