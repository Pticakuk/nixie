import type { Finale, Obstacle, Room, Run } from './run'
import type { Item, Shape } from './stage'
import { ACORN, BEAVER, FOREST_OBSTACLES, SQUIRREL, STUMP, WATER, cheeks, eyes, smile } from './forest'
import { FROM, PEBBLES, TUFT, along, blade, drop, mix, pine, pulse, ridge, round, shut, splash } from './forest-kit/draw'
import { lamp } from './meadow'
import { SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/**
 * The forest day goes on (docs/worlds/forest.md): lesson 3 (late morning, the old oaks, the squirrel)
 * and lesson 4 (noon, the river, the beaver).
 */
const G = STAGE.ground
const INK = '#3b2a4f'
const END = WAIT + SLOT
const GREEN = '#5cb978'
const LEAF = '#459a60'
const LIGHT = '#8fd16a'
const BARK = '#a8714b'
const DARK = '#7a4f35'
const BLUE = '#5dbbea'

/* ---------- Lesson 3: the old oaks ---------- */

/** A cone `r` big; its scales fly off while it rolls, at the end only the core is left */
const CONE_BIG = (r: number, bare: number): Shape[] => [
  fill(oval(0, 0, r * (1 - bare * 0.25)), '#8a5a3a'),
  ...(bare < 0.96
    ? [0, 1, 2].flatMap(ring => Array.from({ length: 11 - ring * 3 }, (_, i, all = 11 - ring * 3) => {
        const a = (i / all) * Math.PI * 2 + ring * 0.3
        const l = r * (0.86 - ring * 0.31)
        const x = Math.cos(a) * l
        const y = Math.sin(a) * l
        return (i * 5 + ring * 3) % 11 / 11 < bare ? fill('', 'none') : both(oval(x, y, r * 0.23, r * 0.2), ring % 2 ? '#c98f60' : '#b97b4b', DARK, 1.4)
      }))
    : []),
]
/** The way of a flight: straight to the right, up and down like a ball */
const flight = (t: number, from: number, to: number, a: [number, number], b: [number, number], high: number) => {
  const k = Math.min(1, Math.max(0, (t - from) / (to - from)))
  return { x: mix(a[0], b[0], k), y: mix(a[1], b[1], k) - 4 * high * k * (1 - k) }
}
const shot = (t: number) => flight(t, 1, 2.15, [56, -4], [324, -6], 96)
const WREATHS = [1.28, 1.52, 1.76].map(at => ({ at, ...shot(at) }))
const wreath = (half: 'back' | 'front' | 'all'): Shape[] => Array.from({ length: 14 }, (_, i) => (i / 14) * Math.PI * 2)
  .filter(a => half === 'all' || (half === 'front') === (Math.cos(a) > 0))
  .map((a, i) => both(oval(Math.cos(a) * 13, Math.sin(a) * 34, 6.5, 7.5), ['#8fd16a', '#5cb978', '#b5e08a'][i % 3]!, LEAF, 1.4))

const BERRIES = [{ x: 108, y: -36, at: 0.45 }, { x: 160, y: -60, at: 0.85 }, { x: 214, y: -62, at: 1.25 }, { x: 264, y: -40, at: 1.65 }]
const BERRY = (squash: number): Shape[] => [
  fill(`M${-15 - squash} -2Q${-13 - squash} ${18 - squash} 0 ${22 - squash}Q${13 + squash} ${18 - squash} ${15 + squash} -2Q0 -12 ${-15 - squash} -2Z`, '#e8476f'),
  ...[[-8, 1], [0, -1], [8, 1], [-5, 8], [5, 8], [0, 15]].map(([x, y]) => both(oval(x!, y! - squash * 0.5, 5), '#f0668a', '#d13a62', 1)),
  fill('M-12 -5L-4 -9L0 -16L4 -9L12 -5L3 -3L-3 -3Z', LEAF),
]
const MAPLE: Shape[] = [
  both('M0 10L-12 14L-10 6L-36 8L-29 -2L-42 -14L-27 -15L-28 -28L-14 -20L-9 -34L0 -46L9 -34L14 -20L28 -28L27 -15L42 -14L29 -2L36 8L10 6L12 14Z', '#ffb24d', '#e0893a', 2.5),
  line('M0 10V-34M0 2L-28 -12M0 2L28 -12M0 -12L-16 -22M0 -12L16 -22', '#e0893a', 2),
]
/** How the glider leans: left, right, left */
const lean = (t: number) => Math.sin((t - 0.75) * 4.1) * 17 * ramp(t, 0.75, 1) * (1 - ramp(t, 2.2, 2.45))
const TAIL = { from: [96, -42] as const, top: [204, -150] as const, to: [306, -44] as const }
const onTail = (k: number) => ({ x: (1 - k) ** 2 * TAIL.from[0] + 2 * k * (1 - k) * TAIL.top[0] + k * k * TAIL.to[0], y: (1 - k) ** 2 * TAIL.from[1] + 2 * k * (1 - k) * TAIL.top[1] + k * k * TAIL.to[1] })

/** A fluffy tail along a curve: thin at the root, thick in the middle, tufts of fur all along the edge */
function fluff(from: readonly [number, number], top: { x: number, y: number }, to: { x: number, y: number }, size = 1): Shape[] {
  const n = 11
  const points = Array.from({ length: n + 1 }, (_, i) => {
    const k = i / n
    const dx = 2 * (1 - k) * (top.x - from[0]) + 2 * k * (to.x - top.x)
    const dy = 2 * (1 - k) * (top.y - from[1]) + 2 * k * (to.y - top.y)
    const l = Math.hypot(dx, dy) || 1
    return { x: (1 - k) ** 2 * from[0] + 2 * k * (1 - k) * top.x + k * k * to.x, y: (1 - k) ** 2 * from[1] + 2 * k * (1 - k) * top.y + k * k * to.y, nx: -dy / l, ny: dx / l, w: (7 + 17 * Math.sin(Math.PI * k ** 0.75)) * size }
  })
  // soft tufts, one after another, there along one side and back along the other
  const side = (list: typeof points, sign: 1 | -1, grow: number) => list.slice(1).map((q, i) => {
    const p = list[i]!
    const out = (p.w + q.w) * 0.5 * grow + 13 * size * grow
    return `Q${(p.x + q.x) / 2 + p.nx * sign * out} ${(p.y + q.y) / 2 + p.ny * sign * out} ${q.x + q.nx * sign * q.w * grow} ${q.y + q.ny * sign * q.w * grow}`
  }).join('')
  const body = (grow: number) => `M${from[0]} ${from[1]}${side(points, 1, grow)}Q${to.x + (to.x - points[n - 2]!.x) * 0.9} ${to.y + (to.y - points[n - 2]!.y) * 0.9} ${to.x - points[n]!.nx * points[n]!.w * grow} ${to.y - points[n]!.ny * points[n]!.w * grow}${side([...points].reverse(), -1, grow)}Z`
  return [both(body(1), '#e8894a', '#c96a30', 2), fill(body(0.42), '#f7bd86')]
}
/** Somebody who has lost everything: no smile, eyes down */
const SAD_SQUIRREL: Shape[] = SQUIRREL.map((shape, i) => i === 4 ? line('M-8 -32q3 4 6 0M2 -32q3 4 6 0', INK, 2) : i === 6 ? line('M-4 -23q4 -5 8 0', INK, 2.2) : shape)

const OAKS_OBSTACLES = {
  /** A circus ball of a cone; it gets smaller and smaller under the feet */
  coneBall: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.45, 116, -68, { hop: 14 }], [2.1, 270, -26], [2.45, 320, 0, { hop: 22 }], [2.95, END]],
    back: (t, w) => {
      const k = ramp(t, 0.45, 2.1)
      const r = mix(35, 13, k)
      const x = mix(116, 270, k)
      const bow = pulse(t, 2.35, 2.9)
      return [
        ...Array.from({ length: 9 }, (_, i) => {
          const go = t - 0.6 - i * 0.16
          const from = mix(116, 270, ramp(0.6 + i * 0.16, 0.45, 2.1))
          return { x: from - go * 70, y: G - 34 - go * 90 + go * go * 190, r: go * 500, o: go > 0 && go < 0.8 ? 1 : 0, art: [both(oval(0, 0, 7, 5), i % 2 ? '#c98f60' : '#b97b4b', DARK, 1.4)] }
        }),
        { x: x + bow * 8, y: G - r, r: t < 0.45 ? Math.sin(w * 1.5) * 4 : t < 2.1 ? (x - 116) * 1.9 : bow * 48, art: [...CONE_BIG(r, k), ...(t > 2.1 ? [eyes(-2, 4, 1, 1.5), smile(3, 1)] : [])] },
      ]
    },
    front: t => shout('Та-дам!', 262, 110, t, 2.1, '#ffe08a', 30),
  },
  /** A springy branch throws the ant through three wreaths of leaves */
  catapult: {
    seconds: 2.95,
    hole: [122, 298],
    hero: (t) => {
      if (t < 1) return { ...poseAt([[0, WAIT], [0.35, 92], [0.45, 92], [0.95, 56, -4], [1, 56, -4]], t), face: 1 }
      if (t < 2.15) return { ...shot(t), r: ((t - 1) / 1.15) * 360 % 360, moving: false }
      return poseAt([[2.15, 324, -6], [2.3, 330, 0], [2.95, END, 0, { hop: 6 }]], t)
    },
    look: [[0, WAIT], [1, 56], [2.2, 320], [2.95, END]],
    still: [0.95, 2.2],
    back: (t, w) => {
      const pull = t < 0.4 ? 0 : t < 1 ? ramp(t, 0.45, 0.95) : 0
      const spring = t > 1 ? Math.cos((t - 1) * 24) * Math.exp((1 - t) * 3) * 34 : 0
      const tipX = t < 0.4 ? 112 + Math.sin(w * 1.2) * 2 : t < 1 ? mix(112, 74, pull) : 132 - spring
      const tipY = t < 1 ? mix(-66, -34, pull) : -92 + Math.abs(spring) * 0.4
      return [
        { y: G, art: [line(`M104 6Q${104 + (t > 1 ? 4 : -2)} -44 ${tipX} ${tipY}`, BARK, 8), line(`M104 -18l-14 -8`, BARK, 5), fill(oval(88, -28, 9, 6), GREEN)] },
        { x: tipX, y: G + tipY, r: (tipX - 112) * 0.8, art: [fill(`${oval(-2, -8, 10, 7)}${oval(10, -2, 9, 6)}${oval(4, -14, 8, 6)}`, GREEN)] },
        ...WREATHS.map((h, i) => ({ x: h.x, y: G + h.y - 18 + Math.sin(w * 1.1 + i) * 3, s: 1.05, r: t > h.at && t < h.at + 0.5 ? Math.sin((t - h.at) * 30) * 8 : 0, o: t > h.at + 0.1 && i === 2 ? 0 : 1, art: wreath('back') })),
        { x: 330, y: G + 2, art: [fill(`${oval(-18, 0, 20, 10)}${oval(16, 0, 22, 10)}${oval(0, -2, 24, 13)}`, '#6fb35f')] },
      ]
    },
    front: (t, w) => {
      const p = poseAt(OAKS_OBSTACLES.catapult.hero, t)
      return [
        ...WREATHS.map((h, i) => ({ x: h.x, y: G + h.y - 18 + Math.sin(w * 1.1 + i) * 3, s: 1.05, r: t > h.at && t < h.at + 0.5 ? Math.sin((t - h.at) * 30) * 8 : 0, o: t > h.at + 0.1 && i === 2 ? 0 : 1, art: wreath('front') })),
        // the third one stays on as a necklace, and slips off
        ...(t > WREATHS[2]!.at + 0.1 ? [{ x: p.x + 6 - ramp(t, 2.6, 2.9) * 34, y: G + p.y - 18 + ramp(t, 2.6, 2.9) * 16, s: 0.62, r: 14 + p.r, o: 1 - ramp(t, 2.8, 2.95), art: wreath('all') }] : []),
        ...shout('Дзинь!', 120, 92, t, 1, '#ffe08a', 30), ...WREATHS.flatMap((h, i) => shout('Шух!', h.x + 10, G + h.y - 62, t, h.at, ['#fff', '#d9f5b0', '#bfe8ff'][i]!, 22)),
      ]
    },
  },
  /** Ripe berries: pink from the antennae to the feet, and a leaf for a towel */
  raspberries: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.45, 108, -44, { hop: 20 }], [0.6, 108, -34], [0.85, 160, -68, { hop: 22 }], [1, 160, -58], [1.25, 214, -70, { hop: 24 }], [1.4, 214, -60], [1.65, 264, -48, { hop: 20 }], [1.8, 264, -38], [2.1, 318, 0, { hop: 16 }], [2.7, 322], [2.95, END]],
    still: [0.35, 2.1],
    back: (t, w) => [
      { y: G, art: [
        line('M84 6Q80 -70 108 -48M136 6Q132 -104 160 -72M240 6Q246 -108 214 -74M292 6Q294 -80 264 -52', '#7fae62', 4.5),
        fill(`${oval(84, -40, 12, 7)}${oval(133, -62, 13, 8)}${oval(140, -24, 11, 7)}${oval(246, -66, 13, 8)}${oval(238, -22, 12, 7)}${oval(294, -40, 12, 7)}${oval(186, -8, 20, 10)}`, GREEN),
      ] },
      ...BERRIES.map((b, i) => {
        const hit = t - b.at
        const gone = ramp(hit, 0.12, 0.24)
        return { x: b.x, y: G + b.y, r: hit < 0 ? Math.sin(w * 1.2 + i) * (i === 3 ? 9 : 3) : 0, s: 1 - gone * 0.55, o: 1, art: BERRY(pulse(hit, 0, 0.24) * 8) }
      }),
    ],
    front: (t) => {
      const p = poseAt(OAKS_OBSTACLES.raspberries.hero, t)
      const juice = [0.55, 0.95, 1.35, 1.75].filter(at => t > at).length / 4 * (1 - ramp(t, 2.35, 2.65))
      const rub = pulse(t, 2.1, 2.85)
      return [
        ...BERRIES.flatMap(b => splash(b.x, G + b.y - 4, t, b.at + 0.06, 9, '#f0668a')),
        ...(juice ? [{ x: p.x, y: G + p.y, o: juice * 0.8, art: [fill(`${oval(-17, -20, 12, 7)}${oval(1, -17, 7, 6)}${oval(12, -20, 6, 4)}${oval(15, -39, 8, 4)}${oval(16, -52, 3.4)}${oval(31, -50, 3.4)}${oval(-9, -5, 3)}${oval(12, -5, 3)}`, '#e8476f')] }] : []),
        { y: G, art: [line('M366 6Q376 -80 352 -150', '#7fae62', 5), ...(rub ? blade([352, -150], [372, -90 + rub * 10], [mix(352, 318, rub), mix(-104, -14, rub)], 17 + Math.sin(t * 34) * 4 * rub) : blade([352, -150], [366, -128], [352, -104], 12))] },
        // licks the last of the juice
        ...(t > 2.64 && t < 2.94 ? [{ x: p.x + 21, y: G + p.y - 20, r: -30 + Math.sin(t * 30) * 25, art: [both(oval(4, 0, 5.5, 3), '#ff8fb1', '#e8476f', 1.2)] }] : []),
        ...shout('Чвак!', 160, 92, t, 0.9, '#ffc3d2', 26), ...shout('Чвак!', 262, 96, t, 1.7, '#ffc3d2', 30), ...shout('Шурх!', 300, 122, t, 2.15, '#d9f5b0', 26),
      ]
    },
  },
  /** A maple leaf for a glider, between two trunks */
  glider: {
    seconds: 2.95,
    hole: [128, 296],
    wind: [0.9, 2.4],
    hero: (t) => {
      if (t < 0.75) return poseAt([[0, WAIT], [0.5, 104, -46, { hop: 26 }], [0.75, 112, -46]], t)
      if (t < 2.45) {
        const k = (t - 0.75) / 1.7
        return { x: mix(112, 326, k), y: -46 - Math.sin(k * Math.PI) * 44 + k * k * 46 + Math.sin(t * 7) * 3, r: lean(t), moving: false }
      }
      return poseAt([[2.45, 326, 0], [2.95, END, 0, { hop: 6 }]], t)
    },
    still: [0.5, 2.45],
    back: (t, w) => [
      { x: 176, y: G, art: [both('M-13 40Q-9 -60 -11 -260H11Q8 -60 14 40Z', '#b98a62', DARK, 2.5), line('M-2 -60v-34M3 -120v-26', DARK, 2)] },
      { x: 104, y: G, art: STUMP(44, 22) },
      ...(() => {
        // a butterfly imitates every turn the other way round
        const p = poseAt(OAKS_OBSTACLES.glider.hero, Math.max(0.75, t - 0.12))
        const flap = 0.4 + Math.abs(Math.sin(t * 16 + w * 3)) * 0.6
        const x = t < 0.75 ? 150 + Math.sin(w * 0.8) * 5 : p.x + 52
        return [{ x, y: G + (t < 0.75 ? -104 + Math.sin(w * 1.7) * 5 : p.y - 8), r: -lean(t) * 1.5, art: [fill(`${oval(-8 * flap, -5, 8 * flap, 8)}${oval(8 * flap, -5, 8 * flap, 8)}`, '#b59cf2'), fill(`${oval(-6 * flap, 5, 6 * flap, 5)}${oval(6 * flap, 5, 6 * flap, 5)}`, '#ffc3d2'), line('M0 -9V8M0 -9l-4 -6M0 -9l4 -6', INK, 2)] }]
      })(),
    ],
    front: (t, w) => {
      const p = poseAt(OAKS_OBSTACLES.glider.hero, t)
      const held = t > 0.6
      const off = ramp(t, 2.45, 2.9)
      const a = (p.r * Math.PI) / 180
      const x = held ? p.x + 12 + Math.sin(a) * 66 + off * 24 : 112
      const y = held ? p.y - Math.cos(a) * 66 - off * 46 : -108
      return [
        { x, y: G + y, r: held ? p.r + off * 40 : Math.sin(w * 1.3) * 5, s: 1.08, o: 1 - off, art: [line('M0 12V32', '#e0893a', 3), ...MAPLE] },
        // the second trunk is nearer than the ant
        { x: 262, y: G, art: [both('M-12 40Q-9 -60 -10 -260H10Q8 -60 13 40Z', BARK, DARK, 2.5), line('M-3 -40v-30M3 -110v-26', DARK, 2)] },
        ...shout('Ві-і-і!', 214, 60, t, 1.1, '#fff', 30),
      ]
    },
  },
  /** The hint: a fluffy red bridge that can be tickled */
  tail: {
    seconds: 2.95,
    hole: [130, 290],
    hero: (t) => {
      if (t < 0.5) return poseAt([[0, WAIT], [0.5, onTail(0.08).x, onTail(0.08).y - 14, { hop: 22 }]], t)
      if (t < 1.65) {
        const k = 0.08 + ramp(t, 0.5, 1.5) * 0.46
        return { x: onTail(k).x, y: onTail(k).y - 18 + (t > 1.3 ? Math.sin(t * 46) * 2 : 0), moving: t < 1.45 }
      }
      const a: [number, number] = [onTail(0.54).x, onTail(0.54).y - 18]
      if (t < 2.4) return { ...flight(t, 1.65, 2.4, a, [328, 0], 34), r: ((t - 1.65) / 0.75) * 360 % 360, moving: false }
      return poseAt([[2.4, 328, 0], [2.95, END, 0, { hop: 6 }]], t)
    },
    still: [1.45, 2.4],
    back: (t, w) => {
      const tickle = t > 1.25 && t < 1.75 ? Math.sin(t * 46) * 5 : Math.sin(w * 1.3) * 2
      const up = ramp(t, 1.6, 1.85)
      const hide = ramp(t, 2.15, 2.7)
      const top = { x: mix(mix(TAIL.top[0], 150, up), 70, hide), y: mix(mix(TAIL.top[1] + tickle, -190, up), -120, hide) }
      const to = { x: mix(mix(TAIL.to[0], 236, up), 66, hide), y: mix(mix(TAIL.to[1], -176, up), -110, hide) }
      const at = (k: number) => ({ x: (1 - k) ** 2 * (TAIL.from[0] - 14) + 2 * k * (1 - k) * top.x + k * k * to.x, y: (1 - k) ** 2 * (TAIL.from[1] + 4) + 2 * k * (1 - k) * top.y + k * k * to.y })
      const nut = at(0.74)
      return [
        { x: 318, y: G, art: [both(box(-14, -38, 30, 42, 6), BARK, DARK, 3), both(oval(1, -38, 15, 5), '#f0d09a', DARK, 2)] },
        { y: G, art: fluff([TAIL.from[0] - 14, TAIL.from[1] + 4], top, to, 1 - hide * 0.4) },
        { x: nut.x, y: G + nut.y - 4, r: 30, s: 0.75, art: ACORN },
        // the tree where the owner of the tail sits
        { x: 74, y: G, art: [both('M-15 6Q-9 -60 -12 -120H14Q10 -60 17 6Z', BARK, DARK, 3)] },
      ]
    },
    front: (t, w) => [
      { x: 70, y: G - 78, r: Math.sin(w * 1.1) * 1.5 + (t > 1.3 && t < 2 ? Math.sin(t * 40) * 2 : 0), art: [fill(`${oval(-26, 4, 32, 24)}${oval(20, 6, 26, 22)}${oval(-4, -22, 36, 26)}`, GREEN), fill(`${oval(-18, -26, 14, 8)}${oval(16, 0, 9, 6)}`, '#8fd58f')] },
      ...shout('Хі-хі!', 96, 78, t, 1.3, '#ffc3d2', 30), ...shout('Хить!', 236, 44, t, 1.75, '#ffe08a', 30),
    ],
  },
} satisfies Record<string, Obstacle>

