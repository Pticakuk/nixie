import type { Item, Shape } from './stage'
import type { World } from './world-kit'
import { SHEEP, starPath } from './cloud-kit'
import { PETELKA } from './cloud-tale/friends'
import { sock } from './desert-tale/friends'
import { both, box, fill, line, oval } from './stage'
import { MAP_INK as INK, MAP_LEFT, MAP_RIGHT, mapCheeks, mapEyes, mapSmile } from './world-kit'

/** The map of the cloud city (docs/worlds/clouds-tale.md): the road goes from the peach dawn down to the night by the house with the vanes */
const happy = (x: number, y: number, dx: number): Shape => line(`M${x - dx - 4} ${y}q4 -5 8 0M${x + dx - 4} ${y}q4 -5 8 0`, INK, 2.6)

/* ---------- Who waits at the end of the lessons ---------- */

const FINALES: Shape[][] = [
  // the young stork
  [line('M-8 18V30M6 18V30', '#f0616d', 3.4), both('M-26 2Q-24 -14 -4 -14Q18 -14 22 4Q22 20 0 21Q-22 20 -26 2Z', '#fff', '#cbd3ea', 2), both('M-24 0Q-12 -6 -2 4Q-10 14 -24 8Z', '#f2f5fd', '#cbd3ea', 1.6), fill('M-26 2Q-22 -2 -16 0Q-16 8 -20 8Z', '#4a4262'),
    both(oval(10, -18, 13, 12), '#fff', '#cbd3ea', 2), both('M20 -21L40 -14L20 -11Z', '#f0616d', '#c9434f', 1.6), happy(10, -20, 0), fill(oval(4, -13, 3.6, 2.4), '#ff8fb1', 0.75), line('M4 -29q-4 -6 -9 -5M8 -30q-2 -7 -7 -8', '#cbd3ea', 2.6)],
  // the lamb who sat in the ball
  [line('M-14 16V30M-6 16V30M8 16V30M15 16V30', '#6d5f80', 3.6), line('M-14 28.500v1.500M-6 28.500v1.500M8 28.500v1.500M15 28.500v1.500', '#4f4462', 4), both(`M-24 14Q-32 4 -22 -4Q-20 -16 -6 -14Q4 -22 14 -12Q24 -8 20 4Q24 16 10 18Q-4 24 -12 18Q-22 20 -24 14Z`, '#fff', '#c3cbe6', 2), line('M-17 2q2 -4 5.500 -1.300q1.500 3.300 -2 3.800M-7 -6q2 -4 5.500 -1.300q1.500 3.300 -2 3.800M-8 10q2 -4 5.500 -1.300q1.500 3.300 -2 3.800', '#ccd4ec', 1.6),
    both('M8 -6Q-2 -8 0 0Q6 2 10 0Z', '#c9aab4', '#a98a99', 1.3), both(oval(20, -4, 13, 14), '#f4d9cf', '#d3aaa4', 2), fill(`${oval(14, -18, 6.4)}${oval(21, -20, 6.8)}${oval(28, -17, 5.8)}`, '#c3cbe6'), fill(`${oval(14, -18, 5)}${oval(21, -20, 5.4)}${oval(28, -17, 4.4)}${oval(21, -16, 8, 3)}`, '#fff'), happy(21, -4, 4), mapCheeks(21, 3, 8), mapSmile(21, 5)],
  // the little cloud with the spoon
  [both(`M-28 26Q-34 26 -32 14Q-34 2 -20 2Q-18 -12 -4 -10Q6 -20 18 -8Q32 -8 30 6Q36 14 30 26Z`, '#ffd3e0', '#e3a3b8', 2), mapEyes(0, 8, 8), mapCheeks(0, 15, 14), mapSmile(0, 15),
    both('M31 -2L28 -22Q27 -28 31 -28Q35 -28 34 -22L33 -2Z', '#eef1fa', '#b9bfd6', 1.4), both(oval(32, 4, 9, 6.6), '#eef1fa', '#b9bfd6', 1.6)],
  // Кумка on the rainbow
  [...['#ff9f9f', '#ffc46b', '#ffe48a', '#9fe0a8', '#8fd1f2', '#b8a6f0'].map((f, i) => line(`M${-32 + i * 4} 30A${32 - i * 4} ${32 - i * 4} 0 0 1 ${32 - i * 4} 30`, f, 4.2)),
    both('M-18 0C-19 -16 -4 -24 8 -24C22 -24 24 -12 20 -4C17 4 8 4 0 4C-10 4 -18 4 -18 0Z', '#5fd197', '#4bbd84', 2), fill(`${oval(-2, -25, 7)}${oval(12, -24, 6.4)}`, '#5fd197'), happy(5, -25, 7), mapCheeks(5, -14, 13), mapSmile(5, -12)],
  // the panda
  [both(`${oval(-18, -14, 7.6)}${oval(18, -14, 7.6)}`, '#6b6186', '#4e4668', 1.8), both(oval(0, 13, 25, 17), '#fcf9f7', '#b9aec8', 2), both(oval(0, 0, 24, 18.5), '#fcf9f7', '#b9aec8', 2),
    fill('M-14 -9Q-6 -10 -5 -4Q-5 3 -11 6Q-18 8 -20 2Q-20 -6 -14 -9ZM14 -9Q6 -10 5 -4Q5 3 11 6Q18 8 20 2Q20 -6 14 -9Z', '#8a7fa6'), line('M-16 0q3.600 -4.500 7.200 0M8.800 0q3.600 -4.500 7.200 0', '#fff', 2.2), fill('M-4 6Q0 4 4 6Q3 10 0 10Q-3 10 -4 6Z', '#4c4262'), mapSmile(0, 12), both(`${oval(-24, 22, 8, 8)}${oval(24, 22, 8, 8)}`, '#6b6186', '#4e4668', 1.8)],
  // the raccoon with his kite
  [line('M-4 20Q-34 16 -28 -14', '#fff', 1.6), both('M-28 -34L-17 -21L-28 -6L-39 -21Z', '#ffc95c', '#fff', 1.8), both('M-10 -10L-12 -27L2 -20ZM26 -10L28 -27L14 -20Z', '#a9a3bd', '#6d6680', 2), both(oval(8, 6, 25, 21), '#bdb7cd', '#6d6680', 2),
    fill('M-15 4Q-6 -5 5 4Q4 14 -6 14Q-14 13 -15 4ZM31 4Q22 -5 11 4Q12 14 22 14Q30 13 31 4Z', '#5a5270'), fill(oval(8, 17, 10, 7), '#fff'), line('M-9 7q4 -5 8 0M17 7q4 -5 8 0', '#fff', 2.4), fill(oval(8, 13, 3.4, 2.6), INK), mapSmile(8, 18), mapCheeks(8, 17, 17)],
  // the Moon, shy and warm
  [fill(oval(0, 2, 40), 'glow'), both(oval(0, 2, 28), '#fff3c4', '#f0d27a', 2.4), fill(`${oval(-12, 14, 4)}${oval(14, -10, 3.4)}`, '#f7e2a2'), happy(0, -2, 8), fill(`${oval(-15, 6, 5, 3.4)}${oval(15, 6, 5, 3.4)}`, '#ffb3b3', 0.8), line('M-6 10q6 6 12 0', INK, 2.2)],
  // the little Wind with bare feet
  [line('M-2 -18Q-14 -32 0 -38Q15 -40 16 -28Q14 -20 7 -24', '#8ec7e8', 7), line('M-2 -18Q-14 -32 0 -38Q15 -40 16 -28Q14 -20 7 -24', '#dff1ff', 4), both(`${oval(-10, 29, 10, 5)}${oval(15, 29, 10, 5)}`, '#dff1ff', '#8ec7e8', 1.6),
    both('M-25 2Q-27 -22 0 -22Q25 -22 25 2Q23 22 0 22Q-23 22 -25 2Z', '#dff1ff', '#8ec7e8', 2.4), mapEyes(0, -1, 9), fill(oval(0, 6, 4, 3.4), '#ff7f7f'), mapCheeks(0, 7, 15), mapSmile(0, 12)],
]

