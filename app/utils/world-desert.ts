import type { Item, Shape } from './stage'
import type { World } from './world-kit'
import { both, box, fill, line, oval } from './stage'
import { MAP_INK as INK, mapCheeks, mapEyes, mapHill, mapRow, mapSmile } from './world-kit'

/** The map of the desert (docs/worlds/desert.md): every lesson has its own place, from the pink dawn to the starry dunes */
const happy = (x: number, y: number, dx: number): Shape => line(`M${x - dx - 4} ${y}q4 -5 8 0M${x + dx - 4} ${y}q4 -5 8 0`, INK, 2.6)

/* ---------- Who waits at the end of the lessons ---------- */

const spots = (list: [number, number][], r = 3): Shape => fill(list.map(([x, y]) => oval(x, y, r)).join(''), INK)
const FINALES: Shape[][] = [
  // the baby camel
  [both('M-13 -17Q-25 -32 -27 -20Q-26 -10 -14 -9ZM13 -17Q25 -32 27 -20Q26 -10 14 -9Z', '#e3b273', '#b9824a', 2), both('M-16 -8Q-17 -27 0 -27Q17 -27 16 -8Q16 -2 22 6Q28 30 0 30Q-28 30 -22 6Q-16 -2 -16 -8Z', '#edc48a', '#b9824a', 2), fill('M-12 -20Q-13 -31 -4 -29Q0 -36 5 -29Q14 -31 12 -20Q6 -15 4 -20Q0 -14 -4 -20Q-7 -15 -12 -20Z', '#a8713f'), fill('M-20 14Q-16 3 0 3Q16 3 20 14Q20 28 0 28Q-20 28 -20 14Z', '#fae3bf'), mapEyes(0, -6, 9, 3.2), line('M-12 -12q-4 -2 -6 1M12 -12q4 -2 6 1', INK, 2.2), mapCheeks(0, 4, 17), line('M-9 10q3 -3 5 0M9 10q-3 -3 -5 0', '#a8713f', 2.4), line('M0 13V18M-8 20Q-4 23 0 18Q4 23 8 20', INK, 2)],
  // the cactus in a sweater
  [both(oval(0, 2, 29, 28), '#74c986', '#46995c', 2), line('M-17 -18Q-22 -8 -22 0M17 -18Q22 -8 22 0M0 -25V-18', '#46995c', 2, 0.6), both('M-29 6Q0 15 29 6Q28 30 0 30Q-28 30 -29 6Z', '#ff9fbd', '#e26f95', 2), line('M-26 17Q0 25 26 17', '#fff', 4), mapEyes(0, -5, 9), mapCheeks(0, 2, 16), mapSmile(0, 3), fill([0, 1, 2, 3, 4].map(i => oval(Math.cos(i * 1.257 - 1.57) * 6, -27 + Math.sin(i * 1.257 - 1.57) * 5, 4.4)).join(''), '#ff8fb1'), fill(oval(0, -27, 3.4), '#ffe08a')],
  // the ostrich
  [line('M-3 -20Q-10 -28 -14 -29M0 -21V-32M3 -20Q10 -28 14 -29', INK, 2.8), both('M-30 30Q-30 17 -17 16Q-9 11 0 14Q9 11 17 16Q30 17 30 30Z', '#5a4a6b', '#43365a', 2), fill(`${oval(-13, 18, 7, 6)}${oval(0, 19, 8, 7)}${oval(13, 18, 7, 6)}`, '#fff'), both(oval(0, -3, 22, 19), '#f1cfae', '#cf9d75', 2), fill(`${oval(-9, -7, 6.4, 7)}${oval(9, -7, 6.4, 7)}`, '#fff'), mapEyes(0, -6, 8, 3), line('M-15 -13l-4 -4M-10 -15l-2 -5M15 -13l4 -4M10 -15l2 -5', INK, 2), both('M-12 3Q0 -3 12 3Q8 12 0 12Q-8 12 -12 3Z', '#ffa94f', '#d97f2b', 2), line('M-9 5Q0 9 9 5', '#d97f2b', 1.8), mapCheeks(0, 4, 17)],
  // Крапка, still afraid to fly, on a palm leaf
  [both('M-33 20Q-20 8 0 12Q22 8 33 20Q20 24 12 20Q8 28 0 22Q-8 29 -13 21Q-22 25 -33 20Z', '#5cb978', '#3f8f55', 2), line('M-28 19Q0 13 28 19', '#3f8f55', 2), line('M8 -14Q8 -24 3 -28M17 -14Q21 -23 27 -25', INK, 2.4), fill(`${oval(3, -28, 3.4)}${oval(27, -25, 3.4)}`, '#ffc83d'), both('M-27 15Q-28 -14 -4 -15Q16 -14 16 15Z', '#ef6f7a', '#c4485a', 2), spots([[-16, 4], [-8, -7], [-5, 8]], 3.8), both(oval(13, 0, 15, 14), '#54405f', INK, 2), fill(oval(15, 2, 11, 10), '#ffe9d6'), mapEyes(15, 0, 5, 2.4), mapCheeks(15, 5, 8), fill(oval(15, 7, 2.4, 2.8), INK)],
  // the whale
  [line('M-7 -19Q-8 -29 -17 -27M-7 -19Q-6 -29 3 -27', '#9fdcf7', 4), both('M18 8Q27 2 25 -9Q18 -10 16 -17Q26 -20 29 -11Q34 -18 35 -9Q36 4 30 14Q24 28 -2 28Q-33 28 -33 6Q-33 -15 -9 -15Q10 -15 18 8Z', '#6db6ea', '#3f86bf', 2), fill('M-31 13Q-16 19 8 17Q18 16 24 20Q16 28 -2 28Q-25 28 -31 13Z', '#e3f4ff'), mapEyes(-15, 1, 8, 3), mapCheeks(-15, 8, 13), mapSmile(-15, 7), both('M2 15Q12 18 11 26Q2 26 -1 18Z', '#5aa5dc', '#3f86bf', 1.6)],
  // the sphinx
  [both('M-21 -14Q-18 -30 0 -30Q18 -30 21 -14L31 26Q22 31 13 27L11 8H-11L-13 27Q-22 31 -31 26Z', '#4f9fe0', '#2f6fae', 2), line('M-25 -2l11 3M-27 8l13 3M-29 18l14 3M25 -2l-11 3M27 8l-13 3M29 18l-14 3M-17 -18Q0 -27 17 -18', '#ffd76b', 4), both(oval(0, 3, 19, 20), '#f3cd93', '#c99a5b', 2), both(oval(0, -21, 4.4), '#f0616d', '#fff', 1.4), mapEyes(0, -1, 8), line('M-13 -9q4 -3 8 0M5 -9q4 -3 8 0', INK, 2), mapCheeks(0, 8, 13), fill('M-3 6H3L0 9.500Z', '#c4485a'), line('M-6 12q3 4 6 0q3 4 6 0', INK, 2), both(box(-5, 22, 10, 9, 4), '#ffd76b', '#d99a2b', 1.6)],
  // the kitten with a bandage
  [both('M-25 -4L-25 -29L-8 -19ZM25 -4L25 -29L8 -19Z', '#f2a35c', '#c96a30', 2), fill('M-21 -12L-21 -22L-13 -17ZM21 -12L21 -22L13 -17Z', '#ffc3d2'), both(oval(0, 5, 28, 25), '#f2a35c', '#c96a30', 2), line('M0 -18V-10M-7 -17L-5 -11M7 -17L5 -11M-26 8H-19M26 8H19', '#c96a30', 2.6), fill(`${oval(-6, 15, 9, 8)}${oval(6, 15, 9, 8)}`, '#fff3e4'), mapEyes(0, 4, 10, 3.4), mapCheeks(0, 13, 19), fill('M-3 10H3L0 13.500Z', '#ff8fb1'), line('M-6 16q3 4 6 0q3 4 6 0', INK, 2), line('M-22 -11Q-4 -8 13 -20M-25 -4Q-12 -3 -3 -11', '#c9b8a0', 7.5), line('M-22 -11Q-4 -8 13 -20M-25 -4Q-12 -3 -3 -11', '#fff8ea', 5)],
  // Крапка flies
  [fill('M-4 -6Q-36 -36 -35 -8Q-32 8 -8 6ZM4 -6Q36 -36 35 -8Q32 8 8 6Z', '#d9ebff'), line('M-4 -6Q-36 -36 -35 -8Q-32 8 -8 6M4 -6Q36 -36 35 -8Q32 8 8 6M-10 0L-27 -12M10 0L27 -12', '#8fb4dc', 2), line('M-5 -17Q-6 -27 -12 -29M5 -17Q6 -27 12 -29', INK, 2.4), fill(`${oval(-12, -29, 3.4)}${oval(12, -29, 3.4)}`, '#ffc83d'), both(oval(0, 12, 20, 18), '#ef6f7a', '#c4485a', 2), line('M0 14V29', INK, 2.4), spots([[-11, 15], [11, 15], [-7, 24], [7, 24]], 3.4), both(oval(0, -5, 17, 15), '#54405f', INK, 2), fill(oval(0, -3, 13, 11), '#ffe9d6'), happy(0, -4, 6), mapCheeks(0, 2, 9), both('M-5 2Q0 4 5 2Q4 8 0 8Q-4 8 -5 2Z', '#f0616d', INK, 1.4)],
]

