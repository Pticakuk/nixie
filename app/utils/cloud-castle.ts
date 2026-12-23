import type { Finale, FinaleFriend, Obstacle, Room } from './run'
import type { Item, Key, Shape, Track } from './stage'
import { LETTER, PANDA, SHEEP, STORK, banks, behind, flier, mix, puff, pulse, softFloor, starPath, trio, under } from './cloud-kit'
import { CACTLING } from './desert-morning'
import { GOLD, INK, pair } from './desert-kit'
import { BUNNY } from './forest-kit/animals'
import { BEAR_UP } from './forest-night'
import { bigLantern } from './house'
import { FOLLOW, SLOT, TAIL, WAIT, shout } from './run'
import { windy } from './sky'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/** The cloud city, lesson 8 (docs/worlds/clouds.md): night, the castle of the Wind. The finale: the Wind only wanted to come to the party */
const G = STAGE.ground
const END = WAIT + SLOT
const REST = FOLLOW + SLOT
const BACK = TAIL + SLOT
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
const vaneAnt: Track = [[0, WAIT], [0.4, 140], [1.9, 140], [2.95, END]]
const vaneSnail: Track = [[0, FOLLOW], [0.5, 100], [2.0, 100], [2.82, REST], [2.95, REST]]
const vaneFrog = behind(vaneSnail, 0.1)

/* ---------- 2. The panda holds the bridge ---------- */

const sway = (t: number, w: number) => (t === 0 ? Math.sin(w * 2.2) * 9 : Math.sin(t * 7) * 12 * (1 - ramp(t, 0.6, 0.85)))
const bridgeY = (x: number, t: number, w = 0) => (x <= 100 || x >= 250 ? 0 : Math.sin(((x - 100) / 150) * Math.PI) * (14 + sway(t, w)))
const onBridge = (path: Key[]): Track => (t) => {
  const p = poseAt(path, t)
  return { ...p, y: p.y + bridgeY(p.x, t), r: (Math.atan2(bridgeY(p.x + 4, t) - bridgeY(p.x - 4, t), 8) * 180) / Math.PI }
}
const bridgeAnt = onBridge([[0, WAIT], [0.85, 90], [2.0, 300], [2.95, END]])
const bridgeSnail = onBridge([[0, FOLLOW], [0.9, 70], [2.55, 290], [2.95, REST]])
const bridgeFrog: Track = (t) => {
  const p = poseAt([[0, TAIL], [1.0, 60], [1.3, 150, 0, { hop: 24 }], [1.6, 220, 0, { hop: 24 }], [1.95, 264, 0, { hop: 20 }], [2.95, BACK]], t)
  return { ...p, y: p.y + bridgeY(p.x, t) }
}
const FLAGS: Shape[] = [both('M-14 0L-16 -12H16L14 0Z', '#e0b04a', '#b98632', 1.4), line('M-6 -12V-28M4 -12V-26', '#b98632', 1.4), fill('M-6 -28L4 -24L-6 -21ZM4 -26L14 -22L4 -19Z', '#ff8f9c')]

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
const lostFrog = behind(lostSnail, 0.2)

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
const doorFrog: Track = [[0, TAIL], [0.85, 40], [1.15, 120, 0, { hop: 20 }], [1.45, 190, 0, { hop: 20 }], [1.75, 252, 0, { hop: 20 }], [2.95, BACK]]

/* ---------- 5. The umbrella ladder ---------- */

