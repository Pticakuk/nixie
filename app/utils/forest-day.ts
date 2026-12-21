import type { Finale, Obstacle, Room, Run } from './run'
import type { Item, Shape } from './stage'
import { BEE, BUNNY, BUSH, FLOWERS, FOREST_OBSTACLES, MOLE, cheeks, eyes, smile } from './forest'
import { FROM, PEBBLES, TUFT, along, asleep, bird, blade, drop, mix, pine, pulse, ridge, round, shut, splash, zzz } from './forest-kit/draw'
import { candyColor } from './look'
import { gust, lamp } from './meadow'
import { SLOT, WAIT, shout } from './run'
import { windy } from './sky'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/**
 * The forest as one long day, level 1 of maths. The script with every little thing that happens: docs/worlds/forest.md.
 * Here: lesson 1 (dawn, the Wind) and lesson 2 (morning, the bunny).
 */
const G = STAGE.ground
const INK = '#3b2a4f'
const END = WAIT + SLOT
const GREEN = '#5cb978'
const LEAF = '#459a60'
const LIGHT = '#8fd16a'
const DARK = '#7a4f35'
const DEW = '#d8f1ff'

/* ---------- Who and what is here ---------- */

export const ANT_HEAD: Shape[] = [
  line('M-5 -10Q-8 -20 -3 -25M5 -10Q8 -20 13 -23', '#a84a28', 2.2), fill(`${oval(-3, -26, 2.8)}${oval(14, -24, 2.8)}`, '#ff8fb1'),
  fill(oval(0, 0, 13), '#f08a57'), fill(`${oval(-4, -2, 4.6, 5.4)}${oval(6, -2, 4.2, 5)}`, '#fff'), fill(`${oval(-3, -1.6, 2.5)}${oval(7, -1.6, 2.4)}`, INK), fill(oval(1, 7, 3, 2.6), INK),
]
export const BUD_COLOURS = ['#ff9fbd', '#ffc56b', '#b9a0f5', '#ff8f86']
/** A tulip `h` high; `open` 0 — a sleeping bud, 1 — a cup one can stand on; `yawn` is on its way between the two */
export const tulip = (h: number, open: number, c: string, yawn = 0): Shape[] => {
  const top = -h
  const spread = 13 + open * 13
  return [
    line(`M0 2V${top}`, LEAF, 5.5), ...blade([0, 0], [-16, -18], [-20, -h * 0.55], 4), ...blade([0, 0], [15, -14], [19, -h * 0.45], 4),
    fill(`M0 ${top + 10}Q${-spread - 4} ${top + 4} ${-spread} ${top - 20 + open * 14}Q${-spread * 0.4} ${top - 12 + open * 8} 0 ${top - 25 + open * 22}Q${spread * 0.4} ${top - 12 + open * 8} ${spread} ${top - 20 + open * 14}Q${spread + 4} ${top + 4} 0 ${top + 10}Z`, c),
    fill(`M0 ${top + 10}Q${-11 - open * 7} ${top} 0 ${top - 26 + open * 22}Q${11 + open * 7} ${top} 0 ${top + 10}Z`, '#fff', 0.28),
    ...(open > 0.5 ? [eyes(top + 1, 5, 0, 1.6), smile(top + 4)] : [asleep(top - 2, 5)]), ...(yawn > 0.1 && yawn < 0.95 ? [fill(oval(0, top + 5, 3, 4), INK)] : []),
  ]
}
export const BEETLE = (awake: number): Shape[] => [
  line('M-9 -2l-5 3M0 -1v4M9 -2l5 3', INK, 2), fill('M-14 0Q-13 -15 0 -15Q13 -15 14 0Z', '#6f7fd0'), line('M0 -15V0', '#4f5ba8', 1.8), fill(oval(-13, -5, 6.5), '#4f5ba8'),
  awake > 0.5 ? fill(`${oval(-16, -6, 2.2)}${oval(-11, -6, 2.2)}`, '#fff') : line('M-18 -5q2 2 4 0M-13 -5q2 2 4 0', '#fff', 1.4),
]
const DORMOUSE: Shape[] = [
  fill(oval(4, -17, 27, 18), '#d9a274'), fill(oval(0, -12, 15, 11), '#f6dfc2'),
  both(`${oval(-30, -37, 6.5)}${oval(-13, -41, 6.5)}`, '#d9a274', '#b98058', 1.5), fill(`${oval(-30, -37, 3.2)}${oval(-13, -41, 3.2)}`, '#ffc3d2'),
  fill(oval(-21, -26, 16, 14), '#d9a274'), asleep(-28, 6, -22), cheeks(-21, 11, -22), fill(oval(-24, -23, 2.4, 1.9), INK),
]
/** A mouse standing on two legs, one paw up */
export const JUMPER: Shape[] = [
  line('M8 -4q16 2 15 -13', '#b49ab0', 2.6), fill(oval(0, -15, 12, 15), '#b9b3c9'), fill(oval(-2, -12, 7, 10), '#e6e1ef'),
  fill(`${oval(-9, -44, 7.5)}${oval(9, -44, 7.5)}`, '#b9b3c9'), fill(`${oval(-9, -44, 4)}${oval(9, -44, 4)}`, '#ffc3d2'), fill(oval(0, -34, 12, 11), '#b9b3c9'), eyes(-36, 5, -1, 1.9), cheeks(-31, 8, -1), fill(oval(-2, -31, 2.2, 1.7), '#ff8fb1'),
]
const ear = (x: number, tx: number, ty: number): Shape[] => {
  const a = [both(`M${x - 8} 0Q${mix(x, tx, 0.35) - 13} ${ty * 0.62} ${tx} ${ty}Q${mix(x, tx, 0.35) + 13} ${ty * 0.62} ${x + 8} 0Z`, '#f6f1fb', '#d9cfe6', 2)]
  return [...a, fill(`M${x - 3} ${ty * 0.12}Q${mix(x, tx, 0.35) - 6} ${ty * 0.6} ${mix(x, tx, 0.9)} ${ty * 0.88}Q${mix(x, tx, 0.35) + 6} ${ty * 0.6} ${x + 3} ${ty * 0.12}Z`, '#ffc3d2')]
}
const FOX = (t: number, mood: 'count' | 'look' | 'sad' | 'laugh'): Shape[] => [
  both(`M14 -4Q44 ${-2 + Math.sin(t * 5) * 4} 42 -34Q30 -30 24 -18Z`, '#f2914e', '#d8733a', 2), fill('M37 -22Q42 -27 42 -34Q35 -33 31 -27Z', '#fff'),
  fill('M-17 0Q-19 -34 0 -36Q19 -34 17 0Z', '#f2914e'), fill('M-9 0Q-10 -24 0 -26Q10 -24 9 0Z', '#fff3e4'),
  both('M-20 -56L-19 -76L-5 -65ZM20 -56L19 -76L5 -65Z', '#f2914e', '#d8733a', 2), fill('M-17 -60L-16.5 -70L-9 -64ZM17 -60L16.5 -70L9 -64Z', '#5b3a3a'),
  both('M-23 -54Q-22 -68 0 -68Q22 -68 23 -54Q17 -36 0 -33Q-17 -36 -23 -54Z', '#f2914e', '#d8733a', 2), fill('M-23 -52Q-10 -52 0 -41Q10 -52 23 -52Q16 -36 0 -33Q-16 -36 -23 -52Z', '#fff3e4'),
  ...(mood === 'count'
    ? [fill(`${oval(-9, -53, 8, 6.5)}${oval(9, -53, 8, 6.5)}`, '#f2914e'), line('M-13 -49v-4M-9 -48v-5M9 -48v-5M13 -49v-4M-17 -28Q-20 -42 -12 -50M17 -28Q20 -42 12 -50', '#c9622e', 2)]
    : mood === 'laugh'
      ? [shut(-54, 9), cheeks(-46, 15), fill('M-6 -41H6Q4 -32 0 -32Q-4 -32 -6 -41Z', INK), line('M-16 -26Q-8 -14 2 -16M16 -26Q10 -14 0 -14', '#d8733a', 5)]
      : [eyes(-54, 9, 0, 2.8), cheeks(-46, 15), mood === 'look' ? smile(-39) : line('M-4 -37q4 -4 8 0', INK, 2)]),
  fill(oval(0, -43, 3.6, 2.8), INK),
]
const SHELL: Shape[] = [both('M-9 4Q-12 -9 0 -10Q12 -9 9 4Z', '#5dbbea', '#fff', 1.8), line('M0 4V-8M-4 4L-6 -6M4 4L6 -6', '#fff', 1.5)]