/* ---------- The places ---------- */

const ripple = (x: number, y: number, f: string, s = 1): Item => ({ x, y, s, art: [line('M-24 0q8 -6 16 0t16 0t16 0M-12 8q7 -5 14 0t14 0', f, 2.4)] })
/** Round and flat ones only */
const cactus = (x: number, y: number, s: number, f: string, edge: string, bloom = '#ff8fb1'): Item => ({ x, y, s, art: [
  both(oval(-14, -9, 11, 11), f, edge, 2), both(oval(5, -16, 18, 18), f, edge, 2), line('M-2 -31Q-8 -16 -2 -1M12 -31Q18 -16 12 -1M-17 -18Q-20 -9 -17 0', edge, 1.8, 0.6), fill(`${oval(1, -35, 4)}${oval(9, -35, 4)}${oval(5, -39, 4)}`, bloom), fill(oval(5, -35, 2.6), '#ffe08a'),
] })
const stones = (x: number, y: number, s: number, f: string, light: string): Item => ({ x, y, s, art: [fill('M-18 0Q-17 -14 -4 -14Q7 -13 8 0Z', f), fill('M4 0Q6 -9 13 -9Q21 -8 21 0Z', f), line('M-12 -8q3 -3 8 -3', light, 2.6)] })
const tuft = (x: number, y: number, f: string): Item => ({ x, y, art: [line('M-5 0Q-6 -7 -11 -10M0 0V-13M5 0Q6 -7 11 -10', f, 2.6)] })
const palm = (x: number, y: number, s: number, f: string, lean = 8): Item => ({ x, y, s, art: [
  line(`M0 2Q${-lean * 0.2} -28 ${lean} -52`, '#8f5f3d', 8), line(`M0 2Q${-lean * 0.2} -28 ${lean} -52`, '#b98058', 5),
  { ...fill([[-34, -46, -20, -66], [-25, -70, -12, -74], [4, -84, -6, -74], [34, -70, 18, -76], [42, -44, 28, -66]].map(([a, b, c, d]) => `M${lean} -50Q${c! + lean - 8} ${d} ${a! + lean - 8} ${b}Q${(a! + c!) / 2 + lean - 8} ${(b! + d!) / 2 + 12} ${lean} -50Z`).join(''), f) },
  fill([[-5, -46], [1, -42], [6, -47], [0, -49]].map(([a, b]) => oval(a! + lean, b!, 3.2)).join(''), '#c9703a'),
] })
const mesa = (x: number, y: number, s: number, w = 1): Item => ({ x, y, s, art: [
  both(`M${-38 * w} 4L${-30 * w} -34Q${-29 * w} -40 ${-22 * w} -40H${20 * w}Q${27 * w} -40 ${28 * w} -33L${38 * w} 4Z`, '#d9794f', '#b0583a', 2), fill(`M${-33.500 * w} -18H${32.500 * w}L${34.500 * w} -9H${-35.500 * w}Z`, '#f0a06c'), line(`M${-28 * w} -31H${25 * w}`, '#f7bb8c', 4), line(`M${-12 * w} -4V-12M${14 * w} 0V-8`, '#b0583a', 2.4, 0.6),
] })
const house = (x: number, y: number, w: number, h: number, dome?: string): Item => ({ x, y, art: [
  ...(dome ? [both(`M${-w * 0.36} ${-h}Q${-w * 0.36} ${-h - w * 0.5} 0 ${-h - w * 0.56}Q${w * 0.36} ${-h - w * 0.5} ${w * 0.36} ${-h}Z`, dome, '#fff3e0', 1.6), fill(oval(0, -h - w * 0.6, 2.2), '#ffd76b')] : []),
  both(box(-w / 2, -h, w, h + 4, 2), '#ecb27a', '#b9774a', 2), line(`M${-w / 2 + 3} ${-h + 4}H${w / 2 - 3}`, '#ffd9a8', 2.6),
] })
const ROOFS: [number, number, number, number, string?][] = [[18, 194, 26, 24], [46, 194, 32, 31, '#4fa8b8'], [76, 194, 26, 20], [100, 195, 24, 28, '#e26f7a']]
const FLAGS = ['#ff9fbd', '#8fd1f2', '#ffd76b', '#b59cf2']
const PYRAMID: Shape[] = [both('M0 -62L64 4H-64Z', '#e0aa6a', '#a8714b', 2), fill('M0 -62L64 4H18Z', '#b98058'), line('M-13 -46H4M-27 -32H8M-41 -18H12M-54 -5H16', '#a8714b', 2, 0.55), fill('M-5 -62L0 -67L5 -62L9 -53H-9Z', '#ffd76b')]
const starPath = (r: number) => `M${Array.from({ length: 10 }, (_, i) => `${(Math.cos(-Math.PI / 2 + i * Math.PI / 5) * r * (i % 2 ? 0.52 : 1)).toFixed(1)} ${(Math.sin(-Math.PI / 2 + i * Math.PI / 5) * r * (i % 2 ? 0.52 : 1)).toFixed(1)}`).join('L')}Z`
const fallen = (x: number, y: number, s = 1, r = 0): Item => ({ x, y, s, r, art: [fill(oval(0, 0, 19), 'glow'), both(starPath(8), '#ffe28a', '#fff3c4', 1.6)] })
const beetle = (x: number, y: number): Item => ({ x, y, art: [fill(oval(0, 0, 8), '#8fe6ff', 0.25), fill(oval(0, 0, 3, 2.4), '#a9efff')] })
/** Jerboas under one blanket */
const sleeper = (x: number, r: number): Item => ({ x, y: 474, r, s: 0.85, art: [fill(`${oval(-6, -27, 4, 13)}${oval(6, -27, 4, 13)}`, '#d9a871'), fill(`${oval(-6, -26, 2, 9)}${oval(6, -26, 2, 9)}`, '#ffc3d2'), fill(oval(0, -7, 14, 13), '#e3b882'), happy(0, -8, 6), fill(oval(0, -2, 2, 1.600), '#ff8fb1')] })