/* ---------- The places ---------- */

/** A whole row of soft clouds with a flat bottom that goes on down */
const bank = (y: number, f: string, r = 16, step = 30, shift = 0): Item => {
  const bumps = []
  for (let x = MAP_LEFT + shift; x < MAP_RIGHT + step; x += step) bumps.push(oval(x, y - 4 - (Math.round(x / step) % 2 ? 0 : 5), r + (Math.abs(Math.round(x / step)) % 3) * 3))
  return { art: [fill(`${bumps.join('')}${box(MAP_LEFT, y - 6, MAP_RIGHT - MAP_LEFT, 900, 0)}`, f)] }
}
/** At least four bumps of different size and a flat bottom; the middle of the bottom at x, y */
const puffy = (x: number, y: number, s: number, f: string): Item => ({ x, y, s, art: [fill(`${oval(-26, -10, 12)}${oval(-10, -20, 16)}${oval(10, -22, 17)}${oval(26, -12, 12)}${box(-38, -12, 76, 12, 6)}`, f)] })
const PIER: Shape[] = [
  fill(box(-40, -6, 80, 7, 2), '#d9a46c'), line('M-34 -5V-1M-22 -5V-1M-10 -5V-1M2 -5V-1M14 -5V-1M26 -5V-1', '#b9824a', 1.4), line('M-36 1V12M30 1V12', '#b9824a', 4),
  // the feather on the pier
  both('M12 -8Q20 -26 40 -32Q34 -14 12 -8Z', '#fff', '#cbd3ea', 1.4), line('M12 -8Q24 -20 40 -32', '#cbd3ea', 1.2),
]
const POT: Shape[] = [both('M-16 -16H16L13 0H-13Z', '#ff9fbd', '#fff', 1.8), fill(box(-19, -19, 38, 5, 2.5), '#e26f95'), line('M-8 -24q-5 -7 0 -13t0 -13M2 -24q-5 -7 0 -13t0 -13M12 -24q-5 -7 0 -13t0 -13', '#fff', 2.4, 0.85)]
const RAINBOW = ['#ff9f9f', '#ffc46b', '#ffe48a', null, '#8fd1f2', '#b8a6f0']
const HOUSES: [number, number, string][] = [[128, 30, '#ff9fb4'], [152, 40, '#ffc95c'], [178, 34, '#8fd1f2'], [204, 44, '#b59cf2'], [228, 30, '#9fe0a8']]
const house = ([x, h, roof]: [number, number, string]): Item => ({ x, y: 196, art: [both(box(-10, -h, 20, h, 2), '#fff', '#d9c8e6', 1.4), both(`M-13 ${-h}L0 ${-h - 16}L13 ${-h}Z`, roof, '#fff', 1.4), fill(box(-4, -h + 8, 8, 8, 2), '#fff3c4')] })
const KITE = (f: string): Shape[] => [both('M0 -16L11 0L0 14L-11 0Z', f, '#fff', 1.6), fill(`${oval(-3.6, -2, 1.3)}${oval(3.6, -2, 1.3)}`, INK), line('M-2 3q2 2 4 0', INK, 1.4), line('M0 14Q-6 24 2 32Q8 40 0 48', '#fff', 1.6), fill('M0 26l-4 -3v6ZM0 26l4 -3v6ZM1 40l-4 -3v6ZM1 40l4 -3v6Z', f)]
const VANE: Shape[] = [line('M0 0V-12', '#8a86c4', 1.6), fill('M-7 -14Q-6 -20 0 -20Q6 -20 6 -14Z', '#ffd76b')]
const tower = (x: number, y: number, w: number, h: number): Item => ({ x, y, art: [fill(box(-w / 2, -h, w, h, 2), '#4a4c9a'), fill(`M${-w / 2 - 4} ${-h}L0 ${-h - w}L${w / 2 + 4} ${-h}Z`, '#5e5aa8')] })
const vaneOn = (x: number, y: number): Item => ({ x, y, art: VANE })
const star = (x: number, y: number, s = 1): Item => ({ x, y, s, art: [fill(oval(0, 0, 9), 'glow'), fill(starPath(4), '#fff6d6')] })
const window = (x: number, y: number): Item => ({ x, y, art: [fill(oval(0, 0, 10), 'glow'), both(box(-3, -4.5, 6, 9, 3), '#ffe48a', '#4a4c9a', 1)] })

