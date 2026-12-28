import type { Item, Shape } from '../stage'
import { cumulus } from '../cloud-kit'
import { near } from '../forest-kit/near'
import { both, box, fill, line, oval } from '../stage'

/**
 * The foreground of the clouds (`Room.near`), as in the forest (forest-kit/near.ts): things nearer to the one who looks than the heroes.
 * They pass in front only while the heroes run from one obstacle to the next, then stay at the left edge of the picture as a frame.
 * In every lesson something tall goes by once or twice, and between them low things of that place.
 */
const TOP = -700
const petals = (x: number, y: number, r: number, n = 6): string => Array.from({ length: n }, (_, i) => oval(x + Math.cos((i / n) * 6.283) * r, y + Math.sin((i / n) * 6.283) * r, r * 0.72)).join('')
const flower = (x: number, y: number, r: number, f: string, edge: string, heart = '#ffd35c'): Shape[] => [both(petals(x, y, r), f, edge, 1.6), both(oval(x, y, r * 0.62), heart, '#d99a2b', 1.2)]
const star = (x: number, y: number, r: number): string => `M${Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2 - Math.PI / 2
  const k = i % 2 ? r * 0.5 : r
  return `${(x + Math.cos(a) * k).toFixed(1)} ${(y + Math.sin(a) * k).toFixed(1)}`
}).join('L')}Z`
/** Something tall from the ground to over the picture, a soft cloud at its foot */
const pole = (w: number, f: string, edge: string, shade: string, puff: [string, string], on: Shape[]): Shape[] => [
  both(box(-w / 2, TOP, w, 714 - 0), f, edge, 2.4), fill(box(w * 0.16, TOP, w * 0.34, 714), shade, 0.5), ...on, ...cumulus(w * 2.6, 26, puff[0], puff[1]).map(s => ({ ...s })),
]
const low = (w: number, h: number, puff: [string, string], on: Shape[]): Shape[] => [...on, ...cumulus(w, h, puff[0], puff[1])]

/** A soft cloud that has come close */
const PUFF = (f: string, edge: string, light: string): Shape[] => [...cumulus(150, 58, f, edge), line('M-46 -22q8 -14 24 -10M4 -30q12 -14 28 -4', light, 3.4, 0.9)]

/* ---------- 1. The pier ---------- */

const PEACH: [string, string] = ['#fff3ec', '#f0c9bd']
const PILE = pole(42, '#cf9a63', '#96643a', '#a8723c', PEACH, [
  line('M-12 -20V-120M-8 -150V-260M-13 -300V-420M4 -60V-170M2 -210V-330', '#a8723c', 2.4), fill(oval(-4, -136, 6, 9), '#a8723c'),
  // a rope round it and its loose end
  ...[0, 1, 2, 3].map(i => both(box(-25, -84 + i * 9, 50, 9, 4.5), '#f3dcae', '#b98f52', 1.8)), line('M20 -52Q34 -40 28 -18', '#b98f52', 7), line('M20 -52Q34 -40 28 -18', '#f3dcae', 4), line('M-16 -80l5 6M-4 -80l5 6M8 -80l5 6M-16 -62l5 6M-4 -62l5 6M8 -62l5 6', '#cfa768', 1.6),
])
const BOLLARDS: Shape[] = [
  line('M-36 -34Q0 -4 36 -34', '#a8723c', 8), line('M-36 -34Q0 -4 36 -34', '#f3dcae', 5), both(`${box(-48, -48, 24, 62, 5)}${box(24, -48, 24, 62, 5)}`, '#d9a46c', '#96643a', 2.4), line('M-42 -34V0M-34 -28V-4M30 -34V-2M39 -26V0', '#b37c48', 2),
  both(`${oval(-36, -49, 16, 8)}${oval(36, -49, 16, 8)}`, '#eec18a', '#96643a', 2.2), fill(`${oval(-39, -51, 7, 2.6)}${oval(33, -51, 7, 2.6)}`, '#fbe0b8'),
]
const BUOY = low(110, 30, PEACH, [
  both(box(-7, -104, 14, 110, 4), '#d9a46c', '#96643a', 2.2), both(oval(0, -104, 11, 5), '#eec18a', '#96643a', 2), line(oval(0, -64, 24), '#c65f50', 17), line(oval(0, -64, 24), '#fff', 13.4),
  line('M-18 -80A24 24 0 0 1 -6 -87M18 -80A24 24 0 0 1 24 -66M18 -48A24 24 0 0 1 6 -41M-18 -48A24 24 0 0 1 -24 -62', '#ff8f7a', 13.4), line('M-26 -88Q0 -100 26 -88', '#f3dcae', 3),
])
const quill = (x: number, y: number, r: number, f: string, edge: string): Shape[] => {
  const [dx, dy] = [Math.sin(r), -Math.cos(r)]
  const at = (l: number, w: number) => `${(x + dx * l - dy * w).toFixed(1)} ${(y + dy * l + dx * w).toFixed(1)}`
  return [both(`M${at(18, 0)}Q${at(34, -20)} ${at(74, -16)}Q${at(98, -8)} ${at(112, 0)}Q${at(98, 14)} ${at(72, 17)}Q${at(34, 18)} ${at(18, 0)}Z`, f, edge, 1.9), line(`M${at(-6, 0)}L${at(104, 0)}M${at(42, 0)}L${at(56, -12)}M${at(62, 0)}L${at(76, -11)}M${at(42, 0)}L${at(56, 12)}M${at(62, 0)}L${at(76, 12)}M${at(82, 0)}L${at(92, 8)}`, edge, 1.7)]
}
const QUILLS = low(120, 34, PEACH, [...quill(-14, -8, -0.5, '#fff', '#b4bfdb'), ...quill(14, -8, 0.42, '#dbe7fb', '#93a8d4'), ...quill(0, -8, -0.03, '#ffe0d4', '#d99c8a')])
const COIL = low(120, 24, PEACH, [
  ...[0, 1, 2, 3].map(i => both(oval(0, -14 - i * 9, 40 - i * 3, 12 - i), i % 2 ? '#f3dcae' : '#e8c88e', '#b98f52', 2)), fill(oval(0, -44, 20, 5), '#9a7440'), line('M36 -20Q58 -14 62 4', '#b98f52', 9), line('M36 -20Q58 -14 62 4', '#f3dcae', 6),
])

