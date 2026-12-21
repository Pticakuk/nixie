import type { Finale, FinaleFriend, Obstacle, Room, Run } from './run'
import type { Item, Pose, Shape, Track } from './stage'
import { ACORN, BEAVER, BUNNY, OWL, SQUIRREL, STUMP, THICKET, cheeks, eyes, mushroom, smile } from './forest'
import { JUMPER } from './forest-day'
import { NEEDLES } from './forest-dusk'
import { FROM, PEBBLES, TUFT, along, drop, mix, pine, pulse, ridge, round, shut, splash, zzz } from './forest-kit/draw'
import { bigLantern, sparkle } from './house'
import { lamp } from './meadow'
import { FOLLOW, SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/**
 * The end of the forest day (docs/worlds/forest.md): lesson 7 (dusk, the thicket, the bear) and lesson 8 (night, the lake,
 * the dragon of fireflies). From here on Тихон the snail travels along, and in every obstacle somebody helps somebody.
 */
const G = STAGE.ground
const INK = '#3b2a4f'
const END = WAIT + SLOT
const REST = FOLLOW + SLOT
const LEAF = '#459a60'
const BARK = '#a8714b'
const DARK = '#7a4f35'
const GOLD = '#ffd76b'
const BLUE = '#5dbbea'

/* ---------- Two of them ---------- */

export const snail = (track: Track, onFoot?: FinaleFriend['onFoot']): FinaleFriend => ({ who: 'snail', track, onFoot })
/** The shell alone, its middle at 0,0: somebody is hiding inside */
export const SHELL: Shape[] = [fill(oval(0, 0, 13.5), BLUE), line('M0 0q2.5 -3 4.5 0.5q1 5.5 -4.5 6q-7.5 -0.5 -7.5 -7.5q1 -8.5 9 -8.5q9.5 1 9.5 10.5', '#fff', 2.3)]
/** The head that looks out of the shell, the neck starts at 0,0 */
export const HEAD = (open = true): Shape[] => [
  line('M13 -8L12 -19M19 -8L20 -19', '#f0bd4a', 2.5), fill('M-4 4Q-2 -14 12 -14Q23 -13 21 -4Q18 4 8 5Z', '#ffd77d'),
  ...(open ? [fill(`${oval(12, -21, 4)}${oval(20.5, -21, 4)}`, '#fff'), fill(`${oval(13, -21, 2.1)}${oval(21.5, -21, 2.1)}`, INK)] : [line('M8 -20q3.5 -4 7 0M17 -20q3.5 -4 7 0', INK, 1.8)]),
  fill(oval(11, -5, 2.2), '#ff8fb1', 0.8), line('M14 -5q2 2.5 4 0', INK, 1.5),
]
export const BOARD: Shape[] = [line('M-23 -9.5q2 3 6 3H18q4 0 6 -3', '#b38cff', 3.5)]
export const NUTS = (turn: number): Shape[] => [-13, 14].flatMap(x => [fill(oval(x, -3, 4), BARK), line(`M${x - Math.cos(turn) * 2.5} ${-3 - Math.sin(turn) * 2.5}L${x + Math.cos(turn) * 2.5} ${-3 + Math.sin(turn) * 2.5}`, '#f0d09a', 1.5)])
/** Feelers touch feelers: our sign after a good trick */
const together = (x: number, y: number, t: number, from: number): Item[] => {
  const k = pulse(t, from, from + 0.6)
  return k ? [{ x, y: G + y, s: 0.6 + k * 0.4, o: k, art: [line('M0 -7V-15M8 -4L14 -10M-8 -4L-14 -10', GOLD, 3.5)] }] : []
}
const CONE: Shape[] = [both('M0 -10Q9 -5 7 5Q0 12 -7 5Q-9 -5 0 -10Z', '#b07a4c', DARK, 1.6), line('M-5 -3Q0 2 5 -3M-7 3Q0 7 7 3', DARK, 1.4)]

/* ---------- Lesson 7: the thicket at dusk ---------- */

const slope = (x: number) => (x <= 40 || x > 306 ? 0 : x < 116 ? -48 * ramp(x, 40, 116) : -48 * (1 - ((x - 116) / 190)))
const rideX = (t: number) => mix(124, 298, Math.min(1, Math.max(0, (t - 1.1) / 1.1)) ** 1.4)
const overRoot = (x: number) => (x > 196 && x < 252 ? -24 * Math.sin(((x - 196) / 56) * Math.PI) : 0)
const ROLL = (t: number) => {
  const k = ramp(t, 0.75, 1.95)
  return { x: mix(96, 290, k), y: -16 - (1 - Math.cos(k * Math.PI * 2)) * 30 }
}
const CLIFF = 150
const climbTo = (t: number) => mix(-14, -104, t < 1.35 ? ramp(t, 0.75, 1.35) * 0.55 : 0.55 + ramp(t, 1.5, 1.95) * 0.45)
const wallSnail = (t: number): Pose => {
  if (t < 0.6) return poseAt([[0, FOLLOW], [0.6, 112]], t)
  if (t < 0.75) return { ...poseAt([[0.6, 112], [0.75, CLIFF, -14, { r: -90 }]], t), moving: false }
  if (t < 1.95) return { x: CLIFF, y: climbTo(t), r: -90, s: 1, o: 1, face: 1, moving: false }
  return poseAt([[1.95, CLIFF, -104, { r: -90 }], [2.1, 176, -114], [2.3, 206, -114], [2.7, 296, 0, { hop: 10 }], [2.95, REST]], t)
}
const tower: Track = [[0, FOLLOW], [0.5, 128], [0.65, 160, -16, { r: -90 }], [1.6, 160, -124, { r: -90 }], [1.75, 180, -136], [2.05, 182, -136], [2.5, 290, 0, { hop: 20 }], [2.95, REST]]
const owlWay: Track = [[0, 176, -160], [0.2, 176, -160], [0.75, 112, -60], [1.3, 166, -166], [1.85, 256, -166], [2.35, 324, -60], [2.95, 420, -190]]
const carried: Track = [[0, WAIT], [0.55, 106], [0.75, 110], [1.3, 164, -106], [1.85, 254, -106], [2.35, 322, 0], [2.95, END]]
const held: Track = [[0, FOLLOW], [0.6, 66], [0.82, 78], [1.3, 138, -62, { r: -10 }], [1.85, 228, -62, { r: 8 }], [2.35, 284, 0], [2.95, REST]]
const FOOT: Shape[] = [fill(`${oval(0, 4, 27, 8)}${oval(-21, -5, 6, 3.4)}${oval(-8, -8, 6.5, 3.6)}${oval(7, -8, 6.5, 3.6)}${oval(20, -5, 6, 3.4)}`, '#33345f')]
/** The warm hill breathes: a hill does not breathe */
const belly = (t: number, w: number) => 40 + Math.sin(w * 1.1 + t * 2.2) * 4 + pulse(t, 1.35, 2) * 12

const THICKET_OBSTACLES = {
  /** The ant makes a thing out of a plank and four nuts; from now on the slow one has wheels */
  skateboard: {
    seconds: 2.95,
    hero: (t) => {
      if (t < 1.1) return { ...poseAt([[0, WAIT], [0.5, 136, 0], [0.95, 136], [1.1, 92, 0, { hop: 10, face: 1 }]], t), y: slope(poseAt([[0, WAIT], [0.5, 136], [0.95, 136], [1.1, 92]], t).x) - pulse(t, 0.95, 1.1) * 12, face: 1 }
      if (t < 2.2) return { x: rideX(t) - 34, y: Math.min(0, slope(rideX(t) - 34)) + overRoot(rideX(t) - 34), r: t < 2 ? 8 : 0, moving: false }
      return poseAt([[2.2, 272, 0], [2.75, END, 0, { hop: 40 }], [2.95, END]], t)
    },
    look: [[0, WAIT], [0.6, 90], [1.1, 110], [2.2, 290], [2.95, END]],
    still: [1, 2.75],
    friend: snail((t) => {
      if (t < 1.1) {
        const p = poseAt([[0, FOLLOW], [0.9, 98], [1.1, 124]], t)
        return { ...p, y: slope(p.x) - pulse(t, 0.92, 1.1) * 10 }
      }
      if (t < 2.2) return { x: rideX(t), y: slope(rideX(t)) + overRoot(rideX(t)), r: ramp(t, 1.1, 1.25) * (1 - ramp(t, 2, 2.2)) * 13 }
      return poseAt([[2.2, 298], [2.95, REST]], t)
    }, t => t < 1.08),
    back: t => [
      { y: G, art: [both(`M38 4${Array.from({ length: 15 }, (_, i) => 40 + i * 19).map(x => `L${x} ${slope(x)}`).join('')}V4Z`, '#6f8f78', '#577562', 3), line('M200 -18Q210 -40 224 -22Q236 -38 248 -8', '#7a5a78', 7), line('M72 -22l8 -4M150 -32l10 3M270 -4l9 2', '#577562', 3)] },
      ...(t > 0.45 && t < 1.08 ? [{ x: 124, y: G - 48, o: ramp(t, 0.45, 0.6), art: [...BOARD, ...(t > 0.65 ? NUTS(t * 12) : [])] }] : []),
      ...(t > 0.5 && t < 0.72 ? [0, 1].map(i => ({ x: mix(156, 111 + i * 27, ramp(t, 0.5, 0.7)), y: G - 51 - pulse(t, 0.5, 0.7) * 14, art: [fill(oval(0, 0, 4), BARK)] })) : []),
    ],
    front: (t, w) => [
      ...(t === 0 && Math.sin(w * 0.8) > 0.6 ? [{ x: FOLLOW + 26, y: G - 44, art: [{ text: 'ех…', size: 13, f: '#cfe0ff', stroke: INK, w: 3 }] }] : []),
      ...(t > 1.3 && t < 2.2 ? [{ x: rideX(t) - 58, y: G + slope(rideX(t)) - 18, o: 0.8, art: [line('M0 0H-22M4 -10H-14M2 10H-18', '#fff', 2.5)] }] : []),
      ...shout('Ж-жух!', 190, 84, t, 1.15, '#ffe08a', 32), ...shout('Швидше!', 290, 100, t, 1.75, '#bfe8ff', 28),
    ],
  },
  /** Who runs slides down; who creeps gets to the top, and still has time for a star */
  cliff: {
    seconds: 2.95,
    hero: (t) => {
      if (t < 0.95) return poseAt([[0, WAIT], [0.25, 112], [0.45, 130, -52, { hop: 8 }], [0.72, 122, 0, { face: 1 }], [0.95, 108, -18, { face: 1 }]], t)
      if (t < 1.95) return { x: CLIFF - 31, y: wallSnail(t).y + 6, r: -24, moving: false }
      return poseAt([[1.95, CLIFF - 31, -98, { r: -24 }], [2.2, 226, -112, { hop: 24 }], [2.62, 338, 0, { hop: 20 }], [2.95, END]], t)
    },
    still: [0.5, 2.6],
    friend: snail(wallSnail, t => t > 0.55 && t < 2.6),
    back: (t, w) => [
      { x: 0, y: G, art: [
        both('M150 5V-100Q151 -113 166 -113H246Q262 -112 264 -96Q268 -40 282 5Z', '#8d88b8', '#655f92', 3.5), fill('M156 2V-98Q157 -107 168 -107H180Q168 -60 172 2Z', '#a9a4d0'), line('M206 -84l14 -5M228 -44l12 -4M204 -22l10 -2', '#655f92', 3), fill(`${oval(190, -112, 26, 7)}${oval(236, -110, 20, 6)}`, '#6f9f80'),
      ] },
      // the star that is worth a stop
      { x: 96, y: 34, s: 0.8 + 0.25 * Math.sin(w * 2) + pulse(t, 1.2, 1.7) * 0.6, art: [fill('M0 -11L3 -3L11 0L3 3L0 11L-3 3L-11 0L-3 -3Z', '#fff6cf')] },
      // a silver track stays on the wall
      ...(t > 0.75 ? [{ y: G, art: [line(`M${CLIFF - 1} -2V${climbTo(Math.min(t, 1.95))}`, '#e6ecff', 4, 0.85)] }] : []),
    ],
    front: t => [...shout('З-з-зить!', 108, 96, t, 0.4, '#ffc3d2', 26), ...shout('Тримайся!', 96, 72, t, 1.22, '#d9f5b0', 24), ...shout('Ха!', 208, 46, t, 2.05, '#ffe08a', 36)],
  },
  /** Cones rain in the dark, and a shell is a good umbrella */
  coneRain: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.4, 92], [0.6, 96, 0, { s: 0.74 }], [2, 262, 0, { s: 0.74 }], [2.2, 286], [2.95, END]],
    still: [0.45, 2.15],
    friend: snail([[0, FOLLOW], [0.5, 80], [0.6, 88], [0.61, 92, 0, { o: 0 }], [2, 258, 0, { o: 0 }], [2.02, 258], [2.95, REST]]),
    back: (t, w) => [
      ...[104, 252].map((x, i) => ({ x, y: G, art: [both('M-12 5Q-8 -60 -10 -260H10Q8 -60 14 5Z', '#75577a', '#594062', 3), line(`M0 -${150 - i * 14}Q30 -${162 - i * 14} 62 -${150 - i * 14}`, '#75577a', 8)] })),
      { x: 180, y: 28 + Math.sin(w) * 2, art: [fill(`${oval(-70, 0, 60, 26)}${oval(0, -6, 70, 30)}${oval(72, 0, 58, 25)}`, '#4b6d66'), ...(t < 2.3 ? [fill(`${oval(-8, 8, 5)}${oval(8, 8, 5)}`, '#fff6cf'), Math.sin(w * 1.4) > 0.7 ? line('M-12 8h8M4 8h8', INK, 2) : fill(`${oval(-7, 9, 2.4)}${oval(9, 9, 2.4)}`, INK)] : [])] },
    ],
    front: (t) => {
      const x = poseAt([[0.6, 92], [2, 258]], t).x
      const under = t > 0.6 && t < 2.02
      return [
        ...Array.from({ length: 11 }, (_, i): Item => {
          const at = 0.35 + i * 0.145
          const go = t - at
          const aim = poseAt([[0.6, 92], [2, 258]], at + 0.35).x + ((i * 7) % 5 - 2) * 5
          const hit = go - 0.35
          return { x: hit < 0 ? aim : aim + (i % 2 ? 1 : -1) * hit * 120, y: hit < 0 ? 36 + (go / 0.35) ** 2 * 108 : 144 - hit * 160 + hit * hit * 480, r: go * 400, s: 0.9, o: go < 0 || hit > 0.55 ? 0 : 1, art: CONE }
        }),
        ...(under
          ? [{ x, y: G, art: [line('M-26 -9Q-38 -34 -22 -50', '#ffd77d', 10)] }, { x: x - 24, y: G, art: [...BOARD, ...NUTS(t * 20)] }, { x: x + 10, y: G, art: [...BOARD, ...NUTS(t * 20)] }, { x: x - 1, y: G - 52, s: 1.75, r: Math.sin(t * 40) * 3, art: SHELL }, { x: x + 18, y: G - 52, s: 1.05, art: HEAD() }]
          : []),
        // the last one lies down softly, like a hat
        ...(t > 2 ? [{ x: poseAt([[2.02, 258], [2.95, REST]], t).x - 4, y: mix(60, G - 42, ramp(t, 2, 2.35)), r: Math.sin(t * 5) * 8, o: 1 - ramp(t, 2.8, 2.95), art: CONE }] : []),
        ...shout('Тук!', 110, 110, t, 0.7, '#ffe08a', 24), ...shout('Тук-тук!', 176, 96, t, 1.1, '#bfe8ff', 28), ...shout('Тук!', 236, 106, t, 1.6, '#ffc3d2', 24),
      ]
    },
  },
  /** One little lantern behind a blue shell lights up a whole cave */
  shellLamp: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.5, 118], [0.75, 134], [0.9, 128, 0, { face: -1 }], [1.15, 134, 0, { face: 1 }], [2.3, 292], [2.95, END]],
    friend: snail([[0, FOLLOW], [0.6, 88], [1.15, 94], [2.3, 248], [2.95, REST]]),
    lantern: t => t < 0.85 || t > 2.4,
    back: (t, w) => {
      const on = ramp(t, 0.9, 1.3) * (1 - ramp(t, 2.25, 2.55))
      const at = poseAt([[0, 94], [1.15, 94], [2.3, 248]], t).x - 4
      return [
        { y: G, art: [both('M56 5Q60 -96 118 -134Q200 -168 282 -130Q332 -92 334 5Z', '#6d6798', '#524c7c', 3.5), fill(`${oval(130, -132, 26, 8)}${oval(236, -146, 34, 9)}`, '#5f8a78'), fill('M82 4V-58Q94 -116 196 -118Q298 -114 308 -58V4Z', '#221d45')] },
        ...(on
          ? [
              { y: G, o: on, art: [fill('M82 4V-58Q94 -116 196 -118Q298 -114 308 -58V4Z', '#2f5f9a')] },
              { x: at, y: G - 40, o: on * 0.5, art: [fill(oval(0, 0, Math.min(62, at - 58), 50), '#5dbbea'), fill(oval(0, 4, Math.min(34, at - 64), 28), '#a9e4ff')] },
              // the curl of the shell walks over the walls
              { x: 196, y: G - 62, o: on * 0.75, r: t * 24, art: [line('M0 0q12 -13 21 2q4 25 -21 28q-34 -3 -35 -35q5 -40 42 -40q44 5 44 49', '#bfeaff', 5)] },
              { x: 140 + Math.sin(t * 3) * 6, y: G - 62, s: 0.62, o: on * 0.55, art: BUNNY.slice(0, 4).map(s => ({ ...s, f: '#14264f' })) },
              // their shadows hold hands
              { x: 244, y: G - 22, s: 0.9, o: on * 0.6, art: [fill(`${oval(-30, -14, 13)}${oval(-13, -10, 7)}${oval(12, -11, 8)}${oval(27, -22, 11)}${oval(-30, -2, 18, 4)}`, '#14264f'), line(`M-8 -10Q2 ${-18 + Math.sin(t * 12) * 3} 10 -10M24 -32l-3 -10M32 -31l3 -10M-12 -16l-1 -10M-7 -15l3 -9M8 -4v6M16 -4v6M24 -10v12`, '#14264f', 3)] },
            ]
          : []),
        // drops fall in the cave
        ...[0, 1].map((i) => {
          const k = (w * 0.35 + i * 0.5) % 1
          return { x: 170 + i * 74, y: G - 106 + k * k * 104, o: k < 0.95 ? 0.8 : 0, art: [drop(0, 0, 2.4, '#8fc9f2')] }
        }),
      ]
    },
    front: (t) => {
      const on = ramp(t, 0.85, 1) * (1 - ramp(t, 2.3, 2.42))
      const at = poseAt([[0, 94], [1.15, 94], [2.3, 248]], t).x
      return [
        ...(on ? [{ x: at - 30, y: G - 32, s: 0.62, o: on, art: [fill(oval(0, 14, 34), 'glow'), ...lamp(GOLD)] }, { x: at - 4, y: G - 22, o: on * 0.5, art: [fill(oval(0, 0, 13), '#d9f5ff')] }] : []),
        ...shout('Ого-о-о!', 196, 60, t, 1.25, '#bfeaff', 34),
      ]
    },
  },
  /** He hides, the ant rolls him through the thorns like a ball. «Again!» */
  thornTunnel: {
    seconds: 2.95,
    hero: (t) => {
      if (t < 0.75) return poseAt([[0, WAIT], [0.2, 46], [0.45, 14, 0, { hop: 14 }], [0.55, 18, 0, { face: 1 }], [0.75, 64]], t)
      if (t < 2.2) return { x: ROLL(t - 0.2).x - 10, y: ROLL(t - 0.2).y + 16 }
      return poseAt([[2.2, 280, ROLL(2).y + 16], [2.95, END, 0, { hop: 12, hops: 2 }]], t)
    },
    look: [[0, WAIT], [0.6, 60], [0.9, 100], [1.95, 290], [2.95, END]],
    friend: snail([[0, FOLLOW], [0.35, 34], [0.4, 40, 0, { o: 0 }], [2.45, 298, 0, { o: 0 }], [2.5, 298, 0, { hop: 3 }], [2.95, REST]]),
    back: (t, w) => [
      { y: G, art: [
        fill(`${oval(128, -40, 50, 50)}`, '#4d6a70'), fill(oval(196, -62, 72, 66), '#4d6a70'), fill(oval(264, -40, 46, 48), '#4d6a70'), fill(box(80, -40, 230, 43, 14), '#4d6a70'),
        line(`M92 2${Array.from({ length: 13 }, (_, i) => 0.75 + i * 0.1).map(k => `L${ROLL(k).x} ${ROLL(k).y}`).join('')}L306 -8`, '#282048', 42),
        line('M86 -20Q110 -70 150 -84M118 -2Q96 -50 120 -78M160 -86Q200 -140 244 -92M180 -118Q230 -96 262 -82M250 -88Q300 -70 304 -14M276 -70Q296 -40 290 -78', '#7a5a78', 5),
        line('M98 -48l-9 -5M126 -72l-4 -10M178 -106l-8 -8M206 -118l0 -11M238 -100l7 -9M276 -80l8 -6M298 -44l10 -3', '#a084a0', 3),
      ] },
      ...[132, 214, 278].map((x, i) => ({ x, y: G - [86, 112, 84][i]! + Math.sin(w * 1.3 + i) * 2, art: [fill(`${oval(-3, 0, 3.4)}${oval(4, 1, 3.4)}${oval(0, -5, 3.4)}`, '#e8638f')] })),
    ],
    front: (t) => {
      const p = t < 0.75 ? { x: poseAt([[0.4, 40], [0.55, 44], [0.75, 96]], t).x, y: -14 } : t < 1.95 ? ROLL(t) : poseAt([[1.95, 290, -16], [2.45, 296, -14, { hop: 46 }]], t)
      return [
        ...(t > 0.38 && t < 2.5 ? [{ x: p.x, y: G + (p.y ?? 0), r: (p.x - 40) * 4.2, s: 1.08, art: SHELL }] : []),
        // dizzy: every eye goes its own way
        ...(t > 2.5 ? [{ x: poseAt([[2.5, 298], [2.95, REST]], t).x, y: G - 32, o: 1 - ramp(t, 2.82, 2.95), art: [fill(`${oval(13.5, 0, 4.4)}${oval(22, 0, 4.4)}`, '#fff'), fill(`${oval(13.5 + Math.cos(t * 16) * 2, Math.sin(t * 16) * 2, 2)}${oval(22 - Math.cos(t * 16) * 2, Math.sin(t * 16) * 2, 2)}`, INK)] }] : []),
        ...shout('Котимо!', 70, 112, t, 0.5, '#fff', 26), ...shout('Поп!', 286, 96, t, 1.95, '#ffe08a', 34), ...shout('Ще!', 318, 128, t, 2.14, '#bfe8ff', 30),
      ]
    },
  },
  /** One runs up inside, one creeps up outside, and nobody is first */
  twoInHollow: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.45, 186], [0.55, 196, 0, { o: 0 }], [1.6, 226, -122, { o: 0 }], [1.68, 226, -134], [2.05, 226, -136], [2.5, 336, 0, { hop: 24 }], [2.95, END]],
    look: [[0, WAIT], [0.6, 150], [1.7, 180], [2.95, END]],
    still: [1.65, 2.5],
    friend: snail(tower, t => t > 0.45 && t < 2.45),
    back: (t, w) => {
      const lit = [0.65, 0.95, 1.25].map(at => t > at && t < at + 0.34)
      return [
        { x: 204, y: G, art: [
          line('M-34 -130Q-70 -160 -96 -158M34 -134Q66 -170 92 -166', '#75577a', 11), fill(`${oval(-98, -164, 40, 24)}${oval(94, -172, 42, 25)}${oval(0, -206, 66, 30)}`, '#4b6d66'), line('M0 -136V-190', '#75577a', 24),
          both('M-64 5Q-45 -18 -44 -132H44Q42 -18 62 5Z', '#86617f', '#594062', 4), both(oval(0, -134, 46, 8), '#c79a8c', '#594062', 3), line('M-30 -104v24M28 -60v26M-26 -44v18', '#594062', 3),
          both('M-32 3V-30Q-32 -54 -10 -54Q12 -54 12 -30V3Z', '#352444', '#594062', 3.5),
          ...[[20, -62], [-14, -84], [16, -108]].flatMap(([x, y], i) => [both(oval(x!, y!, 11), lit[i] || (!t && i === 2) ? '#ffe9a8' : '#352444', '#594062', 3), ...(lit[i] ? [fill(`${oval(x! - 1, y! + 2, 6)}`, '#7a4030'), line(`M${x! - 3} ${y! - 4}l-2 -5M${x! + 2} ${y! - 4}l3 -5`, '#7a4030', 1.8)] : [])]),
        ] },
        ...(t ? [] : [{ x: 220, y: G - 108, o: 0.4 + 0.2 * Math.sin(w * 2), art: [fill(oval(0, 0, 24), 'glow')] }]),
      ]
    },
    front: t => [
      ...shout('Туп-туп-туп!', 262, 110, t, 0.65, '#ffe08a', 24), ...shout('Чвяк-чвяк…', 116, 84, t, 0.9, '#d9f5b0', 22), ...shout('Ку-ку!', 204, 30, t, 1.72, '#fff', 34), ...together(206, -186, t, 1.72),
    ],
  },
  /** The owl takes the ant, the ant takes the snail: a train in the sky */
  owlTrain: {
    seconds: 2.95,
    hero: carried,
    still: [0.7, 2.4],
    friend: snail(held),
    back: (t) => {
      const p = poseAt(owlWay, t)
      return [
        { x: 196, y: G - 154, art: [line('M120 -14Q40 10 -40 4', '#75577a', 9), fill(`${oval(96, -20, 40, 20)}${oval(-50, 3, 15, 9)}${oval(-36, -7, 12, 8)}${oval(-34, 13, 11, 7)}${oval(14, 11, 12, 7)}${oval(44, -5, 12, 7)}`, '#4b6d66')] },
        { x: 178, y: G, art: THICKET }, { x: 250, y: G, s: 0.85, flip: true, art: THICKET },
        { x: p.x, y: G + p.y, art: OWL(t > 0.2 ? Math.sin(t * 16) * 16 : -12) },
      ]
    },
    front: (t, w) => {
      const s = poseAt(held, t)
      const h = poseAt(carried, t)
      return [
        ...(t > 0.78 && t < 2.35 ? [{ y: G, art: [line(`M${h.x - 4} ${h.y - 10}L${s.x + 12} ${s.y - 10}`, '#c9592f', 3.4)] }] : []),
        // first with eyes shut
        ...(t > 0.85 && t < 1.45 ? [{ x: s.x, y: G + s.y, r: s.r, art: [fill(`${oval(13.5, -32, 4.6)}${oval(22, -32, 4.6)}`, '#ffd77d'), line('M10 -32q3.5 3 7 0M18.5 -32q3.5 3 7 0', INK, 1.8)] }] : []),
        ...(t ? [] : [{ x: 176, y: G - 196, o: Math.sin(w) > 0.3 ? 0 : 1, art: [fill(oval(9, 0, 9.5), '#b58c66'), line('M4 0q5 4 10 0', INK, 2)] }]),
        ...shout('Угу!', 190, 46, t, 0.05, '#ffe08a', 30), ...shout('Летимо!', 316, 84, t, 1.4, '#bfe8ff', 28),
      ]
    },
  },
  /** The hint: such big feet, and such a warm hill */
  bigSteps: {
    seconds: 2.95,
    hero: (t) => {
      const p = poseAt([[0, WAIT], [0.4, 104, 4, { hop: 18 }], [0.8, 172, 4, { hop: 20 }], [1.2, 260, -40, { hop: 22 }], [2.05, 264, -40], [2.5, 336, 0, { hop: 10 }], [2.95, END]], t)
      return t > 1.2 && t < 2.05 ? { ...p, y: -belly(t, 3), moving: false } : p
    },
    still: [1.2, 2.4],
    friend: snail((t) => {
      const p = poseAt([[0, FOLLOW], [0.5, 66, 10], [0.95, 140, 10], [1.35, 218, -32, { hop: 14 }], [2.15, 222, -32], [2.6, 292, 0, { hop: 8 }], [2.95, REST]], t)
      return t > 1.35 && t < 2.15 ? { ...p, y: -belly(t, 3) + 5, moving: false } : p
    }),
    back: (t, w) => {
      const h = belly(t, t ? 3 : w)
      return [
        ...[104, 172].map((x, i) => ({ x, y: G + 7, r: i ? 3 : -3, art: [...FOOT, fill(`${oval(-8 + i * 12, 3, 1.8)}${oval(10 - i * 14, 5, 1.4)}`, '#fff6cf')] })),
        { x: 242, y: G, art: [both(`M-62 5Q-58 ${-h} 0 ${-h}Q58 ${-h} 62 5Z`, '#a5714f', '#7d5339', 3.5), line(`M-30 ${-h * 0.62}l6 8M-6 ${-h * 0.8}l5 8M20 ${-h * 0.66}l5 8M-40 -14l6 7M36 -18l5 8`, '#7d5339', 3), fill(`${oval(-34, -h * 0.5, 9, 4)}${oval(28, -h * 0.76, 8, 4)}`, '#e08a4c')] },
        // warm breath
        ...[0, 1].map((i) => {
          const k = (w * 0.22 + t * 0.4 + i * 0.5) % 1
          return { x: 300 + k * 24, y: G - 12 - k * 20, s: 0.6 + k, o: Math.sin(k * Math.PI) * 0.5, art: [fill(oval(0, 0, 8, 5), '#fff')] }
        }),
      ]
    },
    front: t => [...shout('Пагорб дихає!', 250, 76, t, 1.35, '#e2d6ff', 30), ...shout('Тс-с!', 244, 108, t, 2.05, '#fff', 26)],
  },
} satisfies Record<string, Obstacle>

