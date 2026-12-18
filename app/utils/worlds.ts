import type { Item, Shape } from './stage'
import { both, box, fill, line, oval } from './stage'
import { MAP_WIDTH } from './trip'

/**
 * One level is one world (utils/run.ts draws its lessons), and the choice of a lesson already looks like it.
 * Outdoors the map also shows the time of day: the road goes from the dawn at the top down to the night.
 * Coordinates are those of the map (utils/trip.ts); the picture is wider and higher than the map and fills the whole panel.
 */
export interface World {
  name: string
  /** The end of every lesson: who or what is waiting there (feet at y = 30, about 60 high) */
  finales: Shape[][]
  /** Sky from top to bottom */
  sky: string[]
  road: string
  dash: string
  /** A frame around every lesson */
  ring: string
  /** One colour for every lesson, also by the time of day */
  lessons: string[]
  /** Under the road */
  land: Item[]
  /** How the day gets darker: [y, colour, opacity] */
  shade: [number, string, number][]
  /** Things that shine in the dark */
  lights: Item[]
}

/** A phone held sideways sees the widest piece of the world */
const LEFT = -560
const RIGHT = MAP_WIDTH + 560
const INK = '#3b2a4f'

const hill = (y: number, f: string, bend = 14): Item => ({ art: [fill(`M${LEFT} ${y + 8}Q-60 ${y - bend} ${MAP_WIDTH / 2} ${y}T${RIGHT} ${y - 4}V${y + 700}H${LEFT}Z`, f)] })
const grass = (x: number, y: number, f: string): Item => ({ x, y, art: [line('M-6 0Q-7 -7 -11 -10M0 0V-13M6 0Q7 -7 11 -10', f, 2.6)] })

/** `middle` by hand, and then every `step` to both sides as far as the picture goes */
const row = (middle: number[], step: number, left = 8 - step, right = MAP_WIDTH - 10 + step): number[] => {
  const list = [...middle]
  for (let x = left; x > LEFT; x -= step) list.push(x)
  for (let x = right; x < RIGHT; x += step) list.push(x)
  return list
}

/* ---------- The forest ---------- */

const fir = (x: number, y: number, s: number, f: string, edge: string): Item => ({ x, y, s, art: [
  line('M0 2V-12', '#8a5a3a', 8),
  both('M-27 -10Q0 -2 27 -10Q12 -22 8 -34H-8Q-12 -22 -27 -10Z', f, edge, 2), both('M-21 -30Q0 -23 21 -30Q9 -42 6 -54H-6Q-9 -42 -21 -30Z', f, edge, 2), both('M-15 -49Q0 -43 15 -49Q4 -62 0 -76Q-4 -62 -15 -49Z', f, edge, 2),
] })
const tree = (x: number, y: number, s: number, f: string, light: string): Item => ({ x, y, s, art: [
  line('M0 2V-34M0 -22L10 -34', '#a8714b', 8), fill(oval(-16, -42, 19, 17), f), fill(oval(17, -44, 18, 16), f), fill(oval(0, -58, 22, 20), f), fill(`${oval(-7, -64, 8, 6)}${oval(14, -50, 6, 4)}`, light),
] })
const bud = (x: number, y: number): Item => ({ x, y, art: [line('M0 0Q-2 -9 1 -17', '#5aa565', 2.6), both('M-4 -16Q-5 -25 1 -28Q7 -25 6 -16Q1 -13 -4 -16Z', '#ff9fbd', '#fff', 1.2)] })
const flower = (x: number, y: number, f: string): Item => ({ x, y, art: [line('M0 0V-13', '#3f8f55', 2.6), fill([0, 1, 2, 3, 4].map(i => oval(Math.cos(i * 1.257) * 5, -17 + Math.sin(i * 1.257) * 5, 3.8)).join(''), f), fill(oval(0, -17, 2.8), '#ffe08a')] })
const mushroom = (x: number, y: number, s: number): Item => ({ x, y, s, art: [both(box(-6, -15, 12, 16, 5), '#fff3e4', '#e2cfb4', 1.5), both('M-17 -12Q-15 -29 0 -29Q15 -29 17 -12Q0 -8 -17 -12Z', '#f0616d', '#fff', 1.8), fill(`${oval(-7, -18, 2.8)}${oval(3, -23, 2.6)}${oval(10, -16, 2.2)}`, '#fff')] })
const dew = (x: number, y: number): Shape => fill(`M${x} ${y - 5}Q${x + 4} ${y} ${x} ${y + 3}Q${x - 4} ${y} ${x} ${y - 5}Z`, '#e6f7ff')
const firefly = (x: number, y: number, s = 1): Item => ({ x, y, s, art: [fill(oval(0, 0, 15), 'glow'), fill(oval(0, 0, 2.6), '#fff6b0')] })
const BUNNY: Shape[] = [fill(`${oval(-5, -24, 3.6, 10)}${oval(5, -24, 3.6, 10)}`, '#f3ecf8'), fill(`${oval(-5, -23, 1.6, 7)}${oval(5, -23, 1.6, 7)}`, '#ffc3d2'), fill(oval(0, -9, 11, 10), '#f3ecf8'), fill(`${oval(-4, -11, 1.5, 2)}${oval(4, -11, 1.5, 2)}`, INK), fill(oval(0, -7, 1.7, 1.2), '#ff8fb1')]
const OWL: Shape[] = [fill('M-11 -2Q-13 -24 0 -24Q13 -24 11 -2Q0 4 -11 -2Z', '#a98467'), fill('M-11 -19L-9 -29L-2 -23ZM11 -19L9 -29L2 -23Z', '#a98467'), fill(`${oval(-5, -16, 5)}${oval(5, -16, 5)}`, '#fff3c9'), fill(`${oval(-5, -16, 2.4)}${oval(5, -16, 2.4)}`, INK), fill('M-2 -12H2L0 -8Z', '#ffb347')]
const bush = (x: number, y: number, s: number, f: string): Item => ({ x, y, s, art: [fill(`${oval(-16, -9, 15, 12)}`, f), fill(oval(15, -9, 16, 12), f), fill(oval(0, -15, 17, 15), f)] })