/* ---------- 2. The pasture ---------- */

const SNOW: [string, string] = ['#ffffff', '#bccdea']
const wool = (x: number, y: number, r: number): string => Array.from({ length: 8 }, (_, i) => oval(x + Math.cos(i * 0.785) * r * 0.7, y + Math.sin(i * 0.785) * r * 0.6, r * 0.5)).join('')
/** A trunk on which passing sheep have left tufts of wool */
const WOOLLY = pole(40, '#c9a987', '#8f6f55', '#a88768', SNOW, [
  line('M-12 -30V-110M-10 -150V-240M-13 -290V-380M3 -70V-150M2 -200V-290', '#a88768', 2.6), both('M-20 -190Q-42 -200 -52 -222Q-34 -224 -20 -206Z', '#c9a987', '#8f6f55', 2),
  ...[[-21, -78, 13], [20, -132, 11], [-46, -222, 12]].flatMap(([x, y, r]) => [fill(wool(x!, y!, r! + 2.4), '#bccdea'), fill(`${wool(x!, y!, r!)}${oval(x!, y!, r! * 0.8)}`, '#fff'), line(`M${x! - 5} ${y! + 1}q3 -6 8 -2q2 5 -3 5`, '#c3cde8', 1.8)]),
])
const DAISIES: Shape[] = [
  both('M-8 8Q-44 -12 -50 -40Q-18 -30 0 8ZM8 8Q40 -14 50 -34Q18 -30 -2 8Z', '#7cc794', '#4a9468', 2), line('M-6 8Q-14 -40 -28 -62M2 8Q4 -50 6 -92M8 8Q20 -30 36 -50', '#4a9468', 3.6),
  ...flower(-29, -66, 11, '#fff', '#b9c6e2'), ...flower(6, -98, 13, '#fff', '#b9c6e2'), ...flower(38, -54, 10, '#fff', '#b9c6e2'),
]
const FENCE = low(150, 22, SNOW, [
  both(`${box(-62, -62, 124, 11, 4)}${box(-62, -34, 124, 11, 4)}`, '#f0bd82', '#b97f48', 2.2), both('M-50 8V-74L-41 -86L-32 -74V8ZM-9 8V-74L0 -86L9 -74V8ZM32 8V-74L41 -86L50 -74V8Z', '#f7cf9c', '#b97f48', 2.2), fill(`${oval(-41, -56, 2.2)}${oval(0, -56, 2.2)}${oval(41, -56, 2.2)}${oval(-41, -28, 2.2)}${oval(0, -28, 2.2)}${oval(41, -28, 2.2)}`, '#b97f48'),
  // a bell for the sheep hangs there
  line('M20 -52V-44', '#d9637a', 3), both('M10 -26Q12 -44 20 -44Q28 -44 30 -26Z', '#ffd35c', '#c98a2b', 1.8), fill(oval(20, -24, 3.4), '#c98a2b'),
])
const FLEECE = low(110, 20, SNOW, [
  fill(`${wool(-18, -46, 23)}${wool(16, -48, 25)}${wool(0, -64, 21)}`, '#bccdea'), fill(`${wool(-18, -45, 20)}${wool(16, -47, 22)}${wool(0, -63, 18)}${oval(0, -46, 30, 18)}`, '#fff'), line('M-26 -48q4 -8 11 -3q3 7 -4 7M10 -58q4 -8 11 -3q3 7 -4 7M-6 -68q3 -7 9 -2', '#c3cde8', 2.2),
  both('M-42 -38H42L34 6H-34Z', '#e0a66a', '#9c6a38', 2.2), line('M-39 -24H39M-37 -10H37M-22 -38L-18 4M0 -38V4M22 -38L18 4', '#b97f48', 2),
])
const leaf = (x: number, y: number, r: number): string => [0, 1, 2].map((i) => {
  const a = i * 2.094 - Math.PI / 2
  return oval(x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8, r * 0.72)
}).join('')
const CLOVER: Shape[] = [
  line('M-6 8Q-20 -20 -34 -36M0 8Q0 -30 -6 -60M8 8Q16 -20 32 -44M4 8Q20 -4 46 -14', '#4a9468', 3.4), both(`${leaf(-36, -40, 13)}${leaf(34, -48, 14)}${leaf(48, -16, 11)}`, '#7cc794', '#4a9468', 1.8),
  both(petals(-7, -68, 9, 8), '#f7b6d2', '#c9789c', 1.6), fill(petals(-7, -72, 5, 6), '#ffd6e6'),
]

