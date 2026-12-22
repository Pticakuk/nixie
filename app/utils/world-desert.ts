import type { Item, Shape } from './stage'
import type { World } from './world-kit'
import { BAT, BEETLE, BULK, DZEN, GOTSA, POVOLI, SHTRYK, SPIDER, SWALLOW, mriaka } from './desert-tale/friends'
import { both, box, fill, line, oval } from './stage'
import { MAP_INK as INK, mapHill, mapRow } from './world-kit'

/** The map of the desert (docs/worlds/desert-tale.md): every lesson has its own place, from the pink dawn to the starry dunes */
const happy = (x: number, y: number, dx: number): Shape => line(`M${x - dx - 4} ${y}q4 -5 8 0M${x + dx - 4} ${y}q4 -5 8 0`, INK, 2.6)

/** Those who have found a piece of the cloud, lesson by lesson */
const FINALES: Item[] = [
  { x: 0, y: 28, s: 1.3, art: BEETLE('happy') },
  { x: 2, y: 28, s: 1.12, art: GOTSA(0) },
  { x: 0, y: 28, s: 1.2, art: BULK('happy') },
  { x: 0, y: 28, s: 0.85, art: SHTRYK('happy') },
  { x: 0, y: 22, s: 1.35, art: SWALLOW('#ff8f5c', undefined, 'happy') },
  { x: 5, y: 28, s: 1.1, art: DZEN },
  { x: 0, y: 26, s: 1, art: BAT(0.7, 'happy') },
  { x: 0, y: 4, s: 1.3, art: SPIDER('happy') },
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
/** A rock; the big one has a cave with treasures in it */
const rock = (x: number, y: number, s: number, f = '#b9789a'): Item => ({ x, y, s, art: [both('M-60 5Q-62 -26 -40 -36Q-30 -58 -2 -56Q24 -58 34 -38Q58 -30 60 5Z', f, '#8f5a86', 2), line('M-34 -30q10 -10 22 -8M12 -44q12 0 16 9M-50 -8q6 -8 14 -8', '#d79ab2', 2.4, 0.8)] })
const CAVE: Shape[] = [both('M-24 5V-12Q-22 -38 0 -38Q22 -38 24 -12V5Z', '#33265c', '#ffd9a8', 2.4), fill('M-18 5Q-10 -9 0 -9Q11 -9 18 5Z', '#f0b94a'), fill(`${oval(-6, -2, 3, 2)}${oval(4, -4, 3, 2)}${oval(9, 1, 3, 2)}`, '#ffe28a')]
/** A watermelon among its leaves */
const melon = (x: number, y: number, s: number): Item => ({ x, y, s, art: [
  both('M-26 3Q-34 -12 -20 -18Q-14 -10 -8 0ZM10 1Q12 -14 26 -16Q32 -6 24 4Z', '#6cc07c', '#3f8f55', 1.8), both(oval(0, -11, 17, 14), '#5fb35c', '#2f7d4a', 2), line('M-9 -22Q-14 -11 -9 0M0 -25V3M9 -22Q14 -11 9 0', '#2f7d4a', 3, 0.7), line('M0 -25q2 -6 7 -5', '#3f8f55', 2.4),
] })
const starPath = (r: number) => `M${Array.from({ length: 10 }, (_, i) => `${(Math.cos(-Math.PI / 2 + i * Math.PI / 5) * r * (i % 2 ? 0.52 : 1)).toFixed(1)} ${(Math.sin(-Math.PI / 2 + i * Math.PI / 5) * r * (i % 2 ? 0.52 : 1)).toFixed(1)}`).join('L')}Z`
const fallen = (x: number, y: number, s = 1, r = 0): Item => ({ x, y, s, r, art: [fill(oval(0, 0, 19), 'glow'), both(starPath(8), '#ffe28a', '#fff3c4', 1.6)] })
const beetle = (x: number, y: number): Item => ({ x, y, art: [fill(oval(0, 0, 8), '#8fe6ff', 0.25), fill(oval(0, 0, 3, 2.4), '#a9efff')] })
/** Jerboas under one blanket */
const sleeper = (x: number, r: number): Item => ({ x, y: 474, r, s: 0.85, art: [fill(`${oval(-6, -27, 4, 13)}${oval(6, -27, 4, 13)}`, '#d9a871'), fill(`${oval(-6, -26, 2, 9)}${oval(6, -26, 2, 9)}`, '#ffc3d2'), fill(oval(0, -7, 14, 13), '#e3b882'), happy(0, -8, 6), fill(oval(0, -2, 2, 1.600), '#ff8fb1')] })

export const DESERT_MAP: World = {
  name: 'Пустеля',
  finales: FINALES,
  // the turtle who sends them on their way, and the cloud who is whole again
  tale: { start: { x: -2, y: 24, s: 0.84, art: POVOLI() }, end: () => ({ y: 20, s: 0.62, art: mriaka() }) },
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
    palm(262, 198, 0.66, '#57b06c', -8), palm(330, 200, 0.8, '#4aa564', 12), palm(396, 200, 0.95, '#4aa564', -6),
    ...ROOFS.map(args => house(...args)), house(-14, 196, 30, 34, '#8a78d1'), house(-46, 196, 28, 22),
    { art: [line('M46 160Q60 172 76 173M18 171Q30 178 36 170', '#b9774a', 1.6), ...FLAGS.map((f, i) => fill(`M${50 + i * 7} ${164 + i * 3 - (i === 3 ? 1 : 0)}h6l-3 7Z`, f))] },
    mapHill(190, '#f5bd72'),
    // the melon field
    melon(292, 203, 0.62), melon(366, 214, 0.8), melon(352, 268, 0.9), melon(232, 296, 0.72), melon(262, 300, 0.9), melon(430, 250, 1), melon(498, 280, 1.1),
    tuft(224, 198, '#8a9a4a'), cactus(330, 296, 0.6, '#74c986', '#46995c'), ripple(116, 292, '#d9975a', 0.8), ripple(372, 250, '#d9975a', 1.1), ripple(-70, 258, '#d9975a', 1.2), stones(-28, 300, 0.9, '#d08a55', '#f7c795'),
    // evening: the rocks with the cave; the sand is already blue
    ...mapRow([], 150, -170, 520).map((x, i) => rock(x, 332, 0.6 + (i % 2) * 0.3)),
    rock(56, 332, 0.5, '#a96d95'), rock(113, 330, 0.95), { x: 113, y: 330, s: 0.8, art: CAVE },
    { art: [fill('M190 340Q232 296 268 318Q304 288 350 326Q420 300 470 340Z', '#c98fae')] },
    mapHill(324, '#b98ac0'), ripple(112, 420, '#8f6fb0', 0.9), ripple(228, 426, '#8f6fb0', 0.9), ripple(-40, 390, '#8f6fb0', 1.2), ripple(388, 380, '#8f6fb0', 1.2),
    { art: [fill('M-560 470Q-300 396 -90 452Q30 414 170 448Q300 408 440 452Q640 410 900 470V1100H-560Z', '#a583c4')] },
    // in front; seen where the panel is higher than the map
    sleeper(126, -5), sleeper(156, 3), sleeper(186, -2), sleeper(216, 6),
    { art: [both('M100 500Q98 474 112 471Q140 465 172 469Q206 464 230 471Q244 475 242 500Q170 508 100 500Z', '#3fa79b', '#ffd9a8', 2.6), line('M128 473V500M158 472V502M188 471V502M216 472V500', '#ffa657', 5, 0.9)] },
    mapHill(514, '#8f74bb', 10), ripple(60, 540, '#7a5fa8', 1.1), ripple(260, 548, '#7a5fa8', 1.2), mapHill(570, '#7d66ad', 8), ripple(160, 596, '#6a5498', 1.3),
  ],
  shade: [[190, '#ff8a4a', 0], [285, '#ff7a5a', 0.18], [330, '#5a3f96', 0.4], [420, '#1f1f6c', 0.56]],
  lights: [
    // windows of the town, and what shines in the cave
    ...([[18, 182], [41, 178], [52, 178], [76, 184], [100, 180], [-14, 176]] as const).map(([x, y]): Item => ({ x, y, art: [fill(oval(0, 0, 11), 'glow'), both(box(-3, -4.500, 6, 9, 3), '#fff0a8', '#b9774a', 1.2)] })),
    { x: 113, y: 322, art: [fill(oval(0, 0, 24), 'glow')] },
    beetle(82, 322), beetle(136, 325), beetle(148, 320),
    fallen(224, 336, 0.8, 12), fallen(116, 408, 0.7, -10), fallen(226, 414, 0.95, 16), fallen(18, 428, 0.8, 8), fallen(326, 432, 0.9, -14), fallen(60, 478, 1, 20), fallen(282, 490, 1.1, -8), fallen(-40, 420, 1), fallen(386, 428, 1, 15), fallen(-110, 372, 0.9, 10), fallen(446, 372, 0.8), fallen(150, 548, 1.1, 14), fallen(330, 560, 0.9, -10), fallen(22, 566, 0.9),
  ],
}
