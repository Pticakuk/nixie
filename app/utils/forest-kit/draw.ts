import type { Item, Shape } from '../stage'
import { STAGE, both, fill, line, oval } from '../stage'

/** What the lessons of the forest day share: small drawing helpers and the far layers (forest-day.ts, forest-noon.ts) */
const G = STAGE.ground
const INK = '#3b2a4f'
const LEAF = '#459a60'
const LIGHT = '#8fd16a'
const DEW = '#d8f1ff'

export const mix = (a: number, b: number, k: number) => a + (b - a) * k
/** 0 → 1 → 0 between two seconds */
export const pulse = (t: number, from: number, to: number) => (t <= from || t >= to ? 0 : Math.sin(((t - from) / (to - from)) * Math.PI))
export const asleep = (y: number, dx = 7, x = 0): Shape => line(`M${x - dx - 4} ${y}q4 5 8 0M${x + dx - 4} ${y}q4 5 8 0`, INK, 2.2)
export const shut = (y: number, dx = 7, x = 0): Shape => line(`M${x - dx - 4} ${y}q4 -5 8 0M${x + dx - 4} ${y}q4 -5 8 0`, INK, 2.2)
export const drop = (x: number, y: number, r: number, f = DEW): Shape => fill(`M${x} ${y - r * 1.6}Q${x + r * 1.3} ${y} ${x} ${y + r}Q${x - r * 1.3} ${y} ${x} ${y - r * 1.6}Z`, f)
/** A long leaf from `a` over `c` to the tip `b` */
export const blade = (a: [number, number], c: [number, number], b: [number, number], w: number, f = LIGHT, edge = LEAF): Shape[] => [
  both(`M${a[0]} ${a[1]}Q${c[0] - w} ${c[1] - w} ${b[0]} ${b[1]}Q${c[0] + w} ${c[1] + w} ${a[0]} ${a[1]}Z`, f, edge, 2.5),
  line(`M${a[0]} ${a[1]}Q${c[0]} ${c[1]} ${b[0]} ${b[1]}`, edge, 2, 0.6),
]
/**
 * The grey spider with a tuft from the web of the dawn, his middle at 0,0. `look` — where he looks, -1…1; `clap` — 0…1, how near his
 * front legs are to each other over his head; `wiggle` moves the other legs
 */
export const SPIDER = ({ look = [0, 0], mood = 'calm', wiggle = 0, clap }: { look?: [number, number], mood?: 'calm' | 'happy', wiggle?: number, clap?: number } = {}): Shape[] => {
  const edge = '#5b5b6b'
  const legs = [-1, 1].map(side => [0, 1, 2, 3].map((i) => {
    const sway = Math.sin(wiggle + i * 1.5 + side) * 1.6
    if (!i && clap !== undefined) return `M${side * 8} -5Q${side * 25} -14 ${side * mix(19, 4, clap)} ${mix(-27, -31, clap)}`
    const [knee, foot] = ([[-22, -13], [-14, -1], [-4, 11], [6, 21]] as const)[i]!
    return `M${side * 8} ${-4 + i * 3}Q${side * (19 - i)} ${knee + sway} ${side * (27 - i * 2.6)} ${foot + sway}`
  }).join('')).join('')
  return [
    line(legs, edge, 3),
    both(oval(0, -8, 14.5, 12.5), '#8d8d9e', edge, 2), line('M-9 -14Q0 -19 9 -14M-6 -17.500Q0 -20.500 6 -17.500', '#d3d3de', 2.2),
    both(oval(0, 2, 13, 11), '#b4b4c3', edge, 2),
    ...(mood === 'calm'
      ? [both(`${oval(-5, -1, 4.8, 5.4)}${oval(5, -1, 4.8, 5.4)}`, '#fff', edge, 1), fill(`${oval(-5 + look[0] * 1.8, -0.5 + look[1] * 2, 2.6, 3)}${oval(5 + look[0] * 1.8, -0.5 + look[1] * 2, 2.6, 3)}`, INK), fill(`${oval(-4.2 + look[0] * 1.8, -1.6 + look[1] * 2, 0.9)}${oval(5.8 + look[0] * 1.8, -1.6 + look[1] * 2, 0.9)}`, '#fff')]
      : [shut(1, 5.5)]),
    fill(`${oval(-9.5, 5, 2.6, 1.8)}${oval(9.5, 5, 2.6, 1.8)}`, '#ff8fb1', 0.8), line('M-3.500 6.500q3.500 3.500 7 0', INK, 2),
    line('M-2 -20Q-6 -25 -10 -25M1 -20.500Q0 -26 -3 -29M4 -20Q8 -25 11 -24', edge, 2.4),
  ]
}
/** The old spider who winds up his web at sunset: a small body, very long thin legs, a moustache and a nightcap. His middle at 0,0 */
export const OLD_SPIDER = ({ look = [0, 0], sleepy = false, wiggle = 0 }: { look?: [number, number], sleepy?: boolean, wiggle?: number } = {}): Shape[] => {
  const edge = '#7a4a34'
  const legs = [-1, 1].map(side => [0, 1, 2, 3].map((i) => {
    const sway = Math.sin(wiggle + i * 1.5 + side) * 1.4
    const [kx, ky, fx, fy] = ([[14, -20, 22, -24], [24, -15, 32, 3], [21, -7, 27, 14], [14, -2, 18, 21]] as const)[i]!
    return `M${side * 5} ${i * 1.6}L${side * kx} ${ky + sway}L${side * fx} ${i ? fy + sway : fy}`
  }).join('')).join('')
  return [
    line(legs, edge, 1.9),
    both(oval(0, 1, 9.5, 12), '#e0a06a', edge, 1.8),
    ...(sleepy
      ? [asleep(-2, 4)]
      : [fill(`${oval(-4, -2, 3.4, 3.8)}${oval(4, -2, 3.4, 3.8)}`, '#fff'), fill(`${oval(-4 + look[0] * 1.2, -1.6 + look[1] * 1.4, 1.9)}${oval(4 + look[0] * 1.2, -1.6 + look[1] * 1.4, 1.9)}`, INK), line('M-8 -6.500q3.500 -2.500 6 -0.500M8 -6.500q-3.500 -2.500 -6 -0.500', '#fff', 1.8)]),
    fill(oval(0, 2.6, 2.4, 2), '#c9714f'), both('M0 4.500Q-4 3 -7 5.500Q-10 7 -12 4.500Q-11 10 -6 9.500Q-2 9.500 0 6.500Q2 9.500 6 9.500Q11 10 12 4.500Q10 7 7 5.500Q4 3 0 4.500Z', '#fff', '#d8c8bc', 1),
    both('M-10 -7Q-9 -19 2 -20Q14 -20 17 -8Q9 -13 9.500 -7Q0 -11 -10 -7Z', '#6fa8d8', '#4a7fb0', 1.6), line('M-3 -18.500Q-5 -13 -4 -9.500M5 -19.500Q3 -14 4 -9.500', '#fff', 1.8), both(oval(17, -6, 3.4), '#fff', '#c9d6e2', 1.2),
  ]
}
/** «Хр-р» over somebody who sleeps, slowly going up */
export const snores = (x: number, y: number, w: number): Item[] => [0, 1].map((i) => {
  const k = (w * 0.28 + i / 2) % 1
  return { x: x + k * 14 + Math.sin(k * 6) * 3, y: y - k * 26, s: 0.5 + k * 0.6, o: Math.sin(k * Math.PI) * 0.9, art: [{ text: 'хр-р', size: 12, f: '#8f84c4' }] }
})
export const splash = (x: number, y: number, t: number, from: number, n = 6, f = '#a9dcf7'): Item[] => {
  const k = (t - from) / 0.5
  return k <= 0 || k >= 1
    ? []
    : Array.from({ length: n }, (_, i) => ({ x: x + (i - (n - 1) / 2) * 9 * k * 1.6, y: y - Math.sin(k * Math.PI) * (16 + (i % 3) * 8), o: 1 - k * 0.7, art: [fill(oval(0, 0, 3), f)] }))
}