/* ---------- Lesson 1: dawn ---------- */

const BUDS = [{ x: 112, h: 26 }, { x: 166, h: 46 }, { x: 220, h: 66 }, { x: 274, h: 84 }]
const BUD_OPENS = [0.45, 0.95, 1.4, 1.85]
const WEB = { left: 128, right: 286, y: -70 }

const DAWN_OBSTACLES = {
  /** A leaf bent by a heavy drop; without the drop it throws the ant up */
  dewdrop: {
    seconds: 2.9,
    hero: [[0, WAIT], [0.5, 118, -13, { hop: 20 }], [0.72, 118, -7], [1.05, 118, -8], [1.4, 196, -118, { r: 60 }], [1.95, 282, -80, { r: 360 }], [1.95, 282, -80], [2.3, 322, 0], [2.9, END]],
    still: [0.4, 2.3],
    back: (t, w) => {
      const up = ramp(t, 1.02, 1.36)
      const swing = t > 1.36 ? Math.sin((t - 1.36) * 17) * 26 * Math.exp((1.36 - t) * 2.6) : 0
      const press = pulse(t, 0.45, 1.1) * 6
      const tip: [number, number] = [mix(112, 236, up) + swing, mix(-13 + Math.sin(w * 1.4) * 1.5, -132, up) + press]
      const fall = ramp(t, 0.62, 0.86)
      const wet = t > 0.86
      return [
        { x: 160, y: G, r: wet && t < 1.5 ? Math.sin(t * 40) * 5 : 0, art: BEETLE(wet && t < 2.1 ? 1 : 0) },
        ...(wet ? [] : zzz(160, G - 16, w)),
        { y: G, art: [...blade([214, 2], [mix(176, 218, up), mix(-108, -76, up)], tip, 11), ...blade([216, 2], [240, -34], [270, -38 + Math.sin(w) * 2], 7, '#a9dc85'), ...blade([212, 2], [206, -24], [188, -30], 5, '#a9dc85')] },
        // the drop with the ant upside down in it
        ...(t < 0.86
          ? [{ x: mix(tip[0] + 15, 160, fall), y: G + mix(tip[1] - 3, -14, fall * fall), s: 1 + Math.sin(w * 1.4) * 0.03, art: [both(oval(0, 0, 13, 14), DEW, '#9fd4ee', 2), { ...fill(`${oval(-2, 4, 5, 4)}${oval(4, 7, 3.6)}`, '#f08a57'), o: 0.6 }, fill(oval(-5, -6, 3, 4), '#fff')] }]
          : []),
        ...splash(160, G - 14, t, 0.86, 8),
      ]
    },
    front: t => [...shout('Бульк!', 170, 128, t, 0.8, '#bfe8ff', 26), ...shout('Дзинь!', 232, 60, t, 1.6, '#ffe08a', 28)],
  },
  /** Four buds wake up one by one and lift the ant like little lifts */
  tulips: {
    seconds: 2.9,
    hero: [[0, WAIT], [0.45, 112, -30, { hop: 18 }], [0.7, 112, -46], [0.95, 166, -50, { hop: 16 }], [1.18, 166, -66], [1.4, 220, -70, { hop: 16 }], [1.63, 220, -86], [1.85, 274, -88, { hop: 16 }], [2.05, 274, -104], [2.45, 312, 0, { hop: 8 }], [2.9, END]],
    still: [0.4, 2.45],
    back: (t, w) => BUDS.map(({ x, h }, i) => {
      const yawn = i === 3 ? ramp(t, 2.35, 2.75) : 0
      const open = ramp(t, BUD_OPENS[i]! - 0.05, BUD_OPENS[i]! + 0.25) * (1 - yawn)
      const breath = open ? 0 : Math.sin(w * 1.5 + i * 1.3) * 1.4
      return { x, y: G, art: tulip(h + open * 16 + breath, open, BUD_COLOURS[i]!, yawn) }
    }),
    front: (t, w) => (t === 0 ? zzz(176, G - 78, w) : []),
  },
  /** Only the tips of the antennae swim over the mist; the ant comes out with a beard */
  mist: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.8, 150], [1.15, 186], [1.35, 186], [1.45, 183, 0, { face: -1 }], [1.6, 187, 0, { face: 1 }], [2.2, 306], [2.6, 330, 0, { face: 1 }], [2.95, END]],
    back: (_, w) => [{ x: 206, y: G - 8, o: 0.5, art: [fill(box(-128 + Math.sin(w * 0.5) * 6, -52, 250, 58, 28), '#fff')] }],
    front: (t, w) => {
      const p = poseAt(DAWN_OBSTACLES.mist.hero, t)
      const puffs = Array.from({ length: 9 }, (_, i) => oval(102 + i * 26 + Math.sin(w * 0.6 + i) * 4, -29 + Math.sin(w * 0.9 + i * 2) * 2.2 + (i === 0 || i === 8 ? 10 : 0), 23, i === 0 || i === 8 ? 12 : 11))
      const off = ramp(t, 2.6, 2.85)
      return [
        { y: G, o: 0.97, art: [fill(puffs.join(''), '#fdf6f8'), fill(`M78 -24H334Q346 2 326 8H86Q66 2 78 -24Z`, '#fdf6f8')] },
        { x: 206, y: G, art: [line('M108 -14q14 -8 30 0M-70 -20q16 -9 34 0M20 -10q16 -9 34 0', '#f0dfe8', 4)] },
        // somebody's feather
        { x: 226 + Math.sin(w * 0.5) * 26 + t * 14, y: G - 78 + Math.sin(w * 1.1) * 6 - t * 5, r: Math.sin(w * 0.8) * 22, art: [both('M-15 3Q-4 -9 16 -3Q4 7 -15 3Z', '#cfe3fb', '#9db8e8', 1.5), line('M-20 5L10 -2', '#9db8e8', 1.5)] },
        ...(t > 2 && t < 2.95 ? [{ x: p.x + 19 + off * 14, y: G - 17 + off * 20, s: 1 + off * 0.4, o: 1 - off, art: [fill(`${oval(-6, 0, 7)}${oval(6, 0, 7)}${oval(0, 8, 7, 9)}`, '#fff')] }] : []),
      ]
    },
  },
  /** A web full of drops works as a trampoline */
  web: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.5, 200, -66, { hop: 56 }], [0.68, 206, -34], [1.08, 207, -104], [1.28, 207, -30], [1.72, 208, -120], [1.92, 209, -24], [2.4, 300, -60, { hop: 62 }], [2.62, 334, 0], [2.95, END]],
    still: [0.3, 2.62],
    back: (t, w) => {
      const p = poseAt(DAWN_OBSTACLES.web.hero, t)
      const on = t > 0.5 && t < 2
      const free = WEB.y + 12 + Math.sin(w * 1.2) * 1.5 + (t > 2 ? Math.sin((t - 2) * 26) * 16 * Math.exp((2 - t) * 4) : 0)
      const mid = on ? Math.max(free, (p.y ?? 0) + 2) : free
      const strand = (j: number, k: number) => {
        const y = WEB.y - 14 + j * 14
        const low = mid + j * 6 - 4
        return { x: mix(WEB.left, WEB.right, k), y: mix(y, low, 1 - (2 * k - 1) ** 2) }
      }
      const ks = [0, 0.12, 0.25, 0.38, 0.5, 0.62, 0.75, 0.88, 1]
      const flying = ramp(t, 1.9, 2.5)
      const clap = t > 1.9 ? Math.sin(t * 40) * 3 : 0
      const spider = WEB.y - 62 + Math.sin(w * 1.1) * 2
      return [
        { y: G, art: [
          line(`M${WEB.left - 6} 4Q${WEB.left - 12} -60 ${WEB.left + 2} -112M${WEB.left - 8} -44l-18 -16M${WEB.right + 6} 4Q${WEB.right + 12} -60 ${WEB.right - 2} -112M${WEB.right + 8} -50l17 -15`, '#a8714b', 8),
          fill(`${oval(WEB.left - 28, -64, 12, 8)}${oval(WEB.left + 2, -118, 16, 10)}${oval(WEB.right + 27, -68, 12, 8)}${oval(WEB.right - 2, -118, 16, 10)}`, GREEN),
          line(`${[0, 1, 2, 3].map(j => ks.map((k, i) => `${i ? 'L' : 'M'}${strand(j, k).x} ${strand(j, k).y}`).join('')).join('')}${ks.slice(1, -1).map(k => `M${strand(0, k).x} ${strand(0, k).y}L${strand(3, k).x} ${strand(3, k).y}`).join('')}`, '#fff', 1.8),
        ] },
        ...[0, 1, 2, 3].flatMap(j => ks.slice(1, -1).map((k, i) => {
          const at = strand(j, k)
          const a = ((i + j * 0.3) / 6.9) * Math.PI
          // all the drops fly up and for a moment stand as a rainbow
          const r = 66 - j * 10
          return { x: mix(at.x, 207 - Math.cos(a) * r, flying), y: G + mix(at.y, -100 - Math.sin(a) * r * 0.7, flying), o: 1 - ramp(t, 2.6, 2.9), art: [fill(oval(0, 0, 3 + flying * 1.6), flying > 0.3 ? ['#ff8fb1', '#ffc94d', '#7ed07f', '#6fb8ea'][j]! : '#e9f8ff')] }
        })),
        { x: 256, y: G + spider, art: [line('M0 -170V-9', '#fff', 1.5), line(`M-6 0l-9 ${-6 + clap}M6 0l9 ${-6 + clap}M-6 4l-9 5M6 4l9 5`, '#6b5f7d', 2.2), fill(oval(0, 0, 9), '#7d6f95'), fill(`${oval(-3.2, -2, 2.8)}${oval(3.2, -2, 2.8)}`, '#fff'), fill(`${oval(-3, -1.6, 1.4)}${oval(3, -1.6, 1.4)}`, INK)] },
      ]
    },
    front: t => shout('Гоп!', 208, 50, t, 1.3, '#ffe08a', 28),
  },
  /** The dormouse shivers in its sleep: the ant tucks it up in a leaf and jumps over. They never touch */
  dormouse: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.45, 106], [1.3, 106], [2.05, 306, 0, { hop: 96 }], [2.95, END, 0, { hop: 5, hops: 4 }]],
    still: [0.5, 2.05],
    back: (t, w) => {
      const warm = ramp(t, 0.95, 1.1)
      const cold = (1 - warm) * (t ? Math.sin(t * 46) : Math.sin(w * 20)) * 1.3
      return [
        { x: 206, y: G, art: [line(`M30 -12Q66 ${-14 + Math.sin(w * 1.1) * 3} 62 -42Q58 -54 48 -46`, '#c98f60', 11)] },
        { x: 206 + cold, y: G - 2, s: 1 + warm * Math.sin(w * 1.5 + t * 3) * 0.02, art: [...DORMOUSE, ...(warm ? [line('M-28 -18q4 4 8 0', INK, 1.8)] : [])] },
        // little lines of shivering
        ...(warm < 1 ? [{ x: 206, y: G, o: 1 - warm, art: [line(`M${-48 + cold} -44q-5 5 0 10t0 10M${44 + cold} -46q5 5 0 10t0 10`, '#8fb7e6', 3)] }] : []),
        ...(t > 1.1 ? zzz(204, G - 48, t * 2) : []),
      ]
    },
    front: (t) => {
      const fly = ramp(t, 0.5, 1)
      const warm = ramp(t, 0.95, 1.1)
      return [
        ...(warm ? [{ x: 214, y: G - 2, o: warm, art: [both('M-19 0Q-22 -28 5 -36Q33 -32 36 -1Q8 2 -19 0Z', LIGHT, LEAF, 2.5), line('M-14 -4Q4 -24 32 -9M-2 -8l-2 -14M12 -13l4 -13M22 -11l9 -8', LEAF, 2)] }] : []),
        ...(warm < 1 ? [{ x: mix(136, 214, fly), y: G + mix(4, -26, fly) - Math.sin(fly * Math.PI) * 46, r: Math.sin(fly * Math.PI) * -24, o: 1 - warm, art: [both('M-27 0Q-6 -17 29 -3Q2 13 -27 0Z', LIGHT, LEAF, 2.5), line('M-25 0Q2 -4 26 -3', LEAF, 2)] }] : []),
        { x: 190, y: G, art: [both('M-34 2Q-36 -13 -16 -10Q16 -6 50 -13Q64 -10 58 2Z', '#c9a06a', '#a87f4d', 2), line('M-28 -4l14 3M-8 -2l16 -4M16 -1l18 -5M40 -3l12 -3', '#a87f4d', 2)] },
        ...shout('Тс-с-с!', 130, 118, t, 1, '#fff', 28),
      ]
    },
  },
  /** The hint: a wind from nowhere, first in the face, then in the back */
  firstWind: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.35, 62, 0, { r: 12 }], [1.15, 128, 0, { r: 24 }], [1.35, 122, 0, { r: 27 }], [1.6, 126, 0, { r: 10 }], [1.85, 156, -34, { r: -14 }], [2.5, 312, -46, { r: 8, hop: 12 }], [2.75, 340, 0], [2.95, END]],
    still: [1.6, 2.7],
    back: (t, w) => {
      const face = ramp(t, 1.25, 1.5) * (1 - ramp(t, 2.05, 2.35))
      const away = ramp(t, 2.05, 2.9)
      return [
        { y: G, art: [line(`M136 2q-4 -14 ${-16 + ramp(t, 1.4, 1.8) * 34} -20M144 2q-2 -18 ${-14 + ramp(t, 1.4, 1.8) * 32} -28M151 2q0 -12 ${-11 + ramp(t, 1.4, 1.8) * 26} -18`, LEAF, 4)] },
        ...Array.from({ length: 13 }, (_, i) => {
          // crawl towards the ant, then fly, then make a face with puffed cheeks, then off with the wind
          const crawl = ((w * 7 + i * 17) % 60)
          const speed = ramp(t, 0.1, 0.5)
          const x0 = 320 - (i * 47) % 190 - crawl - speed * (((t * 260) + i * 40) % 150)
          const y0 = -3 - Math.abs(Math.sin(w * 2 + i)) * 3 - speed * (18 + (i * 23) % 92)
          const [fx, fy] = i < 8 ? [244 + Math.cos(0.35 + i * 0.35) * 50, -92 + Math.sin(0.35 + i * 0.35) * 34] : i < 10 ? [i === 8 ? 226 : 262, -112] : [i === 10 ? 188 : i === 11 ? 300 : 244, i === 12 ? -84 : -90]
          return { x: mix(x0, fx, face) + away * 260, y: G + mix(y0, fy, face) - away * 30, s: i === 10 || i === 11 ? 1 + face * 0.9 : 1, r: (w * 40 + i * 70 + t * 260) * (1 - face) + face * (i * 20), o: 1 - ramp(t, 2.6, 2.95), art: [both('M-9 0Q0 -8 9 0Q0 7 -9 0Z', i >= 10 && i < 12 ? '#ff9fbd' : ['#ffc94d', LIGHT, '#f2a55c'][i % 3]!, i >= 10 && i < 12 ? '#ff8fb1' : '#a8894a', 1.2)] }
        }),
      ]
    },
    front: t => [
      ...(t > 0.15 && t < 1.6 ? [0, 1, 2].map(i => ({ x: 330 - ((t * 420 + i * 130) % 340), y: G - 30 - i * 36, o: 0.8, flip: true, art: [line('M-40 0H10Q26 0 25 -11Q20 -18 13 -11', '#fff', 4)] })) : []),
      ...(t > 1.7 && t < 2.8 ? [0, 1, 2].map(i => ({ x: ((t * 480 + i * 120) % 380) - 10, y: G - 26 - i * 36, o: 0.85, art: [line('M-50 0H10Q26 0 25 -11Q20 -18 13 -11', '#fff', 4)] })) : []),
      ...shout('У-у-ух!', 240, 66, t, 1.95, '#bfe8ff', 34),
    ],
  },
} satisfies Record<string, Obstacle>