/* ---------- Finale 7: the bear cannot sleep ---------- */

const HANG = { x: 168, y: -118 }
const toyWay: Track = [[0, HANG.x, HANG.y], [6, HANG.x, HANG.y], [6.6, 304, -74, { hop: 30, r: 340 }], [7.2, 310, -66, { r: 340 }], [7.9, 408, -34, { r: 340 }], [11, 408, -34, { r: 340 }]]
const PYJAMA = '#8f9ff0'
/** Sits and cannot sleep (`joy` — the toy is back) */
export const BEAR_UP = (t: number, joy: boolean): Shape[] => [
  fill(`${oval(-34, -6, 22, 11)}${oval(34, -6, 22, 11)}`, '#a06a45'), both('M-44 -8Q-52 -84 0 -86Q52 -84 44 -8Q0 4 -44 -8Z', PYJAMA, '#6f7fd0', 2.5), fill(`${oval(-22, -50, 3.4)}${oval(18, -62, 3.4)}${oval(0, -32, 3.4)}${oval(26, -28, 3.4)}${oval(-30, -22, 3.4)}`, '#fff6cf'),
  fill(`${oval(-28, -122, 12)}${oval(28, -122, 12)}`, '#a06a45'), fill(`${oval(-28, -122, 6)}${oval(28, -122, 6)}`, '#e9c9a0'), fill(oval(0, -98, 38, 32), '#b97b4b'), fill(oval(0, -86, 17, 13), '#e9c9a0'), fill(oval(0, -93, 6, 4.4), INK), cheeks(-88, 27),
  joy ? shut(-104, 15) : eyes(-104, 15, 0, 3.4), line(joy ? 'M-6 -81q6 6 12 0' : 'M-6 -77q6 -6 12 0', INK, 2.6),
  ...(joy ? [line('M-40 -62Q-52 -84 -38 -92M40 -62Q52 -78 30 -84', '#a06a45', 14)] : t > 0.9 && t < 2.2 ? [line(`M40 -60Q10 -60 -14 ${-52 + Math.sin(t * 8) * 3}M-40 -62Q-70 -90 ${-78 + Math.sin(t * 8) * 3} -122`, '#a06a45', 14)] : [line('M-40 -62Q-48 -40 -24 -34M40 -62Q48 -40 24 -34', '#a06a45', 14)]),
]
/** Lies on his back, the middle of the belly at 0; the belly goes up and down */
const BEAR_DOWN = (h: number): Shape[] => [
  fill(`${oval(-78, -14, 14, 18)}${oval(-66, -10, 14, 16)}`, '#a06a45'), fill(`${oval(-80, -16, 7, 9)}`, '#e9c9a0'),
  fill(`${oval(62, -54, 11)}${oval(104, -50, 11)}`, '#a06a45'), fill(oval(82, -30, 34, 29), '#b97b4b'),
  both(`M-68 4Q-70 ${-h} 0 ${-h}Q66 ${-h} 64 4Z`, PYJAMA, '#6f7fd0', 2.5), fill(`${oval(-36, -h * 0.45, 3.4)}${oval(-8, -h * 0.66, 3.4)}${oval(22, -h * 0.4, 3.4)}${oval(-14, -14, 3.4)}`, '#fff6cf'),
  fill(oval(86, -24, 15, 11), '#e9c9a0'), fill(oval(86, -31, 5.5, 4), INK), line('M66 -36q5 5 10 0M94 -36q5 5 10 0', INK, 3), fill(oval(86, -19, 3 + (h - 56) * 0.2, 3 + (h - 56) * 0.25), INK), fill(`${oval(62, -26, 4.5, 3)}${oval(108, -26, 4.5, 3)}`, '#ff8fb1', 0.7),
]
const snore = (t: number) => 60 + Math.sin((t - 7.8) * 2.7) * 9 * ramp(t, 7.8, 8.6)
const BED = 326
const climber = (t: number): Pose => {
  if (t < 7) return poseAt([[0, FOLLOW], [1.6, 70], [2.6, 70], [2.95, 84, -14, { r: -90 }], [5, 84, -126, { r: -90 }], [5.2, 100, -138], [5.7, 142, -136], [6, 148, -136], [6.1, 144, -136, { face: 1 }], [7, 144, -136, { face: 1 }]], t)
  if (t < 8) return poseAt([[7, 144, -136], [8, BED + 8, -60, { hop: 40 }]], t)
  return { x: BED + 8, y: -snore(t) + 1 - Math.max(0, Math.sin((t - 8) * 2.7)) * 9, r: Math.sin(t * 2.7) * 4, s: 1, o: 1, face: 1, moving: false }
}
const bearFinale: Finale = {
  night: t => 0.1 + 0.2 * ramp(t, 7, 9),
  hero: (t) => {
    if (t < 8) return poseAt([[0, WAIT], [1.6, 168], [2.1, 168, 0, { hop: 52, face: 1 }], [2.3, 168, 0, { face: 1 }], [2.8, 168, 0, { hop: 60, face: 1 }], [3.5, 196, 0, { face: -1 }], [5.9, 196, 0, { face: -1 }], [6.3, 196, 0, { hop: 22, face: 1 }], [7.2, 222], [8, BED - 40, -56, { hop: 34 }]], t)
    return { x: BED - 40, y: -snore(t) + 4 - Math.max(0, Math.sin((t - 8) * 2.7 + 0.5)) * 12, r: Math.sin(t * 2.7) * -5, moving: false }
  },
  still: [8, 11],
  friend: snail(climber, t => t > 2.6),
  back: (t) => {
    const down = ramp(t, 7.2, 7.8)
    const toy = poseAt(toyWay, t)
    return [
      // just behind the next pines
      { x: 452, y: 96 + Math.sin(t * 1.6) * 3, s: 1.5, r: Math.sin(t * 1.6) * 5, art: [fill(oval(0, 14, 50), 'glow'), ...lamp('#7ed07f')] },
      { x: 462, y: G, s: 1.1, art: pine('#4b5f7e', '#5f7594', '#4a3f66') },
      { x: 104, y: G, art: [both('M-20 6Q-13 -60 -16 -300H16Q13 -60 22 6Z', '#86617f', '#594062', 3.5), line('M-4 -60v-30M5 -190v-26', '#594062', 3), line('M12 -138Q52 -144 88 -132', '#86617f', 9), fill(`${oval(102, -131, 15, 9)}${oval(90, -142, 12, 8)}${oval(88, -122, 11, 7)}${oval(34, -147, 11, 7)}${oval(60, -131, 11, 7)}`, '#4b6d66')] },
      ...(t > 2.95 ? [{ y: G, art: [line(`M84 -2V${climber(Math.min(t, 5)).y}`, '#e6ecff', 4, 0.8)] }] : []),
      ...(down < 1 ? [{ x: 350, y: G, r: t < 1 ? Math.sin(t * 6) * 4 : t > 3 && t < 5.7 ? Math.sin(t * 9) * 1.2 : 0, o: 1 - down, art: BEAR_UP(t, t > 6.5) }] : []),
      ...(down ? [{ x: BED, y: G, o: down, art: BEAR_DOWN(snore(t)) }] : []),
      { x: toy.x, y: G + (toy.y ?? 0), r: toy.r + (t < 6 ? Math.sin(t * 3) * 4 + pulse(t, 5.7, 6) * 24 : 0), s: 0.6, art: BUNNY },
      ...(t > 7.8 ? [{ x: BED + 82, y: G, art: [line('M-52 -44Q-22 -66 8 -38', '#a06a45', 13)] }] : []),
    ]
  },
  front: (t) => {
    const cover = ramp(t, 9, 9.7)
    return [
      ...(t > 0.6 && t < 6 ? [{ x: 334, y: G - 94 + ((t * 24) % 22), o: 0.95, art: [drop(0, 0, 3.4, '#8fd1f2')] }] : []),
      // a leaf for a blanket
      ...(cover ? [{ x: BED - 4, y: G - mix(120, snore(t) * 0.42, cover), o: cover, r: -4, art: [both('M-66 10Q-30 -24 12 -20Q50 -18 66 8Q30 22 -8 20Q-44 22 -66 10Z', '#5fa06c', '#3f7a52', 2.5), line('M-60 9Q0 2 60 7M-28 4l-8 -12M0 3l-4 -16M26 3l4 -13', '#3f7a52', 2)] }] : []),
      ...(t > 3.4 && t < 5.7 ? [{ x: 206, y: G - 58, o: 0.5 + 0.5 * Math.sin(t * 9), art: [line('M0 -5V-13M7 -2l6 -6M-7 -2l-6 -6', GOLD, 3)] }] : []),
      ...shout('Хнюп…', 350, 60, t, 0.5, '#8fd1f2', 26), ...shout('Високо!', 190, 92, t, 2.5, '#ffc3d2', 26), ...shout('Чвяк… чвяк…', 78, 60, t, 3.6, '#d9f5b0', 24), ...shout('Дійшов!', 166, 34, t, 5.1, '#ffe08a', 34), ...shout('Мій зайчик!', 344, 50, t, 6.6, '#ffc3d2', 34), ...shout('На добраніч…', 240, 66, t, 9.9, '#e2d6ff', 28),
      ...(t > 8 ? zzz(BED + 112, G - 62, t * 1.5).map(z => ({ ...z, s: z.s! * 1.7 })) : []),
    ]
  },
}

