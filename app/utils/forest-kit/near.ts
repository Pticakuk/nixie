import type { Item, Shape } from '../stage'
import { STAGE, both, box, fill, line, oval } from '../stage'

/**
 * The foreground of the forest (`Room.near`): things nearer to the one who looks than the hero, going by faster than the road.
 * A thing passes in front of the hero only while he runs from one obstacle to the next, then it stays at the left edge of the picture as a
 * frame while the child thinks. So nothing covers what happens in an obstacle, and even a whole tree may go by.
 */
const G = STAGE.ground
const FOOT = G + 58
/** From the wait before one obstacle to the wait before the next one the foreground goes this far (trip/Run.vue: a slot and a half) */
const NEXT = 480
const SHADE = '#3b8158'
const DEEP = '#2c6646'

/** A trunk from the ground to over the picture */
const BIRCH: Shape[] = [
  both('M-25 14Q-19 -20 -19 -90V-700H19V-90Q19 -20 27 14Z', '#efe9e4', '#b9aea8', 2.5), fill('M6 14Q8 -40 7 -700H19V-90Q19 -20 27 14Z', '#d5ccc8'),
  fill([-34, -96, -150, -214, -262, -330, -390].map((y, i) => (i % 2 ? `M19 ${y}Q4 ${y - 5} -4 ${y + 2}Q6 ${y + 7} 19 ${y + 7}Z` : `M-19 ${y}Q-4 ${y - 6} 6 ${y + 1}Q-6 ${y + 8} -19 ${y + 8}Z`)).join(''), '#5b4a52'),
  both('M-46 14Q-40 -16 -30 -20Q-28 -4 -24 -30Q-14 -8 -12 12ZM8 14Q14 -14 22 -28Q24 -8 34 -18Q42 -4 46 14Z', SHADE, DEEP, 2),
]
const OAK: Shape[] = [
  both('M-44 14Q-27 -12 -26 -70V-700H26V-80Q28 -14 48 14Z', '#7d5a48', '#573c30', 2.5), fill('M8 14Q12 -40 10 -700H26V-80Q28 -14 48 14Z', '#69493b'),
  line('M-14 -30V-92M-12 -128V-206M-15 -240V-330M3 -60V-120M1 -170V-250M4 -300V-380', '#573c30', 3), both(oval(-3, -108, 8, 12), '#4a3229', '#573c30', 2),
  // moss at the foot and two mushrooms on the bark
  fill('M-46 14Q-30 -10 -27 -34Q-12 -18 0 -26Q12 -14 26 -28Q30 -8 50 14Z', '#5a9a5c'),
  both('M24 -150Q44 -152 46 -140Q34 -136 24 -139ZM24 -128Q39 -130 41 -120Q32 -116 24 -119Z', '#f0b26c', '#b9763c', 2),
]
/** A low mound with grass on it */
const MOUND: Shape[] = [fill('M-120 20Q-70 -34 -6 -36Q62 -34 116 20Z', '#5da36c'), line('M-84 -8Q-48 -34 -6 -36Q44 -35 80 -8', '#7fc084', 4), line('M-40 -31q-2 -14 -9 -20M-32 -33q1 -14 5 -22M34 -33q-1 -14 -7 -21M42 -31q3 -11 9 -16', SHADE, 4), fill(`${oval(4, -44, 4)}${oval(12, -41, 4)}${oval(4, -36, 4)}${oval(-3, -41, 4)}`, '#fff'), fill(oval(4, -40, 3.4), '#ffd76b')]
/** Bluebells among high grass */
const BELLS: Shape[] = [
  both('M-10 8Q-46 -20 -52 -58Q-22 -40 0 8ZM8 8Q36 -22 46 -52Q14 -36 -2 8Z', SHADE, DEEP, 2), both('M-6 8Q-22 -40 -14 -78Q4 -44 6 8Z', '#4a9566', DEEP, 2),
  line('M4 6Q10 -50 30 -70Q38 -74 42 -64M-2 6Q-22 -34 -36 -40Q-44 -42 -46 -32', DEEP, 3),
  both('M42 -66Q32 -62 32 -46L37 -50L42 -45L47 -50L52 -46Q52 -62 42 -66ZM22 -64Q13 -60 13 -45L18 -49L22 -44L27 -49L31 -45Q31 -60 22 -64ZM-46 -34Q-56 -30 -56 -15L-51 -19L-46 -14L-41 -19L-36 -15Q-36 -30 -46 -34Z', '#8fa0ee', '#5d6cc0', 2),
]
/** Cattails by the brook */
const REEDS: Shape[] = [
  both('M-8 10Q-40 -50 -34 -104Q-12 -60 2 10ZM6 10Q34 -40 48 -80Q18 -58 -4 10Z', '#4a9566', DEEP, 2), line('M-16 10Q-18 -70 -14 -124M2 10Q4 -80 10 -146M18 10Q22 -50 30 -98', DEEP, 3.4),
  fill(`${box(-20, -140, 12, 34, 6)}${box(5, -164, 12, 36, 6)}${box(25, -114, 11, 30, 5.5)}`, '#7a4f35'), line('M-14 -140v-9M11 -164v-9M30 -114v-8', DEEP, 2.4),
]
const BERRIES: Shape[] = [
  fill(`${oval(-34, -16, 34, 26)}${oval(32, -14, 32, 24)}${oval(-2, -34, 38, 32)}`, SHADE), fill(`${oval(-14, -48, 14, 8)}${oval(-42, -28, 11, 6)}${oval(26, -30, 12, 6)}`, '#5da36c'),
  both(`${oval(-28, -14, 5)}${oval(-6, -30, 5)}${oval(14, -44, 5)}${oval(18, -12, 5)}${oval(40, -20, 5)}`, '#e8637a', '#b43f58', 1.6),
]
/** A pine: warm bark in scales */
const pineTrunk = (f: string, dark: string, light: string, foot: string): Shape[] => [
  both('M-38 14Q-24 -10 -23 -70V-700H23V-70Q24 -10 40 14Z', f, dark, 2.5), fill('M8 14Q11 -40 9 -700H23V-70Q24 -10 40 14Z', dark, 0.45),
  line([0, 1, 2, 3, 4, 5, 6].map(i => `M-16 ${-40 - i * 62}q2 9 9 9t9 -10M0 ${-66 - i * 62}q2 9 8 9t9 -10M-13 ${-88 - i * 62}v-9`).join(''), dark, 2.4), line('M-17 -120v-26M-17 -260v-30M-17 -400v-24', light, 3),
  fill('M-50 14Q-40 -10 -34 -18Q-30 -4 -24 -20Q-14 -4 -12 14ZM10 14Q16 -10 24 -20Q28 -6 36 -16Q46 -2 50 14Z', foot),
]
/** Ivy goes up round a trunk */
const IVY: Shape[] = [
  both('M-40 14Q-25 -10 -24 -70V-700H24V-70Q26 -10 44 14Z', '#8a6a50', '#604633', 2.5), fill('M8 14Q12 -40 10 -700H24V-70Q26 -10 44 14Z', '#74573f'),
  line('M-24 0Q30 -40 20 -90Q-34 -130 -20 -180Q32 -220 18 -270Q-30 -310 -18 -370', DEEP, 4),
  both([[-14, -8], [10, -30], [24, -62], [16, -98], [-10, -126], [-26, -160], [-10, -196], [18, -224], [22, -262], [-8, -296], [-24, -336]].map(([x, y]) => `M${x} ${y! + 11}Q${x! - 14} ${y! + 2} ${x! - 9} ${y! - 8}Q${x} ${y! - 5} ${x} ${y! - 13}Q${x! + 1} ${y! - 5} ${x! + 10} ${y! - 8}Q${x! + 14} ${y! + 2} ${x} ${y! + 11}Z`).join(''), '#4a9566', DEEP, 1.8),
]
const DAISIES: Shape[] = [
  both('M-8 8Q-44 -12 -50 -40Q-18 -30 0 8ZM8 8Q40 -14 50 -34Q18 -30 -2 8Z', SHADE, DEEP, 2), line('M-6 8Q-14 -40 -28 -66M2 8Q4 -50 6 -94M8 8Q20 -30 36 -52', DEEP, 3.2),
  ...[[-28, -70, 1], [6, -98, 1.15], [37, -56, 0.9]].flatMap(([x, y, s]) => [fill([0, 1, 2, 3, 4, 5, 6, 7].map(i => oval(x! + Math.cos(i * 0.785) * 11 * s!, y! + Math.sin(i * 0.785) * 11 * s!, 5.4 * s!)).join(''), '#fff'), fill(oval(x!, y!, 6.5 * s!), '#ffd05c')]),
]
const bush = (f: string, light: string, dots: string, edge: string): Shape[] => [
  fill(`${oval(-34, -16, 34, 26)}${oval(32, -14, 32, 24)}${oval(-2, -34, 38, 32)}`, f), fill(`${oval(-14, -48, 14, 8)}${oval(-42, -28, 11, 6)}${oval(26, -30, 12, 6)}`, light),
  both(`${oval(-28, -14, 5)}${oval(-6, -30, 5)}${oval(14, -44, 5)}${oval(18, -12, 5)}${oval(40, -20, 5)}`, dots, edge, 1.6),
]
/** A low mound; what grows on it is another matter */
const mound = (f: string, rim: string, grass: string): Shape[] => [fill('M-120 20Q-70 -34 -6 -36Q62 -34 116 20Z', f), line('M-84 -8Q-48 -34 -6 -36Q44 -35 80 -8', rim, 4), line('M-46 -29q-2 -12 -9 -18M-38 -31q1 -12 5 -20M52 -27q3 -11 9 -16', grass, 4)]
const HONEY: Shape[] = [...mound('#5a9a52', '#83bd6c', DEEP), ...[[-14, -34, 1], [10, -36, 1.35], [30, -32, 0.9]].flatMap(([x, y, s]) => [both(`M${x! - 4 * s!} ${y! + 4}L${x! - 3 * s!} ${y! - 18 * s!}H${x! + 3 * s!}L${x! + 4 * s!} ${y! + 4}Z`, '#f3e2c4', '#b98f5f', 1.6), both(`M${x! - 14 * s!} ${y! - 16 * s!}Q${x! - 11 * s!} ${y! - 31 * s!} ${x} ${y! - 31 * s!}Q${x! + 11 * s!} ${y! - 31 * s!} ${x! + 14 * s!} ${y! - 16 * s!}Q${x} ${y! - 11 * s!} ${x! - 14 * s!} ${y! - 16 * s!}Z`, '#e0a050', '#a86c2c', 2)])]
/** A big fern leaf by leaf, from one root */
const fern = (f: string, edge: string): Shape[] => [[-62, -62], [-34, -96], [8, -108], [46, -82], [68, -44]].flatMap(([x, y]) => [
  line(`M0 8Q${x! * 0.25} ${y! * 0.7} ${x} ${y}`, edge, 3),
  both([0.3, 0.45, 0.6, 0.75, 0.9].map((k) => {
    const [px, py] = [x! * k * (0.5 + k * 0.5), 8 + (y! - 8) * k * (1.4 - k * 0.4)]
    const l = 17 * (1.15 - k) + 4
    return `M${px} ${py}q${-l * 0.6} ${-l * 0.9} ${-l * 1.2} ${-l * 0.2}q${l * 0.5} ${l * 0.5} ${l * 1.2} ${l * 0.2}ZM${px} ${py}q${l * 0.6} ${-l * 0.9} ${l * 1.2} ${-l * 0.2}q${-l * 0.5} ${l * 0.5} ${-l * 1.2} ${l * 0.2}Z`
  }).join(''), f, edge, 1.4),
])
/** Yellow irises at the water */
const IRIS: Shape[] = [
  both('M-8 10Q-36 -30 -30 -92Q-10 -50 2 10ZM6 10Q30 -30 44 -70Q16 -50 -4 10ZM-4 10Q-8 -60 4 -112Q14 -60 8 10Z', '#4a9566', DEEP, 2), line('M-2 8Q-14 -50 -12 -100M10 8Q24 -40 26 -84', DEEP, 3),
  ...[[-12, -106], [26, -90]].map(([x, y]) => both(`M${x} ${y! + 8}Q${x! - 18} ${y! + 10} ${x! - 17} ${y! - 2}Q${x! - 8} ${y! - 4} ${x! - 5} ${y! - 2}Q${x! - 8} ${y! - 18} ${x} ${y! - 22}Q${x! + 8} ${y! - 18} ${x! + 5} ${y! - 2}Q${x! + 8} ${y! - 4} ${x! + 17} ${y! - 2}Q${x! + 18} ${y! + 10} ${x} ${y! + 8}Z`, '#ffd34f', '#d69a24', 2)),
]
const BOULDER: Shape[] = [both('M-62 16Q-68 -22 -40 -44Q-8 -62 28 -46Q62 -30 60 16Z', '#a39db8', '#756e8e', 2.5), fill('M10 16Q30 -14 22 -48Q62 -34 60 16Z', '#8d86a5'), fill('M-46 -38Q-10 -64 34 -43Q22 -32 8 -38Q-6 -26 -18 -36Q-32 -28 -46 -38Z', '#6fae62'), line('M-38 -14q12 -6 22 0M-18 -2q8 -4 14 0', '#756e8e', 2.4)]
/** A willow leans out over the river */
const WILLOW: Shape[] = [
  both('M-40 14Q-24 -20 -26 -90Q-30 -200 -12 -700H34Q16 -220 20 -90Q24 -20 42 14Z', '#96836a', '#6c5c48', 2.5), line('M-12 -30Q-16 -80 -14 -130M4 -60Q2 -110 4 -160M-8 -180Q-8 -240 -2 -290', '#6c5c48', 3),
  line('M10 -330Q44 -300 44 -214M4 -350Q64 -320 66 -240M-10 -340Q-44 -300 -46 -224', '#6fa04e', 3), fill([[44, -300, -214], [65, -318, -240], [-45, -306, -224]].map(([x, a, b]) => Array.from({ length: 6 }, (_, i) => a! + ((b! - a!) * i) / 5).map(y => `M${x} ${y}q-12 3 -14 13q11 -1 14 -13ZM${x} ${y + 6}q12 3 14 13q-11 -1 -14 -13Z`).join('')).join(''), '#8fc06a'),
]
/** Leaves the wind has swept together */
const LEAVES: Shape[] = [fill('M-90 20Q-58 -26 -4 -32Q56 -28 92 20Z', '#cf7f3f'), both(Array.from({ length: 15 }, (_, i) => [-66 + (i * 37) % 134, i % 3] as const).map(([x, k]) => [x, -4 - (1 - (x / 80) ** 2) * (8 + k * 8)] as const).map(([x, y]) => `M${x - 11} ${y}Q${x - 3} ${y - 10} ${x + 12} ${y - 2}Q${x - 2} ${y + 8} ${x - 11} ${y}Z`).join(''), '#f0b04f', '#b9683a', 1.4), both('M-34 -20q8 -10 20 -2q-10 9 -20 2ZM12 -22q8 -10 20 -2q-10 9 -20 2ZM-6 -4q8 -10 20 -2q-10 9 -20 2Z', '#dd6b4d', '#a84a36', 1.4)]
const EARS: Shape[] = [
  line('M-12 10Q-26 -40 -46 -72M-4 10Q-10 -60 -18 -104M4 10Q8 -60 18 -92M12 10Q26 -30 46 -58', '#a88a3c', 3.4), line('M-14 8Q-34 -20 -54 -26M12 8Q34 -14 56 -16', '#8f9a4a', 5),
  both([[-46, -76, -32], [-18, -110, -10], [18, -98, 14], [47, -62, 36]].map(([x, y, r]) => [0, 1, 2, 3].map(i => oval(x! + Math.sin(r! / 57.3) * (i * 8 - 10), y! - Math.cos(r! / 57.3) * (i * 8 - 10), 5.4 - i * 0.6, 6)).join('')).join(''), '#eecb6a', '#b98f34', 1.4),
]
/** A trunk or grass that is only a dark shape against the evening */
const shadowTrunk = (f: string, edge: string, light: string): Shape[] => [both('M-40 14Q-25 -12 -24 -70V-700H24V-80Q26 -14 44 14Z', f, edge, 2.5), line('M-10 -40V-110M-8 -150V-230M-11 -270V-350M6 -80V-140M4 -200V-280', edge, 3), line('M-20 -60V-190M-20 -230V-420', light, 2.6)]
const shadowGrass = (f: string, edge: string, ear: string): Shape[] => [both('M-8 10Q-40 -30 -40 -80Q-14 -46 2 10ZM6 10Q34 -28 44 -64Q14 -44 -4 10ZM-4 10Q-6 -50 6 -98Q14 -50 8 10Z', f, edge, 2), line('M-2 8Q-14 -50 -20 -98M10 8Q24 -50 28 -90', edge, 3), fill(`${oval(-21, -106, 4.6, 11)}${oval(29, -98, 4.6, 11)}`, ear)]
const THISTLE: Shape[] = [line('M0 10Q-4 -40 -8 -78M0 -10Q18 -34 26 -58', '#4b4268', 4), both('M-2 8Q-40 4 -50 -22L-34 -18L-32 -32L-18 -20L-14 -30Q-2 -14 -2 8ZM2 0Q30 2 48 -16L34 -16L32 -28L18 -18Q6 -12 2 0Z', '#6a6a68', '#4b4268', 2), ...[[-8, -84], [27, -64]].flatMap(([x, y]) => [fill(`M${x! - 13} ${y! - 6}L${x! - 15} ${y! - 24}L${x! - 6} ${y! - 14}L${x} ${y! - 28}L${x! + 6} ${y! - 14}L${x! + 15} ${y! - 24}L${x! + 13} ${y! - 6}Z`, '#d98ac0'), both(oval(x!, y!, 13, 11), '#7a7672', '#4b4268', 2)])]
/** Low things only: beside Тихон, who is the last one in the row, nothing may stand higher than the road */
const glowcaps = (cap: string, light: string): Shape[] => [
  fill('M-80 20Q-50 -10 -4 -12Q44 -10 78 20Z', '#2f4d5c'), ...[[-20, -10, 1], [6, -12, 1.4], [30, -8, 0.8]].flatMap(([x, y, s]) => [{ ...fill(oval(x!, y! - 14 * s!, 22 * s!), cap), o: 0.2 }, both(`M${x! - 3 * s!} ${y! + 4}V${y! - 12 * s!}H${x! + 3 * s!}V${y! + 4}Z`, '#d9f0ea', '#8fb6b8', 1.4), both(`M${x! - 11 * s!} ${y! - 10 * s!}Q${x! - 9 * s!} ${y! - 22 * s!} ${x} ${y! - 22 * s!}Q${x! + 9 * s!} ${y! - 22 * s!} ${x! + 11 * s!} ${y! - 10 * s!}Q${x} ${y! - 6 * s!} ${x! - 11 * s!} ${y! - 10 * s!}Z`, cap, light, 1.6)]),
]