/* ---------- Lesson 2: morning ---------- */

/** One turn of the rope takes half a second; it is down at 0.95, 1.45 and 1.95 */
const ROPE = { left: 132, right: 280, hand: -34, turn: 0.5, down: 0.95 }
const ropeAngle = (t: number, w: number) => (t < ROPE.down - ROPE.turn ? Math.sin(w * 1.6) * 0.7 * (1 - ramp(t, 0.1, 0.45)) : ((t - ROPE.down) / ROPE.turn) * 2 * Math.PI)
const STEM: [number, number][] = [[98, 2], [132, -116], [304, -68]]
const onStem = (k: number) => ({ x: (1 - k) ** 2 * STEM[0]![0] + 2 * k * (1 - k) * STEM[1]![0] + k * k * STEM[2]![0], y: (1 - k) ** 2 * STEM[0]![1] + 2 * k * (1 - k) * STEM[1]![1] + k * k * STEM[2]![1] })
const BELLS = [0.3, 0.44, 0.58, 0.72, 0.86, 1].map((k, i) => ({ ...onStem(k), at: 0.5 + i * 0.22 }))
const HOLES = [{ x: 124, y: -20 }, { x: 182, y: -27 }, { x: 240, y: -27 }, { x: 298, y: -20 }]
const DAISY = { x: 212, y: -88 }