/* ---------- 3. The kitchen ---------- */

const CREAM: [string, string] = ['#fff8e6', '#e9c884']
const CANDY = pole(36, '#fffaf2', '#d98a8a', '#f3dcd4', CREAM, [
  both(Array.from({ length: 13 }, (_, i) => `M-18 ${-14 - i * 54}L18 ${-38 - i * 54}V${-14 - i * 54}L-18 ${10 - i * 54}Z`).join(''), '#ff8f9c', '#d9637a', 1.4), line('M-11 0V-690', '#fff', 4, 0.6),
  // a bow
  both('M0 -96L-30 -114Q-36 -96 -30 -78ZM0 -96L30 -114Q36 -96 30 -78Z', '#8fd1f2', '#4f97bd', 2), both(oval(0, -96, 8), '#c5e9fb', '#4f97bd', 1.8),
])
const MUG: Shape[] = [
  line('M-30 -34L-40 -72M-16 -34L-12 -80', '#c98a5a', 6), both(`${oval(-42, -78, 9, 12)}${oval(-11, -86, 9, 12)}`, '#eab980', '#a86f3c', 2), both('M-46 -40H-2L-6 10H-42Z', '#8fd1f2', '#4f97bd', 2.4), line('M-44 -28H-5', '#fff', 4), fill([-36, -24, -12].map(x => oval(x, -12, 3.4)).join(''), '#fff'),
  both('M8 -22H60Q56 10 34 10Q12 10 8 -22Z', '#ffb9ca', '#c26a88', 2.4), line('M10 -14H58', '#fff', 3.6), fill([20, 34, 48].map(x => oval(x, -3, 3)).join(''), '#fff'),
]
const cake = (x: number, y: number, s: number, f: string, edge: string): Shape[] => [
  both(`M${x - 20 * s} ${y - 18 * s}H${x + 20 * s}L${x + 14 * s} ${y + 8 * s}H${x - 14 * s}Z`, '#ffe08a', '#c98a2b', 1.9), line(`M${x - 11 * s} ${y - 16 * s}L${x - 8 * s} ${y + 6 * s}M${x} ${y - 16 * s}V${y + 6 * s}M${x + 11 * s} ${y - 16 * s}L${x + 8 * s} ${y + 6 * s}`, '#c98a2b', 1.5),
  both(`M${x - 23 * s} ${y - 18 * s}Q${x - 28 * s} ${y - 34 * s} ${x - 12 * s} ${y - 35 * s}Q${x - 8 * s} ${y - 52 * s} ${x + 4 * s} ${y - 50 * s}Q${x + 14 * s} ${y - 47 * s} ${x + 13 * s} ${y - 35 * s}Q${x + 28 * s} ${y - 32 * s} ${x + 23 * s} ${y - 18 * s}Q${x} ${y - 11 * s} ${x - 23 * s} ${y - 18 * s}Z`, f, edge, 1.9), line(`M${x - 12 * s} ${y - 35 * s}Q${x} ${y - 29 * s} ${x + 13 * s} ${y - 35 * s}`, edge, 1.5, 0.7),
  both(oval(x + 3 * s, y - 54 * s, 6 * s), '#ff6b7f', '#c4434e', 1.6), fill(oval(x + 1 * s, y - 56 * s, 1.8 * s), '#fff', 0.8),
]
const CUPCAKES: Shape[] = [...cake(-26, -2, 1.05, '#ffc3d6', '#d9789a'), ...cake(24, 2, 0.9, '#c9e8fb', '#7fb0d4')]
const HONEY = low(110, 20, CREAM, [
  line('M4 -56L30 -104', '#c98a5a', 6), both('M-34 -50Q-40 -20 -30 6H30Q40 -20 34 -50Z', '#ffc64d', '#c98a2b', 2.4), fill('M-28 -44Q-32 -20 -26 -2H-18Q-22 -24 -18 -44Z', '#ffe59c'), both(box(-30, -62, 60, 14, 5), '#fff6e0', '#c98a2b', 2.2), both('M-14 -48Q-12 -30 -5 -34Q0 -20 6 -34Q13 -30 14 -48Z', '#ffd873', '#c98a2b', 1.6),
  both('M-20 -26H20V-6H-20Z', '#fffaf0', '#c98a2b', 1.6), both(`${oval(0, -16, 6, 4.6)}`, '#ffd24d', '#8a5a2a', 1.3), line('M-2 -20V-12M2 -20V-12', '#5a3c2c', 1.6),
])
const WHISK = low(100, 20, CREAM, [
  line('M6 -40L40 -96', '#c98a5a', 7), line('M6 -40Q-20 -40 -22 -64Q-10 -52 6 -40Q-12 -66 0 -80Q8 -64 6 -40Q18 -64 12 -84', '#a3aac6', 2.6), both('M-42 -34H42Q38 8 0 8Q-38 8 -42 -34Z', '#c8f2d8', '#5fae8a', 2.4), line('M-39 -24H39', '#fff', 4), fill('M-38 -36Q-20 -52 -4 -40Q12 -54 38 -36Z', '#fff'),
])
const biscuit = (x: number, y: number, r: number): Shape[] => [both(oval(x, y, r, r * 0.42), '#e0a45c', '#a86f3c', 1.9), fill(`${oval(x - r * 0.4, y - 1, 2.8, 1.8)}${oval(x + r * 0.3, y - 3, 2.8, 1.8)}${oval(x + r * 0.05, y + 3, 2.6, 1.6)}`, '#6b4530')]
const BISCUITS: Shape[] = [both(oval(0, 2, 54, 10), '#fff', '#d9c8e6', 2.2), ...[[0, -4, 34], [3, -15, 32], [-3, -26, 33], [2, -37, 30]].flatMap(([x, y, r]) => biscuit(x!, y!, r!)), ...biscuit(50, -8, 20)]