/* ---------- Lesson 4: the river ---------- */

const FISH = (f: string, wave = 0): Shape[] => [fill('M-16 0Q0 -12 14 0Q0 12 -16 0ZM12 0L24 -8V8Z', f), fill(oval(-8, -2, 2), INK), line(`M2 3l4 ${8 + wave}`, f, 4)]
const DRAGONFLY = (w: number): Shape[] => [line('M-14 2L10 -2', '#3f8fc2', 4), fill(oval(13, -3, 4.5), '#3f8fc2'), { ...fill(`${oval(2, -9 - Math.sin(w * 30) * 2, 4, 9)}${oval(-5, -8 + Math.sin(w * 30) * 2, 3.5, 8)}`, '#fff'), o: 0.85 }]
/** Water that is seen over the feet */
const overWater = (from: number, to: number, t: number): Item => ({ art: [{ ...WATER(from, to, t, '#7cc9f0'), o: 0.62 }] })
const glints = (from: number, to: number, t: number, speed = 30): Item => {
  const n = Math.max(1, Math.floor((to - from) / 60))
  return { art: [line(Array.from({ length: n }, (_, i) => {
    const x = from + 12 + ((i * 61 + t * speed) % (to - from - 40))
    return `M${x} ${G + 24 + (i % 2) * 14}h${14 + (i % 3) * 5}`
  }).join(''), '#d9f3ff', 3, 0.9)] }
}
const ROCK = (w: number, h: number, f = '#a9a3bd'): Shape[] => [both(`M${-w} 4Q${-w * 1.05} ${-h} ${-w * 0.2} ${-h}Q${w * 0.9} ${-h * 1.05} ${w} 4Z`, f, '#7d7694', 2.5), line(`M${-w * 0.4} ${-h * 0.6}q${w * 0.3} -5 ${w * 0.6} 0`, '#7d7694', 2, 0.7)]