/* ---------- Far away ---------- */

/** Where the far layers start and end: a wide screen sees more than the stage */
export const FROM = -420
export const TO = 920
/** Every `step` one of `kinds`, moving at its own speed */
export function along(shift: number, step: number, s: number, kinds: Shape[][], y: number = G): Item[] {
  const first = Math.floor((shift + FROM) / step)
  return Array.from({ length: Math.ceil((TO - FROM) / step) + 2 }, (_, j) => {
    const i = first + j
    const n = Math.abs(i * 7 + (i % 3))
    return { x: i * step - shift + (n % 4) * step * 0.09, y, s: s * (1 + (n % 3) * 0.1), art: kinds[n % kinds.length]! }
  })
}
export const round = (crown: string, light: string, trunk: string): Shape[] => [line('M0 4V-70M0 -50L16 -72', trunk, 11), fill(`${oval(-26, -88, 32, 28)}${oval(28, -90, 30, 27)}${oval(0, -116, 38, 34)}`, crown), fill(`${oval(-14, -124, 14, 9)}${oval(24, -100, 10, 7)}`, light)]
export const pine = (crown: string, light: string, trunk: string): Shape[] => [line('M0 4V-20', trunk, 11), both('M-40 -16Q0 -5 40 -16Q18 -36 12 -52H-12Q-18 -36 -40 -16Z', crown, light, 2), both('M-32 -46Q0 -36 32 -46Q14 -64 10 -80H-10Q-14 -64 -32 -46Z', crown, light, 2), both('M-23 -74Q0 -66 23 -74Q7 -94 0 -116Q-7 -94 -23 -74Z', crown, light, 2)]
export const ridge = (shift: number, y: number, f: string, wave: number, bend: number): Item => {
  const first = Math.floor((shift + FROM) / wave)
  const x = first * wave - shift
  const n = Math.ceil((TO - FROM) / wave) + 2
  return { art: [fill(`M${x} ${y}${Array.from({ length: n }, () => `q${wave / 2} ${-bend} ${wave} 0`).join('')}V${G + 20}H${x}Z`, f)] }
}
export const bird = (x: number, y: number, flap: number, f: string): Item => ({ x, y, art: [line(`M-9 ${-4 - flap * 4}Q-4 ${-6 + flap * 2} 0 0Q4 ${-6 + flap * 2} 9 ${-4 - flap * 4}`, f, 2.4)] })

export const TUFT: Shape[] = [line('M-9 1Q-10 -9 -15 -12M0 1V-16M9 1Q10 -9 15 -12', LEAF, 3)]
export const PEBBLES: Shape[] = [fill(oval(-8, -2, 8, 5), '#cfc9dd'), fill(oval(6, -1, 6, 4), '#e2ddeb')]