/* ---------- 4. The paint shop ---------- */

const PALE: [string, string] = ['#fbfbfe', '#c3c7d8']
const pencil = (f: string, edge: string, light: string): Shape[] => pole(38, f, edge, edge, PALE, [
  fill(box(-19, TOP, 11, 714), light, 0.75), line('M-7 0V-690M7 0V-690', edge, 1.6, 0.7), both(box(-21, -44, 42, 30, 3), '#e4e8f3', '#a3aac6', 2), line('M-20 -36H20M-20 -29H20M-20 -22H20', '#b9c0d6', 2.4), fill(star(0, -92, 9), '#fff', 0.9),
])
const BUCKETS: Shape[] = [
  line('M18 -30L42 -84', '#c98a5a', 7), both('M35 -80L49 -73L56 -98Q43 -100 35 -80Z', '#9cd6f7', '#4f97bd', 2), both('M-50 -32H-8L-12 10H-46Z', '#eef1fa', '#a3aac6', 2.4), both(oval(-29, -32, 21, 7.5), '#ff9b9b', '#c9543f', 2), both('M4 -38H52L47 10H9Z', '#eef1fa', '#a3aac6', 2.4), both(oval(28, -38, 24, 8.5), '#9cd6f7', '#4f97bd', 2),
  fill('M36 -33Q38 -16 43 -33ZM16 -32Q17 -22 21 -31ZM-44 -30Q-42 -14 -37 -28ZM-24 -26Q-23 -18 -19 -26Z', '#9cd6f7'), fill('M-44 -30Q-42 -14 -37 -28ZM-24 -26Q-23 -18 -19 -26Z', '#ff9b9b'),
]
const tube = (x: number, y: number, r: number, f: string, edge: string): Shape[] => {
  const [c, s] = [Math.cos(r), Math.sin(r)]
  const p = (a: number, b: number) => `${(x + a * c - b * s).toFixed(1)} ${(y + a * s + b * c).toFixed(1)}`
  return [both(`M${p(-34, -15)}L${p(18, -12)}L${p(24, -5)}V${(y + 24 * s + 5 * c).toFixed(1)}L${p(18, 12)}L${p(-34, 15)}Z`, '#f4f6fc', '#a3aac6', 2), both(`M${p(-20, -14)}L${p(8, -12.500)}L${p(8, 12.500)}L${p(-20, 14)}Z`, f, edge, 1.8), both(`M${p(24, -5)}L${p(33, -5)}L${p(33, 5)}L${p(24, 5)}Z`, f, edge, 1.6), line(`M${p(-31, -13)}L${p(-31, 13)}`, '#c3c9dc', 2.4)]
}
const TUBES: Shape[] = [...tube(-10, -30, -0.35, '#ffd35c', '#c98a2b'), ...tube(16, -8, 0.12, '#a8e0b4', '#5fae7c'), fill('M52 -2q10 -6 16 2q4 8 -6 8q-10 0 -10 -10Z', '#a8e0b4')]
const BRUSHES: Shape[] = [
  ...([[-16, -18, '#ff9b9b', '#c9543f'], [0, -2, '#c9a7ec', '#8a6bb8'], [15, 16, '#a8e0b4', '#5fae7c']] as const).flatMap(([a, b, f, edge]) => [line(`M${a * 0.6} -20L${b * 1.6} -76`, '#e0b27a', 5.5), line(`M${b * 1.5} -72L${b * 1.66} -82`, '#a3aac6', 7), both(`M${b * 1.7 - 6} -82Q${b * 1.8 - 7} -96 ${b * 2} -106Q${b * 1.8 + 8} -94 ${b * 1.7 + 6} -82Z`, f, edge, 1.8)]),
  both('M-28 -46H28L23 10H-23Z', '#cfeaff', '#7fb0d4', 2.4), fill('M-24 -20H24L22 8H-22Z', '#a9cdf0', 0.7), line('M-20 -40L-16 2', '#fff', 4, 0.8),
]
const PALETTE = low(110, 22, PALE, [
  both('M-50 -24Q-52 -62 -4 -66Q50 -66 52 -32Q50 -12 30 -14Q18 -16 14 -4Q4 6 -18 4Q-46 0 -50 -24Z', '#e8bd8a', '#a86f3c', 2.4), both(oval(18, -26, 7, 5), '#fff', '#a86f3c', 1.8),
  ...([[-34, -26, '#ff9b9b'], [-26, -46, '#ffd35c'], [-4, -54, '#a8e0b4'], [20, -50, '#8fd1f2'], [38, -36, '#c9a7ec'], [-16, -10, '#ffb36b']] as const).map(([x, y, f]) => both(oval(x, y, 7.5, 5.5), f, '#fff', 1.4)),
])