const MORNING_OBSTACLES = {
  /** Two mice turn a long stem; three jumps */
  rope: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.4, 92, 0, { hop: 5, hops: 2 }], [0.7, 206, 0, { hop: 46 }], [1.2, 206, 0, { hop: 26 }], [1.7, 206, 0, { hop: 26, face: -1 }], [2.2, 206, 0, { hop: 32, face: 1 }], [2.65, 324, 0, { hop: 66 }], [2.95, END]],
    look: [[0, WAIT], [0.8, 120], [2.2, 150], [2.95, END]],
    back: (t, w) => {
      const tangled = ramp(t, 2.3, 2.6)
      const beat = t ? Math.abs(Math.sin(ropeAngle(t, w) / 2)) * 4 : 0
      return [
        { x: ROPE.left - 14, y: G - beat, flip: true, art: JUMPER }, { x: ROPE.right + 14, y: G - beat, art: JUMPER },
        ...(tangled < 1 && Math.sin(ropeAngle(t, w)) < 0 ? [rope(t, w)] : []),
      ]
    },
    front: (t, w) => {
      const tangled = ramp(t, 2.3, 2.6)
      return [
        ...(Math.sin(ropeAngle(t, w)) >= 0 && !tangled ? [rope(t, w)] : []),
        ...(tangled ? [ROPE.left - 14, ROPE.right + 14].map(x => ({ x, y: G - 12, art: [line([0, 1, 2].slice(0, Math.ceil(tangled * 3)).map(i => `M-15 ${-i * 9}q15 8 30 -2`).join(''), LEAF, 4), ...(x > 200 ? [line('M15 -20q12 6 8 20', LEAF, 4)] : [])] })) : []),
        ...[1, 2, 3].flatMap(i => shout(String(i), 206, 96, t, 0.45 + i * 0.5, ['#ffe08a', '#ffc3d2', '#bfe8ff'][i - 1]!, 44)),
      ]
    },
  },
  /** Six bells on a stem, six notes */
  bells: {
    seconds: 2.95,
    hole: [128, 292],
    hero: [[0, WAIT], [0.5, BELLS[0]!.x, BELLS[0]!.y - 3, { hop: 26 }], ...BELLS.slice(1).map(b => [b.at, b.x, b.y - 3] as [number, number, number]), [1.75, 312, -14, { r: 10 }], [2, 292, -18, { r: 22 }], [2.3, 330, -22, { r: -18 }], [2.55, 344, 0], [2.95, END]],
    still: [1.6, 2.5],
    back: (t, w) => {
      const bow = t > 1.6 && t < 2.35 ? 8 : 0
      return [
        { x: 48, y: G, art: FLOWERS },
        { y: G, art: [
          ...blade([96, 2], [78, -42], [84, -74], 9), ...blade([98, 2], [116, -36], [112, -58], 7, '#a9dc85'),
          line(`M${STEM[0]!.join(' ')}Q${STEM[1]!.join(' ')} ${STEM[2]![0]} ${STEM[2]![1] + bow}`, LEAF, 6),
        ] },
        ...BELLS.map((b, i) => {
          const ring = t > b.at ? Math.sin((t - b.at) * 18) * 26 * Math.exp((b.at - t) * 2.4) : Math.sin(w * 1.1 + i) * 3
          const s = 1.15 - i * 0.07
          return { x: b.x, y: G + b.y + (i > 4 ? bow : 0), r: ring, s, art: [line('M0 0V9', LEAF, 2.5), line('M0 25V30', '#e8cf7a', 3), fill(oval(0, 31, 2.6), '#ffd76b'), both('M-12 26Q-13 9 0 8Q13 9 12 26Q8 21 4 26Q0 21 -4 26Q-8 21 -12 26Z', '#fff', '#cfdcf5', 2)] }
        }),
        { x: 356, y: G, art: [line('M0 2V-34', LEAF, 3.5), fill([0, 1, 2, 3, 4].map(i => oval(Math.cos(i * 1.257) * 8, -40 + Math.sin(i * 1.257) * 8, 6)).join(''), '#ffc3d2'), fill(oval(0, -40, 4.5), '#ffe08a')] },
        { x: 356, y: G - 58 - Math.abs(Math.sin((t || w * 0.35) * 5)) * 6, r: Math.sin((t || w * 0.35) * 5) * 12, flip: true, art: BEE(t + w * 0.1) },
      ]
    },
    front: t => BELLS.flatMap((b, i) => {
      const k = (t - b.at) / (i === 5 ? 0.9 : 0.6)
      return k > 0 && k < 1 ? [{ x: b.x + (i % 2 ? 10 : -8) * k, y: G + b.y - 52 - k * 24, s: 0.6 + k * 0.6, o: 1 - k, art: [{ text: i % 2 ? '♪' : '♫', size: i === 5 ? 40 : 28, f: candyColor(i), stroke: '#fff', w: 5 }] }] : []
    }),
  },
  /** In at the first hole, and every time out of the wrong one */
  burrows: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.4, 122, -12, { hop: 34 }], [0.5, 124, -10, { s: 0.45, o: 0 }], [2.05, 298, -14, { s: 0.45, o: 0 }], [2.12, 300, -26, { s: 0.7 }], [2.6, 340, 0, { hop: 46 }], [2.95, END]],
    look: [[0, WAIT], [0.5, 90], [2, 130], [2.95, END]],
    still: [0.1, 2.6],
    back: (t, w) => {
      const up = (from: number, to: number) => Math.min(ramp(t, from, from + 0.12), 1 - ramp(t, to - 0.12, to))
      const nose = t ? 1 - ramp(t, 0, 0.2) : Math.max(0, Math.sin(w * 0.8)) ** 0.5
      /** Who looks out of which hole: [hole, how far out 0–1, picture, its size, height of the head in it] */
      const out: [number, number, Shape[], number, number][] = [
        [2, nose * 0.42, MOLE, 0.5, 26], [2, up(0.7, 1.15), ANT_HEAD, 1, 8], [1, up(0.75, 1.15), BUNNY, 0.62, 20],
        [1, up(1.3, 1.8), ANT_HEAD, 1, 8], [3, up(1.35, 1.8), MOLE, 0.52, 26], [0, up(1.95, 2.8), JUMPER, 0.68, 30], [1, up(2.05, 2.85), BUNNY, 0.62, 20], [2, up(2.15, 2.9), MOLE, 0.52, 26],
      ]
      return [
        { y: G, art: [both('M82 4Q96 -56 156 -58Q212 -66 268 -58Q328 -54 342 4Z', '#8fd07c', '#6db766', 2.5), fill('M104 -12Q116 -44 154 -47Q136 -34 132 -12Z', '#fff', 0.18), fill(HOLES.map(h => oval(h.x, h.y, 24, 17)).join(''), '#a8714b'), fill(HOLES.map(h => oval(h.x, h.y + 2, 19, 13)).join(''), '#4a3040')] },
        { x: 104, y: G - 44, s: 0.7, art: FLOWERS }, { x: 270, y: G - 56, s: 0.6, art: FLOWERS },
        ...out.filter(([, k]) => k > 0.02).map(([i, k, art, s, deep]) => {
          const h = HOLES[i]!
          return { x: h.x, y: G + h.y + 4 + (1 - k) * 14 + (art === ANT_HEAD ? -deep * k : deep * s * (1 - k) - 2), s: s * (0.55 + 0.45 * k), o: Math.min(1, k * 4), art }
        }),
        { y: G, art: [line(HOLES.map(h => `M${h.x - 20} ${h.y + 9}Q${h.x} ${h.y + 21} ${h.x + 20} ${h.y + 9}`).join(''), '#b98a5f', 6)] },
      ]
    },
    front: t => [...shout('Ой!', 240, 118, t, 0.75, '#ffe08a', 28), ...shout('Ой-ой!', 182, 116, t, 1.35, '#ffc3d2', 28), ...shout('Поп!', 306, 112, t, 2.1, '#bfe8ff', 30)],
  },
  /** One and a bit turns on a daisy */
  daisy: {
    seconds: 2.95,
    look: [[0, WAIT], [0.6, 110], [2, 170], [2.95, END]],
    hero: (t) => {
      if (t < 0.5) return poseAt([[0, WAIT], [0.5, 158, -42, { hop: 24, r: 40 }]], t)
      if (t < 2.1) {
        // slowly, faster, fastest; the legs fly outwards
        const k = (t - 0.5) / 1.6
        const a = 139 + (k * k * 0.75 + k * 0.25) * 610
        const out = 74 + k * 16
        return { x: DAISY.x + Math.cos((a * Math.PI) / 180) * out, y: DAISY.y + Math.sin((a * Math.PI) / 180) * out, r: (a - 99) % 360, moving: false }
      }
      return poseAt([[2.1, 291, -44, { r: -70 }], [2.1, 291, -44, { r: -70 }], [2.5, 336, 0, { hop: 22 }], [2.95, END]], t)
    },
    still: [0.4, 2.5],
    back: (t, w) => {
      const k = Math.max(0, Math.min(1, (t - 0.5) / 1.6))
      const turn = w * 9 + (k * k * 0.75 + k * 0.25) * 610 + (t > 2.1 ? 120 * ramp(t, 2.1, 2.9) : 0)
      // one petal stays in the ant's hand and is given back
      const gone = t > 2.1 && t < 2.8
      const back = ramp(t, 2.35, 2.8)
      const petal = both('M0 -15Q-14 -34 0 -52Q14 -34 0 -15Z', '#fff', '#d6dcec', 2)
      return [
        { y: G, art: [line(`M212 2Q${206 + Math.sin(w) * 2} -46 212 -84`, LEAF, 7), ...blade([211, 0], [186, -20], [174, -40], 7), ...blade([212, 0], [238, -16], [250, -34], 7)] },
        ...Array.from({ length: 11 }, (_, i) => i === 4 && gone ? { x: mix(318, DAISY.x, back), y: G + mix(-52, DAISY.y, back) - Math.sin(back * Math.PI) * 24, r: turn + i * 32.7, art: [petal] } : { x: DAISY.x, y: G + DAISY.y, r: turn + i * 32.7, art: [petal] }),
        { x: DAISY.x, y: G + DAISY.y, r: Math.sin(w) * 4, art: [both(oval(0, 0, 20), '#ffcf4d', '#e8a92e', 2.5), ...(k > 0 && t < 2.2 ? [shut(-3, 7), fill('M-6 4H6Q4 12 0 12Q-4 12 -6 4Z', INK)] : [eyes(-3, 7, 0, 2.2), smile(5)]), cheeks(3, 12)] },
      ]
    },
    front: t => shout('Уі-і-і!', 212, 46, t, 1.1, '#ffe08a', 32),
  },
  /** The hint: two strange leaves on the path. They are ears! */
  ears: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.6, 148], [0.8, 180, -58, { hop: 12 }], [1, 182, -52], [1.35, 190, -112], [1.95, 274, -92], [2.25, 306, 0], [2.6, 326], [2.95, END]],
    still: [0.65, 2.25],
    back: (t, w) => {
      const p = poseAt(MORNING_OBSTACLES.ears.hero, t)
      const carry = t > 0.8 && t < 2.25
      const back = ramp(t, 2.25, 2.6)
      const twitch = t ? 0 : Math.max(0, Math.sin(w * 2.1) - 0.8) * 5 * Math.sin(w * 30) * 7
      const tip = carry ? { x: p.x, y: Math.min(-30, p.y + 2) } : t >= 2.25 ? { x: mix(300, 206, back), y: mix(-12, -54, back) } : { x: 204, y: -60 }
      const head = ramp(t, 0.95, 1.3) * (1 - ramp(t, 2.6, 2.9))
      return [
        { x: 206, y: G, art: [...ear(-12, tip.x - 206 - (carry || back ? 10 : 8), tip.y), ...ear(12, tip.x - 206 + 14 + twitch, tip.y + 4)] },
        ...(head ? [{ x: 206, y: G - 8 * head, s: 0.3 + head * 0.7, art: [fill(oval(0, -6, 30, 22), '#f6f1fb'), fill(`${oval(-10, -12, 7, 8)}${oval(10, -12, 7, 8)}`, '#fff'), eyes(-12, 10, 0, 4), fill(`${oval(-20, -2, 6.5, 4.5)}${oval(20, -2, 6.5, 4.5)}`, '#ff8fb1', 0.5 + 0.4 * ramp(t, 1.9, 2.3)), fill(oval(0, -2, 3.4, 2.6), '#ff8fb1')] }] : []),
      ]
    },
    front: t => [
      { x: 206, y: G, art: [both('M-52 6Q-40 -9 0 -8Q40 -9 52 6Z', '#a8714b', DARK, 2.5), line('M-30 0l8 -2M6 -1l10 0M28 1l6 -1', DARK, 2)] },
      ...shout('Ой!', 160, 84, t, 1, '#ffe08a', 32), ...shout('Ой!', 244, 150, t, 1.25, '#ffc3d2', 26),
    ],
  },
} satisfies Record<string, Obstacle>