const eyes = (x: number, y: number, dx: number, r = 2.6): Shape => fill(`${oval(x - dx, y, r, r * 1.3)}${oval(x + dx, y, r, r * 1.3)}`, INK)
const cheeks = (x: number, y: number, dx: number): Shape => fill(`${oval(x - dx, y, 3.6, 2.5)}${oval(x + dx, y, 3.6, 2.5)}`, '#ff8fb1', 0.75)
const smile = (x: number, y: number): Shape => line(`M${x - 4} ${y}q4 4 8 0`, INK, 2.2)
const needles = Array.from({ length: 11 }, (_, i) => Math.PI * (1.02 - i / 10.4))
  .map(a => `L${Math.cos(a) * 33} ${12 - Math.sin(a) * 36}L${Math.cos(a - 0.14) * 25} ${12 - Math.sin(a - 0.14) * 27}`).join('')
/** A draft until the owner has approved the eight stories of the forest */
const FOREST_FINALES: Shape[][] = [
  // the wind has left one little lantern
  [line('M-30 -14H2Q14 -14 13 -22Q9 -28 4 -22M-30 20H-16', '#9fcdee', 4), line('M6 -24V-14', '#b8863c', 3), both(box(-12, -14, 36, 42, 12), '#ffd76b', '#fff', 3), fill(box(-2, -18, 16, 7, 3), '#e0b04a'), fill(oval(6, 8, 7, 10), '#fff6cf')],
  // the bunny
  [both(`${oval(-8, -20, 6, 15)}${oval(8, -20, 6, 15)}`, '#f3ecf8', '#d9cfe6', 2), fill(`${oval(-8, -19, 2.8, 10)}${oval(8, -19, 2.8, 10)}`, '#ffc3d2'), both(oval(0, 10, 22, 20), '#f3ecf8', '#d9cfe6', 2), eyes(0, 6, 8), cheeks(0, 14, 14), fill(oval(0, 12, 3, 2.2), '#ff8fb1'), smile(0, 16)],
  // the squirrel
  [both('M12 28Q40 24 33 -4Q28 -24 14 -18Q24 -8 18 8Q16 18 8 20Z', '#e8894a', '#c96a30', 2), both('M-24 -10L-22 -31L-8 -20ZM10 -10L8 -31L-6 -20Z', '#e8894a', '#c96a30', 2), both(oval(-7, 5, 23, 22), '#f2a05e', '#c96a30', 2), fill(`${oval(-15, 13, 9, 8)}${oval(1, 13, 9, 8)}`, '#fff1dd'), eyes(-7, 1, 8), cheeks(-7, 9, 15), fill(oval(-7, 7, 3.6, 2.6), INK), smile(-7, 11)],
  // the beaver
  [both(`${oval(-15, -15, 6)}${oval(15, -15, 6)}`, '#a8714b', '#8a5a3a', 2), both('M-24 6Q-26 -22 0 -22Q26 -22 24 6Q22 30 0 30Q-22 30 -24 6Z', '#b98058', '#8a5a3a', 2), fill(oval(0, 9, 14, 10), '#ecc9a0'), eyes(0, -5, 9), fill(oval(0, 3, 4.5, 3.2), INK), both(box(-5, 13, 10, 9, 2), '#fff', '#d9cfe6', 1.5), line('M0 13V21', '#d9cfe6', 1.5)],
  // the hedgehog
  [both(`M-30 26${needles}L30 26Z`, '#8a6a5c', '#6d5146', 2), both(oval(0, 12, 20, 17), '#f6dcb8', '#e2bd8c', 2), eyes(0, 8, 8), cheeks(0, 16, 13), fill(oval(0, 14, 3.6, 2.8), INK), smile(0, 19)],
  // Тихон the snail
  [both('M-30 30Q-34 12 -24 4Q-14 2 -14 14Q-12 20 30 22Q36 28 28 30Z', '#ffd9a0', '#e8b878', 2), line('M-26 6L-31 -8M-20 5L-18 -9', '#ffd9a0', 4), fill(`${oval(-31, -10, 4.4)}${oval(-18, -11, 4.4)}`, '#fff'), fill(`${oval(-31, -10, 2.2)}${oval(-18, -11, 2.2)}`, INK), both(oval(9, 0, 23), '#5dbbea', '#fff', 2.5), line('M9 0q7 -6 10 2q1 10 -9 10q-13 -1 -12 -13q2 -13 15 -13', '#fff', 4), line('M-29 16q4 4 7 0', INK, 2)],
  // the bear
  [both(`${oval(-19, -15, 9)}${oval(19, -15, 9)}`, '#a8714b', '#8a5a3a', 2), fill(`${oval(-19, -15, 4.5)}${oval(19, -15, 4.5)}`, '#e6b98c'), both(oval(0, 4, 27, 25), '#a8714b', '#8a5a3a', 2), fill(oval(0, 13, 13, 10), '#ecc9a0'), line('M-15 1q4 4 8 0M7 1q4 4 8 0', INK, 2.6), fill(oval(0, 9, 4.5, 3.2), INK), smile(0, 15)],
  // the dragon of fireflies
  [fill('M-16 -14L-24 -30L-6 -22ZM16 -14L24 -30L6 -22Z', '#ffd76b'), fill('M-6 -20L0 -32L6 -20Z', '#ffb347'), both('M-25 -2Q-24 -23 0 -23Q24 -23 25 -2Q27 28 0 29Q-27 28 -25 -2Z', '#7ccf8a', '#4fa866', 2), fill(oval(0, 14, 16, 11), '#c9efb4'), eyes(0, -6, 10, 3.2), cheeks(0, 3, 18), fill(`${oval(-5, 10, 2)}${oval(5, 10, 2)}`, '#4fa866'), smile(0, 17)],
]