/* ---------- 5. The streets ---------- */

const PAVING: [string, string] = ['#ffffff', '#c3d2ec']
const poster = (y: number, f: string, edge: string, on: Shape[]): Shape[] => [both(box(-24, y, 48, 58, 3), f, edge, 1.9), ...on]
/** A round pillar with posters */
const PILLAR = pole(60, '#fff3dc', '#c9a878', '#e6cda0', PAVING, [
  both(box(-35, -24, 70, 20, 5), '#8fb4ef', '#5f86c6', 2.2), line('M-30 -300H30M-30 -204H30', '#e0c493', 2.4),
  ...poster(-104, '#ffd0dc', '#d9789a', [fill(star(0, -82, 11), '#fff'), line('M-14 -62H14M-10 -55H10', '#d9789a', 2.6)]), ...poster(-186, '#cfeaff', '#6fa3cc', [both('M0 -174L13 -160L0 -142L-13 -160Z', '#ffc95c', '#c98a2b', 1.6), line('M0 -142q-6 6 0 12', '#6fa3cc', 1.8)]), ...poster(-286, '#d6f3dc', '#6fb58a', [both(oval(0, -262, 12), '#fff', '#6fb58a', 1.8), line('M-14 -240H14', '#6fb58a', 2.6)]),
])
const POTS: Shape[] = [
  line('M-28 -26Q-32 -44 -40 -58M-28 -26Q-26 -50 -20 -66M22 -34Q22 -58 28 -78', '#4a9468', 4), ...flower(-42, -62, 9, '#ff9fb4', '#d9688a', '#fff3d6'), ...flower(-19, -72, 10, '#ff9fb4', '#d9688a', '#fff3d6'), both('M22 -36Q0 -50 -2 -68Q20 -64 22 -36ZM24 -36Q48 -46 52 -64Q28 -62 24 -36Z', '#7cc794', '#4a9468', 2), ...flower(28, -86, 11, '#ffd35c', '#d99a2b', '#fff3d6'),
  both('M-48 -28H-8L-13 10H-43Z', '#e0805f', '#a8503f', 2.4), both(box(-51, -33, 46, 9, 3), '#eb9574', '#a8503f', 2.2), both('M2 -36H46L41 10H7Z', '#b7a0ee', '#7c5fc0', 2.4), both(box(-1, -41, 50, 9, 3), '#cbb9f5', '#7c5fc0', 2.2), fill([12, 24, 36].map(x => oval(x, -14, 3)).join(''), '#fff', 0.9),
]
const LETTERS = low(100, 22, PAVING, [
  both(box(-6, -40, 12, 46, 3), '#8b7ea3', '#5f5478', 2.2), both('M-30 -38V-82Q-30 -100 0 -100Q30 -100 30 -82V-38Z', '#6fa3e4', '#3f6cae', 2.4), both(box(-19, -78, 38, 8, 3), '#2f4f86', '#3f6cae', 1.6), both('M-14 -88H16L14 -70H-12Z', '#fff', '#c9b59a', 1.6), line('M-13 -87L1 -78L15 -87', '#c9b59a', 1.6), both('M-10 -62H10V-48H-10Z', '#fff', '#3f6cae', 1.6), line('M-10 -62L0 -54L10 -62', '#3f6cae', 1.6),
])
const TUB = low(110, 20, PAVING, [
  line('M0 -30V-86', '#a88768', 8), fill(`${oval(0, -118, 36, 34)}`, '#4a9468'), both(`${oval(0, -119, 34, 32)}`, '#7cc794', '#4a9468', 2), fill(`${oval(-12, -134, 9, 5)}${oval(12, -126, 7, 4)}${oval(-6, -108, 8, 4)}`, '#a8e0b4'), fill([[-20, -118], [4, -140], [20, -108], [-4, -100], [16, -132]].map(([x, y]) => oval(x!, y!, 3.4)).join(''), '#fff'),
  both('M-28 -34H28L23 6H-23Z', '#fff3dc', '#c9a878', 2.4), line('M-26 -24H26M-24 -8H24', '#8fb4ef', 3.4),
])
const ARROWS = low(100, 24, PAVING, [
  both(box(-5, -116, 10, 122, 3), '#d9a46c', '#96643a', 2.2), both('M-34 -106H28L42 -94L28 -82H-34Z', '#ffd0dc', '#d9789a', 2.2), both('M34 -74H-28L-42 -62L-28 -50H34Z', '#cfeaff', '#6fa3cc', 2.2), fill(star(-4, -94, 6), '#d9789a'), fill(oval(2, -62, 5), '#6fa3cc'), both(oval(0, -118, 8, 5), '#eec18a', '#96643a', 2),
])