function rope(t: number, w: number): Item {
  const mid = -56 + Math.cos(ropeAngle(t, w)) * 54
  return { y: G, art: [line(`M${ROPE.left} ${ROPE.hand}Q${(ROPE.left + ROPE.right) / 2} ${2 * mid - ROPE.hand} ${ROPE.right} ${ROPE.hand}`, LEAF, 4.5)] }
}

/* ---------- Places ---------- */

const BUDS_CLOSED: Shape[] = [line('M-10 2Q-12 -8 -9 -15M6 2Q5 -12 8 -21', LEAF, 2.5), both('M-13 -14Q-13 -23 -8 -25Q-3 -22 -5 -14Q-9 -11 -13 -14ZM4 -20Q4 -29 9 -31Q14 -28 12 -20Q8 -17 4 -20Z', '#ffb3c9', '#fff', 1.2)]
const DEWY: Shape[] = [line('M-12 1Q-13 -9 -18 -13M-4 1V-17M4 1Q6 -10 12 -14', '#6db37a', 3), drop(-18, -14, 2.6), drop(-4, -19, 2.8), drop(12, -16, 2.4)]
const ROOMS = {
  /** The sun has not come up yet: only its light behind the trunks, and it grows from obstacle to obstacle */
  dawn: {
    wall: '#ffd9c7', sky: ['#9fbfec', '#f5cfdc', '#ffe3b0'], stripe: '', floor: '#86c487', board: '#b4e0ac', pit: '#3f6f86',
    far: (c, w) => [
      { x: 330, y: 190 - Math.min(c, 2600) * 0.022, art: [fill(oval(0, 0, 190), 'glow'), fill(oval(0, 0, 34), '#ffd98a', 0.9)] },
      ridge(c * 0.05, 168, '#cfd9d2', 300, 60),
      ...along(c * 0.12, 74, 0.8, [pine('#a9cdb4', '#bcdcc4', '#b0a596'), round('#b4d6b9', '#c9e5cb', '#b0a596'), pine('#b4d3bd', '#c6e0cd', '#b0a596')]),
      { x: Math.sin(w * 0.25) * 16 - (c * 0.16) % 300, y: 176, o: 0.6, art: [fill([0, 1, 2, 3, 4, 5].map(i => box(-420 + i * 300, (i % 2) * -22, 210, 13, 6.5)).join(''), '#fff')] },
      ...along(c * 0.3 + 60, 178, 1.02, [round('#86c096', '#a3d3a8', '#a08672'), pine('#7cb88d', '#97cba3', '#a08672')]),
      { x: Math.sin(w * 0.3 + 2) * 20 - (c * 0.34) % 360, y: 194, o: 0.5, art: [fill([0, 1, 2, 3, 4].map(i => box(-400 + i * 360, 0, 250, 11, 5.5)).join(''), '#fff')] },
    ],
    decor: i => [{ x: 8, y: G + 4, art: i % 2 ? BUDS_CLOSED : DEWY }, { x: 66 + (i % 3) * 60, y: G + 34, s: 1.1, art: i % 2 ? DEWY : BUDS_CLOSED }, { x: 262 - (i % 2) * 40, y: G + 24, art: DEWY }],
  },
  /** The sun is just over the trees, everything is open and busy */
  morning: {
    wall: '#cdeefb', sky: ['#83c8f2', '#c3e9fb', '#fff2cc'], stripe: '', floor: '#7cc46f', board: '#aee294', pit: '#4a7d5a',
    far: (c, w) => [
      { x: 350, y: 66 - Math.min(c, 2600) * 0.012, art: [fill(oval(0, 0, 110), 'glow'), fill(oval(0, 0, 27), '#ffd65c')] },
      ...[0, 1, 2, 3].map(i => ({ x: ((i * 340 + w * 3 - c * 0.06) % 1360 + 1360) % 1360 + FROM, y: 52 + (i % 2) * 34, s: 0.8 + (i % 3) * 0.16, o: 0.85, art: [fill(`${oval(-22, 0, 20, 13)}${oval(0, -8, 24, 18)}${oval(24, 0, 21, 13)}`, '#fff'), fill(box(-38, 0, 78, 13, 6), '#fff')] })),
      ridge(c * 0.05, 172, '#bfe5c3', 320, 70),
      ...along(c * 0.12, 80, 0.8, [round('#9bd6a4', '#b6e5b5', '#bca68c'), pine('#8fcf9f', '#a8dcb2', '#bca68c'), round('#a6dcab', '#bfe9bd', '#bca68c')]),
      ...[0, 1, 2].map(i => bird(((i * 46 + w * 12 - c * 0.1) % 1300 + 1300) % 1300 + FROM, 62 + i * 13, Math.sin(w * 6 + i), '#6f8fb0')),
      ...along(c * 0.3 + 60, 172, 1.02, [round('#68c17f', '#8fd58f', '#b48a63'), pine('#5bb377', '#7cc98f', '#b48a63')]),
    ],
    decor: i => [{ x: 8, y: G + 4, art: i % 2 ? TUFT : FLOWERS }, { x: 70 + (i % 3) * 56, y: G + 34, s: 1.15, art: i % 2 ? FLOWERS : TUFT }, { x: 256 - (i % 2) * 40, y: G + 26, art: i % 3 ? PEBBLES : FLOWERS }],
  },
} satisfies Record<string, Room>