const UMBRELLAS = [{ x: 118, y: -30 }, { x: 156, y: -62 }, { x: 196, y: -86 }, { x: 232, y: -54 }]
const RAINBOW = ['#ff9f9f', '#ffc46b', '#ffe48a', '#9fe0a8', '#8fd1f2', '#b8a6f0']
/** The canopy keeps the colours of the rainbow; the handle is a hook, the top is where they stand */
const UMBRELLA = (i: number): Shape[] => [
  line('M0 0V26q0 7 -6 7q-6 0 -6 -6', '#7a74b0', 2.6),
  both('M-30 0Q-28 -28 0 -30Q28 -28 30 0Q25 -5 20 0Q15 -5 10 0Q5 -5 0 0Q-5 -5 -10 0Q-15 -5 -20 0Q-25 -5 -30 0Z', RAINBOW[i]!, '#fff', 1.8),
  fill('M-20 -1Q-19 -24 -10 -28L-4 -29Q-12 -22 -10 0Q-15 -5 -20 -1ZM0 0Q0 -24 4 -29L12 -27Q8 -18 10 0Q5 -5 0 0Z', RAINBOW[(i + 2) % 6]!, 0.8),
]
const tip = (t: number) => 80 * ramp(t, 1.12, 1.3) * (1 - ramp(t, 1.45, 1.8))
const climb = (first: number, step: number, to: number, from: number, start: number, hop: number): Track => [
  [0, from], [first - 0.2, start], ...UMBRELLAS.map((u, i): Key => [first + i * step, u.x, u.y, { hop }]), [first + 4 * step + 0.05, to - 12, 0, { hop }], [2.95, to],
]
const umbrellaFrog: Track = [[0, TAIL], [0.3, 96, 0, { hop: 40 }], [0.5, 118, -30, { hop: 20 }], [0.7, 156, -62, { hop: 24 }], [0.9, 196, -86, { hop: 24 }], [1.1, 232, -54, { hop: 20 }], [1.32, 262, 0, { hop: 24 }], [2.95, BACK]]
const umbrellaAnt = climb(1.5, 0.2, END, WAIT, 96, 22)
const umbrellaSnail = climb(1.75, 0.22, REST, FOLLOW, 80, 16)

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
  fill(box(98 + wave * 8, -102 - up * 24, 22, 15, 2), SHADE),
]
const shadowAnt: Track = [[0, WAIT], [0.45, 150], [1.0, 150], [1.12, 150, 0, { hop: 12 }], [1.26, 150, 0, { hop: 12 }], [2.1, 150], [2.95, END]]
const shadowSnail: Track = [[0, FOLLOW], [0.5, 110], [2.15, 110], [2.82, REST], [2.95, REST]]
const shadowFrog = behind(shadowSnail, 0.1)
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
const breathFrog = breathing([[0, TAIL], [0.3, 22], [1.9, 26], [2.95, BACK]])
/** Where the air goes now: 1 forward, −1 back */
const blowing = (t: number, w: number) => (t === 0 ? Math.sin(w * 1.6) : t < 1.4 ? Math.cos(((t - 0.2) / 0.9) * Math.PI * 2) : 1)

/* ---------- 8. A table for one ---------- */

const CUP = (f: string): Shape[] => [both('M-6 -12H6L5 0H-5Z', f, '#fff', 1.4), line('M6 -9q5 0 5 4q0 4 -5 4', '#fff', 1.6)]
const PLATE: Shape[] = [both(oval(0, 0, 13, 3.6), '#fff', '#c9c5d8', 1.2)]
const tableAnt: Track = [[0, WAIT], [0.7, 200], [1.2, 200], [2.95, END]]
const tableSnail: Track = [[0, FOLLOW], [1.1, 160], [1.8, 160], [2.95, REST]]
const tableFrog: Track = [[0, TAIL], [1.4, 118], [2.05, 118], [2.95, BACK]]
const CUPS = [{ x: 200, at: 1.0, f: '#ff9f9f' }, { x: 160, at: 1.4, f: '#8fd1f2' }, { x: 176, at: 1.65, f: '#ff6b6b' }, { x: 120, at: 1.9, f: '#9fe0a8' }]
const TABLE = { from: 80, to: 300, y: G - 42 }