const skierX = (t: number) => mix(126, 300, ramp(t, 0.8, 2.05))
const stride = (t: number) => Math.min(1, Math.max(0, (t - 1.05) / 1.25))
const heronNeck = (t: number) => ramp(t, 0.95, 1.4) * (1 - ramp(t, 2.3, 2.8))

const RIVER_OBSTACLES = {
  /** Behind a water strider on two splinters */
  waterski: {
    seconds: 2.95,
    hole: [104, 316],
    hero: [[0, WAIT], [0.5, 126, 8, { hop: 30 }], [0.8, 126, 8], [1.3, 188, 6, { r: -8 }], [1.65, 246, 6, { hop: 46, r: -4 }], [2.05, 300, 8, { r: -8 }], [2.35, 338, 0, { hop: 16 }], [2.95, END]],
    still: [0.4, 2.4],
    look: [[0, WAIT], [0.8, 110], [2.2, 300], [2.95, END]],
    back: (t, w) => {
      const p = poseAt(RIVER_OBSTACLES.waterski.hero, t)
      const go = t > 2.05 ? (t - 2.05) * 210 : 0
      const lead = t < 0.8 ? 196 : skierX(t) + 70 + go
      const leg = t > 0.8 ? Math.sin(t * 40) * 5 : Math.sin(w * 2) * 1.5
      return [
        { art: [WATER(104, 316, t + w * 0.3)] }, glints(104, 316, t * 4 + w * 0.5),
        { x: 222, y: G + 18, s: 0.8, art: ROCK(22, 22) },
        // a blade of grass is the rope
        ...(t < 2.1 ? [{ y: G, art: [line(t > 0.45 ? `M${p.x + 20} ${p.y - 18}Q${(p.x + lead) / 2 + 10} ${(t < 0.8 ? 12 : -2) + p.y * 0.4} ${lead - 16} 4` : `M140 2Q164 10 ${lead - 16} 4`, LEAF, 3)] }] : []),
        { x: lead, y: G + 6, o: lead > 372 ? 0 : 1, art: [line(`M-6 0L${-24 + leg} 9M0 0L${-6 - leg} 11M6 0L${26 - leg} 9M4 0L${16 + leg} 11`, INK, 2.2), both(oval(0, -2, 15, 6), '#7d8fc9', '#5566a8', 2), fill(oval(14, -5, 6.5), '#7d8fc9'), fill(`${oval(13, -7, 2.8)}${oval(18, -7, 2.6)}`, '#fff'), fill(`${oval(14, -7, 1.4)}${oval(19, -7, 1.3)}`, INK)] },
        // skis
        ...(t > 0.42 && t < 2.2 ? [{ x: p.x, y: G + p.y, r: p.r, art: [line('M-26 1H24Q30 0 33 -5M-20 5H28Q34 4 37 -1', '#d39a66', 4)] }] : []),
      ]
    },
    front: (t, w) => {
      const heart = ramp(t, 1.9, 2.3)
      const spray = t > 0.85 && t < 2.1
      return [
        ...(spray ? Array.from({ length: 6 }, (_, i) => ({ x: skierX(t) - 30 - ((t * 190 + i * 13) % 46), y: G + 10 - ((t * 120 + i * 17) % 26), o: 0.85, art: [fill(oval(0, 0, 2.6 + i % 3), '#e9f8ff')] })) : []),
        overWater(104, 316, t + w * 0.3),
        // the wake closes into a heart
        ...(heart ? [{ x: 190, y: G + 36, s: 0.5 + heart * 0.7, o: heart * (1 - ramp(t, 2.8, 2.95)), art: [line('M0 12Q-44 -6 -20 -13Q-4 -17 0 -5Q4 -17 20 -13Q44 -6 0 12Z', '#fff', 3.5)] }] : []),
        ...shout('Вж-ж-ж!', 214, 92, t, 1.05, '#fff', 32),
      ]
    },
  },
  /** Two reeds for stilts; the fish make way */
  stilts: {
    seconds: 2.95,
    hole: [98, 306],
    hero: (t) => {
      if (t < 1.05) return poseAt([[0, WAIT], [0.45, 118, -60, { hop: 24 }], [0.7, 120, -60, { r: 11 }], [0.92, 120, -60, { r: -11 }], [1.05, 120, -60]], t)
      if (t < 2.3) return { x: 120 + stride(t) * 170, y: -60 - Math.abs(Math.sin(stride(t) * Math.PI * 4)) * 5, r: Math.sin(stride(t) * Math.PI * 4) * 5, moving: false }
      return poseAt([[2.3, 290, -60], [2.6, 332, 0, { hop: 14 }], [2.95, END]], t)
    },
    still: [0.35, 2.6],
    back: (t, w) => {
      const p = poseAt(RIVER_OBSTACLES.stilts.hero, t)
      const k = stride(t)
      const fall = ramp(t, 2.35, 2.75)
      const feet = [0, 1].map((i) => {
        const s = k * 2 + i * 0.5
        const half = Math.floor(s) + ramp(s % 1, 0.5, 1)
        return { x: 112 + i * 12 + Math.min(1, Math.max(0, (half - i * 0.5) / 2)) * 172, lift: t > 1.05 && t < 2.3 ? pulse(s % 1, 0.5, 1) * 16 : 0 }
      })
      return [
        { art: [WATER(98, 306, t + w * 0.3)] }, glints(98, 306, w * 0.6),
        ...[168, 210, 252].map((x, i) => {
          // the fish look up at two long legs and politely make way
          const near = Math.max(0, 1 - Math.abs(p.x - x) / 46) * (t > 1 ? 1 : 0)
          return { x: x + Math.sin(w * 0.7 + i * 2) * 8 + near * (i % 2 ? 26 : -26), y: G + 31 + (i % 2) * 7, s: 0.72, flip: i === 1, art: FISH(['#ff9f6b', '#ffd05c', '#ff8fb1'][i]!) }
        }),
        ...feet.map((foot, i) => t < 2.35
          ? { y: G, art: [line(`M${foot.x} ${30 - foot.lift}L${t < 0.4 ? foot.x + (i ? 3 : -2) : p.x - 5 + i * 14} ${t < 0.4 ? -84 + Math.sin(w + i) * 1 : p.y - 22}`, '#b9a05c', 5), ...(t < 0.4 ? [fill(oval(foot.x + (i ? 3 : -2), -88, 5, 13), '#8a5a3a')] : [fill(oval(p.x - 5 + i * 14, p.y - 24, 4.5, 9), '#8a5a3a')])] }
          : { x: 276 + i * 8, y: G + 18, r: (i ? 1 : -1) * fall * 68, art: [line('M0 8V-100', '#b9a05c', 5), fill(oval(0, -104, 4.5, 9), '#8a5a3a')] }),
      ]
    },
    front: (t, w) => [
      overWater(98, 306, t + w * 0.3),
      ...[1.36, 1.67, 1.98, 2.28].flatMap((at, i) => splash(140 + i * 46, G + 14, t, at, 5)),
      ...shout('Ой-ой!', 130, 66, t, 0.6, '#ffe08a', 26), ...shout('Плюх!', 176, 80, t, 1.4, '#fff', 26), ...shout('Плюх!', 262, 76, t, 1.95, '#fff', 26),
    ],
  },
  /** Through a waterfall; there is time to wash the antennae */
  waterfall: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.6, 120], [1, 196], [1.15, 200, 0, { face: -1 }], [1.6, 200, 0, { hop: 5, hops: 3, face: -1 }], [1.7, 201, 0, { face: 1 }], [2.15, 304], [2.6, 308, 0, { hop: 5, hops: 3 }], [2.95, END]],
    back: (_, w) => [
      { x: 202, y: G, art: [
        both('M-112 6Q-98 -50 -104 -110Q-100 -170 -84 -400H86Q98 -170 104 -116Q98 -54 114 6Z', '#a9a3bd', '#7d7694', 3), fill('M-74 4V-400H74V4Z', '#6d7fa8'),
        line('M-96 -60q12 -6 18 4M-98 -130q10 8 20 4M82 -40q10 -8 18 0M84 -140q10 -6 14 2', '#7d7694', 3), fill(`${oval(-94, -2, 20, 9)}${oval(98, -1, 18, 8)}${oval(-90, -96, 12, 6)}${oval(92, -88, 12, 6)}`, GREEN),
        fill(`${oval(-30, -3, 12, 7)}${oval(22, -4, 15, 8)}${oval(48, -2, 9, 5)}`, '#8f9cc2'),
      ] },
      { x: 202, y: G, o: 0.5, art: [line([-40, 0, 40].map((x, i) => `M${x} ${-400 + ((w * 120 + i * 90) % 60)}V-10`).join(''), '#bfe6fb', 6)] },
    ],
    front: (t, w) => {
      const p = poseAt(RIVER_OBSTACLES.waterfall.hero, t)
      const clock = w + t * 0.6
      const curl = ramp(t, 2.05, 2.15) * (1 - ramp(t, 2.65, 2.75))
      const shake = t > 2.2 && t < 2.65
      return [
        { x: 202, y: G, art: [
          { ...fill('M-72 2V-400H72V2Z', '#a8dcf7'), o: 0.86 },
          line([-60, -38, -14, 10, 34, 58].map((x, i) => `M${x} ${-390 + ((clock * 260 + i * 37) % 74)}v60M${x + 6} ${-250 + ((clock * 260 + i * 53) % 74)}v44M${x - 2} ${-130 + ((clock * 260 + i * 29) % 74)}v36`).join(''), '#fff', 5, 0.85),
        ] },
        { x: 202, y: G, art: [fill([-74, -50, -24, 4, 30, 54, 76].map((x, i) => oval(x, 1 + Math.sin(clock * 3 + i) * 2, 17, 11)).join(''), '#fff'), fill([-60, -10, 42].map((x, i) => oval(x, -9 + Math.sin(clock * 4 + i * 2) * 3, 10, 7)).join(''), '#fff', 0.8)] },
        // the antennae dry up in curls, for a moment
        ...(curl ? [{ x: p.x, y: G + p.y, o: curl, art: [line('M16 -42q-6 -8 0 -12q7 -2 6 4q-3 5 -7 1M25 -42q0 -9 7 -9q7 2 3 7q-5 3 -6 -2', '#a84a28', 2.6)] }] : []),
        ...(shake ? Array.from({ length: 9 }, (_, i) => ({ x: p.x + Math.cos(i * 0.7) * (22 + ((t * 90 + i * 11) % 34)), y: G - 22 - Math.sin(i * 0.7) * (16 + ((t * 80 + i * 13) % 30)), art: [drop(0, 0, 2.6, '#8fd1f2')] })) : []),
        ...shout('Ш-ш-ш!', 202, 70, t, 0.95, '#fff', 36), ...shout('Фр-р-р!', 306, 112, t, 2.1, '#bfe8ff', 30),
      ]
    },
  },
  /** A heron asleep on one leg is a slide */
  heron: {
    seconds: 2.95,
    hole: [112, 292],
    hero: [[0, WAIT], [0.5, 138, -62, { hop: 26 }], [0.75, 168, -104, { hop: 10 }], [1.35, 196, -102], [1.9, 284, -44, { r: 34 }], [2.1, 306, -32, { r: 12 }], [2.45, 336, 0, { hop: 18 }], [2.95, END]],
    still: [0.4, 2.45],
    back: (t, w) => {
      const n = heronNeck(t)
      const breath = Math.sin(w * 1.2) * 1.5
      const head = { x: mix(176, 292, n), y: mix(-92, -30, n) + breath * (1 - n) }
      const swap = ramp(t, 2.5, 2.8)
      return [
        { art: [WATER(112, 292, t + w * 0.3)] }, glints(112, 292, w * 0.5), { x: 250, y: G + 22, s: 0.8, art: ROCK(20, 20) }, { x: 134, y: G + 20, s: 0.7, art: ROCK(24, 22) },
        { y: G, art: [
          line(`M${mix(172, 182, swap)} -62V30`, '#e8a24a', 4.5), line(`M${mix(184, 170, swap)} -62L${mix(200, 186, swap)} -34L${mix(184, 172, swap)} -24`, '#e8a24a', 4.5),
          fill('M128 -62Q106 -50 96 -36Q122 -40 140 -50Z', '#8fa8d0'),
          both(`M126 -70Q140 ${-100 - breath} 178 ${-98 - breath}Q212 -96 212 -76Q204 -54 168 -54Q138 -54 126 -70Z`, '#b9cdea', '#8fa8d0', 2.5),
          // the neck: folded while asleep, a slide when stretched
          line(`M204 -82Q${mix(226, 250, n)} ${mix(-130, -92, n)} ${head.x} ${head.y}`, '#8fa8d0', 17), line(`M204 -82Q${mix(226, 250, n)} ${mix(-130, -92, n)} ${head.x} ${head.y}`, '#cfdef5', 13),
        ] },
        { x: head.x, y: G + head.y, r: mix(150, 24, n), art: [both('M6 -5L40 1L6 6Z', '#ffc05c', '#e0983a', 2), fill(oval(0, 0, 12, 10), '#cfdef5'), line('M-6 -7Q-20 -12 -28 -4', INK, 3.5), line(n > 0.5 ? 'M-1 -2q4 4 8 0' : 'M-1 2q4 -4 8 0', INK, 2.2)] },
        { y: G, art: [fill(`M134 -70Q146 ${-92 - breath} 180 ${-88 - breath}Q196 -80 184 -70Q156 -58 134 -70Z`, '#9db6dc'), line('M146 -70q14 6 30 0M156 -64q10 4 20 0', '#8fa8d0', 2)] },
      ]
    },
    front: (t, w) => [
      overWater(112, 292, t + w * 0.3),
      ...(t < 0.4 || t > 2.75 ? [{ x: 196, y: G - 108 - ((w * 9) % 22), s: 0.9, o: 1 - ((w * 9) % 22) / 22, art: [{ text: 'z', size: 18, f: '#8f84c4' }] }] : []),
      ...shout('Уі-і-і!', 250, 70, t, 1.4, '#ffe08a', 32),
    ],
  },
  /** The log from lesson 1 again, but now the water is fast: it turns backwards first */
  rapids: {
    seconds: 2.95,
    hole: [104, 308],
    // backwards he runs without turning round
    hero: t => ({ ...poseAt([[0, WAIT], [0.5, 156, -12, { hop: 26 }], [1.1, 128, -12], [1.25, 126, -12], [2.35, 282, -12], [2.95, END, 0, { hop: 26 }]], t), face: 1 }),
    look: [[0, WAIT], [0.6, 110], [1.2, 110], [2.95, END]],
    back: (t, w) => {
      const x = poseAt([[0, 156], [0.5, 156], [1.1, 128], [1.25, 126], [2.35, 282], [2.95, 292]], t).x
      const roll = t ? x * 1.1 + (t < 1.2 ? -t * 60 : t * 40) : w * 26
      const jump = (t - 1.3) / 1
      return [
        { art: [WATER(104, 308, (t + w) * 2.4, '#4fb0e6')] }, glints(104, 308, w * 2.6 + t * 4),
        ...(jump > 0 && jump < 1 ? [{ x: 186 + jump * 84, y: G + 14 - Math.sin(jump * Math.PI) * 74, r: -40 + jump * 90, flip: true, art: FISH('#ff9f6b', Math.sin(t * 40) * 6) }] : []),
        { x, y: G + 3, r: Math.sin(w * 3 + t * 9) * 4, art: [both(box(-36, -12, 72, 25, 12), BARK, DARK, 3), line([0, 1, 2].map(i => `M-22 ${-8 + (((roll + i * 8) % 22) + 22) % 22}h${28 + i * 5}`).join(''), DARK, 2), both(oval(30, 0, 6, 11), '#f0d09a', DARK, 2)] },
      ]
    },
    front: (t, w) => [
      { art: [line([0, 1, 2, 3].map(i => `M${118 + ((i * 53 + w * 62 + t * 90) % 168)} ${G + 20 + (i % 2) * 15}q8 -6 16 0`).join(''), '#fff', 3.5)] },
      ...shout('Ой-ой-ой!', 150, 96, t, 0.55, '#ffe08a', 28), ...shout('Є!', 282, 110, t, 2.05, '#d9f5b0', 34),
    ],
  },
  /** An otter on its back is the friendliest ferry */
  otter: {
    seconds: 2.95,
    hole: [100, 308],
    hero: [[0, WAIT], [0.45, 92], [0.85, 162, -4, { hop: 34 }], [1.05, 162, -2], [2.05, 252, -2], [2.45, 330, 0, { hop: 30 }], [2.65, 332, 0, { face: -1 }], [2.95, END, 0, { face: 1 }]],
    still: [0.5, 2.45],
    back: (t, w) => {
      const x = poseAt([[0, 162], [1.05, 162], [2.05, 252], [2.95, 256]], t).x
      const bob = Math.sin(w * 1.4 + t * 5) * 2
      const toss = t < 0.2 ? Math.abs(Math.sin(w * 1.8)) * 20 : 0
      return [
        { art: [WATER(100, 308, t + w * 0.3)] }, glints(100, 308, w * 0.5),
        { x, y: G + 12 + bob, art: [
          line(`M-50 4Q-74 ${8 + Math.sin(w * 2 + t * 9) * 5} -86 ${-2 + Math.sin(w * 2 + t * 9) * 5}`, '#8a6248', 11), fill(oval(-2, 4, 54, 17), '#a67a5b'), fill(oval(-4, -2, 40, 11), '#ecd3b4'),
          line('M-42 -4l-8 -11M-34 -5l-5 -12', '#8a6248', 7), fill(`${oval(38, -23, 5)}${oval(58, -23, 5)}`, '#8a6248'), fill(oval(49, -10, 18, 15), '#a67a5b'), fill(oval(51, -5, 10, 7), '#ecd3b4'),
          ...(t > 0.9 && t < 2.1 ? [shut(-13, 6, 48)] : [eyes(-13, 6, 48, 2)]), fill(oval(50, -8, 3.4, 2.4), INK), line('M62 -5l10 -3M62 -2l10 1', '#8a6248', 1.5),
        ] },
        // the stone she plays with; now there is something better to hold
        { x: x + 6 - ramp(t, 0.15, 0.45) * 40, y: G - 6 - toss + ramp(t, 0.15, 0.45) * 22 - pulse(t, 0.15, 0.5) * 22, o: 1 - ramp(t, 0.42, 0.5), art: [fill(oval(0, 0, 7, 5.5), '#8f84a8'), fill(oval(-2, -2, 2.4, 1.6), '#cfc6e0')] },
      ]
    },
    front: (t, w) => {
      const x = poseAt([[0, 162], [1.05, 162], [2.05, 252], [2.95, 256]], t).x
      const bob = Math.sin(w * 1.4 + t * 5) * 2
      const clap = t > 0.25 && t < 0.6 ? Math.abs(Math.sin(t * 26)) * 10 : 0
      const hug = ramp(t, 0.85, 1.05) * (1 - ramp(t, 2, 2.15))
      const five = pulse(t, 2.45, 2.85)
      return [
        { x, y: G + 12 + bob, art: [line(`M30 0Q${mix(22, 16, hug)} ${-14 - clap - five * 20} ${mix(8, -4, hug) + five * 62} ${-10 - clap * 0.4 - hug * 8 - five * 14}M20 4Q10 -4 ${-2 - hug * 12} ${-6 - clap * 0.3 - hug * 2}`, '#8a6248', 8)] },
        overWater(100, 308, t + w * 0.3),
        ...(five > 0.5 ? [{ x: 322, y: G - 34, s: five, art: [line('M0 -12v-9M10 -7l7 -6M-10 -7l-7 -6', '#ffe08a', 4)] }] : []),
        ...shout('Плесь!', 168, 116, t, 0.25, '#fff', 28), ...shout('Дай п\'ять!', 300, 104, t, 2.1, '#ffe08a', 28),
      ]
    },
  },
} satisfies Record<string, Obstacle>