/* ---------- Lesson 8: the lake at night ---------- */

const fly = (x: number, y: number, size = 3, o = 1): Item => ({ x, y, o, art: [fill(oval(0, 0, size * 4), 'glow'), fill(oval(0, 0, size), '#fff6cf')] })
/** Night water with the light of the moon on it */
const LAKE = (from: number, to: number, w: number): Item => ({ art: [
  fill(`M${from} ${G + 10}${Array.from({ length: 5 }, () => `q${(to - from) / 20} ${-4 + Math.sin(w * 2) * 2} ${(to - from) / 10} 0t${(to - from) / 10} 0`).join('')}V900H${from}Z`, '#2b4f93'),
  line(Array.from({ length: 6 }, (_, i) => `M${from + 14 + ((i * 47 + w * 8) % (to - from - 46))} ${G + 18 + (i % 3) * 10}h${12 + (i % 3) * 6}`).join(''), '#b9d4ff', 2.6, 0.8),
] })

const MUSH = [{ x: 112, h: 40, c: '#6fd8c4' }, { x: 176, h: 76, c: '#c79bff' }]
const MUSH_HIT = [[0.45, 0.82], [0.95, 1.32]]
const bounceShell: Track = [[0.4, 46, -14], [0.82, 108, -56, { hop: 30 }], [0.9, 112, -50], [1.32, 164, -92, { hop: 30 }], [1.42, 164, -86], [1.6, 164, -90], [2.3, 296, -14, { hop: 70 }]]