export const WINDHOME = {
  vanes: {
    seconds: 2.95,
    hero: vaneAnt,
    friend: trio(flier(vaneSnail, 0.2, 1.4, [[0.2, 110, -60], [0.6, 170, -150], [1.0, 200, -196], [1.4, 200, -196]]), vaneFrog),
    back: (t, w) => {
      const k = opening(t)
      return [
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
      ...shout('Звідки дме?', 150, 90, t, 0.3, SKY, 18), ...shout('Зараз!', 200, 40, t, 1.0, GOLD, 26),
      ...VANE_X.slice(1).flatMap((x, i) => shout('клац', x, VANE_Y[i + 1]! - 26, t, 1.02 + (i + 1) * 0.07, '#fff', 12)),
      ...shout('Ой, не туди!', 120, 60, t, 1.2, PINK, 16), ...shout('клац', 140, VANE_Y[0]! - 26, t, 1.6, '#fff', 12), ...shout('Рип…', 200, 120, t, 1.8, '#c98a5a', 20),
    ],
  },
  bridge: {
    seconds: 2.95,
    hole: [100, 250],
    hero: bridgeAnt,
    friend: trio(pair(bridgeSnail), bridgeFrog),
    back: (t, w) => {
      const planks = Array.from({ length: 11 }, (_, i) => 105 + i * 14)
      const y = (x: number) => G + bridgeY(x, t, w)
      const sits = ramp(t, 0.45, 0.62)
      return [
        below(100, 250),
        { x: 96, y: G, art: [both(box(-5, -34, 10, 36, 2), '#c98a5a', '#8f5f3a', 1.4)] }, { x: 254, y: G, art: [both(box(-5, -34, 10, 36, 2), '#c98a5a', '#8f5f3a', 1.4)] },
        { art: [line(`M96 ${G - 30}Q175 ${G - 30 + 2 * (14 + sway(t, w))} 254 ${G - 30}`, '#d9b98a', 2.4), line(`M100 ${G}Q175 ${G + 2 * (14 + sway(t, w))} 250 ${G}`, '#d9b98a', 2.4)] },
        ...planks.map(x => ({ x, y: y(x) + 2, art: [both(box(-6, -2, 12, 5, 1.5), '#e0b98a', '#b98a5a', 1.2), line('M0 -2V-28', '#d9b98a', 1.2, 0.6)] })),
        { x: 312, y: G, art: FLAGS },
        { x: 282, y: G + 4 * sits, s: 0.7, art: PANDA({ mood: t > 0.7 ? 'happy' : 'calm', sit: sits > 0.5 }) },
      ]
    },
    front: t => [...shout('Гойдається…', 150, 110, t, 0.15, SKY, 18), ...shout('ТУП!', 282, 90, t, 0.6, GOLD, 34), ...shout('Тихо…', 200, 100, t, 1.2, '#fff', 18), ...shout('Я теж на свято!', 300, 70, t, 2.0, PINK, 16), ...puff(282, G, t, 0.6, 7, C.f)],
  },
  lost: {
    seconds: 2.95,
    hero: lostAnt,
    friend: trio(pair(lostSnail), lostFrog),
    back: (t, w) => {
      const near = [lostAnt, lostSnail, lostFrog].map(tr => poseAt(tr, t).x)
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
    front: t => [...shout('Ш-ш-ш…', 120, 110, t, 0.4, SKY, 18), ...shout('Мій листочок!', 216, 80, t, 1.3, '#c8f2d8', 20), ...shout('Усе з квіточками…', 260, 100, t, 2.0, PINK, 16)],
  },
  doors: {
    seconds: 2.95,
    hero: doorAnt,
    friend: trio(pair(doorSnail), doorFrog),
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
    friend: trio(flier(umbrellaSnail, 1.05, 2.0, [[1.05, 200, -120], [1.3, 236, -96], [2.0, 236, -96]]), umbrellaFrog),
    back: (t, w) => [
      below(96, 250),
      ...UMBRELLAS.map((u, i) => ({ x: u.x, y: G + u.y + 30 + Math.sin((t === 0 ? w : t) * 2 + i) * 2, r: i === 3 ? tip(t) : 0, art: UMBRELLA(i) })),
    ],
    front: t => [...shout('Вгору!', 130, 110, t, 0.3, '#c8f2d8', 20), ...shout('Ой!', 240, 70, t, 1.15, PINK, 26), ...shout('Тримаємо!', 250, 50, t, 1.35, GOLD, 20), ...shout('Перейшли!', 300, 90, t, 2.5, '#fff', 18)],
  },
  shadow: {
    seconds: 2.95,
    hero: shadowAnt,
    friend: trio(pair(shadowSnail), shadowFrog),
    back: (t, w) => {
      const up = t === 0 ? 0.6 + Math.sin(w) * 0.2 : 1 - shrink(t)
      const wave = pulse(t, 1.4, 1.8) * Math.sin(t * 18)
      const small = ramp(t, 1.9, 2.15)
      return [
        { x: 200, y: G - 10, art: [fill(box(-120, -180, 240, 180, 20), '#c9c2ee'), line('M-110 -176Q0 -186 110 -176', '#fff', 3, 0.8)] },
        { x: 236, y: G - 14, s: 1 - shrink(t) * 0.7, o: 0.6 * (1 - ramp(t, 2.0, 2.3)), art: BIG_SHADOW(up, wave) },
        ...(small ? [{ x: mix(250, 290, ramp(t, 2.3, 2.9)), y: G - 50 - ramp(t, 2.4, 2.9) * 40, s: 0.32, o: small * (1 - ramp(t, 2.7, 2.95)), art: windy(t, 'sad') }, { x: mix(266, 306, ramp(t, 2.3, 2.9)), y: G - 40 - ramp(t, 2.4, 2.9) * 40, s: 0.6, o: small * (1 - ramp(t, 2.7, 2.95)), art: LETTER }] : []),
      ]
    },
    front: t => [...shout('У-у-у!', 236, 50, t, 0.3, '#c9b8e0', 30), ...shout('Ми теж були звіром!', 150, 110, t, 0.9, GOLD, 16), ...shout('Привіт!', 150, 96, t, 1.15, PINK, 22), ...shout('…привіт', 260, 70, t, 1.6, SKY, 16), ...shout('хлип', 270, 120, t, 2.2, '#c9b8e0', 14)],
  },
  breath: {
    seconds: 2.95,
    hero: breathAnt,
    friend: trio(pair(breathSnail), breathFrog),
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
  table: {
    seconds: 2.95,
    hero: tableAnt,
    friend: trio(flier(tableSnail, 1.45, 1.95, [[1.45, 170, -50], [1.65, 176, -50], [1.95, 176, -50]]), tableFrog),
    back: (t, w) => {
      const open = ramp(t, 2.1, 2.5)
      return [
        // the photo of everybody: the curl is put in a frame
        { x: 250, y: G - 132, r: -3, art: [both(box(-26, -18, 52, 36, 2), '#fff', '#d9c8e6', 1.4), fill(box(-22, -14, 44, 24, 1), '#fbe3d6'), fill(`${oval(-12, 2, 4)}${oval(-2, 2, 4)}${oval(8, 2, 4)}`, '#c9a3d9'), line('M14 -2q-6 -2 -4 -7q4 -3 6 1', '#8fb4e8', 2), line(oval(14, -4, 7), '#ff6b6b', 1.4)] },
        // a garland of flags
        { art: [line(`M70 ${G - 150}Q190 ${G - 128} 310 ${G - 150}`, '#fff', 1.4), ...Array.from({ length: 9 }, (_, i) => fill(`M${82 + i * 26} ${G - 146 + Math.sin((i / 8) * Math.PI) * 18}l7 14l7 -14Z`, ['#ff9f9f', '#ffe48a', '#8fd1f2'][i % 3]!))] },
        ...[100, 140, 180, 220, 260].map(x => ({ x, y: G - 42, art: [both('M-12 0V-30Q0 -38 12 -30V0Z', '#b98a5a', '#8f5f3a', 1.4)] })),
        { art: [both(box(TABLE.from, TABLE.y, TABLE.to - TABLE.from, 8, 3), '#fff', '#d9c8e6', 1.4), fill(`M${TABLE.from} ${TABLE.y + 8}H${TABLE.to}V${TABLE.y + 18}Q${(TABLE.from + TABLE.to) / 2} ${TABLE.y + 24} ${TABLE.from} ${TABLE.y + 18}Z`, '#f3e2ff'), line(`M${TABLE.from + 10} ${TABLE.y + 18}V${G}M${TABLE.to - 10} ${TABLE.y + 18}V${G}`, '#b98a5a', 5)] },
        { x: 190, y: TABLE.y, art: [both('M-18 0Q-18 -14 0 -16Q18 -14 18 0Z', '#e0a66a', '#b98a5a', 1.4), line('M-12 -6q6 -3 12 0t12 0', '#fff', 1.6), fill(oval(0, -17, 3), '#ff6b6b')] },
        { x: 250, y: TABLE.y, art: PLATE }, { x: 266, y: TABLE.y, art: CUP('#d9c8e6') },
        ...CUPS.map(c => ({ x: c.x, y: TABLE.y - 1 - 10 * (1 - ramp(t, c.at, c.at + 0.2)), o: t === 0 ? 0 : ramp(t, c.at, c.at + 0.1), art: CUP(c.f) })),
        { x: 334, y: G, art: [fill('M-26 0V-86L0 -108L26 -86V0Z', '#3e3a76'), ...(open ? [fill(oval(0, -50, 40 * open, 56 * open), 'glow')] : []), both(`M-24 0V-86L0 -106L${-24 + 48 * (1 - open * 0.8)} -86V0Z`, '#c98a5a', '#8f5f3a', 1.6)] },
        ...(t === 0 ? [{ x: 334, y: G - 120, o: 0.4 + Math.sin(w) * 0.2, art: [fill(oval(0, 0, 3), WARM)] }] : []),
      ]
    },
    front: t => [...shout('Тільки один…', 250, 104, t, 0.4, SKY, 18), ...CUPS.flatMap((c, i) => shout('дзень', c.x, 120 - i * 6, t, c.at + 0.15, '#fff', 14)), ...shout('Тепер нас багато', 190, 90, t, 2.15, GOLD, 18)],
  },
} satisfies Record<string, Obstacle>

/* ---------- The finale: the Wind only wanted to come to the party ---------- */

const hero8: Track = (t) => {
  const p = poseAt([[0, WAIT], [1.4, 170], [3.9, 170], [4.4, 190], [6.0, 190], [6.3, 210, 0, { hop: 14 }], [7.2, 200], [11, 200]], t)
  return { ...p, y: p.y - 56 * pulse(t, 7.3, 9.9), moving: p.moving && t < 7.3, face: 1 }
}
const snail8: Track = (t) => {
  const p = poseAt([[0, FOLLOW], [1.6, 130], [11, 130]], t)
  return { ...p, y: p.y - 50 * pulse(t, 7.4, 9.9), moving: p.moving && t < 7.3 }
}
const frog8: Track = (t) => {
  const p = poseAt([[0, TAIL], [1.8, 92, 0, { hop: 24, hops: 2 }], [9.9, 92], [11, 92, 0, { hop: 10, hops: 2 }]], t)
  return { ...p, y: p.y - 46 * pulse(t, 7.5, 9.9) }
}
const LANTERNS = [{ x: 60, c: '#ff8fb1', on: 6.9 }, { x: 135, c: '#b48cff', on: 6.7 }, { x: 315, c: '#f4f4ff', on: 7.1 }]
const mood8 = (t: number): 'sad' | 'happy' | 'blow' => (t < 5.6 ? 'sad' : t > 6.4 && t < 7.2 ? 'blow' : 'happy')
const up = (t: number) => 70 * pulse(t, 7.3, 9.9)
/** Who waits in the little town */
const GUESTS8 = (t: number): Item[] => {
  const k = ramp(t, 9.0, 9.6)
  const wave = (i: number) => Math.abs(Math.sin(t * 6 + i)) * 4
  return [
    { x: 20, y: G - wave(0), s: 0.6, o: k, art: BUNNY },
    { x: 64, y: G, s: 0.42, o: k, art: BEAR_UP(t, true) },
    { x: 250, y: G - wave(2), s: 0.8, o: k, art: CACTLING('happy', 1) },
    { x: 290, y: G, s: 0.5, o: k, art: STORK({ mood: 'happy', wing: Math.sin(t * 6) * 0.6 }) },
    { x: 332, y: G - wave(4), s: 0.55, o: k, art: SHEEP(0.25, 'happy') },
    { x: 372, y: G, s: 0.55, o: k, art: PANDA({ mood: 'happy', arms: 0.6 + Math.sin(t * 6) * 0.4 }) },
  ]
}
export const invitationFinale: Finale = {
  night: t => 0.35 * (1 - ramp(t, 6.2, 7.6)),
  hero: hero8,
  still: [7.3, 9.9],
  friend: [...pair(snail8), { who: 'frog', track: frog8 } satisfies FinaleFriend],
  back: (t) => {
    const sky = ramp(t, 7.3, 7.8)
    const town = ramp(t, 9.0, 9.6)
    const pass = ramp(t, 7.6, 9.2)
    const lift = up(t)
    const wy = G - 74 + Math.sin(t * 2) * 4 - lift * 0.7
    return [
      // the hall, and later the night sky over the desert and the forest
      ...(sky ? [{ o: sky, art: [fill(`M-200 -200H700V${G + 400}H-200Z`, '#2b3380')] }, ...Array.from({ length: 16 }, (_, i) => ({ x: (i * 67) % 480, y: 20 + (i * 37) % 130, o: sky * 0.8, art: [fill(oval(0, 0, 1.4), '#fff6d6')] }))] : []),
      ...(pass && pass < 1
        ? [
            { x: mix(520, -160, pass), y: G - 4, o: sky, art: [fill('M-140 0Q-90 -40 -40 -10Q10 -50 70 -12Q120 -36 160 0V60H-140Z', '#c9a26e'), fill(oval(-10, -50, 46), 'glow'), both(box(-22, -80, 24, 30, 8), '#5db4f0', '#fff', 2)] },
            { x: mix(820, 140, pass), y: G - 4, o: sky, art: [fill('M-150 0Q-140 -60 -110 -20Q-90 -70 -60 -20Q-40 -64 -10 -18Q20 -70 50 -18Q80 -56 110 -16Q130 -50 160 0V60H-150Z', '#3f8a63'), fill(oval(0, -60, 46), 'glow'), both(box(-12, -90, 24, 30, 8), '#7be08f', '#fff', 2)] },
          ]
        : []),
      ...(town ? [{ o: town, art: [fill(`M-200 ${G - 6}Q100 ${G - 30} 240 ${G - 14}Q400 ${G - 32} 700 ${G - 6}V${G + 400}H-200Z`, '#cfd0f2')] }, ...[30, 120, 360, 450].map((x, i) => ({ x, y: G - 14, s: 0.6, o: town, art: PILLAR(30, 46 + (i % 2) * 16, ['#ff9fb4', '#ffc95c', '#8fd1f2', '#c8f2d8'][i]!) }))] : []),
      ...(town ? GUESTS8(t) : []),
      ...LANTERNS.map((l, i) => bigLantern(l.x, 70 - lift + Math.sin(t * 2.2 + i) * (t > 9 ? 6 : 2), ramp(t, l.on, l.on + 0.3), l.c)),
      { ...bigLantern(225, 96 - lift, ramp(t, 6.0, 6.4), '#ffc83d'), s: 1.35 },
      { x: 432, y: wy, s: 0.9, art: windy(t, mood8(t)) },
      ...(t < 4.4 ? [{ x: 378, y: wy + 20, r: -10, art: LETTER }] : []),
    ]
  },
  front: (t) => {
    const flyLetter = ramp(t, 4.4, 4.9)
    const sign = ramp(t, 5.0, 5.5)
    const f = poseAt(frog8, t)
    return [
      ...(t >= 4.4 && t < 6.0 ? [{ x: mix(378, 200, flyLetter), y: mix(G - 54, G - 96, flyLetter), s: 1 + flyLetter * 0.8, r: (1 - flyLetter) * -10, art: [...LETTER, ...(sign ? [{ text: 'Вітрові', size: 6, f: INK, x: 0, y: 9, o: sign } satisfies Shape] : [])] }] : []),
      ...(t > 6.4 && t < 7.3 ? [0, 1, 2].map(i => ({ x: 340 - ((t * 120 + i * 30) % 120), y: 80 + i * 8, o: 0.7, art: [line('M-14 0q7 -4 14 0t14 0', '#fff', 2)] })) : []),
      ...LANTERNS.flatMap(l => shout('✦', l.x, 120, t, l.on, WARM, 16)),
      ...(t > 9.8
        ? [0, 1, 2].map((i) => {
            const k = (t * 0.5 + i / 3) % 1
            return { x: f.x + 16 + k * 60, y: G - 120 - k * 40, o: Math.sin(k * Math.PI), art: [{ text: i % 2 ? '♫' : '♪', size: 18, f: ['#c8f2d8', WARM, PINK][i]! } satisfies Shape] }
          })
        : []),
      ...shout('Тут немає мого імені', 360, 40, t, 1.7, SKY, 16), ...shout('Всіх запросили, а мене ні', 340, 60, t, 2.6, SKY, 15), ...shout('Я лише хотів подивитися…', 330, 50, t, 3.4, SKY, 15),
      ...shout('Це я забув тебе. Пробач', 170, 110, t, 4.0, GOLD, 16), ...shout('І ви пробачте', 360, 50, t, 5.6, SKY, 18), ...shout('Я сам усе віднесу', 350, 70, t, 6.6, '#fff', 16),
      ...shout('СВЯТО!', 240, 50, t, 9.7, WARM, 40), ...(t > 7.3 ? [] : puff(225, 86, t, 6.0, 7, WARM)),
    ]
  },
}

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
    ...banks(c, [[0.18, G - 24, 1, '#3e4290', '#4f539e'], [0.36, G - 4, 0.9, '#545aa8', '#666cb8']]),
  ],
  decor: i => softFloor(C.f, C.shade)(i),
}