/* ---------- Finale 1: the Wind takes the lanterns away ---------- */

const ROPE_LAMPS = [{ x: 108, s: 0.8, c: 0 }, { x: 156, s: 1, c: 3 }, { x: 292, s: 1, c: 1 }, { x: 340, s: 0.9, c: 4 }, { x: 384, s: 0.75, c: 2 }]
const BIG_TREE: Shape[] = [both('M-17 6Q-9 -60 -13 -150H13Q9 -60 19 6Z', '#a8714b', DARK, 3), line('M-4 -40q-5 -24 0 -48M5 -20q4 -18 0 -34', DARK, 2, 0.5), fill(`${oval(-40, -160, 46, 34)}${oval(42, -164, 44, 34)}${oval(0, -196, 56, 44)}`, '#6db584'), fill(`${oval(-24, -206, 20, 12)}${oval(38, -178, 14, 9)}${oval(-50, -168, 12, 8)}`, '#93cf9c')]
const MOSS: Shape[] = [fill(`${oval(-34, 0, 26, 14)}${oval(36, 0, 28, 13)}${oval(0, -2, 40, 19)}`, '#6fb35f'), fill(`${oval(-20, -8, 14, 6)}${oval(16, -11, 16, 6)}`, '#95cc78')]
/** Where the green lantern hangs, pulls and flies */
const greenAt = (t: number) => poseAt([[0, 224, -124], [4.2, 224, -124], [4.7, 244, -126], [5.8, 336, -196], [6.2, 340, -200], [7.6, 520, -330, { s: 0.35 }]], t)