/** The bough over the water: an arch from bank to bank */
const bough = (k: number) => ({ x: (1 - k) ** 2 * 76 + 2 * k * (1 - k) * 200 + k * k * 324, y: -2 * k * (1 - k) * 230 })
const boughTilt = (k: number) => (Math.atan2(-230 * 2 * (1 - 2 * k), 2 * (1 - k) * 124 + 2 * k * 124) * 180) / Math.PI
const under = (t: number) => mix(0.06, 0.94, ramp(t, 0.5, 2.35))
const boughSnail = (t: number): Pose => {
  if (t < 0.5) return poseAt([[0, FOLLOW], [0.38, 72], [0.5, bough(0.06).x + 6, bough(0.06).y + 6, { r: -60 }]], t)
  if (t < 2.35) {
    const k = under(t)
    const a = ((boughTilt(k) + 90) * Math.PI) / 180
    const turn = ramp(t, 0.5, 0.75) * (1 - ramp(t, 2.1, 2.35))
    return { x: bough(k).x + Math.cos(a) * 7, y: bough(k).y + Math.sin(a) * 7, r: turn > 0.5 ? 180 + boughTilt(k) : boughTilt(k), s: 1, o: 1, face: turn > 0.5 ? -1 : 1, moving: false }
  }
  return poseAt([[2.35, 310, -20, { r: 40 }], [2.6, 298, 0], [2.95, REST]], t)
}
const boughHero = (t: number): Pose => {
  if (t < 0.95) return poseAt([[0, WAIT], [0.45, 84], [0.72, 88], [0.95, bough(under(0.95)).x, bough(under(0.95)).y + 34, { hop: 20, r: 170 }]], t)
  if (t < 1.95) return { x: bough(under(t)).x, y: bough(under(t)).y + 34 + Math.sin(t * 9) * 2, r: 180 + Math.sin(t * 6) * 6, s: 1, o: 1, face: -1, moving: false }
  return poseAt([[1.95, bough(under(1.95)).x, bough(under(1.95)).y + 34, { r: -180 }], [2.4, 332, 0, { hop: 24 }], [2.95, END]], t)
}
const BAT = (open: boolean, sway: number): Shape[] => [line('M-3 0V5M3 0V5', INK, 2), both(`M0 4Q-13 8 -11 30Q-5 38 0 34Q5 38 11 30Q13 8 0 4Z`, '#6a5a96', '#4d3f78', 2), line(`M0 8Q${-3 + sway} 20 0 33`, '#4d3f78', 1.8), both(oval(0, 39, 8, 7), '#8574b5', '#4d3f78', 1.6), fill('M-7 43L-9 52L-2 46ZM7 43L9 52L2 46Z', '#8574b5'), open ? fill(`${oval(-3, 38, 2.6)}`, '#fff') : line('M-5 38q2 -2 4 0', INK, 1.5), ...(open ? [fill(oval(-3, 38, 1.3), INK)] : []), line('M1 38q2 -2 4 0', INK, 1.5)]