/* ---------- Places ---------- */

/** An old trunk that goes up out of the picture */
const trunk = (f: string, edge: string, w: number): Shape[] => [fill(`M${-w * 1.7} 4Q${-w * 0.9} -18 ${-w} -70V-420H${w}V-70Q${w * 0.9} -18 ${w * 1.7} 4Z`, f), line(`M${-w * 0.4} -60v-46M${w * 0.35} -110v-38M${-w * 0.2} -170v-30`, edge, 3)]
const bough = (f: string, light: string): Shape[] => [fill(`${oval(-70, 0, 62, 34)}${oval(0, 8, 70, 38)}${oval(74, -2, 64, 34)}`, f), fill(`${oval(-60, 12, 24, 9)}${oval(22, 22, 26, 9)}${oval(90, 10, 18, 7)}`, light)]
const SUNSPOT: Shape[] = [fill(oval(0, 0, 26, 5), '#dff2a0', 0.85), fill(oval(36, 5, 13, 3), '#dff2a0', 0.85)]
const REEDS: Shape[] = [line('M-12 4Q-13 -24 -10 -44M2 4V-58M14 4Q16 -20 13 -36', '#7aa85a', 3.5), fill(`${oval(-10, -48, 4, 11)}${oval(2, -63, 4.5, 12)}${oval(13, -40, 3.5, 10)}`, '#8a5a3a')]

