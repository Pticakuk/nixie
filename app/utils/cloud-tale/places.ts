import type { Item, Shape } from '../stage'
import { starPath } from '../cloud-kit'
import { along } from '../forest-kit/draw'
import { STAGE, both, box, fill, line, oval } from '../stage'

/**
 * What stands in the distance of every lesson of the clouds, half hidden by the nearest bank of clouds (`far`), and small things on the
 * ground before the road (`ground`). Pale and few: they say what kind of place it is and do not ask for attention.
 */
const G = STAGE.ground
const FOOT = G - 6
interface Place { far: (c: number, w: number) => Item[], ground: (i: number) => Item[] }

/** On the ground of slot `i`, below the road: two things out of the list, now here, now there */
const strewn = (kinds: Shape[][], s = 1) => (i: number): Item[] => {
  const at = (n: number) => kinds[(((i * 2 + n) % kinds.length) + kinds.length) % kinds.length]!
  return [{ x: 64 + (((i % 3) + 3) % 3) * 38, y: G + 40 + (((i % 2) + 2) % 2) * 8, s, art: at(0) }, { x: 236 + (((i % 4) + 4) % 4) * 14, y: G + 30 + (((i % 3) + 3) % 3) * 9, s: s * 0.9, art: at(1) }]
}
/** Birds high in the sky; their wings go slowly */
const birds = (c: number, w: number, f: string, y = 74): Item[] => [0, 1, 2].map((i) => {
  const up = Math.sin(w * 3.2 + i * 1.3) * 3
  return { x: ((230 + i * 24 + w * 5 - c * 0.05) % 620 + 620) % 620 - 70, y: y + (i % 2) * 11 + Math.sin(w * 0.8 + i) * 2, s: 0.8 - i * 0.08, art: [line(`M-10 ${-2 - up}Q-5 ${-6 - up * 0.4} 0 0Q5 ${-6 - up * 0.4} 10 ${-2 - up}`, f, 2.2)] }
})
interface Paint { wall: string, trim: string, roof: string, glass: string }
/** A house with a sharp roof, `floors` windows high */
const house = (w: number, floors: number, { wall, trim, roof, glass }: Paint, chimney = false): Shape[] => {
  const h = 26 + floors * 26
  const cols = w > 44 ? [-w / 4, w / 4] : [0]
  return [
    ...(chimney ? [both(box(w * 0.18, -h - w * 0.62, 9, 24, 1), wall, trim, 1.6)] : []), both(box(-w / 2, -h, w, h + 14, 2), wall, trim, 1.8), both(`M${-w / 2 - 6} ${-h + 1}L0 ${-h - w * 0.72}L${w / 2 + 6} ${-h + 1}Z`, roof, trim, 1.8), line(`M${-w / 4 - 3} ${-h - w * 0.32}H${w / 4 + 3}M${-w / 2 + 2} ${-h - 7}H${w / 2 - 2}`, '#fff', 1.6, 0.45),
    ...Array.from({ length: floors }, (_, j) => cols.flatMap(x => [both(box(x - 6, -h + 9 + j * 26, 12, 15, 2), glass, trim, 1.4), line(`M${x} ${-h + 9 + j * 26}v15M${x - 6} ${-h + 16 + j * 26}h12`, trim, 1)])).flat(),
  ]
}
const tree = (crown: string, light: string, trunk: string): Shape[] => [line('M0 12V-44M0 -26L12 -42', trunk, 6), fill(`${oval(-14, -54, 20, 18)}${oval(15, -56, 19, 17)}${oval(0, -72, 21, 19)}`, crown), fill(`${oval(-8, -78, 8, 5)}${oval(14, -62, 6, 4)}${oval(-17, -58, 6, 4)}`, light)]
/** A string of little flags from one end of a step to the other */
const bunting = (step: number, fs: string[], rope: string): Shape[] => {
  const at = (k: number) => ({ x: k * step, y: 4 * 16 * k * (1 - k) })
  return [line(`M0 0Q${step / 2} 32 ${step} 0`, rope, 1.4), ...[0.12, 0.27, 0.42, 0.57, 0.72, 0.87].map((k, i) => fill(`M${at(k).x - 6} ${at(k).y}h12l-6 11Z`, fs[i % fs.length]!, 0.9))]
}