const NIGHT_OAK = shadowTrunk('#43355f', '#2f2547', '#6d5a92')
const NIGHT_PINE = shadowTrunk('#1f3358', '#152444', '#46699a')
const EVENING = shadowTrunk('#6a4a68', '#4b3350', '#c98a86')
const STILL = new Set<Shape[]>([BIRCH, OAK, MOUND, IVY, HONEY, BOULDER, WILLOW, LEAVES])
/** What comes by after obstacle `i`: [place at the next wait, shapes, size]. It is `still` when it is a tree, a hill or a stone, the rest sways a little */
export type Comes = ([number, Shape[], number?] | [])[]
export const near = (comes: Comes, still: Set<Shape[]> = STILL) => (i: number, w: number): Item[] => {
  const [x, art, s = 1] = comes[i % comes.length]!
  return art ? [{ x: NEXT + x!, y: FOOT, s, r: still.has(art) ? 0 : Math.sin(w * 0.9 + i) * 1.6, art }] : []
}
const PINE = pineTrunk('#c07a4c', '#8a5232', '#dda06c', SHADE)
const RED_MAPLE = pineTrunk('#8f6248', '#65432f', '#b98a68', '#d0803e')
const FERN = fern('#4f9d5e', DEEP)
const EVENING_MOUND = mound('#6d6a56', '#a39a70', '#54503f')
const NIGHT_MOUND = mound('#3f5a62', '#5d7f80', '#2f474e')
const GLOW = glowcaps('#6fd8c4', '#c6fff2')
const LILAC = glowcaps('#b48cf0', '#e6d6ff')
for (const art of [PINE, RED_MAPLE, NIGHT_OAK, NIGHT_PINE, EVENING, EVENING_MOUND, NIGHT_MOUND, GLOW, LILAC]) STILL.add(art)