const boat: Track = [[0, 128], [0.75, 128], [2.2, 286], [2.95, 292]]
const boatY = (t: number) => Math.sin(t * 4) * 1.5
const MOTH = (t: number): Shape[] => {
  const beat = 0.45 + Math.abs(Math.sin(t * 11)) * 0.6
  return [
    both(`M-4 -8Q-40 ${-70 * beat} -62 ${-44 * beat}Q-66 ${-14 * beat} -8 -2ZM8 -8Q24 ${-82 * beat} 56 ${-58 * beat}Q60 ${-20 * beat} 12 -2Z`, '#c9b6ff', '#9a84dc', 2.5), fill(`${oval(-40, -38 * beat, 8, 7 * beat)}${oval(38, -48 * beat, 8, 7 * beat)}`, '#fff0b5'),
    ...[-26, -13, 0, 13].map((x, i) => both(oval(x, 0, 10, 9), i % 2 ? '#a8dc6a' : '#8fd16a', LEAF, 1.8)), line('M26 -12L22 -26M32 -12L38 -25', LEAF, 2.6), fill(`${oval(21, -28, 3.4)}${oval(39, -27, 3.4)}`, '#ff8fb1'), both(oval(29, -2, 14), '#a8dc6a', LEAF, 2), eyes(-4, 5, 31, 2.4), cheeks(2, 9, 31), smile(3, 32),
    // and she is still chewing a leaf
    { ...fill(`M36 4Q46 ${-2 + Math.sin(t * 24) * 2} 50 6Q42 12 36 4Z`, '#5cb978') },
  ]
}
const mothWay: Track = [[0, 118, -46], [0.75, 118, -46], [1, 116, -26], [2.2, 300, -30, { hop: 66 }], [2.95, 400, -170]]

const BAR = 140
/** +1 — the right end of the plank is down */
const tilt = (t: number) => 1 - 2 * ramp(t, 0.78, 0.86) + 2 * ramp(t, 1.62, 1.7)
const bar = (t: number, side: 1 | -1) => -20 + side * tilt(t) * 18
const hopOn: Track = [[0, FOLLOW], [0.35, 40, -10, { hop: 10 }], [0.78, 92, -2, { hop: 92 }]]

const brave: Track = [[0, WAIT], [0.4, 82], [0.75, 88], [1, 90, 0, { hop: 6 }], [1.5, 96], [2.4, 300], [2.95, END]]
const ONLOOKERS = [{ x: 150, y: 0, s: 0.95 }, { x: 178, y: -4, s: 0.75 }, { x: 206, y: 2, s: 1 }, { x: 236, y: -3, s: 0.8 }, { x: 264, y: 1, s: 0.92 }, { x: 292, y: -2, s: 0.7 }]
const ROPE = (x: number) => -176 + (x - 122) * 0.24
const zipX = (t: number) => poseAt([[0, 128], [0.95, 128], [1.95, 300], [2.95, 304]], t).x

/** The lights of the path, then the same lights as an arrow that points up */
const TRACK = Array.from({ length: 11 }, (_, i) => ({ x: 64 + i * 24, y: -10 - Math.sin(i * 0.9) * 8 - i * 2.4, at: i ? 0.1 + i * 0.13 : -1 }))
const ARROW = [[0, 44], [0, 30], [0, 16], [0, 2], [0, -12], [0, -26], [0, -40], [-12, -28], [12, -28], [-23, -16], [23, -16]]