/* ---------- 1. The pier at dawn ---------- */

const BOAT = (f: string, sail: string): Shape[] => [line('M0 -14V-78', '#c79a86', 3), both('M4 -76Q34 -52 30 -22H4Z', sail, '#d9a99c', 1.6), both('M-4 -66Q-24 -46 -22 -24H-4Z', '#fff4ec', '#d9a99c', 1.6), both('M-34 -18H36L26 4H-24Z', f, '#c98f80', 1.8), line('M-31 -11H33', '#fff', 2, 0.7), fill('M0 -78l14 5l-14 5Z', '#ff9f8f')]
const JETTY: Shape[] = [line('M-44 14V-40M-16 14V-40M14 14V-40M42 14V-40', '#cf9f8a', 5), both(box(-56, -46, 112, 8, 2), '#eec4a8', '#c98f80', 1.6), ...house(38, 1, { wall: '#fff0e6', trim: '#d9a99c', roof: '#f29a8c', glass: '#cfdcf7' }).map(s => ({ ...s, d: s.d?.replace(/M(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `M${Number(x)} ${(Number(y) - 46).toFixed(1)}`) })).filter(s => !s.d?.includes('L')), both('M-26 -97L0 -124L26 -97Z', '#f29a8c', '#d9a99c', 1.8)]
const SHELL: Shape[] = [both('M-11 0Q-13 -14 0 -15Q13 -14 11 0Q0 4 -11 0Z', '#ffd6cc', '#e0a396', 1.5), line('M0 1V-14M-5 1L-7 -11M5 1L7 -11', '#e0a396', 1.2)]
const DOWN: Shape[] = [both('M-17 3Q-8 -8 6 -8Q15 -7 19 -2Q10 6 -2 5Q-10 5 -17 3Z', '#fff', '#b9c4e2', 1.4), line('M-22 5Q-4 -2 15 -2M-6 1l5 -5M2 0l4 -4', '#b9c4e2', 1.2)]
const CRATE: Shape[] = [both(box(-12, -19, 24, 20, 2), '#eec4a8', '#c08a70', 1.6), line('M-12 -12H12M-12 -5H12M-10 -18L10 0', '#c08a70', 1.3)]
const ROPE_RING: Shape[] = [both(oval(0, -4, 15, 6), '#f3dcae', '#c79a5e', 1.6), both(oval(0, -7, 12, 4.6), '#e8c88e', '#c79a5e', 1.5), fill(oval(0, -7.5, 5.5, 1.8), '#c79a5e'), line('M13 -2Q22 0 26 5', '#c79a5e', 3)]

/* ---------- 2. The pasture ---------- */

/** A windmill whose sails go round slowly */
const MILL = (w: number): Shape[] => [
  both('M-20 14L-13 -72H13L20 14Z', '#f7fbff', '#a9c3e4', 1.8), both('M-17 -70Q0 -98 17 -70Z', '#8fb8ea', '#7aa0d0', 1.8), both(box(-5, -54, 10, 13, 4), '#cfe6fb', '#a9c3e4', 1.4), both(box(-6, -18, 12, 22, 5), '#cfe6fb', '#a9c3e4', 1.4),
  ...[0, 1, 2, 3].flatMap((i) => {
    const a = w * 0.5 + i * 1.571
    const p = (l: number, b: number) => `${(Math.cos(a) * l - Math.sin(a) * b).toFixed(1)} ${(-74 + Math.sin(a) * l + Math.cos(a) * b).toFixed(1)}`
    return [both(`M${p(10, 1)}L${p(46, 1)}L${p(46, 12)}L${p(10, 9)}Z`, '#fff', '#a9c3e4', 1.3), line(`M${p(0, 0)}L${p(48, 0)}`, '#8fa9cf', 2.4)]
  }), fill(oval(0, -74, 4), '#8fa9cf'),
]
const GRAZING = (x: number): Shape[] => [line(`M${x - 6} 0v6M${x + 5} 0v6`, '#8d9cc4', 2.4), fill(`${oval(x - 8, -8, 8)}${oval(x, -11, 9)}${oval(x + 8, -8, 8)}${oval(x, -4, 11, 6)}`, '#fff'), fill(oval(x + 15, -3, 4.4, 5), '#eed3ca')]
const FLOCK_HILL: Shape[] = [fill('M-90 30Q-50 -34 6 -36Q62 -34 100 30Z', '#cfe9dc'), line('M-60 -8Q-28 -34 6 -36Q42 -35 70 -8', '#e6f6ee', 3), ...[...GRAZING(-22), ...GRAZING(26)].map(s => ({ ...s, d: s.d!.replace(/M(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `M${x} ${(Number(y) - 40).toFixed(1)}`) }))]
const BARN: Shape[] = [both('M-32 14V-40L-22 -62L0 -72L22 -62L32 -40V14Z', '#f3b6b6', '#d49a9e', 1.8), both('M-36 -38L-24 -64L0 -76L24 -64L36 -38L30 -36L20 -58L0 -67L-20 -58L-30 -36Z', '#fff', '#d9c3cc', 1.5), both(box(-13, -26, 26, 40, 1), '#fff4f0', '#d49a9e', 1.5), line('M-13 -26L13 12M13 -26L-13 12', '#d49a9e', 1.6), both(oval(0, -46, 6), '#fff4f0', '#d49a9e', 1.4)]
const MINT: Shape[] = [line('M-9 2Q-10 -9 -15 -15M-3 2Q-3 -12 -5 -20M3 2Q4 -11 9 -17M9 2Q11 -6 17 -11', '#8fceb0', 2.6), fill(`${oval(-15, -17, 3.4)}${oval(9, -19, 3.4)}`, '#ffd3e0'), fill(`${oval(-15, -17, 1.4)}${oval(9, -19, 1.4)}`, '#ffcf5c')]
const TUFT: Shape[] = [fill(`${oval(-7, -5, 7.6)}${oval(1, -9, 8.6)}${oval(9, -5, 7.6)}`, '#b9d0ee'), fill(`${oval(-7, -4.5, 6)}${oval(1, -8.5, 7)}${oval(9, -4.5, 6)}${oval(1, -3, 10, 4.5)}`, '#fff'), line('M-3 -7q3 -5 7 -1q1 4 -3 4', '#c3cde8', 1.5)]
const BUTTERCUP: Shape[] = [line('M0 3V-14M0 -4Q8 -6 10 -12', '#8fceb0', 2.4), fill([0, 1, 2, 3, 4].map(i => oval(Math.sin(i * 1.257) * 5, -18 - Math.cos(i * 1.257) * 5, 3.6)).join(''), '#ffe08a'), fill(oval(0, -18, 2.8), '#f0a848')]

/* ---------- 3. The kitchen ---------- */

const OVEN = (w: number): Shape[] => [
  ...[0, 1, 2].map((i) => {
    const k = ((w * 0.18 + i / 3) % 1 + 1) % 1
    return { ...fill(oval(26 + Math.sin(w + i * 2) * 4 + k * 8, -96 - k * 40, 5 + k * 6), '#fff'), o: 0.75 * (1 - k) }
  }),
  both(box(20, -92, 12, 30, 2), '#ffd7a0', '#d9a45c', 1.7), both('M-40 14V-34Q-38 -70 0 -70Q38 -70 40 -34V14Z', '#ffdfae', '#d9a45c', 1.9), both('M-22 14V-20Q-20 -40 0 -40Q20 -40 22 -20V14Z', '#c98a5a', '#a86f3c', 1.8), fill('M-16 14V-16Q-14 -32 0 -32Q14 -32 16 -16V14Z', '#ffb45c'), fill('M-10 14Q-14 -2 -4 -14Q-2 -6 4 -18Q14 -4 10 14Z', '#ffe08a'), line('M-34 -46h10M-6 -60h12M24 -46h10', '#e8b878', 2.4),
]
const LAYERS: Shape[] = [both(box(-40, -26, 80, 40, 5), '#ffd9b0', '#d9a45c', 1.8), both('M-42 -26Q-42 -34 -34 -34H34Q42 -34 42 -26Q36 -18 30 -26Q22 -16 14 -26Q6 -16 -2 -26Q-10 -16 -18 -26Q-26 -16 -32 -26Q-38 -18 -42 -26Z', '#fff4f7', '#e6b3c2', 1.5), both(box(-27, -60, 54, 28, 4), '#ffc3d2', '#d9909f', 1.7), both('M-29 -60Q-29 -67 -22 -67H22Q29 -67 29 -60Q23 -52 17 -60Q9 -50 1 -60Q-7 -50 -14 -60Q-22 -52 -29 -60Z', '#fff', '#e6b3c2', 1.5), both(oval(0, -73, 6.5), '#ff8f9c', '#d9637a', 1.5), line('M2 -79q2 -6 7 -7', '#7cb86a', 2)]
const JARS: Shape[] = [
  ...([[-26, 44, '#ffc3d2', '#d9909f'], [2, 58, '#ffe08a', '#d9a94a'], [28, 38, '#c8ecc9', '#8fc49a']] as const).flatMap(([x, h, f, edge]) => [both(box(x - 12, -h, 24, h + 14, 5), '#fffdf6', '#d9b98a', 1.6), fill(box(x - 9.5, -h * 0.68, 19, h * 0.68 + 12, 3), f), both(box(x - 10, -h - 8, 20, 9, 3), edge, '#c79a5e', 1.4), line(`M${x - 7} ${-h * 0.6}v${h * 0.4}`, '#fff', 2.4, 0.8)]),
]
const PEPPER: Shape[] = [both('M-14 14L-10 -58H10L14 14Z', '#eab980', '#b98652', 1.8), both(oval(0, -64, 12, 10), '#f3cf9c', '#b98652', 1.7), fill(`${oval(-4, -66, 1.4)}${oval(0, -68, 1.4)}${oval(4, -66, 1.4)}`, '#a86f3c'), line('M-12 -20H12M-11 -42H11', '#c98f5c', 2)]
const SUGAR: Shape[] = [both('M-12 -10L-2 -14L9 -10V1L-2 5L-12 1Z', '#fff', '#dcc4a0', 1.4), line('M-12 -10L-2 -6L9 -10M-2 -6V5', '#dcc4a0', 1.2), both('M9 -5L16 -8L23 -5V2L16 5L9 2Z', '#fff', '#dcc4a0', 1.3)]
const BERRY: Shape[] = [both(`${oval(-6, -6, 6)}${oval(7, -5, 5.6)}`, '#ff8f9c', '#d9637a', 1.4), line('M-6 -12q2 -6 8 -8M7 -10q-1 -6 -5 -10', '#7cb86a', 1.8), both('M2 -20q8 -5 12 0q-6 5 -12 0Z', '#a8d68f', '#7cb86a', 1.2), fill(`${oval(-8, -8, 1.6, 1.2)}${oval(5, -7, 1.6, 1.2)}`, '#fff', 0.8)]
const TEASPOON: Shape[] = [line('M-4 0L24 -8', '#b9bfd6', 3.4), both(oval(-11, 2, 8.5, 5), '#eef1fa', '#b9bfd6', 1.5), fill(oval(-13, 1, 3, 1.6), '#fff')]
const CRUMBS: Shape[] = [both('M-14 0Q-14 -11 -2 -12Q10 -12 11 -2Q5 -4 3 2Q-6 4 -14 0Z', '#e8b06a', '#b87c42', 1.4), fill(`${oval(-7, -6, 1.7)}${oval(0, -8, 1.7)}${oval(-2, -2, 1.5)}`, '#8a5a3a'), fill(`${oval(17, 1, 1.8)}${oval(22, -3, 1.3)}${oval(14, 5, 1.4)}`, '#d99a55')]

/* ---------- 4. The paint shop, still without colours ---------- */

const [GREY, INKY] = ['#c3c6d6', '#b0b4c8']
const EASEL: Shape[] = [line('M-22 14L-4 -84M22 14L4 -84M0 -20V14', INKY, 4), both(box(-28, -74, 56, 44, 2), '#fcfcfe', GREY, 1.9), line('M-16 -44q8 -16 16 -4q8 -12 16 2', '#d9dbe6', 2.6), both(box(-32, -32, 64, 6, 2), '#e2e4ee', GREY, 1.5)]
const PENCILS: Shape[] = [-22, 0, 22].flatMap((x, i) => [both(`M${x - 9} 14V${-50 - (i % 2) * 24}L${x} ${-70 - (i % 2) * 24}L${x + 9} ${-50 - (i % 2) * 24}V14Z`, '#f1f2f7', GREY, 1.8), fill(`M${x - 3.6} ${-62 - (i % 2) * 24}L${x} ${-70 - (i % 2) * 24}L${x + 3.6} ${-62 - (i % 2) * 24}Z`, ['#f3b9b9', '#b9d4f0', '#f0dca6'][i]!), line(`M${x - 3} 12V${-49 - (i % 2) * 24}M${x + 3} 12V${-49 - (i % 2) * 24}`, '#dcdee8', 1.6)])
const STUDIO: Shape[] = [...house(56, 1, { wall: '#f7f7fb', trim: GREY, roof: '#e0e2ec', glass: '#e8edf6' }), both(oval(0, -68, 7), '#e8edf6', GREY, 1.5), line('M20 -78V-98', INKY, 3), both('M15 -96L25 -96Q28 -108 20 -118Q12 -108 15 -96Z', '#eceef5', GREY, 1.5)]
/** Where a rainbow used to stand, only its lines are left */
const ARCH: Shape[] = [0, 1, 2, 3].map(i => line(`M${-62 + i * 9} 14V-24A${62 - i * 9} ${62 - i * 9} 0 0 1 ${62 - i * 9} -24V14`, i % 2 ? '#e3e5ee' : '#d3d6e3', 6))
const SPLASH = (f: string): Shape[] => [fill(`M-15 0Q-18 -7 -8 -7Q-4 -13 3 -8Q14 -11 15 -2Q20 4 8 5Q0 9 -7 5Q-16 6 -15 0Z${oval(22, -5, 2.6)}${oval(-21, 4, 2)}`, f, 0.85), fill(oval(-4, -4, 3.4, 1.4), '#fff', 0.8)]
const BRUSH: Shape[] = [line('M-22 4L10 -6', '#d8b48c', 3.6), line('M9 -5.700L15 -7.600', INKY, 5), both('M14 -11Q24 -16 30 -13Q26 -6 17 -4Z', '#f7f7fb', GREY, 1.4)]

/* ---------- 5. The streets ---------- */

const TRIM = '#c9cfe4'
const TOWNS: Shape[][] = [
  house(40, 2, { wall: '#fff6ec', trim: TRIM, roof: '#ffb3a4', glass: '#cfe6fb' }, true), house(58, 1, { wall: '#f3f7ff', trim: TRIM, roof: '#a6dcd2', glass: '#ffeeb8' }), tree('#b5e0c4', '#d4f0dc', '#cbb39a'),
  // the tower with a clock
  [both(box(-17, -104, 34, 120, 2), '#fff6ec', TRIM, 1.8), both('M-22 -102L0 -140L22 -102Z', '#c6b9f2', TRIM, 1.8), both(oval(0, -84, 11), '#fff', '#b3a5e6', 2), line('M0 -84V-91M0 -84L5 -81', '#8b7ea3', 1.8), both(box(-5, -56, 10, 15, 5), '#cfe6fb', TRIM, 1.4), both(box(-5, -28, 10, 15, 5), '#cfe6fb', TRIM, 1.4), line('M0 -140V-152', TRIM, 2), fill('M0 -152l12 4l-12 4Z', '#ffb3a4')],
  house(44, 2, { wall: '#fffaf0', trim: TRIM, roof: '#ffdc8f', glass: '#cfe6fb' }), house(36, 1, { wall: '#fff3f5', trim: TRIM, roof: '#c6b9f2', glass: '#ffeeb8' }, true),
]
/** Somebody has drawn on the pavement with chalk */
const CHALK: Shape[][] = [
  [line(`${oval(0, -4, 9, 6)}M0 -13v-4M0 5v4M13 -4h5M-13 -4h-5M9 -11l4 -3M-9 -11l-4 -3M9 3l4 3M-9 3l-4 3`, '#ffc95c', 2.2)],
  [line('M-34 -6H-18L-14 6H-32ZM-18 -6H-2L2 6H-14ZM-2 -6H14L18 6H2ZM14 -6H30L36 6H18Z', '#8fb4ef', 2), line('M-26 -2v4M-11 -2q4 -1 2 2l-3 2h5M5 -2h4l-2 2q4 2 -1 3', '#8fb4ef', 1.6)],
  [line('M0 -3m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M0 -7q-6 -8 0 -9q6 1 0 9M4 -3q10 -5 10 0q0 5 -10 0M0 1q6 7 0 8q-6 -1 0 -8M-4 -3q-10 5 -10 0q0 -5 10 0', '#ff9fb4', 2)],
  [both('M-9 -13H9L7 2H-7Z', '#f0a088', '#c9705a', 1.5), both(box(-11, -17, 22, 5, 2), '#f7b7a2', '#c9705a', 1.4), line('M0 -17V-26M-4 -17Q-6 -22 -9 -24M4 -17Q6 -22 9 -24', '#7cc794', 2.2), fill(`${oval(0, -29, 4)}${oval(-10, -26, 3.4)}${oval(10, -26, 3.4)}`, '#ffd35c')],
]

/* ---------- 6. The hill of kites ---------- */

const TENT = (a: string, b: string): Shape[] => [line('M0 -66V-86', '#c98f7a', 2.4), fill('M0 -86l16 5l-16 6Z', b), both('M-40 14L-30 -30Q-14 -42 0 -68Q14 -42 30 -30L40 14Z', a, '#d49a86', 1.8), fill('M-14 14L-11 -28Q-6 -44 0 -68Q6 -44 11 -28L14 14Z', b), both('M-30 -30Q-25 -22 -20 -30Q-15 -22 -10 -30Q-5 -22 0 -30Q5 -22 10 -30Q15 -22 20 -30Q25 -22 30 -30L33 -24Q0 -10 -33 -24Z', '#fff4ec', '#d49a86', 1.4)]
const VANE_FIELD = (w: number): Shape[] => [-28, 2, 30].flatMap((x, i) => {
  const [y, r] = [-46 - (i % 2) * 22, 15]
  return [line(`M${x} 14V${y}`, '#c98f7a', 2.6), ...[0, 1, 2, 3].map((j) => {
    const a = w * (0.9 + i * 0.2) + j * 1.571
    const p = (l: number, b: number) => `${(x + Math.cos(a + b) * l).toFixed(1)} ${(y + Math.sin(a + b) * l).toFixed(1)}`
    return both(`M${x} ${y}L${p(r, 0)}Q${p(r * 1.1, 0.7)} ${p(r * 0.6, 0.95)}Z`, ['#ffb3a8', '#ffdc8f', '#b9dcf5', '#c8e8cc'][(i + j) % 4]!, '#d49a86', 1.1)
  })]
})
const HILL: Shape[] = [fill('M-100 30Q-54 -46 4 -48Q66 -44 108 30Z', '#f4c0a8'), line('M-66 -8Q-28 -46 4 -48Q46 -46 76 -8', '#fbd6c4', 3.4), line('M10 -48V-74', '#c98f7a', 2.6), fill('M10 -74q12 -6 22 1q-10 7 -22 5Z', '#8fc8ee')]
const SEEDS: Shape[] = [line('M-4 4Q-6 -10 -8 -18M6 4Q8 -8 12 -14', '#d99a80', 2.4), line([0, 1, 2, 3, 4, 5, 6, 7].map(i => `M-8 -22L${(-8 + Math.cos(i * 0.785) * 8).toFixed(1)} ${(-22 + Math.sin(i * 0.785) * 8).toFixed(1)}`).join(''), '#fff', 1.7), fill(oval(-8, -22, 2), '#e8b08f'), fill(oval(12, -17, 4), '#ffd07a')]
const RIBBON: Shape[] = [both('M0 -5L-12 -12V2ZM0 -5L12 -12V2Z', '#ffb0bf', '#d9788e', 1.5), both(oval(0, -5, 3), '#fff', '#d9788e', 1.3), line('M2 -3Q10 4 20 1q6 -2 9 2', '#ffb0bf', 2.6)]
const GRASS: Shape[] = [line('M-9 3Q-10 -9 -16 -15M-3 3Q-3 -14 -5 -21M4 3Q5 -11 10 -18M10 3Q12 -6 18 -11', '#e0a088', 2.8)]
const SPOOL: Shape[] = [both(box(-8, -14, 16, 14, 2), '#a8d8f5', '#5f9fc4', 1.4), line('M-8 -10H8M-8 -6.500H8M-8 -3H8', '#5f9fc4', 1.1), both(`${box(-11, -18, 22, 5, 2)}${box(-11, -1, 22, 5, 2)}`, '#eab980', '#b07c50', 1.4), line('M8 -8Q18 -12 24 -4q3 5 9 3', '#5f9fc4', 1.7)]

/* ---------- 7. The starry street ---------- */

const NIGHT_HOUSE = { wall: '#5a549e', trim: '#7a73bd', roof: '#453f86', glass: '#ffdf8c' }
const ORCHARD: Shape[] = [line('M0 14V-40M0 -18Q-14 -26 -16 -40M0 -26Q12 -32 16 -46', '#6d66b3', 4.4), fill(`${oval(-16, -48, 15, 13)}${oval(15, -54, 15, 13)}${oval(0, -66, 16, 14)}`, '#5a549e'), fill([[-18, -48], [14, -52], [0, -68], [-4, -50]].map(([x, y]) => starPath(5).replace(/(-?\d+\.\d) (-?\d+\.\d)/g, (_, a, b) => `${(+a + x!).toFixed(1)} ${(+b + y!).toFixed(1)}`)).join(''), '#ffe48a')]
const GEM: Shape[] = [both('M-10 2L-7 -14L0 -20L5 -12L7 2Z', '#a9c8ff', '#7f97dc', 1.4), both('M5 3L8 -8L13 -11L17 3Z', '#d0b8ff', '#9a86d4', 1.3), line('M-3 0V-14', '#fff', 1.6, 0.8)]
const MOONFLOWER: Shape[] = [line('M0 3V-13M0 -3Q-8 -4 -10 -9', '#6fa8a4', 2.4), both([0, 1, 2, 3, 4].map(i => oval(Math.sin(i * 1.257) * 5, -17 - Math.cos(i * 1.257) * 5, 3.6)).join(''), '#e6dcff', '#a596dc', 1), fill(oval(0, -17, 2.6), '#ffe48a')]
const FALLEN: Shape[] = [fill(oval(0, -6, 17), 'glow'), both(starPath(9).replace(/(-?\d+\.\d) (-?\d+\.\d)/g, (_, a, b) => `${a} ${(+b - 6).toFixed(1)}`), '#ffe48a', '#d9a62e', 1.4)]

/* ---------- 8. The house of vanes ---------- */

const HEDGE: Shape[] = [fill(`${oval(-34, -14, 22, 20)}${oval(-8, -22, 24, 24)}${oval(20, -16, 24, 21)}${oval(40, -8, 18, 16)}`, '#4c5aa6'), fill(`${oval(-38, -24, 8, 5)}${oval(-10, -36, 9, 5)}${oval(22, -28, 8, 5)}`, '#6473c0'), fill(`${oval(-24, -12, 3)}${oval(4, -20, 3)}${oval(30, -12, 3)}${oval(-6, -8, 3)}`, '#d8c8ff')]
const BIRDHOUSE = (w: number): Shape[] => [line('M0 14V-46', '#7c82cc', 4), both('M-14 -46V-68L0 -82L14 -68V-46Z', '#7f86cf', '#a0a6e4', 1.7), both('M-19 -66L0 -86L19 -66L14 -63L0 -78L-14 -63Z', '#565cae', '#a0a6e4', 1.5), fill(oval(0, -60, 4.6), '#ffdf8c'), line(`M0 -86V-98M${-12 * Math.cos(w * 0.8)} -98H${12 * Math.cos(w * 0.8)}`, '#e0b04a', 2.4), fill(`M${12 * Math.cos(w * 0.8)} -98l${-7 * Math.cos(w * 0.8)} -5v10Z`, '#e0b04a')]
const GATE: Shape[] = [both('M-30 14V-34Q-30 -70 0 -70Q30 -70 30 -34V14H22V-34Q22 -60 0 -60Q-22 -60 -22 -34V14Z', '#7f86cf', '#a0a6e4', 1.6), fill(`${oval(-28, -30, 6)}${oval(-22, -56, 7)}${oval(2, -68, 7)}${oval(24, -52, 7)}${oval(28, -24, 6)}`, '#4c6aa6'), fill(`${oval(-24, -54, 2.6)}${oval(4, -68, 2.6)}${oval(26, -50, 2.6)}`, '#d8c8ff')]
const LONE_SOCK: Shape[] = [both('M-8 -18H4V-6Q14 -5 14 1Q13 5 7 5H-3Q-9 4 -8 -3Z', '#ffc3d2', '#d98a9f', 1.5), line('M-8 -13H4M-8 -8H4', '#fff', 2.2), line('M-8 -18H4', '#d98a9f', 3)]
const BUTTONS: Shape[] = [both(oval(-7, -3, 7.5, 5), '#8fd1f2', '#5a94b8', 1.4), fill(`${oval(-9, -3, 1.2)}${oval(-5, -3, 1.2)}`, '#3d6f90'), both(oval(10, 1, 5.6, 3.8), '#ffd35c', '#c98a2b', 1.3), fill(`${oval(8.4, 1, 1)}${oval(11.6, 1, 1)}`, '#a8701c')]

export const PLACES: Record<'pier' | 'pasture' | 'cookery' | 'paints' | 'streets' | 'kites' | 'starway' | 'windhome', Place> = {
  pier: { far: (c, w) => [...birds(c, w, '#fff'), ...along(c * 0.3 + 40, 190, 0.86, [BOAT('#f2a58f', '#ffd9c4'), JETTY, BOAT('#a9b2e4', '#fff'), JETTY], FOOT).map((it, i) => ({ ...it, y: it.y! + (it.art === JETTY ? 0 : Math.sin(w * 0.9 + i) * 2.4) }))], ground: strewn([SHELL, DOWN, CRATE, ROPE_RING, DOWN]) },
  pasture: { far: (c, w) => [...birds(c, w, '#fff', 86), ...along(c * 0.38 + 60, 200, 0.92, [MILL(w), FLOCK_HILL, BARN, FLOCK_HILL, tree('#bfe6d2', '#ddf3e8', '#c4b3a4')], FOOT)], ground: strewn([MINT, TUFT, BUTTERCUP, MINT, TUFT]) },
  cookery: { far: (c, w) => along(c * 0.28 + 30, 170, 0.92, [OVEN(w), LAYERS, JARS, PEPPER, LAYERS], FOOT), ground: strewn([SUGAR, BERRY, CRUMBS, TEASPOON, BERRY]) },
  paints: { far: c => along(c * 0.3 + 20, 165, 0.92, [STUDIO, EASEL, ARCH, PENCILS, EASEL], FOOT), ground: strewn([SPLASH('#ffb3b3'), BRUSH, SPLASH('#a9cff2'), SPLASH('#f7dc8f'), BRUSH, SPLASH('#b5e0c0'), SPLASH('#cbb9f0')]) },
  streets: { far: (c, w) => [...birds(c, w, '#fff', 92), ...along(c * 0.27 + 10, 84, 0.94, TOWNS, FOOT), ...along(c * 0.27 + 10, 168, 1, [bunting(168, ['#ff9fb4', '#ffd35c', '#8fd1f2'], '#b9c4e2')], G - 92).map(it => ({ ...it, s: 1, x: it.x! - (it.x! + c * 0.27 + 10) % 168 }))], ground: strewn(CHALK) },
  kites: { far: (c, w) => along(c * 0.28 + 50, 180, 0.92, [HILL, TENT('#ffe3cf', '#ffb3a8'), VANE_FIELD(w), HILL, TENT('#fff0dc', '#b9dcf5')], FOOT), ground: strewn([GRASS, SEEDS, RIBBON, GRASS, SPOOL]) },
  starway: { far: c => along(c * 0.28 + 30, 130, 0.9, [house(40, 2, NIGHT_HOUSE, true), ORCHARD, house(34, 3, NIGHT_HOUSE), house(54, 1, NIGHT_HOUSE), ORCHARD], FOOT), ground: strewn([GEM, MOONFLOWER, FALLEN, MOONFLOWER, GEM]) },
  windhome: { far: (c, w) => along(c * 0.3 + 40, 150, 0.9, [HEDGE, BIRDHOUSE(w), GATE, HEDGE], FOOT + 2), ground: strewn([LONE_SOCK, MOONFLOWER, BUTTONS, MOONFLOWER]) },
}