const BLOSSOM = bush('#4a9a5c', '#74bd74', '#fff', '#d9c9d8')
const HAZEL = bush('#4a8a4c', '#74b065', '#c98f52', '#8f5f35')
const ROWAN = bush('#a8944a', '#c9b567', '#f07a4a', '#b34a2c')

// a trunk goes by only where the joke is over by then: not over a word, a wave of a paw or somebody who peeps out
export const forestNear = near([[70, BIRCH], [78, MOUND, 1.25], [76, BELLS], [68, OAK], [68, REEDS, 0.95], [78, BERRIES, 0.95], [70, BIRCH, 1.1], []])
export const burrowsNear = near([[68, PINE], [62, DAISIES], [78, BLOSSOM, 0.95], [70, BIRCH], [62, FERN, 0.9], [78, MOUND, 1.25], [68, PINE, 1.1], []])
export const oaksNear = near([[68, OAK, 1.1], [62, FERN, 0.9], [68, IVY], [78, HONEY, 1.15], [78, HAZEL, 0.95], [68, OAK], [78, MOUND, 1.25], []])
export const riverNear = near([[56, REEDS], [76, BOULDER, 0.9], [50, IRIS, 0.95], [76, BOULDER, 0.7], [70, WILLOW], [54, REEDS, 1.05], [58, IRIS, 0.95], []])
export const gullyNear = near([[78, HONEY, 1.15], [68, RED_MAPLE], [60, EARS], [78, LEAVES, 1.15], [78, ROWAN, 0.95], [62, EARS, 0.9], [68, RED_MAPLE, 1.1], []])
export const stumpsNear = near([[68, EVENING], [62, shadowGrass('#6a7350', '#4b4a4c', '#a8705c')], [62, THISTLE, 0.95], [78, EVENING_MOUND, 1.2], [58, shadowGrass('#5f6a58', '#46425a', '#8a5a5a')], [68, EVENING, 1.1], [78, EVENING_MOUND, 1.1], []])
export const thicketNear = near([[70, GLOW], [70, NIGHT_MOUND, 0.8], [6, NIGHT_OAK, 1.1], [70, LILAC], [70, NIGHT_MOUND, 0.8], [70, GLOW], [70, NIGHT_MOUND, 0.8], []])
export const lakeNear = near([[8, NIGHT_PINE], [70, NIGHT_MOUND, 0.8], [70, GLOW], [70, LILAC], [70, NIGHT_MOUND, 0.8], [6, NIGHT_PINE, 1.1], [70, GLOW], []])