const ROOMS = {
  /** Under the crowns: green light, spots of sun, trunks older than anybody */
  oaks: {
    wall: '#d4edc0', sky: ['#a5d8c0', '#cdeac0', '#f2f7cf'], stripe: '', floor: '#79b763', board: '#a9d888', pit: '#39734f',
    far: (c, w) => [
      ...along(c * 0.06, 96, 1, [trunk('#b9d6ae', '#a6c79c', 9), trunk('#c3ddb6', '#b0cfa4', 12)]),
      ridge(c * 0.08, 186, '#a9d3a0', 260, 34),
      ...along(c * 0.2, 250, 1, [trunk('#b79b7c', '#9d8265', 24), trunk('#ad9273', '#957a5e', 20)]),
      // shafts of sun, slowly breathing
      ...[0, 1, 2].map(i => ({ x: ((i * 300 + 120 - c * 0.14) % 900 + 900) % 900 + FROM + 200, y: -40, o: 0.3 + Math.sin(w * 0.5 + i * 2) * 0.08, art: [fill('M0 -60H46L-40 246H-130Z', '#fffbd0')] })),
      ...along(c * 0.2 + 90, 190, 1, [bough('#7cc07c', '#9bd58e'), bough('#6fb573', '#8fcc85')], 4),
      { art: [fill('M-420 -900H920V-22H-420Z', '#6fb573')] },
    ],
    decor: i => [{ x: 8, y: G + 4, art: i % 2 ? TUFT : [line('M0 4V-8', '#e2cfb4', 6), both('M-13 -6Q-11 -18 0 -18Q11 -18 13 -6Q0 -2 -13 -6Z', '#d98c5f', '#fff', 1.5)] }, { x: 92 + (i % 3) * 60, y: G + 20, art: SUNSPOT }, { x: 226 - (i % 2) * 90, y: G + 36, art: i % 2 ? SUNSPOT : TUFT }, { x: 286, y: G + 30, r: 70, s: 0.8, art: ACORN }],
  },
  /** Noon at the river: high sun, sparkling water, warm sand */
  river: {
    wall: '#bfe8fb', sky: ['#4fb4f0', '#a5defa', '#eafaf5'], stripe: '', floor: '#e3cb92', board: '#f4e3b4', pit: BLUE,
    far: (c, w) => [
      { x: 250, y: 4, art: [fill(oval(0, 0, 130), 'glow'), fill(oval(0, 0, 30), '#ffdf6b')] },
      ...[0, 1, 2].map(i => ({ x: ((i * 420 + w * 4 - c * 0.06) % 1300 + 1300) % 1300 + FROM, y: 58 + (i % 2) * 24, s: 0.7 + i * 0.12, o: 0.85, art: [fill(`${oval(-22, 0, 20, 13)}${oval(0, -8, 24, 18)}${oval(24, 0, 21, 13)}`, '#fff'), fill(box(-38, 0, 78, 13, 6), '#fff')] })),
      ridge(c * 0.05, 152, '#b9e3c6', 300, 64),
      ...along(c * 0.12, 82, 0.62, [round('#8fd3a0', '#aee3b0', '#bca68c'), pine('#82c896', '#9ddaa9', '#bca68c'), round('#9adaa8', '#b8e8ba', '#bca68c')], 172),
      // the river itself goes along behind the road
      { art: [fill(box(FROM, 168, 1340, 44), '#74c8f2'), fill(box(FROM, 166, 1340, 5), '#d3efb8')] },
      { art: [line(Array.from({ length: 16 }, (_, i) => `M${((i * 91 + w * 9 - c * 0.22) % 1340 + 1340) % 1340 + FROM} ${178 + (i * 7) % 21}h${18 + (i % 3) * 12}`).join(''), '#e4f7ff', 3)] },
      ...along(c * 0.3 + 40, 210, 0.85, [REEDS, [...ROCK(22, 18, '#b9b3cb')], REEDS]),
      { x: 150 + Math.sin(w * 0.6) * 60, y: 112 + Math.sin(w * 1.3) * 14, flip: Math.cos(w * 0.6) < 0, art: DRAGONFLY(w) },
    ],
    decor: i => [{ x: 8, y: G + 4, art: i % 2 ? PEBBLES : REEDS }, { x: 84 + (i % 3) * 60, y: G + 30, art: i % 2 ? TUFT : PEBBLES }, { x: 250 - (i % 2) * 50, y: G + 38, art: PEBBLES }],
  },
} satisfies Record<string, Room>