const LAKE_OBSTACLES = {
  /** The mushrooms of the second lesson shine at night, and somebody bounces behind like a ball */
  glowMushrooms: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.45, 112, -42, { hop: 22 }], [0.58, 112, -34], [0.95, 182, -78, { hop: 34 }], [1.08, 188, -68], [1.6, 190, -78], [2.3, 330, 0, { hop: 84 }], [2.95, END]],
    look: [[0, WAIT], [1, 140], [1.6, 176], [2.95, END]],
    still: [0.35, 2.3],
    friend: snail([[0, FOLLOW], [0.36, 40], [0.4, 46, 0, { o: 0 }], [2.3, 296, 0, { o: 0 }], [2.36, 296], [2.95, REST]]),
    back: (t, w) => [
      { x: 258, y: G, art: [...[oval(-22, -32, 26, 34), oval(22, -32, 26, 34), oval(0, -58, 30, 34), box(-40, -30, 80, 32, 8)].map(d => fill(d, '#2f6a60')), line('M-20 -46q6 -8 12 0M8 -70q6 -8 12 0M14 -28q6 -8 12 0', '#25564e', 2.5)] },
      ...MUSH.map((m, i) => {
        const hits = MUSH_HIT[i]!
        const ring = hits.reduce((sum, at) => sum + (t > at ? Math.exp((at - t) * 1.1) : 0), 0)
        const c = ring > 0.2 ? [m.c, '#ffb36b', '#ff8fc0', '#8fd9ff'][Math.floor(t * 5 + i) % 4]! : m.c
        return { x: m.x, y: G, art: [{ ...fill(oval(0, -m.h + 8, 34 + Math.sin(w * 1.6 + i) * 3 + Math.min(1, ring) * 26), c), o: 0.28 }, ...mushroom(m.h, c, hits.some(at => t > at && t < at + 0.16) ? 8 : 0)] }
      }),
    ],
    front: (t) => {
      const p = poseAt(bounceShell, t)
      return [
        ...(t > 0.38 && t < 2.34 ? [{ x: p.x, y: G + p.y, r: t > 1.42 && t < 1.6 ? 0 : (t - 0.4) * 420, s: 1.05, art: SHELL }] : []),
        ...shout('Дін!', 112, 112, t, 0.45, '#b8f5e8', 26), ...shout('Дон!', 190, 70, t, 0.95, '#e2d0ff', 30), ...shout('Бум!', 108, 92, t, 1.34, '#ffe08a', 30), ...together(176, -126, t, 1.36),
      ]
    },
  },
  /** For the bats it is these two who walk the right way up */
  upsideDown: {
    seconds: 2.95,
    hole: [104, 300],
    hero: boughHero,
    look: [[0, WAIT], [0.5, 80], [0.9, 110], [2.2, 290], [2.95, END]],
    still: [0.72, 2.4],
    friend: snail(boughSnail, t => t > 0.36 && t < 2.6),
    back: (t, w) => [
      LAKE(104, 300, w),
      { y: G, art: [line('M36 -206Q150 -184 250 -206Q300 -216 360 -200', '#4d3d66', 8), fill(`${oval(52, -212, 34, 14)}${oval(330, -210, 36, 15)}`, '#2f5a5c')] },
      ...[132, 200, 262].map((x, i) => ({ x, y: G - 194 - (i === 2 ? 8 : 0), r: Math.sin(w * 0.9 + i) * 3, s: 0.92, art: BAT(i === 1 && t > 0.9 && t < 2.6, Math.sin(w + i) * 2) })),
      { y: G, art: [line('M76 3Q200 -230 324 3', '#4d3d66', 15), line('M80 -8Q200 -226 318 -6', '#6b5788', 5, 0.7), fill(`${oval(108, -58, 11, 6)}${oval(286, -64, 12, 6)}${oval(170, -114, 10, 6)}`, '#2f6a60')] },
    ],
    front: t => [...shout('Догори ногами!', 82, 104, t, 0.9, '#d9f5b0', 22), ...shout('доброго ранку?', 258, 78, t, 1.3, '#d8cbff', 20)],
  },
  /** The quietest minute: a shell for a boat, a leaf for a sail, and the road is made of moonlight */
  shellBoat: {
    seconds: 2.95,
    hole: [94, 316],
    hero: t => t > 0.75 && t < 2.2 ? { x: poseAt(boat, t).x - 2, y: -8 + boatY(t), r: Math.sin(t * 4) * 2, moving: false } : poseAt([[0, WAIT], [0.5, 74], [0.75, 126, -8 + boatY(0.75), { hop: 26 }], [2.2, 284, -8 + boatY(2.2)], [2.55, 338, 0, { hop: 20 }], [2.95, END]], t),
    still: [0.6, 2.5],
    friend: snail([[0, FOLLOW], [0.3, 62], [0.5, 110, 4, { hop: 18 }], [0.54, 112, 6, { o: 0 }], [2.3, 290, 6, { o: 0 }], [2.36, 292, 2], [2.6, 298, 0, { hop: 12 }], [2.95, REST]], t => t > 0.25 && t < 2.7),
    back: (t, w) => [
      LAKE(94, 316, w),
      // the road of moonlight
      { y: G, art: [line(Array.from({ length: 12 }, (_, i) => `M${106 + i * 17 + Math.sin(w * 1.2 + i) * 4} ${15 + (i % 3) * 6}h${10 + (i % 4) * 4}`).join(''), '#fff0b5', 3.4, 0.9)] },
      // behind them it folds into a picture of two friends
      ...(t > 1.5 ? [{ x: 172, y: G + 30, s: 0.95, o: ramp(t, 1.5, 2) * (1 - ramp(t, 2.75, 2.95)), art: [line('M-24 6q-9 -1 -8 -9q3 -9 12 -7q9 4 4 12q-5 4 -9 0M-14 6H2q5 -3 3 -9M14 4q-6 -6 2 -10q9 -1 8 6M24 0q4 -10 12 -7q6 5 0 11q-8 3 -12 -4M30 -8l-2 -7M36 -7l4 -6', '#fff6cf', 2.4)] }] : []),
    ],
    front: (t) => {
      const x = poseAt(boat, t).x
      const on = t > 0.54 && t < 2.34
      return [
        ...(on
          ? [
              { x: x + 22, y: G + 6 + boatY(t), art: HEAD(!(t > 1 && t < 1.9)) },
              { x, y: G + 8 + boatY(t), r: 180, s: 1.35, art: SHELL },
              { x: x + 14, y: G - 10 + boatY(t), o: ramp(t, 0.8, 1) * (1 - ramp(t, 2.1, 2.3)), art: [line('M0 2V-58', DARK, 3), both('M2 -58Q40 -42 34 -14Q14 -8 2 -10Z', '#8fd16a', LEAF, 2.4), line('M2 -34Q18 -30 32 -18', LEAF, 2)] },
              { x, y: G + 22, art: [line('M-34 0q8 -5 16 0t16 0t16 0t16 0', '#b9d4ff', 3)] },
            ]
          : []),
        ...splash(112, G + 12, t, 0.5, 6, '#b9d4ff'),
        ...shout('Плюсь…', 128, 130, t, 0.8, '#d9e8ff', 22), ...shout('Як тихо…', 220, 96, t, 1.4, '#fff6cf', 24),
      ]
    },
  },
  /** The caterpillar who was a bridge at noon: now she has wings */
  moth: {
    seconds: 2.95,
    hole: [146, 302],
    hero: (t) => {
      const m = poseAt(mothWay, t)
      if (t > 1 && t < 2.2) return { x: m.x + 2, y: m.y - 7, r: Math.sin(t * 5) * 3, moving: false }
      return poseAt([[0, WAIT], [0.5, 70], [0.8, 74], [1, 118, -33, { hop: 18 }], [2.2, 302, -37], [2.5, 344, 0, { hop: 16 }], [2.95, END]], t)
    },
    still: [0.55, 2.5],
    friend: snail((t) => {
      const m = poseAt(mothWay, t)
      if (t > 1.05 && t < 2.2) return { x: m.x - 27, y: m.y - 6, r: Math.sin(t * 5) * 3, moving: false }
      return poseAt([[0, FOLLOW], [0.6, 34], [0.8, 40], [1.05, 90.4, -34, { hop: 14 }], [2.2, 273, -36], [2.55, 300, 0, { hop: 14 }], [2.95, REST]], t)
    }, t => t > 0.85 && t < 2.5),
    back: (t, w) => {
      const m = poseAt(mothWay, t)
      const open = ramp(t, 0.2, 0.5)
      const shake = t < 0.5 ? Math.sin((t || w * 0.3) * (t ? 50 : 8)) * (t ? 5 : 2) : 0
      return [
        { y: G, art: [line('M196 -206Q150 -188 112 -150', '#4d3d66', 8), fill(`${oval(186, -206, 34, 15)}${oval(100, -147, 14, 8)}${oval(109, -159, 11, 8)}${oval(121, -143, 10, 7)}${oval(170, -181, 11, 7)}${oval(133, -181, 11, 7)}`, '#2f5a5c')] },
        ...(t < 0.75 ? [{ x: 118, y: G - 108, r: shake, o: 1 - ramp(t, 0.5, 0.75), art: [{ ...fill(oval(0, 4, 34 + Math.sin(w * 2) * 4), 'glow') }, line('M0 -44V-22', '#fff', 2), both('M0 -24Q19 -14 15 12Q10 30 0 32Q-10 30 -15 12Q-19 -14 0 -24Z', '#e6f3c4', '#a9c47a', 2.5), line('M-13 -8Q0 0 13 -10M-15 6Q0 14 15 4M-10 20Q0 26 10 18', '#a9c47a', 2), ...(open ? [line('M0 -24L-5 -10L5 2L-4 14L0 32', INK, 2.5)] : [])] }] : []),
        ...(t > 0.45 ? [{ x: t < 0.75 ? 118 : m.x, y: G + (t < 0.75 ? mix(-100, -46, ramp(t, 0.45, 0.75)) : m.y), s: ramp(t, 0.45, 0.75) * 1.05, art: MOTH(t) }] : []),
      ]
    },
    front: t => [...shout('Це ж ти!', 84, 104, t, 0.6, '#ffe08a', 28), ...shout('Чап-чап…', 226, 66, t, 1.5, '#d9f5b0', 24)],
  },
  /** One goes down, the other goes up. And the other way round */
  seesawTwo: {
    seconds: 2.95,
    hero: (t) => {
      if (t < 0.82) return poseAt([[0, WAIT], [0.4, 188, bar(0, 1), { hop: 34 }], [0.82, 188, bar(0, 1)]], t)
      if (t < 1.35) return poseAt([[0.82, 188, bar(0, 1)], [1.2, 262, -76, { hop: 56 }], [1.35, 262, -76, { face: -1 }]], t)
      if (t < 1.75) return poseAt([[1.35, 262, -76, { face: -1 }], [1.64, 190, bar(2, 1), { hop: 26 }], [1.75, 190, bar(2, 1), { face: 1 }]], t)
      return poseAt([[1.75, 190, bar(2, 1)], [2.15, 288, -76, { hop: 62 }], [2.3, 288, -76], [2.7, 350, 0, { hop: 16 }], [2.95, END]], t)
    },
    still: [0.3, 2.7],
    look: [[0, WAIT], [0.5, 100], [1.2, 160], [1.7, 170], [2.95, END]],
    friend: snail([[0, FOLLOW], [0.35, 40, -10, { hop: 10 }], [0.37, 40, -10, { o: 0 }], [0.9, 92, bar(1, -1), { o: 0 }], [0.95, 92, bar(1, -1)], [1.64, 92, bar(1, -1)], [2.06, 248, -76, { hop: 62 }], [2.3, 250, -76], [2.75, 298, 0, { hop: 14 }], [2.95, REST]], t => t > 0.3 && t < 2.7),
    back: t => [
      { x: 268, y: G, art: STUMP(76, 42) },
      { x: BAR, y: G, art: [both('M-20 4Q-18 -20 0 -21Q18 -20 20 4Z', '#8d88b8', '#655f92', 2.5)] },
      { x: BAR, y: G - 20, r: (Math.atan2(tilt(t) * 18, 50) * 180) / Math.PI, art: [both(box(-58, -4, 116, 8, 3), '#e0a56c', DARK, 2)] },
      { x: 26, y: G, art: [fill('M-34 4Q-22 -14 8 -13Q34 -12 44 4Z', '#5a8f7e')] },
    ],
    front: (t) => {
      const p = poseAt(hopOn, t)
      return [
        ...(t > 0.36 && t < 0.93 ? [{ x: p.x, y: G + (t > 0.78 ? bar(t, -1) - 14 : p.y - 16), r: (t - 0.36) * 500, art: SHELL }] : []),
        ...shout('Гоп!', 208, 78, t, 0.84, '#ffe08a', 32), ...shout('Гоп!', 160, 62, t, 1.68, '#bfe8ff', 32), ...together(266, -134, t, 2.08),
      ]
    },
  },
  /** So many eyes in the dark! And all of them belong to very small people */
  eyesInTheDark: {
    seconds: 2.95,
    hero: brave,
    friend: snail([[0, FOLLOW], [0.5, 26], [0.75, 18, 0, { face: 1 }], [1.4, 30], [1.9, 130], [2, 136, 0, { r: 10 }], [2.15, 140], [2.65, 282], [2.95, REST]]),
    back: (t, w) => {
      const light = ramp(t, 0.8, 1.2)
      return [
        { x: 214, y: G, o: 1 - light, art: [oval(-78, -44, 50, 46), oval(-34, -84, 56, 50), oval(34, -92, 58, 52), oval(82, -48, 50, 50), box(-118, -50, 240, 53, 16)].map(d => fill(d, '#141a42')) },
        ...(light ? [{ x: 216, y: G - 30, o: light * (1 - ramp(t, 2.5, 2.95) * 0.6), art: [fill(oval(0, 0, 170, 100), 'glow')] }] : []),
        ...ONLOOKERS.map((m, i) => {
          const aside = ramp(t, 1.45, 1.8)
          const small = i === 1
          const afraid = small ? pulse(t, 1.55, 2.2) : 0
          return { x: m.x + (small ? afraid * 10 : 0), y: G + m.y - 4 - aside * 8 - (light ? Math.abs(Math.sin(t * 9 + i)) * 7 : 0), s: m.s * (0.9 + light * 0.1), o: light, flip: i % 2 === 0, art: [...JUMPER, line(`M-10 -20L-19 ${-30 + Math.sin(t * 18 + i) * 6}`, '#b9b3c9', 4)] }
        }),
        ...ONLOOKERS.map((m, i) => ({ x: m.x, y: G - 32 * m.s - (i % 3) * 5, s: m.s, o: 1 - light, art: Math.sin(w * 1.3 + i * 2.1) > 0.8 ? [line('M-9 0h7M3 0h7', GOLD, 2)] : [fill(`${oval(-6, 0, 4.4, 5)}${oval(6, 0, 4.4, 5)}`, '#fff3a8'), fill(`${oval(-5 + Math.sin(w + i), 0, 1.8, 2.6)}${oval(7 + Math.sin(w + i), 0, 1.8, 2.6)}`, INK)] })),
        // and two more pairs high up
        ...[[168, -92], [252, -100]].map(([x, y]) => ({ x, y: G + y!, o: (1 - light) * 0.8, art: [fill(`${oval(-5, 0, 3.4, 4)}${oval(5, 0, 3.4, 4)}`, '#fff3a8')] })),
      ]
    },
    front: (t) => {
      const up = ramp(t, 0.72, 0.95) * (1 - ramp(t, 1.5, 1.75))
      const x = poseAt(brave, t).x
      return [
        ...(up ? [{ x: x + 26, y: G - mix(34, 74, up), s: 0.75, o: up, art: [fill(oval(0, 14, 70 * up), 'glow'), line('M0 -10L-10 30', '#c9592f', 4), ...lamp(GOLD)] }] : []),
        ...shout('Хто тут?', 92, 104, t, 0.25, '#cfe0ff', 24), ...shout('Це ми!', 218, 92, t, 1.1, '#ffe08a', 34), ...shout('Пі!', 178, 116, t, 1.65, '#ffc3d2', 22),
      ]
    },
    lantern: t => t < 0.72 || t > 1.75,
  },
  /** The rope of the afternoon is a garland now */
  zipTwo: {
    seconds: 2.95,
    hole: [152, 290],
    hero: (t) => {
      if (t < 0.95) return poseAt([[0, WAIT], [0.3, 92], [0.8, 122, -92], [0.95, 128, -86]], t)
      if (t < 1.95) return { x: zipX(t) - 4, y: ROPE(zipX(t)) + 92, r: 14, moving: false }
      return poseAt([[1.95, 296, ROPE(300) + 92, { r: 14 }], [2.3, 336, 0], [2.95, END]], t)
    },
    still: [0.75, 2.3],
    friend: snail((t) => {
      if (t < 0.95) return poseAt([[0, FOLLOW], [0.35, 84], [0.5, 110, -14, { r: -90 }], [0.85, 110, -118, { r: -90 }], [0.95, 128, -132]], t)
      if (t < 1.95) return { x: zipX(t), y: ROPE(zipX(t)) + 45, r: Math.sin(t * 8) * 4, moving: false }
      return poseAt([[1.95, 300, ROPE(300) + 45], [2.45, 292, 0], [2.95, REST]], t)
    }, t => t > 0.36 && t < 0.92),
    back: (t, w) => [
      { x: 122, y: G, art: [both(box(-9, -192, 18, 194, 5), '#6b5788', '#4d3d66', 3), line('M-16 -18H16M-16 -42H16M-16 -66H16M-16 -90H16M-16 -114H16', '#a98cb8', 5), fill(`${oval(0, -200, 32, 18)}${oval(-18, -188, 18, 12)}${oval(18, -188, 18, 12)}`, '#2f5a5c')] },
      { x: 326, y: G, art: [both(box(-8, -138, 16, 140, 5), '#6b5788', '#4d3d66', 3)] },
      { y: G, art: [line(`M122 ${ROPE(122)}L326 ${ROPE(326)}`, '#e8d6a8', 3)] },
      ...Array.from({ length: 12 }, (_, i) => {
        const x = 132 + i * 16.6
        const gone = Math.max(0, t - (0.95 + ((x - 128) / 172) * 0.95))
        return fly(x + gone * (i % 2 ? 60 : -50), G + ROPE(x) + 5 - gone * 80 + Math.sin(w * 2 + i) * 1.5, 3 + (i % 2), gone ? Math.max(0, 1 - gone * 0.8) : 0.7 + 0.3 * Math.sin(w * 2 + i))
      }),
    ],
    front: (t) => {
      const x = zipX(t)
      return [
        ...(t > 0.9 ? [{ x: x + 14, y: G + ROPE(x + 14) + 1, o: 1 - ramp(t, 2.1, 2.5), art: [both('M-24 4Q-15 -11 0 -9Q16 -11 24 4Q0 -2 -24 4Z', '#8fd16a', LEAF, 2)] }] : []),
        // grass sparkles where the lantern brakes
        ...(t > 1.95 && t < 2.5 ? Array.from({ length: 6 }, (_, i) => ({ x: 306 + i * 7 + (t - 1.95) * 30, y: G - 4 - ((t * 90 + i * 11) % 22), art: [fill(oval(0, 0, 2.2), GOLD)] })) : []),
        ...shout('Ві-і-і!', 236, 28, t, 1, '#fff', 30), ...shout('Ві-і-і!', 206, 172, t, 1.3, '#bfe8ff', 26),
      ]
    },
  },
  /** The hint: the fireflies know where to go. Up! */
  fireflyPath: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.3, 64], [1.6, 246, 0, { hop: 8, hops: 4 }], [2.35, 262], [2.95, END]],
    friend: snail([[0, FOLLOW], [0.4, 14], [1.7, 198], [2.35, 212], [2.95, REST]]),
    still: [1.7, 2.4],
    back: (t, w) => [
      { x: 110, y: G, s: 0.9, art: [line('M-12 2Q-13 -16 -18 -26M0 2V-34M12 2Q14 -14 20 -24', '#2f6a60', 4)] }, { x: 262, y: G, s: 0.7, art: mushroom(34, '#6fd8c4') },
      ...TRACK.map((p, i) => {
        const on = i ? ramp(t, p.at, p.at + 0.15) : 1
        const k = ramp(t, 1.5 + i * 0.03, 1.95 + i * 0.03)
        const [ax, ay] = ARROW[i] as [number, number]
        // one of them looks the wrong way and has to be turned
        const wrong = i === 9 ? (1 - ramp(t, 2.25, 2.45)) * k : 0
        return fly(mix(p.x, 270 + ax, k) - wrong * 14 + Math.sin(w * 1.5 + i) * 1.5, G + mix(p.y, -104 + ay, k) + wrong * 26 + Math.cos(w * 1.7 + i) * 1.5, 3.4 + k * 1.4, on)
      }),
    ],
    front: t => [...shout('Дзень!', 98, 112, t, 0.3, '#fff6cf', 22), ...shout('Дзень!', 156, 100, t, 0.7, '#fff6cf', 25), ...shout('Дзень!', 216, 86, t, 1.1, '#fff6cf', 28), ...shout('Угору!', 190, 66, t, 2.02, '#ffe08a', 34)],
  },
} satisfies Record<string, Obstacle>