const FOREST: World = {
  name: 'Ліс',
  finales: FOREST_FINALES,
  sky: ['#a9c9ee', '#ffd9c7', '#ffe9b8'],
  road: '#f3d9a6',
  dash: '#b98a5f',
  ring: '#fff3e0',
  lessons: ['#f28fa9', '#ffa45c', '#f0b93a', '#66bd62', '#2fa89a', '#f2793f', '#9166c9', '#4a56b0'],
  land: [
    // dawn: the sun is only a little above the trees, the mist has not gone yet
    { x: 262, y: 16, art: [fill(oval(0, 0, 120), 'glow'), fill(oval(0, 0, 31), '#ffd05c')] },
    hill(44, '#b5d9a8'),
    ...row([8, 44, 120, 158, 196, 236, 290, 330], 40).map((x, i) => fir(x, 54 - (i % 3) * 3, 0.66 + (i % 4) * 0.1, '#8fc09a', '#a9d1ac')),
    tree(-96, 66, 1, '#7dbb86', '#a3d3a0'), tree(82, 60, 0.86, '#7dbb86', '#a3d3a0'), tree(412, 66, 1.1, '#7dbb86', '#a3d3a0'), tree(206, 58, 0.74, '#86c18b', '#a9d6a4'),
    { x: 150, y: 52, o: 0.55, art: [fill(box(-640, -5, 570, 10, 5), '#fff'), fill(box(-30, -9, 190, 9, 4.5), '#fff'), fill(box(200, -3, 520, 10, 5), '#fff')] },
    hill(64, '#9ed48b'),
    bud(8, 88), bud(20, 94), bud(318, 78), bud(114, 156), bud(128, 160), bud(228, 152), grass(34, 160, '#6fb56e'), grass(170, 156, '#6fb56e'), grass(252, 158, '#6fb56e'), grass(-40, 120, '#6fb56e'), grass(366, 112, '#6fb56e'),
    { art: [dew(24, 150), dew(44, 148), dew(160, 145), dew(181, 145), dew(242, 147), dew(262, 146), dew(-50, 108), dew(376, 100)] },
    // the day: everything is open, everybody is out
    fir(-120, 196, 0.9, '#4fa866', '#6fbd80'), fir(-70, 196, 1.05, '#4fa866', '#6fbd80'), tree(-22, 194, 0.94, '#5cb978', '#8fd58f'), tree(368, 196, 1, '#5cb978', '#8fd58f'), fir(420, 196, 1.05, '#4fa866', '#6fbd80'), fir(466, 196, 0.9, '#4fa866', '#6fbd80'),
    ...row([], 62, -180, 520).map((x, i) => i % 3 ? fir(x, 197, 0.92 + (i % 2) * 0.14, '#4fa866', '#6fbd80') : tree(x, 196, 1, '#5cb978', '#8fd58f')),
    hill(188, '#7cc46f'),
    { x: 74, y: 192, art: BUNNY }, bush(48, 196, 0.9, '#5cb978'), tree(142, 196, 0.6, '#5cb978', '#8fd58f'), mushroom(222, 197, 0.9), mushroom(240, 194, 0.64), flower(196, 198, '#fff'), flower(104, 290, '#ff9fbd'), flower(118, 294, '#fff'), flower(222, 290, '#ffd76b'), flower(236, 294, '#b59cf2'), mushroom(330, 290, 0.9), grass(160, 294, '#4f9f58'), grass(300, 296, '#4f9f58'), flower(14, 204, '#ffd76b'), grass(370, 250, '#4f9f58'), flower(-34, 250, '#fff'),
    // the night wood with a little lake
    fir(-130, 330, 1.05, '#3f8f62', '#58a377'), fir(-84, 330, 0.9, '#3f8f62', '#58a377'), fir(-26, 328, 1, '#3f8f62', '#58a377'), fir(116, 330, 0.62, '#3f8f62', '#58a377'), fir(224, 330, 0.66, '#3f8f62', '#58a377'), fir(364, 328, 1.04, '#3f8f62', '#58a377'), fir(410, 330, 0.9, '#3f8f62', '#58a377'), fir(460, 330, 1.05, '#3f8f62', '#58a377'),
    ...row([], 54, -184, 514).map((x, i) => fir(x, 330, 0.9 + (i % 3) * 0.1, '#3f8f62', '#58a377')),
    hill(322, '#5fae68'),
    bush(170, 332, 0.8, '#459a60'), grass(116, 420, '#3f8a55'), grass(8, 418, '#3f8a55'), mushroom(224, 424, 0.8),
    { x: 130, y: 470, art: [fill(oval(0, 0, 146, 27), '#7cc4f2'), line('M-98 -6h34M34 10h52M-40 15h26', '#d9f0ff', 2.4), both('M66 -6Q68 -13 84 -13Q100 -13 102 -6Q92 0 84 -1L80 -7Z', '#7ed07f', '#459a60', 1.5)] },
    // in front of the lake; seen where the panel is higher than the map
    hill(506, '#4f9f5c', 10), fir(-40, 540, 1.15, '#2f7a55', '#478f69'), bush(30, 526, 1.1, '#3a8a58'), mushroom(92, 528, 1.05), grass(150, 524, '#2f7a55'), bush(226, 530, 1.2, '#3a8a58'), fir(300, 546, 1.25, '#2f7a55', '#478f69'), fir(366, 540, 1.1, '#2f7a55', '#478f69'),
    hill(566, '#428f55', 8), bush(80, 580, 1.5, '#2f7a55'), bush(260, 584, 1.6, '#2f7a55'),
  ],
  shade: [[165, '#ffb36b', 0], [275, '#ff8f5a', 0.2], [325, '#5a3f96', 0.42], [420, '#1f1f5c', 0.6]],
  lights: [
    { x: 170, y: 323, s: 0.8, art: OWL },
    { x: 118, y: 468, art: [fill(oval(0, 0, 56, 20), 'glow'), fill(oval(0, -2, 19, 8), '#fff6cf'), line('M-13 9h26M-8 14h16', '#fff6cf', 2.2)] },
    firefly(24, 328), firefly(116, 344, 0.8), firefly(222, 338), firefly(204, 428, 0.9), firefly(-22, 388), firefly(364, 398), firefly(66, 430, 0.7), firefly(330, 330, 0.7), firefly(60, 506), firefly(188, 514, 0.8), firefly(262, 500, 0.9), firefly(150, 560),
  ],
}

/** Worlds are added one by one; a level without one keeps the plain panel */
const WORLDS: Record<string, World[]> = {
  mathematics: [FOREST],
}

export function worldOf(category: string, level: number): World | undefined {
  return WORLDS[category]?.[level - 1]
}