/** The end of the tale: two socks in the same stripes, one behind the other */
const PAIR: Shape[] = [both('M-14 -3H-3V13Q5 14 5 20Q5 25 -2 25H-9Q-14 25 -14 19Z', '#ff7f6a', '#c9543f', 1.6), fill('M-13.300 1H-3.700V5H-13.300ZM-13.300 8H-3.700V12H-13.300Z', '#fff3d6'), ...sock()]

export const CLOUDS_MAP: World = {
  name: 'Хмарне місто',
  finales: FINALES.map(art => ({ art })),
  sky: ['#ffcfbd', '#a9d8f5', '#f6b4a6'],
  road: '#fff6ee',
  dash: '#c9a3d9',
  ring: '#fff3e0',
  tale: { start: { x: -2, y: 25, s: 0.6, art: PETELKA('happy') }, end: () => ({ x: -4, y: -24, s: 1.9, art: PAIR }) },
  lantern: '#ffc83d',
  lessons: ['#f28fa9', '#8fb4ef', '#ff9fbd', '#4fb56f', '#f0a23a', '#e0683f', '#7a5fc9', '#3f4aa8'],
  land: [
    // dawn: peach clouds, a low sun
    { x: 300, y: 22, art: [fill(oval(0, 0, 120), 'glow'), fill(oval(0, 0, 30), '#ffc48a')] },
    bank(66, '#ffd9cc'),
    { x: 30, y: 62, art: PIER },
    { x: 128, y: 62, s: 0.38, art: SHEEP(0.6, 'happy') }, { x: 168, y: 58, s: 0.34, art: SHEEP(0.8, 'calm') }, { x: 206, y: 62, s: 0.38, art: SHEEP(0.4, 'happy') },
    puffy(300, 64, 0.9, '#fff'), { x: 300, y: 50, art: POT },
    puffy(-90, 120, 1.2, '#fff4ee'), puffy(430, 116, 1.1, '#fff4ee'),
    // day and sunset: the rainbow without its green, the roofs, the hill of kites
    bank(200, '#eef4ff'),
    { x: 300, y: 196, art: RAINBOW.flatMap((f, i) => (f ? [line(`M${-58 + i * 6} 0A${58 - i * 6} ${58 - i * 6} 0 0 1 ${58 - i * 6} 0`, f, 6)] : [])) },
    ...HOUSES.map(house),
    { x: 40, y: 196, art: [fill(`${oval(-50, -6, 26)}${oval(-20, -16, 34)}${oval(14, -12, 28)}${oval(40, -4, 20)}`, '#ffe3d6')] },
    { x: 10, y: 112, r: -8, art: KITE('#ffc95c') }, { x: 46, y: 96, r: 6, art: KITE('#8fd1f2') }, { x: 78, y: 120, r: -4, art: KITE('#ff9fbd') },
    { art: [line('M10 130Q20 170 30 184M46 114Q44 160 40 180M78 138Q66 170 54 184', '#fff', 1.2, 0.8)] },
    puffy(-110, 270, 1.2, '#ffe9e0'), puffy(450, 262, 1.1, '#ffe9e0'), puffy(116, 290, 0.6, '#fff4ee'), puffy(236, 296, 0.6, '#fff4ee'),
    // night: the shy Moon on the left, the castle of the Wind
    { x: 268, y: 300, s: 0.7, art: [fill(oval(0, 0, 60), 'glow'), both(oval(0, 0, 26), '#fff3c4', '#f0d27a', 2), fill(oval(-8, -4, 3, 3.6), INK), fill(oval(-14, 5, 5, 3.4), '#ffb3b3', 0.8)] },
    puffy(282, 322, 0.8, '#8d86cf'),
    tower(150, 330, 22, 46), tower(178, 330, 28, 78), tower(206, 330, 22, 56), tower(124, 330, 18, 34), tower(232, 330, 18, 38),
    vaneOn(150, 330 - 46 - 22), vaneOn(178, 330 - 78 - 28), vaneOn(206, 330 - 56 - 22), vaneOn(124, 330 - 34 - 18), vaneOn(232, 330 - 38 - 18),
    bank(336, '#7d78c4'),
    puffy(-90, 430, 1.3, '#9a95d8'), puffy(420, 420, 1.2, '#9a95d8'),
    // in front; seen where the panel is higher than the map: the sheep sleep, cuddled up to a cloud
    puffy(170, 500, 2.2, '#a9a4e0'),
    { x: 120, y: 506, s: 0.42, art: SHEEP(0.6, 'asleep', 0, true) }, { x: 160, y: 510, s: 0.4, art: SHEEP(0.7, 'asleep') }, { x: 200, y: 508, s: 0.42, art: SHEEP(0.5, 'asleep', 0, true) }, { x: 236, y: 512, s: 0.36, art: SHEEP(0.6, 'asleep') },
    bank(540, '#8a85cc', 22, 40, 12), bank(590, '#7a74bf', 22, 40),
  ],
  shade: [[190, '#ff9a6b', 0], [285, '#ff8a6a', 0.16], [326, '#3f3a8f', 0.42], [420, '#161a4a', 0.58]],
  lights: [
    window(150, 316), window(178, 300), window(178, 280), window(206, 310), window(124, 320), window(232, 318),
    star(-40, 360), star(60, 410, 0.8), star(250, 400), star(330, 360, 0.9), star(400, 390), star(-120, 400, 0.9), star(100, 460, 0.7), star(290, 470), star(30, 540, 0.8), star(330, 560), star(-60, 500), star(460, 470, 0.9),
    { x: 120, y: 488, art: [{ text: 'хр-р', size: 9, f: '#fff' } satisfies Shape] }, { x: 210, y: 486, art: [{ text: 'хр-р', size: 8, f: '#fff' } satisfies Shape] },
  ],
}