/* ---------- Finale 3: the lost acorns have grown ---------- */

const DUG = [{ x: 214, at: 0.15 }, { x: 330, at: 1.1 }]
const YOUNG = [{ x: 250, h: 96, at: 5 }, { x: 302, h: 74, at: 6.2 }, { x: 196, h: 82, at: 6.45 }, { x: 352, h: 104, at: 6.7 }, { x: 144, h: 66, at: 6.9 }, { x: 402, h: 80, at: 7.1 }, { x: 96, h: 92, at: 7.3 }, { x: 444, h: 98, at: 7.5 }, { x: 48, h: 72, at: 7.65 }, { x: 274, h: 52, at: 7.8 }]
/** A little oak `k` grown, the half of its acorn still on top as a cap */
const SAPLING = (h: number, k: number): Shape[] => {
  const top = -10 - (h - 10) * k
  const size = 0.25 + k * 0.75
  return [
    line(`M0 4V${top}`, k > 0.4 ? BARK : LEAF, 3 + k * 3),
    fill(`${oval(-11 * size, top + 7, 12 * size, 8 * size)}${oval(11 * size, top + 6, 12 * size, 8 * size)}${oval(-15 * size, top + 24 * k, 13 * size, 9 * size)}${oval(15 * size, top + 25 * k, 13 * size, 9 * size)}${oval(0, top - 4 * size, 14 * size, 11 * size)}`, k > 0.4 ? '#69c46f' : LIGHT),
    fill(oval(-4 * size, top - 7 * size, 6 * size, 3.5 * size), '#a5e08f'),
    both(`M${-7.5} ${top - 12 * size}Q${-6} ${top - 12 * size - 9} 0 ${top - 12 * size - 9}Q6 ${top - 12 * size - 9} 7.5 ${top - 12 * size}Z`, '#a8714b', DARK, 1.5), line(`M0 ${top - 12 * size - 9}v-4`, DARK, 2),
  ]
}
const acornFinale: Finale = {
  hero: [[0, WAIT], [1.4, 112], [2.6, 112], [3.5, 206], [4, 206, 0, { face: 1 }], [4.3, 212, 0, { face: 1 }], [4.7, 206, 0, { hop: 12, face: 1 }], [6.2, 206, 0, { face: 1 }], [7.4, 180, 0, { face: 1 }], [8.5, 180, 0, { hop: 14, hops: 2, face: 1 }], [9.8, 340, 0, { hop: 10, hops: 4 }], [11, 230, 0, { hop: 14, hops: 3 }]],
  back: (t) => {
    const lantern = ramp(t, 8.3, 11)
    return [
      { x: 520 - lantern * 190, y: 38 + Math.sin(t * 2) * 5, s: 0.95, r: Math.sin(t * 2) * 8, art: [fill(oval(0, 14, 38), 'glow'), ...lamp('#7ed07f')] },
      ...YOUNG.filter((_, i) => i).map(({ x, h, at }) => {
        const k = ramp(t, at + 0.15, at + 1.2)
        return t > at ? { x, y: G, s: ramp(t, at, at + 0.2), r: Math.sin(t * 6 + x) * 3 * (1 - k * 0.6), art: SAPLING(h, k) } : { x, y: G, o: 0, art: [] }
      }),
    ]
  },
  front: (t) => {
    const first = YOUNG[0]!
    const k = 0.04 + ramp(t, 5.2, 6.8) * 0.96
    const digging = DUG.some(d => t > d.at && t < d.at + 0.85)
    const joy = t > 8.3
    // from one hole to the next, then down on the ground, and at the end from tree to tree
    const p = joy
      ? poseAt([[8.3, 290, 0], [8.8, 302, -84, { hop: 16 }], [9.3, 352, -116, { hop: 26 }], [9.8, 402, -92, { hop: 26 }], [10.4, 444, -110, { hop: 24 }], [11, 402, -92, { hop: 28 }]], t)
      : poseAt([[0, 214], [0.9, 214], [1.15, 330, 0, { hop: 22 }], [1.95, 330], [2.4, 292], [8.3, 290]], t)
    const sad = t > 2.4 && t < 5
    const head = digging ? 24 + Math.sin(t * 30) * 5 : 0
    return [
      ...DUG.map(d => ({ x: d.x - 22, y: G + 12, s: ramp(t, d.at, d.at + 0.4), art: [fill(oval(0, 0, 19, 6), '#5f4a35'), fill(oval(22, 0, 12, 6), '#9a6f4a')] })),
      ...DUG.flatMap(d => (t > d.at && t < d.at + 0.95
        ? Array.from({ length: 7 }, (_, i) => {
            const f = ((t - d.at) * 2.6 + i / 7) % 1
            return { x: d.x - 14 + f * (34 + i * 7), y: G + 4 - Math.sin(f * Math.PI) * (34 + (i % 3) * 14), art: [fill(oval(0, 0, 3.6), '#9a6f4a')] }
          })
        : [])),
      { x: first.x, y: G + 4, r: t > 4.2 && t < 5.2 ? Math.sin(t * 16) * 9 : 0, s: 1.1, art: SAPLING(first.h, k) },
      { x: p.x, y: G + 6 + p.y, r: joy ? 0 : -head, flip: p.face > 0 && (joy || (t > 0.9 && t < 1.2)), s: 1.12, art: t > 0.3 && t < 5.6 ? SAD_SQUIRREL : SQUIRREL },
      // wrapped up in her own tail
      ...(sad ? [{ x: p.x, y: G + 6, s: 1.12 * ramp(t, 2.4, 2.8), art: [line('M22 -8Q-4 2 -17 -12', '#e08a4c', 15), line('M20 -9Q-3 -1 -15 -12', '#f2ad74', 5)] }] : []),
      ...(t > 2.8 && t < 5.6 ? [{ x: p.x - 13, y: G - 26 + ((t * 16) % 16), o: 0.95, art: [drop(0, 0, 3, '#7cc4f2')] }] : []),
      ...shout('Нема…', 232, 112, t, 0.45, '#fff', 26), ...shout('І тут нема…', 340, 108, t, 1.4, '#fff', 26), ...shout('Де ж вони?!', 300, 104, t, 2.45, '#ffc3d2', 30),
      ...shout('Глянь!', 206, 110, t, 4.4, '#ffe08a', 30), ...shout('О!', 300, 110, t, 5.7, '#d9f5b0', 34), ...shout('Вони виросли!', 240, 70, t, 7.5, '#ffe08a', 34),
    ]
  },
}