/* ---------- 6. The hill of kites ---------- */

const EVENING: [string, string] = ['#fff1ea', '#e9b9a4']
const flag = (y: number, f: string, edge: string, d: number): Shape[] => [both(`M${d * 9} ${y}Q${d * 32} ${y - 10} ${d * 50} ${y + 2}Q${d * 62} ${y + 10} ${d * 74} ${y + 2}L${d * 66} ${y + 14}L${d * 74} ${y + 22}Q${d * 60} ${y + 28} ${d * 48} ${y + 20}Q${d * 30} ${y + 8} ${d * 9} ${y + 18}Z`, f, edge, 1.9)]
/** A pole with ribbons that show where the wind blows */
const RIBBONS = pole(20, '#e8b98c', '#a86a48', '#c98f63', EVENING, [...flag(-128, '#ff9fb4', '#d9688a', 1), ...flag(-190, '#8fd1f2', '#4f97bd', 1), ...flag(-256, '#ffd35c', '#c98a2b', 1), both(`${box(-13, -130, 26, 9, 3)}${box(-13, -192, 26, 9, 3)}${box(-13, -258, 26, 9, 3)}`, '#fff', '#a86a48', 1.6)])
const BOW: Shape[] = [line('M-40 6Q-46 -26 -56 -44M-24 6Q-26 -38 -20 -64M-6 6Q-2 -34 -8 -54M16 6Q18 -36 28 -60M34 6Q38 -24 52 -42', '#d98766', 6), both('M4 -18L-24 -34Q-28 -18 -24 -2ZM4 -18L32 -34Q36 -18 32 -2Z', '#8fd1f2', '#4f97bd', 2.4), line('M-18 -26L-4 -20M-18 -10L-4 -16M26 -26L12 -20M26 -10L12 -16', '#fff', 1.8, 0.8), both(oval(4, -18, 7), '#fff', '#4f97bd', 2)]
const pinwheel = (post: string, edge: string, puff: [string, string]): Shape[] => low(90, 24, puff, [
  line('M0 6V-84', edge, 8), line('M0 6V-84', post, 4.6),
  ...([['#ff9fb4', '#d9688a'], ['#ffd35c', '#c98a2b'], ['#8fd1f2', '#4f97bd'], ['#a8e0b4', '#5fae7c']] as const).map(([f, c], i) => {
    const a = i * 1.571 + 0.3
    const p = (l: number, b: number) => `${(Math.cos(a + b) * l).toFixed(1)} ${(-88 + Math.sin(a + b) * l).toFixed(1)}`
    return both(`M0 -88L${p(38, 0)}Q${p(42, 0.7)} ${p(26, 0.95)}Z`, f, c, 1.9)
  }), both(oval(0, -88, 5.4), '#fff', edge, 1.8),
])
const LOST = low(120, 26, EVENING, [
  line('M10 -40Q44 -30 50 -8Q56 2 70 -4', '#fff', 2.4), both('M44 -14l-10 -6v12ZM44 -14l10 -6v12Z', '#ff9fb4', '#d9688a', 1.5), both('M-34 -92L18 -72L10 -14L-44 -34Z', '#ffc95c', '#c98a2b', 2.2), fill('M-34 -92L18 -72L-14 -50Z', '#ff9b9b'), fill('M-44 -34L-14 -50L10 -14Z', '#a8e0b4'), line('M-34 -92L10 -14M-44 -34L18 -72', '#c98a2b', 2),
])
const REEL = low(100, 22, EVENING, [
  both(`${oval(-26, -30, 9, 26)}`, '#eab980', '#a86f3c', 2.2), both('M-26 -48H26V-12H-26Z', '#ff9b9b', '#c9543f', 2), line('M-18 -48V-12M-10 -48V-12M-2 -48V-12M6 -48V-12M14 -48V-12M21 -48V-12', '#ffd0c4', 2), both(`${oval(28, -30, 9, 26)}`, '#f3cf9c', '#a86f3c', 2.2), fill(oval(28, -30, 3, 6), '#a86f3c'), line('M10 -48Q30 -74 58 -66', '#ff9b9b', 2.6),
])

/* ---------- 7. The starry street and 8. the house of vanes: only low things beside Тихон ---------- */

