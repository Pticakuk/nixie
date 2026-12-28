import type { Obstacle, Room } from './run'
import type { Item, Key, Shape, Track } from './stage'
import { banks, mix, pulse, softFloor, starPath, under } from './cloud-kit'
import { GOLD, INK } from './desert-kit'
import { HOME } from './cloud-tale/friends'
import { WIND } from './cloud-tale/wind'
import { snail } from './forest-night'
import { FOLLOW, SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'
import { PLACES } from './cloud-tale/places'

/** The cloud city, lesson 8 (docs/worlds/clouds.md): night, the house with the weathervanes: somebody little lives there */
const G = STAGE.ground
const END = WAIT + SLOT
const REST = FOLLOW + SLOT
const C = { f: '#cfd0f2', edge: '#9d9fd6', shade: '#a9abdc', deep: '#8f91c8' }
const below = (a: number, b: number) => under(a, b, C.deep, '#7073b4')
const STONE = { f: '#8a86c4', edge: '#6a66a6', light: '#a9a5dc' }
const WARM = '#ffe48a'
const SKY = '#bfe3ff'
const PINK = '#ffc3dc'
const SHADE = '#4f4785'

/** A square tower or a pillar with a sharp roof; the middle of the bottom at 0,0 */
const PILLAR = (w: number, h: number, roof = '#c98fd9'): Shape[] => [
  both(box(-w / 2, -h, w, h, 3), STONE.f, STONE.edge, 2), line(`M${-w / 2 + 4} ${-h * 0.66}H${w / 2 - 4}M${-w / 2 + 4} ${-h * 0.33}H${w / 2 - 4}`, STONE.light, 1.6, 0.6),
  both(`M${-w / 2 - 5} ${-h}L0 ${-h - w * 0.9}L${w / 2 + 5} ${-h}Z`, roof, '#fff', 2),
]

/* ---------- 1. The gate with the weathervanes ---------- */

/** The five vanes, all looking to the right when they agree */
const VANES: Shape[][] = [
  // the cockerel
  [both('M-12 0Q-14 -14 0 -14Q12 -14 12 -4Q8 2 -12 0Z', GOLD, '#c99a2b', 1.4), fill('M2 -14Q4 -22 8 -18Q10 -22 12 -16Z', '#ff8f9c'), fill('M12 -10L18 -8L12 -6Z', '#ffb347'), both('M-12 -4Q-22 -16 -16 -22Q-14 -12 -8 -8Z', GOLD, '#c99a2b', 1.2), fill(oval(6, -9, 1.4), INK)],
  // the fish
  [both('M-6 -6Q4 -14 14 -6Q4 2 -6 -6Z', GOLD, '#c99a2b', 1.4), both('M-6 -6L-16 -13V1Z', GOLD, '#c99a2b', 1.4), fill(oval(8, -7, 1.4), INK)],
  // the boat
  [both('M-14 -4H14L9 3H-9Z', GOLD, '#c99a2b', 1.4), both('M0 -4V-22L12 -6Z', '#fff', '#c99a2b', 1.2)],
  // the cat
  [both('M-10 0Q-12 -12 -2 -12Q8 -12 8 0Z', GOLD, '#c99a2b', 1.4), both('M0 -10Q0 -20 6 -20Q12 -20 12 -12Q10 -8 4 -8Z', GOLD, '#c99a2b', 1.2), fill('M3 -19L4 -24L7 -20ZM9 -20L11 -24L12 -18Z', GOLD), fill(oval(9, -15, 1.2), INK)],
  // the star
  [both(starPath(11).replace(/(-?\d+\.\d) (-?\d+\.\d)/g, (_, a, b) => `${a} ${(+b - 10).toFixed(1)}`), GOLD, '#c99a2b', 1.4)],
]
const VANE_X = [140, 170, 200, 230, 260]
const VANE_Y = [G - 148, G - 168, G - 178, G - 168, G - 148]
/** Where each vane points: −1 to the left, 1 to the right, with a little swing */
const vaneTurn = (i: number, t: number, w: number) => {
  const wild = [-1, 1, -1, -1, 1][i]!
  const agree = i === 0 ? ramp(t, 1.5, 1.7) : ramp(t, 1.02 + i * 0.07, 1.12 + i * 0.07)
  const wrong = i === 0 ? ramp(t, 1.05, 1.15) * (1 - ramp(t, 1.5, 1.7)) : 0
  const dir = t === 0 ? wild : wrong ? -1 : agree > 0.5 ? 1 : wild
  return { flip: dir < 0, r: (t === 0 || agree < 0.5 ? Math.sin(w * 2 + i * 1.7) * 14 : 0) }
}
const opening = (t: number) => ramp(t, 1.75, 2.05)
/** The threshold is a lever: the ant is too light for it, the snail is not */
const pressed = (t: number) => 7 * ramp(t, 0.78, 0.98)
const vaneAnt: Track = [[0, WAIT], [0.34, 104, -9, { hop: 14 }], [0.5, 104, -9, { hop: 9 }], [0.62, 142, 0, { hop: 10 }], [1.95, 142], [2.95, END]]
const vaneSnail: Track = t => (t < 0.78 ? poseAt([[0, FOLLOW], [0.55, 66], [0.78, 98, -9, { hop: 7 }]], t) : t < 2.05 ? { x: 98, y: -9 + pressed(t), moving: false } : poseAt([[2.05, 98, -2], [2.2, 120], [2.82, REST], [2.95, REST]], t))

/* ---------- 2. The bridge that swings ---------- */

/** It swings until he who is heavy stands in the middle of it */
const sway = (t: number, w: number) => (t === 0 ? Math.sin(w * 2.2) * 9 : Math.sin(t * 7) * 12 * (1 - ramp(t, 0.75, 1.1)))
const bridgeY = (x: number, t: number, w = 0) => (x <= 100 || x >= 250 ? 0 : Math.sin(((x - 100) / 150) * Math.PI) * (14 + sway(t, w)))
const onBridge = (path: Key[]): Track => (t) => {
  const p = poseAt(path, t)
  return { ...p, y: p.y + bridgeY(p.x, t), r: (Math.atan2(bridgeY(p.x + 4, t) - bridgeY(p.x - 4, t), 8) * 180) / Math.PI }
}
const bridgeAnt = onBridge([[0, WAIT], [0.25, 58, 0, { hop: 12 }], [0.7, 58], [1.2, 60], [1.5, 128], [1.95, 226, 0, { hop: 56 }], [2.3, 306], [2.95, END]])
const bridgeSnail = onBridge([[0, FOLLOW], [0.95, 172], [2.0, 174], [2.8, REST], [2.95, REST]])

/* ---------- 3. The room of lost things ---------- */

const HAT: Shape[] = [both('M-12 0Q-12 -14 0 -14Q12 -14 12 0Z', '#8fb4ef', '#fff', 1.4), both(oval(0, 0, 17, 3.4), '#8fb4ef', '#fff', 1.4)]
const FOLDED: Shape[] = [both('M-12 0V-18Q0 -22 12 -18V0Z', '#ffb3c7', '#fff', 1.4), line('M-12 -10Q0 -14 12 -10', '#fff', 1.4)]
const SOCKS: Shape[] = [both('M-10 0V-14H-2V-6H6V0Z', '#c8f2d8', '#fff', 1.2), both('M2 0V-14H10V-6H18V0Z', '#ffd76b', '#fff', 1.2)]
const BALLOON = (f: string, len: number): Shape[] => [line(`M0 0q4 ${-len / 2} 0 ${-len}`, '#fff', 1.2), both(`M0 ${-len}Q-11 ${-len - 6} -11 ${-len - 18}Q-11 ${-len - 30} 0 ${-len - 30}Q11 ${-len - 30} 11 ${-len - 18}Q11 ${-len - 6} 0 ${-len}Z`, f, '#fff', 1.4)]
/** Every thing carries a little flower: somebody wanted to give it all back */
const TAG: Shape[] = [fill(`${oval(-2.6, 0, 2.2)}${oval(2.6, 0, 2.2)}${oval(0, -2.6, 2.2)}${oval(0, 2.6, 2.2)}`, '#fff'), fill(oval(0, 0, 1.6), GOLD)]
const THINGS: { x: number, y: number, art: Shape[] }[] = [
  { x: 76, y: G - 74, art: HAT }, { x: 112, y: G - 74, art: FOLDED }, { x: 150, y: G - 74, art: SOCKS }, { x: 266, y: G - 74, art: HAT }, { x: 304, y: G - 74, art: SOCKS },
  { x: 90, y: G - 128, art: SOCKS }, { x: 132, y: G - 128, art: FOLDED }, { x: 220, y: G - 128, art: HAT }, { x: 262, y: G - 128, art: FOLDED },
]
const LEAF_HOME = { x: 214, y: G - 82 }
const LEAF: Shape[] = [both('M0 4Q-15 -4 -12 -20Q-6 -30 0 -32Q6 -30 12 -20Q15 -4 0 4Z', '#7ccf7a', '#4f9f5a', 1.6), line('M0 4V-26M0 -10L-6 -16M0 -16L6 -22', '#4f9f5a', 1.4)]
const lostAnt: Track = [[0, WAIT], [1.1, 214], [1.95, 216], [2.95, END]]
const lostSnail: Track = [[0, FOLLOW], [2.72, REST], [2.95, REST]]

/* ---------- 4. The doors in the draught ---------- */

const DOORS = [100, 160, 220]
/** 0 open … 1 shut: one, two, three; after Тихон nobody slams any more */
const shut = (i: number, t: number, w: number) => (t === 0 ? Math.max(0, Math.cos(w * 2.6 - i * 2.1)) ** 6 : t < 2.35 ? Math.max(0, Math.cos(((t - i * 0.3) / 0.9) * Math.PI * 2)) ** 6 : ramp(t, 2.45, 2.75))
const DOOR = (k: number): Shape[] => [
  both('M-24 0V-74L0 -96L24 -74V0', 'none', STONE.edge, 5), fill('M-21 0V-73L0 -92L21 -73V0Z', '#5c568f', 0.7),
  both(`M-21 0V-73L${-21 + 21 * k} ${-73 - 19 * k}L${-21 + 42 * k} ${-73 * (1 - k) - 73 * k}V0Z`, '#c98a5a', '#8f5f3a', 1.6), fill(oval(-21 + 36 * k, -38, 2.4), WARM),
]
const doorAnt: Track = [[0, WAIT], [0.35, 70], [0.55, 70], [1.25, 250], [2.95, END]]
const doorSnail: Track = [[0, FOLLOW], [0.6, 56], [2.3, 240], [2.95, REST]]

/* ---------- 5. The umbrella ladder ---------- */

const UMBRELLAS = [{ x: 118, y: -30 }, { x: 156, y: -62 }, { x: 196, y: -86 }, { x: 232, y: -54 }]
const RAINBOW = ['#ff9f9f', '#ffc46b', '#ffe48a', '#9fe0a8', '#8fd1f2', '#b8a6f0']
/** The canopy keeps the colours of the rainbow; the handle is a hook, the top is where they stand */
const UMBRELLA = (i: number): Shape[] => [
  line('M0 0V26q0 7 -6 7q-6 0 -6 -6', '#7a74b0', 2.6),
  both('M-30 0Q-28 -28 0 -30Q28 -28 30 0Q25 -5 20 0Q15 -5 10 0Q5 -5 0 0Q-5 -5 -10 0Q-15 -5 -20 0Q-25 -5 -30 0Z', RAINBOW[i]!, '#fff', 1.8),
  fill('M-20 -1Q-19 -24 -10 -28L-4 -29Q-12 -22 -10 0Q-15 -5 -20 -1ZM0 0Q0 -24 4 -29L12 -27Q8 -18 10 0Q5 -5 0 0Z', RAINBOW[(i + 2) % 6]!, 0.8),
]
/** The last one turns over under the ant; then the snail sits down on it, and it stands straight */
const tip = (t: number) => 40 * ramp(t, 0.96, 1.16) * (1 - ramp(t, 1.5, 1.72))
const umbrellaAnt: Track = [[0, WAIT], [0.2, 92], [0.38, 118, -30, { hop: 20 }], [0.56, 156, -62, { hop: 24 }], [0.74, 196, -86, { hop: 24 }], [0.94, 232, -54, { hop: 18 }], [1.0, 232, -54], [1.2, 262, -26, { r: 26 }], [1.52, 262, -26, { r: 26 }], [1.72, 250, -30, { r: 0 }], [2.1, 328, 0, { hop: 34 }], [2.95, END]]
const umbrellaSnail: Track = [[0, FOLLOW], [0.5, 84], [0.72, 118, -30, { hop: 16 }], [0.98, 156, -62, { hop: 16 }], [1.24, 196, -86, { hop: 16 }], [1.5, 228, -54, { hop: 14 }], [2.1, 228, -54], [2.45, 294, 0, { hop: 16 }], [2.95, REST]]

/* ---------- 6. The big shadow ---------- */

/** The great shadow with a curl, arms up; `wave` — it waves back */
const BIG_SHADOW = (up: number, wave: number): Shape[] => [
  fill('M-70 0Q-84 -86 -24 -108Q36 -122 68 -74Q86 -34 72 0Z', SHADE),
  line('M10 -112Q-12 -146 16 -160Q44 -160 40 -136Q34 -124 22 -132', SHADE, 16),
  ...[-1, 1].map((side) => {
    const x = side * 82 + (side > 0 ? wave * 8 : 0)
    const y = -84 - up * 24
    return fill(`M${side * 50} -50Q${side * 80} -56 ${x} ${y + 12}L${x + side * 20} ${y + 4}Q${side * 76} -40 ${side * 60} -24Z${oval(x + side * 6, y, 22, 18)}${oval(x - side * 8, y - 16, 7)}${oval(x + side * 4, y - 20, 7)}${oval(x + side * 16, y - 14, 7)}`, SHADE)
  }),
]
const shadowAnt: Track = [[0, WAIT], [0.45, 150], [1.0, 150], [1.12, 150, 0, { hop: 12 }], [1.26, 150, 0, { hop: 12 }], [2.1, 150], [2.95, END]]
const shadowSnail: Track = [[0, FOLLOW], [0.5, 110], [2.15, 110], [2.82, REST], [2.95, REST]]
const shrink = (t: number) => ramp(t, 1.75, 2.15)

/* ---------- 7. Breathe in, breathe out ---------- */

/** The sighs push and pull, until everybody breathes together */
const gust = (t: number) => (t < 0.2 ? 0 : Math.sin(((t - 0.2) / 0.9) * Math.PI * 2) * 30 * (1 - ramp(t, 1.0, 1.4)))
const breathing = (path: Key[], sit = false): Track => (t) => {
  const p = poseAt(path, t)
  return { ...p, x: p.x + gust(t), face: 1, moving: sit && t > 1.0 && t < 1.9 ? false : p.moving || Math.abs(gust(t)) > 3, s: 1 + 0.05 * Math.sin(((t - 1.1) / 0.9) * Math.PI) * pulse(t, 1.1, 2.0) }
}
const breathAnt = breathing([[0, WAIT], [0.3, 100], [1.9, 104], [2.95, END]])
const breathSnail = breathing([[0, FOLLOW], [0.3, 60], [1.9, 64], [2.95, REST]], true)
/** Where the air goes now: 1 forward, −1 back */
const blowing = (t: number, w: number) => (t === 0 ? Math.sin(w * 1.6) : t < 1.4 ? Math.cos(((t - 0.2) / 0.9) * Math.PI * 2) : 1)

/* ---------- 8. Somebody little lives here ---------- */

const smallAnt: Track = [[0, WAIT], [0.35, 104], [0.6, 124, -20, { hop: 20 }], [1.0, 124, -20], [1.2, 160, 0, { hop: 14 }], [1.45, 196], [1.85, 198], [2.95, END]]
const smallSnail: Track = [[0, FOLLOW], [1.0, 66], [1.4, 72], [2.75, REST], [2.95, REST]]
const CORAL = '#ff7f6a'
const TEAL = '#3fb3aa'
const CHAIR: Shape[] = [both(box(-15, -21, 30, 5, 2), '#e0a66a', '#a86f3c', 1.6), line('M-11 -16V0M11 -16V0', '#a86f3c', 3.6), both(box(-17, -44, 5, 28, 2), '#e0a66a', '#a86f3c', 1.6)]
const LITTLE_TABLE: Shape[] = [both(box(-22, -30, 44, 5, 2), '#fff', '#b9a6d6', 1.6), line('M-16 -25V0M16 -25V0', '#b9a6d6', 3.6)]
const LITTLE_CUP: Shape[] = [both('M-6 -11H6L5 0H-5Z', CORAL, '#c9543f', 1.4), line('M-5.500 -7H5.500', '#fff3d6', 2.4), line('M6 -8q5 0 5 3.500q0 3.500 -5 3.500', '#c9543f', 1.6)]
/** The blanket has the stripes of the thread */
const LITTLE_BED: Shape[] = [both(box(-36, -42, 6, 42, 3), '#c98a5a', '#8f5f3a', 1.6), both(box(30, -28, 6, 28, 3), '#c98a5a', '#8f5f3a', 1.6), both(box(-30, -16, 60, 9, 2), '#c98a5a', '#8f5f3a', 1.4), both('M-29 -16Q-30 -27 -20 -27Q-10 -27 -10 -16Z', '#fff', '#b9a6d6', 1.6), both('M-14 -9Q-16 -25 2 -25H22Q31 -25 31 -9Z', CORAL, '#c9543f', 1.6), line('M-4 -24V-10M16 -24V-10', '#fff3d6', 5), line('M6 -24V-10M25 -23V-10', TEAL, 5)]

export const WINDHOME = {
  vanes: {
    seconds: 2.95,
    hero: vaneAnt,
    friend: snail(vaneSnail),
    back: (t, w) => {
      const k = opening(t)
      return [
        // the lever, and the rod that goes from it up to the vanes
        { art: [line(`M100 ${G + 5}H136V${G - 118}`, '#c99a2b', 2.6)] }, { x: 100, y: G - 9 + pressed(t), art: [both(box(-22, 0, 44, 11, 3), GOLD, '#c99a2b', 1.8), line('M-14 5H14', '#fff', 1.6, 0.7)] },
        { x: 200, y: G, art: [both('M-40 0V-104Q0 -134 40 -104V0Z', '#3e3a76', STONE.edge, 2)] },
        { x: 200 - 20 - 18 * k, y: G, art: [both(box(-20 + 18 * k * 0.6, -100, 40 - 32 * k, 100, 3), '#c98a5a', '#8f5f3a', 1.6)] },
        { x: 200 + 20 + 18 * k, y: G, art: [both(box(-20 + 14 * k, -100, 40 - 32 * k, 100, 3), '#c98a5a', '#8f5f3a', 1.6)] },
        ...(k > 0.1 ? [{ x: 200, y: G - 50, o: k, art: [fill(oval(0, 0, 40, 50), 'glow')] }] : []),
        { x: 150, y: G, art: PILLAR(28, 126) }, { x: 250, y: G, art: PILLAR(28, 126) },
        ...VANE_X.map((x, i) => {
          const v = vaneTurn(i, t, w)
          return [{ x, y: VANE_Y[i]!, art: [line(`M0 4V${G - VANE_Y[i]! - (i % 4 ? 112 : 150)}`, '#8a86c4', 2)] }, { x, y: VANE_Y[i]!, r: v.r, flip: v.flip, art: [line('M-16 2H16', '#c99a2b', 1.6), fill('M16 -1L22 2L16 5Z', '#c99a2b'), ...VANES[i]!] }]
        }).flat(),
      ]
    },
    front: t => [
      ...shout('Легенький…', 116, 104, t, 0.32, SKY, 20), ...shout('А я важкий!', 152, 100, t, 0.84, GOLD, 23),
      ...VANE_X.slice(1).flatMap((x, i) => shout('клац', x, VANE_Y[i + 1]! - 26, t, 1.02 + (i + 1) * 0.07, '#fff', 12)),
      ...shout('Не туди!', 120, 46, t, 1.2, PINK, 18), ...shout('клац', 140, VANE_Y[0]! - 26, t, 1.6, '#fff', 12), ...shout('Рип…', 200, 120, t, 1.8, '#c98a5a', 20),
    ],
  },
  bridge: {
    seconds: 2.95,
    hole: [100, 250],
    hero: bridgeAnt,
    friend: snail(bridgeSnail),
    back: (t, w) => {
      const planks = Array.from({ length: 11 }, (_, i) => 105 + i * 14)
      const y = (x: number) => G + bridgeY(x, t, w)
      return [
        below(100, 250),
        { x: 96, y: G, art: [both(box(-5, -34, 10, 36, 2), '#c98a5a', '#8f5f3a', 1.4)] }, { x: 254, y: G, art: [both(box(-5, -34, 10, 36, 2), '#c98a5a', '#8f5f3a', 1.4)] },
        { art: [line(`M96 ${G - 30}Q175 ${G - 30 + 2 * (14 + sway(t, w))} 254 ${G - 30}`, '#d9b98a', 2.4), line(`M100 ${G}Q175 ${G + 2 * (14 + sway(t, w))} 250 ${G}`, '#d9b98a', 2.4)] },
        ...planks.map(x => ({ x, y: y(x) + 2, art: [both(box(-6, -2, 12, 5, 1.5), '#e0b98a', '#b98a5a', 1.2), line('M0 -2V-28', '#d9b98a', 1.2, 0.6)] })),
      ]
    },
    front: t => [...shout('Гойдається…', 150, 110, t, 0.15, SKY, 18), ...shout('Я потримаю', 172, 96, t, 0.85, GOLD, 23), ...shout('Гоп!', 178, 70, t, 1.6, PINK, 28)],
  },
  lost: {
    seconds: 2.95,
    hero: lostAnt,
    friend: snail(lostSnail),
    back: (t, w) => {
      const near = [lostAnt, lostSnail].map(tr => poseAt(tr, t).x)
      const lift = (x: number) => near.reduce((m, p) => Math.max(m, 1 - Math.abs(p - x) / 46), 0)
      const k = pulse(t, 1.15, 2.4)
      const leaf = { x: mix(LEAF_HOME.x, 216, k), y: mix(LEAF_HOME.y, G - 78, k) - 10 * k }
      return [
        { art: [fill(box(50, G - 176, 290, 176, 6), '#3e3a76'), line(`M56 ${G - 72}H334M56 ${G - 126}H334`, '#c98a5a', 6)] },
        ...[[96, 1.8], [190, 0.2], [300, 1.1]].map(([x, p], i) => ({ x: x!, y: G - 134 - Math.sin(w + p!) * 4, art: BALLOON(['#ff9f9f', '#8fd1f2', '#ffe48a'][i]!, [20, 34, 26][i]!) })),
        ...THINGS.flatMap((th, i) => {
          const up = t === 0 ? 0 : lift(th.x)
          const x = th.x + up * (i % 2 ? 10 : -10)
          const y = th.y - up * 16 + Math.sin(w * 1.2 + i) * up * 2
          const r = up * (i % 2 ? 8 : -8)
          return [{ x, y, r, art: th.art }, { x: x + 8, y: y - 10, r, art: TAG }]
        }),
        { x: leaf.x, y: leaf.y, r: k * -12, art: LEAF },
      ]
    },
    front: t => [...shout('Ш-ш-ш…', 120, 110, t, 0.4, SKY, 18), ...shout('Листок із лісу!', 206, 80, t, 1.25, '#c8f2d8', 21), ...shout('Хтось усе беріг…', 250, 100, t, 1.95, PINK, 20)],
  },
  doors: {
    seconds: 2.95,
    hero: doorAnt,
    friend: snail(doorSnail),
    back: (t, w) => [
      { art: [fill(box(60, G - 120, 200, 120, 4), '#3e3a76')] },
      ...DOORS.map((x, i) => ({ x, y: G, art: DOOR(shut(i, t, w)) })),
    ],
    front: (t) => {
      const slams = t < 2.35 ? DOORS.flatMap((x, i) => [0, 1, 2].map(n => (n * 0.9 + i * 0.3)).flatMap(at => shout('Грюк!', x, 86, t, at - 0.1, '#c98a5a', 18))) : []
      return [...slams, ...['Раз…', 'два…', 'три…'].flatMap((n, i) => shout(n, 40 + i * 22, 120 - i * 8, t, 0.3 + i * 0.3, '#c8f2d8', 16)), ...shout('клац', 220, 110, t, 2.7, '#fff', 14), ...shout('Чемно', 260, 90, t, 2.45, GOLD, 18)]
    },
  },
  umbrellas: {
    seconds: 2.95,
    hole: [96, 250],
    hero: umbrellaAnt,
    friend: snail(umbrellaSnail),
    back: (t, w) => [
      below(96, 250),
      ...UMBRELLAS.map((u, i) => ({ x: u.x, y: G + u.y + 30 + Math.sin((t === 0 ? w : t) * 2 + i) * 2, r: i === 3 ? tip(t) : 0, art: UMBRELLA(i) })),
    ],
    front: t => [...shout('Вгору!', 130, 110, t, 0.3, '#c8f2d8', 20), ...shout('Ой!', 262, 84, t, 1.02, PINK, 28), ...shout('Тримаю!', 268, 62, t, 1.5, GOLD, 24), ...shout('Перейшли!', 300, 90, t, 2.2, '#fff', 20)],
  },
  shadow: {
    seconds: 2.95,
    hero: shadowAnt,
    friend: snail(shadowSnail),
    back: (t, w) => {
      const up = t === 0 ? 0.6 + Math.sin(w) * 0.2 : 1 - shrink(t)
      const wave = pulse(t, 1.4, 1.8) * Math.sin(t * 18)
      const small = ramp(t, 1.9, 2.15)
      return [
        { x: 200, y: G - 10, art: [fill(box(-120, -180, 240, 180, 20), '#c9c2ee'), line('M-110 -176Q0 -186 110 -176', '#fff', 3, 0.8)] },
        { x: 236, y: G - 14, s: 1 - shrink(t) * 0.7, o: 0.6 * (1 - ramp(t, 2.0, 2.3)), art: BIG_SHADOW(up, wave) },
        // and he who throws it is tiny: off he runs
        ...(small ? [{ x: mix(252, 420, ramp(t, 2.25, 2.95)), y: G - 10 - Math.abs(Math.sin(t * 16)) * 5, s: 0.5, o: small, art: WIND(t > 2.2 ? 'wow' : 'calm') }] : []),
      ]
    },
    front: t => [...shout('У-у-у!', 236, 50, t, 0.3, '#c9b8e0', 30), ...shout('Ми теж були звіром!', 150, 110, t, 0.9, GOLD, 16), ...shout('Привіт!', 150, 96, t, 1.15, PINK, 22), ...shout('…привіт', 260, 70, t, 1.6, SKY, 16), ...shout('гик!', 276, 116, t, 2.05, SKY, 20)],
  },
  breath: {
    seconds: 2.95,
    hero: breathAnt,
    friend: snail(breathSnail),
    wind: [0.2, 1.4],
    back: (t, w) => {
      const dir = blowing(t, w)
      return [
        { x: 330, y: G, art: [both('M-30 0V-90L0 -118L30 -90V0Z', '#c98a5a', '#8f5f3a', 2), fill(oval(18, -46, 3), WARM)] },
        ...Array.from({ length: 6 }, (_, i) => {
          const k = ((w * 0.7 + t * 1.3 + i / 6) % 1)
          return { x: dir > 0 ? 40 + k * 280 : 320 - k * 280, y: G - 30 - (i % 3) * 30, o: Math.sin(k * Math.PI) * 0.7 * Math.abs(dir), art: [line('M-20 0q10 -6 20 0t20 0', '#fff', 2)] }
        }),
      ]
    },
    front: (t, w) => [
      // somebody sighs up there: only the curl is seen
      { x: 210, y: 20 + Math.sin(w) * 3, art: [line('M-30 10Q-34 -14 -10 -18Q10 -18 8 -2Q4 8 -6 2', '#bfe0fa', 9), line('M-30 10Q-34 -14 -10 -18Q10 -18 8 -2Q4 8 -6 2', '#dcebff', 5)] },
      ...shout('Ух!', 120, 110, t, 0.25, SKY, 22), ...shout('Ой-ой!', 80, 96, t, 0.7, PINK, 20), ...shout('Подихаймо разом', 70, 110, t, 1.0, GOLD, 18),
      ...shout('Вди-их…', 140, 70, t, 1.35, '#fff', 22), ...shout('Види-их…', 160, 80, t, 1.85, '#fff', 22),
    ],
  },
  small: {
    seconds: 2.95,
    hero: smallAnt,
    friend: snail(smallSnail),
    back: (t, w) => {
      const sat = pulse(t, 0.56, 0.74)
      return [
        { x: 210, y: G, art: HOME(296) }, { x: 172, y: G - 118, art: [both(box(-24, -22, 48, 40, 4), '#2b3380', '#fff', 2.4), line('M0 -22V18M-24 -2H24', '#fff', 1.8), fill(oval(-12, -12, 1.6), '#fff6d6'), fill(oval(13, 8, 1.6), '#fff6d6')] },
        { x: 124, y: G + sat * 1.5, r: Math.sin(t * 30) * 2 * pulse(t, 0.56, 0.98), art: CHAIR },
        { x: 210, y: G, art: LITTLE_TABLE },
        { x: 212, y: G - 30 - 16 * pulse(t, 1.42, 1.9), r: -8 * pulse(t, 1.42, 1.9), art: LITTLE_CUP },
        { x: 296, y: G, art: LITTLE_BED },
        // it is cold here: a little draught
        ...[0, 1].map(i => ({ x: 90 + ((w * 26 + i * 150) % 240), y: G - 74 - i * 26, o: 0.5, art: [line('M-16 0q8 -6 16 0t16 0', '#dcebff', 2.2)] })),
      ]
    },
    front: t => [...shout('Ой, тісненько!', 150, 74, t, 0.6, PINK, 23), ...shout('Маленька чашка…', 226, 116, t, 1.25, '#fff', 21), ...shout('А хто тут живе?', 270, 74, t, 2.05, GOLD, 23)],
  },
} satisfies Record<string, Obstacle>

/* ---------- The place ---------- */

export const WINDHOME_ROOM: Room = {
  wall: '#252a66', sky: ['#161a4a', '#2b3380', '#6a6fb8'], stripe: '', floor: C.f, board: '#eef0ff', pit: '#1d2258', dusk: 0.03,
  far: (c, w): Item[] => [
    ...Array.from({ length: 20 }, (_, i) => ({ x: ((i * 89 - c * 0.02) % 520 + 520) % 520 - 20, y: 12 + (i * 43) % 100, o: 0.5 + Math.sin(w * 1.2 + i * 2.1) * 0.35, art: [fill(oval(0, 0, 1.2 + (i % 3) * 0.5), '#fff6d6')] })),
    { x: 70 - c * 0.01, y: 54, art: [fill(oval(0, 0, 70), 'glow', 0.7), fill(oval(0, 0, 24), '#fff3c4'), fill(`${oval(-8, -4, 4)}${oval(7, 8, 3)}`, '#f7e2a2')] },
    // the castle: square towers, sharp roofs, weathervanes, and windows that the draught lights and puts out
    { x: 300 - c * 0.08, y: G - 26, art: [
      ...[-120, -60, 0, 60, 120].flatMap((x, i) => {
        const h = [90, 130, 170, 120, 84][i]!
        return [fill(box(x - 22, -h, 44, h, 2), '#3a3f86'), fill(`M${x - 28} ${-h}L${x} ${-h - 40}L${x + 28} ${-h}Z`, '#4e4a96'), line(`M${x} ${-h - 40}V${-h - 56}`, '#8a86c4', 2), fill(`M${x} ${-h - 56}L${x + 10} ${-h - 52}L${x} ${-h - 48}Z`, GOLD, 0.8)]
      }),
      ...Array.from({ length: 10 }, (_, i) => ({ ...fill(box(-128 + (i % 5) * 60 + (i > 4 ? 10 : 0), -60 - (i > 4 ? 50 : 0), 10, 14, 4), WARM), o: Math.max(0.15, Math.sin(w * 0.9 + i * 1.7)) })),
    ] },
    ...banks(c, [[0.18, G - 24, 1, '#3e4290', '#4f539e']]), ...PLACES.windhome.far(c, w), ...banks(c, [[0.36, G + 6, 0.7, '#545aa8', '#666cb8']]),
  ],
  decor: i => [...softFloor(C.f, C.shade)(i), ...PLACES.windhome.ground(i)],
}