/* ---------- Finale 4: a house without a door ---------- */

const LODGE = { x: 232, w: 92, h: 128 }
const DOOR = { x: 250, y: -44, r: 27 }
/** Sticks of the house, always the same ones */
const STICKS = Array.from({ length: 34 }, (_, i) => {
  const row = Math.floor(i / 7)
  const half = LODGE.w * Math.cos((row / 5.4) * 1.45)
  const x = -half + ((i % 7) + 0.5) * (half / 3.5)
  return { x, y: -10 - row * 23 - (i % 3) * 4, r: ((i * 47) % 36) - 18, f: ['#b98058', '#a8714b', '#c99468'][i % 3]! }
})
const lodge = (part: 'low' | 'top'): Shape[] => [
  part === 'low' ? both(`M${-LODGE.w - 6} 4Q${-LODGE.w} -44 ${-LODGE.w * 0.8} -62H${LODGE.w * 0.8}Q${LODGE.w} -44 ${LODGE.w + 6} 4Z`, '#8a5a3a', DARK, 3) : both(`M${-LODGE.w * 0.82} -56Q${-LODGE.w * 0.5} ${-LODGE.h} 0 ${-LODGE.h}Q${LODGE.w * 0.5} ${-LODGE.h} ${LODGE.w * 0.82} -56Z`, '#8a5a3a', DARK, 3),
  ...STICKS.filter(s => (part === 'low') === (s.y > -60)).map(s => both(`M${s.x - 24} ${s.y - s.r * 0.35}L${s.x + 24} ${s.y + s.r * 0.35}l1 8L${s.x - 23} ${s.y - s.r * 0.35 + 8}Z`, s.f, DARK, 1.5)),
]
const beaverFinale: Finale = {
  hero: [[0, WAIT], [1, 108], [3.3, 108], [3.5, 108, 0, { hop: 16 }], [4.3, 344], [4.45, 344, 0, { face: -1 }], [5.2, 196], [5.35, 196, 0, { face: 1 }], [6.2, 206, 0, { hop: 5, hops: 3, face: 1 }], [6.4, 196, 0, { face: 1 }], [7.4, 178, 0, { face: 1 }], [8.9, 178, 0, { hop: 16, hops: 3, face: 1 }], [9.5, 250, -38, { hop: 34 }], [10.2, 374, 2, { r: 22 }], [10.45, 404, 8, { hop: 12 }], [11, 404, 8]],
  still: [9.4, 11],
  back: (t) => {
    const last = poseAt([[0, 0, -142], [1.9, 0, -148], [2.5, 0, -124]], t)
    const closed = ramp(t, 2.1, 2.6)
    const knock = (t > 3.4 && t < 4.4) || (t > 6.3 && t < 7.3) ? Math.sin(t * 44) * 1.4 : 0
    const drawn = ramp(t, 5.4, 6.2)
    const open = t > 7.4
    const roar = t > 7.9 && t < 9.2 ? Math.abs(Math.sin(t * 11)) * 4 : 0
    const ringPath = Array.from({ length: 25 }, (_, i) => (i / 24) * drawn * Math.PI * 2 - Math.PI / 2).map((a, i) => `${i ? 'L' : 'M'}${DOOR.x + Math.cos(a) * DOOR.r} ${DOOR.y + Math.sin(a) * DOOR.r}`).join('')
    const slide = poseAt([[8.9, DOOR.x, DOOR.y + 14], [9.2, 262, -32], [9.85, 384, 4], [10.1, 446, 14, { hop: 14 }], [11, 452, 14]], t)
    const out = t > 8.9
    return [
      // the river in front of the house, with the lantern over it and in it
      { art: [WATER(366, 1000, t, BLUE), line(`M${384 + (t * 12) % 30} ${G + 30}h26M${440 - (t * 9) % 24} ${G + 22}h18`, '#e4f7ff', 3)] },
      ...(t > 8.8
        ? [
            { x: 530 - ramp(t, 8.8, 11) * 130, y: 36 + Math.sin(t * 2) * 5, s: 1.15, r: Math.sin(t * 2) * 8, art: [fill(oval(0, 14, 40), 'glow'), ...lamp('#7ed07f')] },
            { x: 530 - ramp(t, 8.8, 11) * 130, y: G + 44, s: 1, o: 0.4 * ramp(t, 9.2, 10), art: [fill(oval(0, 0, 15 + Math.sin(t * 7) * 2, 5), '#b5f0a8'), fill(oval(0, 8, 9, 3), '#b5f0a8')] },
          ]
        : []),
      // inside up to the chest, proud of the last branch
      ...(closed < 1 ? [{ x: LODGE.x, y: G - 52 + (t > 0.3 && t < 1.8 ? Math.abs(Math.sin(t * 6)) * -5 : 0) + closed * 34, s: 1.12, art: [...BEAVER, line(`M-16 -22Q${-34} -50 -26 ${t < 2 ? -78 - Math.sin(t * 9) * 4 : -70}M16 -22Q34 -50 26 ${t < 2 ? -78 + Math.sin(t * 9) * 4 : -70}`, '#b97b4b', 8)] }] : []),
      ...(closed ? [{ x: LODGE.x + knock, y: G - (1 - closed) * 30, o: closed, art: lodge('top') }] : []),
      { x: LODGE.x + knock, y: G, art: lodge('low') },
      { x: LODGE.x + last.x, y: G + last.y, r: t < 2 ? Math.sin(t * 9) * 5 : 0, art: [line('M-40 0H40M18 0L30 -12', '#c99468', 8), fill(oval(34, -15, 8, 5), GREEN)] },
      ...(open
        ? [
            { x: DOOR.x, y: G + DOOR.y, art: [both(oval(0, 0, DOOR.r), '#4a3040', DARK, 4)] },
            ...(out ? [] : [{ x: DOOR.x, y: G + DOOR.y + 40 - roar * 0.5 - ramp(t, 7.5, 7.9) * 6, s: 0.92, art: [fill(`${oval(-12, -54, 5)}${oval(12, -54, 5)}`, '#8f5f3a'), fill(oval(0, -42, 18, 15), '#b97b4b'), ...(roar ? [shut(-45, 7)] : [eyes(-45, 7)]), fill(oval(0, -39, 4, 3), INK), fill(`M-7 -35H7Q6 ${-27 + roar} 0 ${-27 + roar}Q-6 ${-27 + roar} -7 -35Z`, INK), fill(box(-5, -35, 10, 7, 1), '#fff'), cheeks(-38, 13)] }]),
            // the round piece is a slide now
            { x: mix(DOOR.x, 318, ramp(t, 7.4, 8.1)), y: G + mix(DOOR.y, -14, ramp(t, 7.4, 8.1)) - pulse(t, 7.4, 8.1) * 14, r: ramp(t, 7.4, 8.1) * 18, art: [both(`M${-DOOR.r - ramp(t, 8, 8.5) * 34} ${-4 - DOOR.r * (1 - ramp(t, 7.5, 8))}L${DOOR.r + ramp(t, 8, 8.5) * 36} ${-4 - DOOR.r * 0.5 * (1 - ramp(t, 7.5, 8))}V${6 + DOOR.r * 0.6 * (1 - ramp(t, 7.5, 8))}H${-DOOR.r - ramp(t, 8, 8.5) * 34}Z`, '#c99468', DARK, 2.5)] },
          ]
        : drawn ? [{ x: knock, y: G, art: [line(ringPath, INK, 4)] }] : []),
      ...(out ? [{ x: slide.x, y: G + slide.y, r: t < 9.85 ? 10 : 0, s: 0.95, flip: true, art: BEAVER }] : []),
      ...splash(404, G + 10, t, 9.85, 12), ...splash(420, G + 10, t, 10.25, 12),
    ]
  },
  front: (t) => {
    const p = poseAt(beaverFinale.hero, t)
    const gnaw = t > 6.35 && t < 7.4
    const ring = ramp(t, 6.35, 7.35) * Math.PI * 2 - Math.PI / 2
    return [
      // a piece of charcoal
      ...(t > 5.3 && t < 6.3 ? [{ x: p.x + 26, y: G + p.y - 26, r: 30, art: [line('M0 0L12 -5', INK, 5)] }] : []),
      ...(gnaw
        ? Array.from({ length: 8 }, (_, i) => {
            const f = (t * 3 + i / 8) % 1
            return { x: DOOR.x + Math.cos(ring) * DOOR.r + (i - 4) * 5 * f, y: G + DOOR.y + Math.sin(ring) * DOOR.r - 10 * f + f * f * 46, o: 1 - f * 0.6, art: [fill(oval(0, 0, 2.8), '#f0d09a')] }
          })
        : []),
      ...(t > 9.8 ? [{ art: [{ ...WATER(366, 1000, t, '#7cc9f0'), o: 0.75 }] }] : []),
      ...shout('Готово!', 232, 44, t, 2.5, '#ffe08a', 34), ...shout('Стук-стук!', 232, 96, t, 3.45, '#fff', 28), ...shout('Ой! А як вийти?', 236, 60, t, 4.25, '#ffc3d2', 30),
      ...shout('Хрум-хрум!', 250, 92, t, 6.4, '#f7dfae', 32), ...shout('ХА-ХА!', 240, 60, t, 8, '#ffe08a', 38), ...shout('Плюх!', 402, 130, t, 9.9, '#fff', 34), ...shout('Плюх!', 430, 100, t, 10.15, '#bfe8ff', 30),
    ]
  },
}

/* ---------- The lessons ---------- */

const f = FOREST_OBSTACLES as Record<keyof typeof FOREST_OBSTACLES, Obstacle>
/** The caterpillar of the forest swims in mud, here it is the river */
const caterpillar: Obstacle = { ...f.caterpillar, back: (t, w) => [...f.caterpillar.back(t, w).slice(0, -1), { art: [WATER(134, 290, t)] }] }
const a: Record<keyof typeof OAKS_OBSTACLES, Obstacle> = OAKS_OBSTACLES
const b: Record<keyof typeof RIVER_OBSTACLES, Obstacle> = RIVER_OBSTACLES
export const FOREST_NOON = {
  oaks: { room: ROOMS.oaks, finale: acornFinale, lantern: true, obstacles: [f.acorns, a.coneBall, f.hollow, a.catapult, a.raspberries, f.woodpecker, a.glider, a.tail] },
  river: { room: ROOMS.river, finale: beaverFinale, lantern: true, obstacles: [caterpillar, b.waterski, b.stilts, b.waterfall, b.heron, b.rapids, b.otter, f.beaver] },
} satisfies Record<string, Run>