/* ---------- Finale 8: the dragon of fireflies ---------- */

const TOP = { x: 404, y: 40 }
/** It stands on the very top of the pine, so it needs no cord */
const topLantern = (t: number, on: number): Item => {
  const { art } = bigLantern(TOP.x, TOP.y, on, '#7ccf8a')
  return { ...TOP, s: 0.85, r: Math.sin(t * 1.5) * 3, art: art?.filter((_, i) => i !== (on ? 1 : 0)) }
}
/** Where the dragon's head is: comes together, circles over the lake, stops beside the lantern */
const dragonAt = (t: number) => {
  const wait = { x: 246, y: 118 }
  const a = (t - 4.6) * 2.1
  const round1 = { x: 220 + 138 * Math.sin(a), y: 96 - 46 * Math.sin(a * 2) }
  const near = { x: 344, y: 74 + Math.sin(t * 3) * 3 }
  const k = ramp(t, 4.2, 5)
  const j = ramp(t, 7.2, 8.1)
  return { x: mix(mix(wait.x, round1.x, k), near.x, j), y: mix(mix(wait.y, round1.y, k), near.y, j) }
}
/** The place of a bead of the body `lag` beads behind the head; a still dragon lies in waves */
const bead = (t: number, i: number) => {
  const p = dragonAt(t - i * 0.075)
  const head = dragonAt(t)
  const moved = Math.min(1, Math.hypot(p.x - head.x, p.y - head.y) / (i * 5 + 1))
  return { x: mix(head.x - i * 8.5, p.x, moved), y: mix(head.y + Math.sin(i * 0.7 + t * 3) * 7 + i * 0.6, p.y, moved) }
}
const rider = (t: number, i: number, home: number, leave: number): Pose => {
  const up = ramp(t, 4, 4.6)
  const down = ramp(t, leave, leave + 0.7)
  const b = bead(t, i)
  const k = up * (1 - down)
  const to = down ? home + 40 : home
  return { x: mix(to, b.x, k), y: mix(0, b.y - G - 8, k) - pulse(t, 4, 4.6) * 18, r: 0, s: 1, o: 1, face: t > 4.6 && t < 7.4 && bead(t, 0).x < bead(t, 2).x ? -1 : 1, moving: false }
}
const FRIENDS: { x: number, art: Shape[], s: number, at: number, flip?: boolean }[] = [
  { x: 32, art: BUNNY, s: 1, at: 9.1 }, { x: 78, art: SQUIRREL, s: 1.05, at: 9.25, flip: true }, { x: 130, art: BEAVER, s: 0.95, at: 9.4 },
]
const dragonFinale: Finale = {
  hero: t => t < 4 ? poseAt([[0, WAIT], [1.1, 204], [1.5, 204], [2, 204, 0, { hop: 64, face: 1 }], [2.3, 204, 0, { face: -1 }], [2.8, 204, 0, { face: -1 }], [3, 204, 0, { face: 1 }], [4, 204, 0, { face: 1 }]], t) : rider(t, 3, 204, 9.1),
  still: [4, 11],
  lantern: t => t < 8.1,
  friend: snail(t => t < 4 ? poseAt([[0, FOLLOW], [1.2, 150], [1.6, 156], [2.2, 164], [2.6, 152, 0, { face: 1 }], [4, 152, 0, { face: 1 }]], t) : rider(t, 7, 152, 9.2)),
  back: (t) => {
    const on = ramp(t, 8.6, 9.1)
    const burst = Math.max(0, t - 9.8)
    return [
      { x: TOP.x, y: G, art: [line('M0 4V-60', '#4d3d66', 18), ...[0, 1, 2, 3].map(i => both(`M${-62 + i * 12} ${-26 - i * 34}Q0 ${-12 - i * 34} ${62 - i * 12} ${-26 - i * 34}Q${24 - i * 4} ${-52 - i * 34} ${16 - i * 3} ${-72 - i * 34}H${-16 + i * 3}Q${-24 + i * 4} ${-52 - i * 34} ${-62 + i * 12} ${-26 - i * 34}Z`, ['#2f6a60', '#34746a', '#3a7e72', '#41897a'][i]!, '#5aa08e', 2))] },
      topLantern(t, 0),
      // fireflies come from everywhere
      ...Array.from({ length: 26 }, (_, i): Item => {
        const gather = ramp(t, 2.1 + (i % 5) * 0.16, 3.4 + (i % 5) * 0.12)
        const own = { x: (i * 137) % 470 + Math.sin(t * 2 + i) * 14, y: 20 + (i * 67) % 150 + Math.cos(t * 1.7 + i) * 12 }
        const b = bead(t, i)
        const size = mix(3, Math.max(3, 11 - Math.abs(i - 5) * 0.45), gather)
        const a = i * 2.4
        return fly(mix(own.x, b.x, gather) + Math.cos(a) * burst * 190, mix(own.y, b.y, gather) + Math.sin(a) * burst * 130 - burst * 40, mix(size, 2.6, Math.min(1, burst * 2)), burst ? Math.max(0.5, 1 - burst * 0.5) : 1)
      }).reverse(),
      ...(on ? [{ x: 240, y: 130, o: on * 0.2, art: [fill('M-1200 -900H1200V900H-1200Z', '#7ed07f')] }, { x: TOP.x, y: TOP.y + 16, o: on, art: [{ ...fill(oval(0, 0, 60 + on * 130), '#9af0a0'), o: 0.14 }, { ...fill(oval(0, 0, 40 + on * 60), '#c6ffc0'), o: 0.22 }] }] : []),
      ...FRIENDS.map(f => ({ x: f.x, y: G + 2 - Math.abs(Math.sin(t * 6 + f.x)) * 9, s: f.s * ramp(t, f.at, f.at + 0.35), flip: f.flip, art: t > f.at ? f.art : [] })),
      // the hedgehog, and the bear who is more asleep than awake
      ...(t > 9.5 ? [{ x: 318, y: G - 28, s: 0.62 * ramp(t, 9.5, 9.85), art: [both(NEEDLES(0), '#8a5f48', '#6b4636', 3), fill(oval(0, 10, 25, 28), '#f0d3ac'), shut(3, 9), fill(oval(0, 12, 5, 4), INK), cheeks(14, 17), smile(20)], r: Math.sin(t * 6) * 4 }] : []),
      ...(t > 9.6 ? [{ x: 440, y: G + 4, s: 0.66 * ramp(t, 9.6, 10), art: [...BEAR_UP(t, true)] }, { x: 438, y: G - 12, s: 0.5 * ramp(t, 9.6, 10), art: BUNNY }] : []),
    ]
  },
  front: (t) => {
    const head = dragonAt(t)
    const left = t > 4.6 && t < 7.4 && dragonAt(t - 0.1).x > head.x
    const o = ramp(t, 3.2, 3.8) * (1 - ramp(t, 9.8, 10.1))
    const on = ramp(t, 8.6, 9.1)
    const bow = pulse(t, 3.7, 4.2) * 14
    const blink = pulse(t, 3.4, 3.6) > 0.3 || pulse(t, 8.2, 8.4) > 0.3
    const give = ramp(t, 8.05, 8.6)
    const from = bead(t, 3)
    return [
      ...(o
        ? [{ x: head.x, y: head.y, s: 1.25, flip: left, o, r: left ? -bow : bow, art: [
            fill(oval(4, 0, 48), 'glow'), line('M-8 -12L-18 -28M4 -14L0 -32', GOLD, 4), line('M-14 10Q-24 14 -26 24', GOLD, 3),
            both('M-18 -6Q-14 -18 4 -17Q14 -16 18 -8Q36 -8 36 2Q34 12 14 13Q-18 16 -18 -6Z', '#ffe08a', '#fff6cf', 2), ...(blink ? [line('M1 -7q4 -4 8 0', INK, 2.4)] : [fill(oval(5, -7, 4, 5), INK), fill(oval(6.4, -9, 1.5), '#fff')]), line('M16 6q8 3 16 -1', INK, 2.4), fill(oval(8, 4, 4, 2.6), '#ff8fb1'),
          ] }]
        : []),
      // the little light goes into the big one
      ...(t > 8.05 && t < 8.75 ? [{ x: mix(from.x, TOP.x, give), y: mix(from.y - 20, TOP.y + 14, give) - pulse(t, 8.05, 8.6) * 24, s: 0.7 * (1 - give * 0.5), o: 1 - ramp(t, 8.6, 8.75), art: [fill(oval(0, 14, 40), 'glow'), ...lamp(GOLD)] }] : []),
      ...(on ? [topLantern(t, on), ...sparkle(t, TOP.x, TOP.y + 18, 8)] : []),
      ...shout('Згас…', 340, 60, t, 0.9, '#cfe0ff', 26), ...shout('Високо…', 200, 92, t, 2, '#ffc3d2', 26), ...shout('Блим!', 240, 70, t, 3.1, '#ffe08a', 36), ...shout('Ура-а-а!', 220, 46, t, 5.2, '#ffe08a', 34), ...shout('Світи!', 330, 130, t, 8.5, '#d9f5b0', 36),
    ]
  },
}