const NIGHT: [string, string] = ['#8d86cf', '#6d66b3']
/** Leaves of a tree at night with a few star-shaped flowers; nothing hangs or shines like a lamp */
const crown = (x: number, y: number, r: number): Shape[] => [
  both(`${oval(x - r * 0.7, y + r * 0.2, r * 0.75, r * 0.62)}${oval(x + r * 0.7, y + r * 0.16, r * 0.78, r * 0.64)}${oval(x, y - r * 0.34, r * 0.9, r * 0.72)}`, '#4a4594', '#37326f', 2.2), fill(`${oval(x - r * 0.5, y - r * 0.4, r * 0.34, r * 0.17)}${oval(x + r * 0.62, y - r * 0.1, r * 0.28, r * 0.14)}`, '#645eb4'),
  fill(`${star(x - r * 0.8, y + r * 0.24, 5.5)}${star(x + r * 0.16, y - r * 0.42, 6.5)}${star(x + r * 0.86, y + r * 0.3, 5)}`, '#fff0b8'),
]
const STAR_TREE = pole(34, '#4b4590', '#332e6e', '#3a3578', NIGHT, [
  line('M-10 -20V-110M-8 -160V-260M4 -60V-150', '#6d66b3', 2.4), line('M8 -150Q30 -160 44 -188M-8 -214Q-32 -226 -44 -252', '#332e6e', 12), line('M8 -150Q30 -160 44 -188M-8 -214Q-32 -226 -44 -252', '#4b4590', 8),
  ...crown(48, -204, 30), ...crown(-48, -268, 32),
])
const RESTING_STAR: Shape[] = [...cumulus(116, 34, ...NIGHT), fill(oval(0, -46, 36), 'glow'), both(star(0, -46, 24), '#ffe48a', '#d9a62e', 2.4), line('M-9 -48q3 3 6 0M3 -48q3 3 6 0', '#8a6420', 2), fill(`${oval(-9, -42, 2.6, 1.7)}${oval(9, -42, 2.6, 1.7)}`, '#ff9f7a', 0.8), line('M-2.500 -42q2.500 2 5 0', '#8a6420', 1.6)]
const POSY: Shape[] = [...cumulus(110, 32, ...NIGHT), line('M-20 -26Q-24 -44 -30 -52M0 -28Q0 -52 2 -66M20 -26Q24 -42 32 -50', '#6fb8a0', 4), both('M0 -30Q-16 -36 -20 -50Q-4 -48 0 -30ZM2 -34Q16 -40 20 -54Q6 -52 2 -34Z', '#5a9a90', '#3f7a74', 1.6), ...flower(-31, -56, 8, '#c9b8ff', '#8a78d4', '#fff3c4'), ...flower(2, -72, 9.5, '#e0d4ff', '#8a78d4', '#fff3c4'), ...flower(33, -54, 8, '#c9b8ff', '#8a78d4', '#fff3c4')]
const DUSKY = PUFF('#7a73c0', '#5f58a6', '#a39ce0')
const DROPS: Shape[] = [...cumulus(112, 30, ...NIGHT), ...[[-26, -30, 1], [2, -34, 1.35], [28, -30, 0.9]].flatMap(([x, y, s]) => [both(`M${x! - 9 * s!} ${y}L${x} ${y! - 30 * s!}L${x! + 9 * s!} ${y}Q${x} ${y! + 6 * s!} ${x! - 9 * s!} ${y}Z`, '#a9c8ff', '#6a86d4', 1.8), line(`M${x! - 3 * s!} ${y! - 4}L${x} ${y! - 22 * s!}`, '#fff', 2, 0.8)])]
const TOWER = pole(48, '#5a5fae', '#3a3f86', '#474c98', ['#8f95d6', '#6a70b8'], [
  line(Array.from({ length: 12 }, (_, i) => `M-24 ${-34 - i * 40}H24M${i % 2 ? -8 : 8} ${-34 - i * 40}v-40`).join(''), '#474c98', 2.2),
  // ivy goes up
  line('M-20 0Q22 -40 12 -90Q-26 -130 -12 -180Q24 -220 10 -270', '#3f7a74', 4), ...([[-12, -14, -1], [12, -44, 1], [19, -72, 1], [2, -108, -1], [-18, -140, -1], [-15, -172, 1], [2, -202, 1], [17, -232, 1], [12, -262, -1]] as const).flatMap(([x, y, d]) => [both(`M${x} ${y}Q${x + d * 2} ${y - 13} ${x + d * 17} ${y - 11}Q${x + d * 15} ${y + 3} ${x} ${y}Z`, '#6fb8a0', '#3f7a74', 1.5), both(`M${x} ${y + 4}Q${x - d * 1} ${y - 6} ${x - d * 12} ${y - 5}Q${x - d * 11} ${y + 6} ${x} ${y + 4}Z`, '#86cbb3', '#3f7a74', 1.4)]),
])
const RAIL: Shape[] = [both(box(-60, -50, 120, 11, 4), '#a3a9e6', '#6a70b8', 2.2), both([-44, -15, 15, 44].map(x => `M${x - 5} -39Q${x - 12} -22 ${x - 5} -8H${x + 5}Q${x + 12} -22 ${x + 5} -39Z`).join(''), '#8f95d6', '#6a70b8', 2), both(box(-64, -9, 128, 14, 4), '#a3a9e6', '#6a70b8', 2.2)]
/** Low enough beside Тихон */
const WHEEL = pinwheel('#a3a9e6', '#5a5fae', ['#8f95d6', '#6a70b8'])