const windFinale: Finale = {
  hero: [[0, WAIT], [1.1, 168], [1.9, 168, 0, { hop: 20, hops: 2 }], [3.3, 168], [3.9, 196, 0, { r: -5 }], [4.3, 224, -44, { hop: 8 }], [4.7, 244, -46, { r: 8 }], [5.8, 336, -116, { r: 18 }], [6.15, 340, -118, { r: -8 }], [6.7, 322, -10], [7, 322, -16], [7.2, 322, -10], [8, 322, -10], [8.7, 276, 0, { face: -1 }], [9.4, 276, 0, { face: 1 }], [9.9, 276, 0, { hop: 10, face: 1 }], [11, 372, 0, { hop: 18, hops: 3 }]],
  still: [4.2, 7.9],
  back: (t) => {
    const breeze = ramp(t, 2.2, 3.9)
    // the Wind flies out from behind the right tree and hangs over the rope, all of it in the picture even on a phone
    const peek = poseAt([[0, 600, -176], [2, 520, -176], [2.7, 384, -172], [3.5, 380, -170], [4, 368, -166], [5.6, 364, -168], [6.6, 640, -260]], t)
    const blowing = t > 3.8 && t < 5.7
    const green = greenAt(t)
    const sway = t < 4.2 ? Math.sin(t * (2 + breeze * 4)) * (3 + breeze * 16) : Math.sin(t * 9) * 8
    return [
      { x: 58, y: G, art: BIG_TREE }, { x: 434, y: G, art: BIG_TREE },
      // in front of the crown: the tree must not hide whose face it is
      { x: peek.x, y: G + peek.y, s: 0.92 * (blowing ? 1.06 + Math.sin(t * 30) * 0.015 : 1), art: windy(t, blowing ? 'blow' : 'happy') },
      { y: G, art: [line(t < 5.8 ? `M66 -138Q240 ${-104 - breeze * 12 * Math.abs(Math.sin(t * 5))} 426 -138` : `M66 -138Q${82 + Math.sin(t * 2) * 5} -80 76 -40M426 -138Q408 -90 416 -52`, '#fff6e0', 3)] },
      ...ROPE_LAMPS.map((l, i) => {
        const go = Math.max(0, t - 4 - (4 - i) * 0.22)
        const sag = -138 + 17 * (1 - ((l.x - 240) / 180) ** 2)
        return { x: l.x + go * 40 + go * go * 60, y: G + sag + 11 - go * 66 - go * go * 12 + Math.sin(go * 7) * 9, s: l.s * (1 - Math.min(0.6, go * 0.2)), r: Math.sin(t * (2 + breeze * 5) + i) * (3 + breeze * 18) - go * 16, art: lamp(candyColor(l.c)) }
      }),
      { x: green.x, y: G + green.y, s: green.s * 1.5, r: sway, art: [fill(oval(0, 14, 34), 'glow'), line(`M0 27Q${-sway * 0.4} 44 ${t < 6.15 ? 0 : 5} ${t < 6.15 ? 46 : 52}`, '#b8863c', 1.8), ...lamp('#7ed07f')] },
      { x: 322, y: G + 2, art: MOSS },
    ]
  },
  front: (t) => {
    const p = poseAt(windFinale.hero, t)
    const worn = ramp(t, 8.8, 9.3)
    const lying = { x: 288, y: G - 12 }
    const ray = ramp(t, 9.2, 10.6)
    return [
      { y: G, o: 1, art: [line('M296 2q-4 -10 -9 -13M352 2q3 -11 9 -14M342 3q0 -9 3 -14', LEAF, 3)] },
      ...(t > 3.8 && t < 6 ? gust(t, ramp(t, 3.8, 4.1) * (1 - ramp(t, 5.4, 6))).map(i => ({ ...i, x: 480 - i.x!, flip: true })) : []),
      ...(t > 6.2 ? [{ x: mix(lying.x, p.x - 13 * p.face, worn), y: mix(lying.y, G + p.y - 29, worn) - pulse(t, 8.8, 9.3) * 26, s: 0.5, r: worn < 1 ? -62 * (1 - worn) : Math.sin(t * 7) * 8, art: [fill(oval(0, 14, 40), 'glow'), ...lamp('#ffd76b')] }] : []),
      ...(ray ? [{ x: 480, y: -20, o: ray * 0.32, art: [fill('M0 0L-420 250H-250ZM0 0L-200 250H-70Z', '#fff3b8')] }] : []),
      ...shout('Ого!', 190, 96, t, 1.1, '#ffe08a', 28), ...shout('ФУ-У-У!', 250, 130, t, 4, '#bfe8ff', 42), ...shout('Бух!', 322, 150, t, 6.65, '#fff', 28), ...shout('У дорогу!', 250, 110, t, 9.5, '#ffe08a', 36),
    ]
  },
}