/* ---------- Places ---------- */

const STARS = (c: number, w: number, n: number): Item[] => Array.from({ length: n }, (_, i) => ({
  x: ((i * 89 - c * 0.02) % 1340 + 1340) % 1340 + FROM, y: -120 + (i * 53) % 210, s: 0.7 + (i % 3) * 0.25, o: 0.55 + 0.4 * Math.sin(w * (0.8 + (i % 4) * 0.2) + i), art: [i % 5 ? fill(oval(0, 0, 1.8), '#fff') : fill('M0 -6L1.6 -1.6L6 0L1.6 1.6L0 6L-1.6 1.6L-6 0L-1.6 -1.6Z', '#fff6cf')],
}))
const trunk = (f: string, edge: string, w: number): Shape[] => [fill(`M${-w * 1.7} 4Q${-w * 0.9} -18 ${-w} -70V-420H${w}V-70Q${w * 0.9} -18 ${w * 1.7} 4Z`, f), line(`M${-w * 0.4} -60v-46M${w * 0.35} -110v-38M${-w * 0.2} -170v-30`, edge, 3)]
const FERN: Shape[] = [line('M0 2Q-4 -18 -20 -24M0 2Q0 -26 3 -34M0 2Q6 -18 23 -22', '#4b7a6e', 4)]
const GLOWCAP: Shape[] = [{ ...fill(oval(0, -14, 24), '#6fd8c4'), o: 0.2 }, both(box(-4, -12, 8, 14, 3), '#d9f0ea', '#9fc9c0', 1.4), both('M-13 -9Q-11 -22 0 -22Q11 -22 13 -9Q0 -5 -13 -9Z', '#6fd8c4', '#c6fff2', 1.6), fill(`${oval(-4, -15, 2)}${oval(5, -13, 2)}`, '#eafffa')]

const ROOMS = {
  /** Between day and night: violet trunks and the first stars; only around the little lantern is it warm */
  thicket: {
    wall: '#8d74b4', sky: ['#4a4a9a', '#9a7cc0', '#f0a8b4'], stripe: '', floor: '#6a8c7a', board: '#93b394', pit: '#332f5c', dusk: 0.12,
    far: (c, w) => [
      ...STARS(c, w, 26),
      ridge(c * 0.05, 168, '#a584b8', 300, 60),
      ...along(c * 0.1, 88, 1, [trunk('#957bb0', '#8369a0', 9), trunk('#a087b8', '#8d74a8', 12)]),
      { x: Math.sin(w * 0.3) * 18 - (c * 0.14) % 300, y: 182, o: 0.35, art: [fill([0, 1, 2, 3, 4, 5].map(i => box(-420 + i * 300, (i % 2) * -18, 210, 13, 6.5)).join(''), '#f5d6e6')] },
      ...along(c * 0.26 + 50, 168, 1, [trunk('#6b5488', '#584374', 19), pine('#57588c', '#6b6ca0', '#4d3d66'), trunk('#745c90', '#604b7c', 15)]),
      ...along(c * 0.26, 210, 1, [[fill(`${oval(-60, 0, 62, 30)}${oval(10, 6, 70, 34)}${oval(78, -2, 60, 30)}`, '#4b5a80')]], -34),
    ],
    decor: i => [{ x: 4, y: G + 6, art: i % 2 ? TUFT : FERN }, { x: 70 + (i % 3) * 58, y: G + 36, art: i % 2 ? FERN : PEBBLES }, { x: 262 - (i % 2) * 40, y: G + 34, s: 0.8, art: i % 2 ? ACORN : GLOWCAP }],
  },
  /** A soft night full of colours: the moon, the lake, fireflies and mushrooms that shine */
  lake: {
    wall: '#2c4585', sky: ['#1b2460', '#35559c', '#7fb0cf'], stripe: '', floor: '#48807a', board: '#7db59c', pit: '#1a2450', dusk: 0.06,
    far: (c, w) => [
      ...STARS(c, w, 34),
      { x: 318 - Math.min(c, 2600) * 0.02, y: 56, art: [{ ...fill(oval(0, 0, 96), '#fff6cf'), o: 0.12 }, { ...fill(oval(0, 0, 62), '#fff6cf'), o: 0.2 }, fill(oval(0, 0, 40), '#fff3c4'), fill(`${oval(-13, -8, 7, 6)}${oval(12, 10, 9, 7)}${oval(10, -16, 4.5)}`, '#eddc9c')] },
      ridge(c * 0.05, 150, '#3d6296', 320, 60),
      ...along(c * 0.1, 70, 0.56, [pine('#2f5486', '#3f6798', '#2a3f6c'), round('#345c8c', '#4470a0', '#2a3f6c')], 162),
      // the lake with the road of the moon
      { art: [fill(box(FROM, 158, 1340, 54), '#3f74b4'), fill(box(FROM, 157, 1340, 4), '#8fc0dc')] },
      { x: 318 - Math.min(c, 2600) * 0.02, y: 164, art: [line([0, 1, 2, 3, 4].map(i => `M${-18 - i * 5 + Math.sin(w * 1.5 + i) * 5} ${i * 8}h${36 + i * 10}`).join(''), '#fff3c4', 3.6, 0.85)] },
      { art: [line(Array.from({ length: 14 }, (_, i) => `M${((i * 97 + w * 6 - c * 0.2) % 1340 + 1340) % 1340 + FROM} ${168 + (i * 7) % 28}h${16 + (i % 3) * 10}`).join(''), '#a9d0ee', 2.6, 0.6)] },
      ...along(c * 0.3 + 60, 214, 1, [pine('#24506a', '#356a80', '#2a3358'), round('#2a5a6c', '#3d7482', '#2a3358')]),
      ...Array.from({ length: 16 }, (_, i) => fly(((i * 83 + Math.sin(w * 0.5 + i) * 22 - c * 0.36) % 1340 + 1340) % 1340 + FROM, 84 + (i * 37) % 112 + Math.cos(w * 0.7 + i * 2) * 10, 2.1, 0.35 + 0.6 * Math.abs(Math.sin(w * 0.8 + i * 1.7)))),
    ],
    decor: i => [{ x: 4, y: G + 6, art: i % 2 ? GLOWCAP : FERN }, { x: 72 + (i % 3) * 58, y: G + 36, s: 0.9, art: i % 2 ? FERN : GLOWCAP }, { x: 262 - (i % 2) * 40, y: G + 38, s: 0.8, art: i % 2 ? GLOWCAP : PEBBLES }],
  },
} satisfies Record<string, Room>

/* ---------- The lessons ---------- */

const a: Record<keyof typeof THICKET_OBSTACLES, Obstacle> = THICKET_OBSTACLES
const b: Record<keyof typeof LAKE_OBSTACLES, Obstacle> = LAKE_OBSTACLES
export const FOREST_NIGHT = {
  thicket: { room: ROOMS.thicket, finale: bearFinale, lantern: true, light: 84, obstacles: [a.skateboard, a.cliff, a.coneRain, a.shellLamp, a.thornTunnel, a.twoInHollow, a.owlTrain, a.bigSteps] },
  lake: { room: ROOMS.lake, finale: dragonFinale, lantern: true, light: 96, obstacles: [b.glowMushrooms, b.upsideDown, b.shellBoat, b.moth, b.seesawTwo, b.eyesInTheDark, b.zipTwo, b.fireflyPath] },
} satisfies Record<string, Run>