const STILL = new Set<Shape[]>([PILE, BOLLARDS, BUOY, COIL, WOOLLY, FENCE, FLEECE, CANDY, MUG, CUPCAKES, HONEY, WHISK, BISCUITS, BUCKETS, TUBES, BRUSHES, PALETTE, PILLAR, LETTERS, ARROWS, RIBBONS, REEL, STAR_TREE, RESTING_STAR, DUSKY, DROPS, TOWER, RAIL])
const [ROSY, FLUFFY, GLOWING] = [PUFF(...PEACH, '#fbd9cd'), PUFF(...SNOW, '#dbe6f7'), PUFF(...EVENING, '#f7cdbb')]
const [CORAL_PENCIL, BLUE_PENCIL] = [pencil('#ff9b8a', '#c9543f', '#ffc3b4'), pencil('#8fc4f2', '#4f87bd', '#c5e3fb')]
for (const art of [ROSY, FLUFFY, GLOWING, CORAL_PENCIL, BLUE_PENCIL]) STILL.add(art)
/** The tall ones come after an obstacle that ends without a word, so nothing is covered that has to be read */
export const NEAR = {
  pier: near([[76, BOLLARDS], [78, QUILLS, 0.95], [78, ROSY, 1.1], [76, BUOY], [78, QUILLS, 0.85], [78, COIL], [70, PILE], []], STILL),
  pasture: near([[78, FLUFFY, 0.9], [62, DAISIES], [78, FENCE], [70, WOOLLY], [62, CLOVER, 1.1], [78, FLEECE], [70, WOOLLY, 1.1], []], STILL),
  cookery: near([[76, MUG], [70, CANDY], [78, CUPCAKES], [76, HONEY], [78, BISCUITS], [78, WHISK], [76, MUG, 0.95], []], STILL),
  paints: near([[76, BUCKETS], [78, TUBES, 1.1], [70, CORAL_PENCIL], [76, BRUSHES], [78, PALETTE], [70, BLUE_PENCIL], [76, BUCKETS, 0.95], []], STILL),
  streets: near([[62, PILLAR], [76, POTS], [76, LETTERS], [62, PILLAR, 1.05], [78, ARROWS], [76, TUB], [76, POTS, 0.95], []], STILL),
  kites: near([[76, pinwheel('#fff', '#a86a48', EVENING)], [70, BOW], [78, GLOWING, 1.1], [78, LOST], [78, REEL], [70, BOW, 0.9], [62, RIBBONS], []], STILL),
  starway: near([[70, POSY, 0.8], [8, STAR_TREE], [70, RESTING_STAR, 0.8], [70, DUSKY, 0.8], [70, DROPS, 0.85], [6, STAR_TREE, 1.1], [70, RESTING_STAR, 0.8], []], STILL),
  windhome: near([[70, POSY, 0.8], [8, TOWER], [74, RAIL, 0.8], [70, WHEEL, 0.62], [70, DUSKY, 0.8], [74, RAIL, 0.8], [70, POSY, 0.85], []], STILL),
}

/** The lower corners of the square in the tale: soft clouds with flowers, lower than the feet of everybody who stands there */
const corner = (puff: [string, string], stem: string, leaves: string, f: string, edge: string, d: number): Shape[] => [
  line(`M${d * -26} -14Q${d * -30} -30 ${d * -34} -38M${d * -6} -18Q${d * -4} -36 ${d * -2} -48M${d * 16} -16Q${d * 20} -28 ${d * 26} -34`, stem, 3), both(`M${d * -6} -20Q${d * -20} -24 ${d * -22} -36Q${d * -8} -34 ${d * -6} -20ZM${d * -4} -22Q${d * 10} -26 ${d * 13} -37Q0 -36 ${d * -4} -22Z`, stem, leaves, 1.5),
  ...flower(d * -35, -42, 6.5, f, edge), ...flower(d * -2, -53, 7.5, f, edge), ...flower(d * 27, -38, 6, f, edge), ...cumulus(118, 30, puff[0], puff[1]),
]
const [DAY, DARK] = [[1, -1].map(d => corner(PEACH, '#7cc794', '#4a9468', d > 0 ? '#ffc3d2' : '#fff', d > 0 ? '#d9789a' : '#c9b3c8', d)), [1, -1].map(d => corner(NIGHT, '#6fb8a0', '#3f7a74', '#d6c9ff', '#8a78d4', d))]
export const corners = (t: number, night = false): Item[] => (night ? DARK : DAY).map((art, i) => ({ x: i ? 396 : 82, y: i ? 288 : 292, r: Math.sin(t * 1.1 + i * 2) * 1.2, art }))