/* ---------- Finale 2: ears on every bush ---------- */

const HIDING = [62, 146, 230, 344, 428]
/** When the ant puts two leaves on each bush; the bunny sits behind the fourth one */
const DECORATED = [6.35, 5.9, 5.45, 0, 5]
const seekFinale: Finale = {
  hero: [[0, WAIT], [1.2, 100], [4, 100, 0, { face: 1 }], [4.3, 100, 0, { hop: 14, face: 1 }], [5, 412, 0, { hop: 10, hops: 5 }], [5.45, 240, 0, { hop: 24 }], [5.9, 156, 0, { hop: 24 }], [6.35, 74, 0, { hop: 24 }], [7, 108, 0, { face: 1 }], [9.2, 108, 0, { face: 1 }], [11, 108, 0, { hop: 20, hops: 5, face: 1 }]],
  back: (t) => {
    // the bunny sighs: the ears go down, and up again when the others have "ears" as well
    const sad = ramp(t, 3, 3.6) * (1 - ramp(t, 5.4, 6.2))
    const out = ramp(t, 9.1, 9.5)
    const show = ramp(t, 2.5, 2.8) * (1 - ramp(t, 4.6, 5))
    return [
      // far over the trees goes the green lantern
      { x: 520 - t * 2 - ramp(t, 8.6, 11) * 170, y: 34 + Math.sin(t * 2) * 4, s: 0.7, r: Math.sin(t * 2) * 8, art: [fill(oval(0, 14, 34), 'glow'), ...lamp('#7ed07f')] },
      ...HIDING.flatMap((x, i): Item[] => {
        if (i === 3) {
          return out
            ? []
            : [
                { x: x - 9, y: G - 34 - show * 40, r: -8 - sad * 64, art: ear(0, 0, -50) }, { x: x + 9, y: G - 34 - show * 40, r: 8 + sad * 64, art: ear(0, 0, -50) },
                { x, y: G - 10 - show * 44, art: [fill(oval(0, -10, 19, 16), '#f6f1fb'), eyes(-12, 7, 0, 2.6), cheeks(-6, 13), fill(oval(0, -7, 2.6, 2), '#ff8fb1'), line(sad > 0.4 ? 'M-4 -1q4 -4 8 0' : 'M-4 -3q4 4 8 0', INK, 2)] },
              ]
        }
        const k = ramp(t, DECORATED[i]!, DECORATED[i]! + 0.25)
        return k ? [{ x, y: G - 38, s: k, r: Math.sin(t * 3 + i) * 3, art: [...blade([-7, 2], [-16, -26], [-13, -52], 6), ...blade([7, 2], [16, -26], [13, -50], 6)] }] : []
      }),
      ...HIDING.map((x, i) => ({ x, y: G, r: Math.abs(t - DECORATED[i]! - 0.1) < 0.2 || (i === 3 && t > 8.9 && t < 9.2) ? Math.sin(t * 50) * 3 : 0, art: BUSH(58, 30) })),
      ...(out ? [{ x: mix(344, 326, out), y: G - pulse(t, 9.1, 9.75) * 60 - (t > 9.75 ? Math.abs(Math.sin((t - 9.75) * 5)) * 16 : 0), s: 1.15, art: BUNNY }] : []),
    ]
  },
  front: (t) => {
    const mood = t < 2 ? 'count' as const : t < 7 ? 'look' as const : t < 8 ? 'sad' as const : 'laugh' as const
    const shake = t > 8 ? Math.sin(t * 32) * 2 : 0
    // looks at the bunny's bush, later at one bush, at another one
    const flip = (t > 7 && t < 7.5) || (t > 4.2 && t < 7 && Math.sin(t * 1.2) < 0)
    const blink = pulse(t, 4.8, 5.3) + pulse(t, 5.5, 6)
    return [
      { x: 288 + shake, y: G + 24, r: t > 8 ? Math.sin(t * 7) * 6 : t > 7 ? Math.sin(t * 5) * 5 : 0, flip, art: FOX(t, mood) },
      { x: 402, y: G + 40, s: 0.8, art: [both(box(-7, -18, 14, 20, 6), '#fff3e4', '#e2cfb4', 1.5), both('M-20 -14Q-18 -33 0 -33Q18 -33 20 -14Q0 -9 -20 -14Z', '#f0616d', '#fff', 1.8), fill(`${oval(-8, -21, 3)}${oval(4, -27, 3)}`, '#fff')] },
      { x: 424, y: G + 46, s: 0.75, r: -12, art: [...(blink > 0.05 ? [{ ...fill(oval(0, -3, 34 * blink), 'glow') }] : []), ...SHELL] },
      { x: 444, y: G + 42, s: 0.56, art: [both(box(-7, -18, 14, 20, 6), '#fff3e4', '#e2cfb4', 1.5), both('M-20 -14Q-18 -33 0 -33Q18 -33 20 -14Q0 -9 -20 -14Z', '#ffb43d', '#fff', 1.8)] },
      ...[1, 2, 3].flatMap(i => shout(String(i), 288, 112, t, i * 0.55 - 0.45, '#fff', 30)),
      ...shout('Ось ти де!', 250, 104, t, 2.2, '#ffe08a', 30), ...shout('Ех…', 356, 110, t, 3.3, '#cfc6e6', 26), ...shout('Ідея!', 112, 120, t, 4.1, '#ffe08a', 28),
      ...shout('?', 270, 112, t, 7, '#fff', 38), ...shout('??', 310, 106, t, 7.5, '#fff', 38), ...shout('Хи-хи-хи!', 250, 104, t, 8.2, '#ffc3d2', 32), ...shout('Я тут!', 330, 84, t, 9.4, '#ffe08a', 36),
    ]
  },
}

/* ---------- The lessons ---------- */

const f = FOREST_OBSTACLES as Record<keyof typeof FOREST_OBSTACLES, Obstacle>
const a: Record<keyof typeof DAWN_OBSTACLES, Obstacle> = DAWN_OBSTACLES
const b: Record<keyof typeof MORNING_OBSTACLES, Obstacle> = MORNING_OBSTACLES
export const FOREST_DAY = {
  dawn: { room: ROOMS.dawn, finale: windFinale, obstacles: [a.dewdrop, a.tulips, a.mist, f.fern, a.web, f.log, a.dormouse, a.firstWind] },
  burrows: { room: ROOMS.morning, finale: seekFinale, lantern: true, obstacles: [f.bush, f.mushrooms, b.rope, f.mole, b.bells, b.burrows, b.daisy, b.ears] },
} satisfies Record<string, Run>