export const DESERT_MAP: World = {
  name: 'Пустеля',
  finales: FINALES,
  sky: ['#8fb4ea', '#f7c3cf', '#ffdcae'],
  road: '#fff0cd',
  dash: '#c98a55',
  ring: '#fff3e0',
  lantern: '#5db4f0',
  lessons: ['#f28fa9', '#4fb56f', '#ffa23d', '#2fa89a', '#e0683f', '#c77a2e', '#9166c9', '#4a56b0'],
  land: [
    // dawn: a low sun behind pink dunes
    { x: 176, y: 22, art: [fill(oval(0, 0, 130), 'glow'), fill(oval(0, 0, 34), '#ffb35c')] },
    { art: [fill('M-560 60Q-420 -6 -300 40Q-190 -20 -70 44Q40 -8 130 46Q240 4 330 44Q430 -14 540 36Q700 0 900 50V200H-560Z', '#f3b59a')] },
    mapHill(52, '#f8c795', 20),
    // a dune with ears
    { x: 44, y: 62, art: [fill(`${oval(-31, -22, 5, 8)}${oval(-17, -25, 5, 8)}`, '#e0a56c'), fill(`${oval(-31, -21, 2.4, 5)}${oval(-17, -24, 2.4, 5)}`, '#ffc3b0'), fill('M-62 4Q-42 -24 -18 -20Q-4 -18 6 -32Q18 -42 30 -28Q42 -10 66 4Z', '#efb273'), line('M-31 -8q4 4 8 0M-19 -9q4 4 8 0', '#8f5f3d', 2.4), line('M4 -16q10 -7 22 -2M14 -4q11 -6 24 -1', '#d99a62', 2.4)] },
    cactus(126, 60, 0.82, '#7cc98a', '#46995c'), cactus(170, 56, 0.62, '#8fd29a', '#57a86c', '#ffd76b'), cactus(212, 61, 0.92, '#74c986', '#46995c'),
    ...mapRow([], 92, -80, 452).map((x, i) => cactus(x, 62, 0.7 + (i % 3) * 0.16, '#7cc98a', '#46995c', i % 2 ? '#ffd76b' : '#ff8fb1')),
    mapHill(66, '#fbd58f'),
    // the salt mirror
    { x: 300, y: 64, art: [both(oval(0, 0, 66, 11), '#dff3ff', '#fff', 3), fill(oval(-34, 1, 13, 3.600), '#ffc9a0'), line('M-8 -3h30M8 3h34', '#fff', 2.4)] },
    ripple(112, 160, '#e3ac62', 0.8), ripple(228, 156, '#e3ac62', 0.8), tuft(-44, 118, '#b99a4a'), ripple(-110, 130, '#e3ac62', 1.2), ripple(410, 130, '#e3ac62', 1.2), stones(372, 108, 0.9, '#e0a86c', '#ffe1b0'),
    // the day: an oasis, red rocks, the old town
    ...mapRow([], 98, -90, 470).map((x, i) => mesa(x, 198, 0.8 + (i % 3) * 0.2)),
    mesa(140, 196, 0.66), mesa(184, 197, 0.95, 0.86), mesa(222, 198, 0.5),
    palm(262, 198, 0.72, '#57b06c', -8), palm(308, 198, 0.9, '#4aa564'), palm(336, 200, 0.7, '#57b06c', 12), palm(390, 200, 0.95, '#4aa564', -6),
    ...ROOFS.map(args => house(...args)), house(-14, 196, 30, 34, '#8a78d1'), house(-46, 196, 28, 22),
    { art: [line('M46 160Q60 172 76 173M18 171Q30 178 36 170', '#b9774a', 1.6), ...FLAGS.map((f, i) => fill(`M${50 + i * 7} ${164 + i * 3 - (i === 3 ? 1 : 0)}h6l-3 7Z`, f))] },
    mapHill(190, '#f5bd72'),
    { x: 250, y: 294, art: [both(oval(0, 0, 42, 10), '#6cc5e8', '#d9f5ff', 2.6), line('M-20 -2h18M2 3h20', '#e6faff', 2.2), fill(`${oval(-38, -2, 8, 6)}${oval(36, -3, 9, 7)}${oval(45, 1, 7, 5)}`, '#57b06c')] },
    tuft(224, 198, '#8a9a4a'), cactus(330, 296, 0.6, '#74c986', '#46995c'), ripple(116, 292, '#d9975a', 0.8), ripple(372, 250, '#d9975a', 1.1), ripple(-70, 258, '#d9975a', 1.2), stones(-28, 300, 0.9, '#d08a55', '#f7c795'),
    // evening: the pyramid; the sand is already blue
    ...mapRow([], 150, -170, 520).map((x, i) => ({ x, y: 332, s: 0.6 + (i % 2) * 0.3, art: PYRAMID })),
    { x: 113, y: 330, s: 0.8, art: PYRAMID }, { x: 52, y: 330, s: 0.36, art: PYRAMID },
    { art: [fill('M190 340Q232 296 268 318Q304 288 350 326Q420 300 470 340Z', '#c98fae')] },
    mapHill(324, '#b98ac0'), ripple(112, 420, '#8f6fb0', 0.9), ripple(228, 426, '#8f6fb0', 0.9), ripple(-40, 390, '#8f6fb0', 1.2), ripple(388, 380, '#8f6fb0', 1.2),
    { art: [fill('M-560 470Q-300 396 -90 452Q30 414 170 448Q300 408 440 452Q640 410 900 470V1100H-560Z', '#a583c4')] },
    // in front; seen where the panel is higher than the map
    sleeper(126, -5), sleeper(156, 3), sleeper(186, -2), sleeper(216, 6),
    { art: [both('M100 500Q98 474 112 471Q140 465 172 469Q206 464 230 471Q244 475 242 500Q170 508 100 500Z', '#e0798f', '#fff3c4', 2.6), line('M128 473V500M158 472V502M188 471V502M216 472V500', '#ffd76b', 5, 0.85)] },
    mapHill(514, '#8f74bb', 10), ripple(60, 540, '#7a5fa8', 1.1), ripple(260, 548, '#7a5fa8', 1.2), mapHill(570, '#7d66ad', 8), ripple(160, 596, '#6a5498', 1.3),
  ],
  shade: [[190, '#ff8a4a', 0], [285, '#ff7a5a', 0.18], [330, '#5a3f96', 0.4], [420, '#1f1f6c', 0.56]],
  lights: [
    // windows of the town and of the pyramid
    ...([[18, 182], [41, 178], [52, 178], [76, 184], [100, 180], [-14, 176]] as const).map(([x, y]): Item => ({ x, y, art: [fill(oval(0, 0, 11), 'glow'), both(box(-3, -4.500, 6, 9, 3), '#fff0a8', '#b9774a', 1.2)] })),
    { x: 106, y: 318, art: [fill(oval(0, 0, 20), 'glow'), both(box(-4, -6, 8, 12, 4), '#fff0a8', '#a8714b', 1.4)] },
    beetle(82, 322), beetle(136, 325), beetle(148, 320),
    fallen(224, 336, 0.8, 12), fallen(116, 408, 0.7, -10), fallen(226, 414, 0.95, 16), fallen(18, 428, 0.8, 8), fallen(326, 432, 0.9, -14), fallen(60, 478, 1, 20), fallen(282, 490, 1.1, -8), fallen(-40, 420, 1), fallen(386, 428, 1, 15), fallen(-110, 372, 0.9, 10), fallen(446, 372, 0.8), fallen(150, 548, 1.1, 14), fallen(330, 560, 0.9, -10), fallen(22, 566, 0.9),
  ],
}
