import type { Finale, Obstacle, Room } from './run'
import type { Item, Shape, Track } from './stage'
import { BLUE_LANTERN, FENNEC, GOLD, INK, ROSE, SAND, STONES, along, ding, grains, pair } from './desert-kit'
import { mix, pulse } from './forest-kit/draw'
import { FOLLOW, SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/** Desert, lesson 7 (docs/worlds/desert.md): evening inside the pyramid, spooky and merry. The finale: a kitten in the mummy */
const G = STAGE.ground
const END = WAIT + SLOT
const REST = FOLLOW + SLOT
const SKY = '#bfe3ff'
const PINK = '#ffd3d8'
const STONE = { light: '#d9a77c', main: '#bd8463', dark: '#8a5750', deep: '#4b3150' }
const CLOTH = { main: '#f8f1e2', edge: '#cfbfa6' }
const SUN = (f: string, r = 11): Shape[] => [line(Array.from({ length: 8 }, (_, i) => `M${(Math.cos(i * 0.785) * r * 1.35).toFixed(1)} ${(Math.sin(i * 0.785) * r * 1.35).toFixed(1)}L${(Math.cos(i * 0.785) * r * 1.75).toFixed(1)} ${(Math.sin(i * 0.785) * r * 1.75).toFixed(1)}`).join(''), f, 2.8), fill(oval(0, 0, r), f)]

/* ---------- 1. The wall that turns ---------- */

const TURNS = [0.6, 1.4, 2.05]
const angle = (t: number) => TURNS.reduce((sum, at) => sum + Math.PI * ramp(t, at, at + 0.4), 0)
const turned = (i: number) => TURNS[i]! + 0.2
const hides = (x: number, o: 0 | 1): [number, number, number, { o: 0 | 1 }] => [0, x, 0, { o }]
const gone = (from: number, to: number, a: number, b: number) => [[from, ...hides(a, 1).slice(1)], [from + 0.01, ...hides(a, 0).slice(1)], [to, ...hides(b, 0).slice(1)], [to + 0.01, ...hides(b, 1).slice(1)]] as [number, number, number, { o: 0 | 1 }][]
const leaner: Track = [[0, WAIT], [0.5, 168], [0.6, 170, 0, { r: 8 }], [0.78, 178], ...gone(turned(0), turned(1), 180, 226), [1.85, 234], [2.1, 246], [2.95, END]]
const leaner2: Track = [[0, FOLLOW], [0.55, 116], [1.2, 124], [1.4, 170], ...gone(turned(1), turned(2), 172, 214), [2.5, 240], [2.95, REST]]

/* ---------- 2. The hourglass ---------- */

const GLASS = { x: 190, y: -68 }
const lay = (t: number) => 100 * ramp(t, 1.75, 2.1)
const inGlass = (x: number, y: number, t: number) => {
  const a = (lay(t) * Math.PI) / 180
  const dx = x - GLASS.x
  const dy = y - GLASS.y
  return { x: GLASS.x + dx * Math.cos(a) - dy * Math.sin(a), y: GLASS.y + dx * Math.sin(a) + dy * Math.cos(a) }
}
/** Round and round in the sand, down through the neck, and out when the glass lies down */
const swirl = (start: number, d: number): Track => (t) => {
  const s = t - d
  const enter: Track = [[0, start], [0.4, 104 + (start < 0 ? -14 : 0)], [0.85, 168, -116, { hop: 34 }]]
  if (s < 0.85) return poseAt(enter, Math.max(0, s))
  if (t < 1.75) {
    const k = ramp(s, 0.85, 1.3)
    const fall = ramp(s, 1.2, 1.5)
    const a = s * 15
    return { x: GLASS.x + Math.cos(a) * 24 * (1 - k * 0.9), y: mix(-110 + 26 * k, -20, fall), r: Math.sin(a) * 14 * (1 - fall), face: Math.sin(a) > 0 && fall < 0.2 ? -1 : 1, moving: false }
  }
  const p = inGlass(GLASS.x + (d ? -10 : 10), -20, Math.min(t, 2.1))
  if (t < 2.1) return { ...p, moving: false }
  const out: Track = [[2.1, p.x, p.y], [2.35 + d * 0.5, d ? 252 : 268, -62], [2.65 + d * 0.5, d ? 294 : 334, 0, { hop: 10 }], [2.95, d ? REST : END]]
  return poseAt(out, t)
}

/* ---------- 3. Stairs that lie down ---------- */

const stepX = (i: number) => 84 + i * 26
const stepH = (i: number) => -14 * (i + 1)
const CHUTE = { x: 188, y: -56 }
const slope = (x: number) => Math.min(0, CHUTE.y * (1 - (x - CHUTE.x) / 112))
const climb = (start: number, d: number): Track => {
  const x = (i: number) => stepX(i) + 13
  return [[0, start], [0.22 + d, 70], ...[0, 1, 2, 3].map((i): [number, number, number, { hop: number }] => [0.4 + d + i * 0.17, x(i), stepH(i), { hop: 8 }]), [1.25 + d * 0.8, 184, -56], [1.35 + d * 0.8, 200, slope(200), { r: 26 }], [1.95 + d * 0.8, 290, -5, { r: 26 }], [2.08 + d * 0.8, start < 0 ? 302 : 306, 0], ...(start < 0 ? [] : [[2.5, 338] as [number, number]]), [2.95, start + SLOT]]
}

/* ---------- 4. The painted people ---------- */

const SKIRT = ['#4f9fe0', '#e0655f', '#3f9960', '#8a6fd1']
/** Walks to the right, the arms at right angles; `back` — the head looks the other way */
const PROFILE = (step: number, f: string, back: boolean): Shape[] => {
  const s = Math.sin(step) * 8
  const h = back ? -1 : 1
  return [
    line(`M-3 -26L${-3 - s} 0h7M3 -26L${3 + s} 0h7`, '#8a4a3a', 5), fill('M-12 -42H12L15 -20H-15Z', f), line('M-11 -37H11', GOLD, 3), fill('M-13 -60H13L8 -40H-8Z', '#8a4a3a'),
    line('M11 -57H25V-72M-11 -57H-25V-42', '#8a4a3a', 5), line('M25 -72h7M-25 -42h-7', '#8a4a3a', 4),
    fill(`M${-11 * h} -60L${-12 * h} -80Q0 -90 ${9 * h} -78L${7 * h} -60Z`, '#3b2a4f'), fill(oval(3 * h, -71, 8, 9), '#8a4a3a'), fill(`M${9 * h} -74l${6 * h} 4l${-5 * h} 3Z`, '#8a4a3a'), fill(oval(5 * h, -73, 3, 2.2), '#fff'), fill(oval(6 * h, -73, 1.3), INK), line(`M${-9 * h} -79H${9 * h}`, GOLD, 3),
  ]
}
const BEATS = [0.5, 0.95, 1.4, 1.85, 2.3]
/** Step, stop, step, stop */
const march = (from: number, to: number): Track => [[0, from], ...BEATS.flatMap((at, i): [number, number, number, { face?: 1 | -1 }][] => {
  const x = from + ((to - from) * (i + 1)) / 6
  return [[at - 0.12, x, 0, {}], [at + 0.08, x, 0, i === 2 ? { face: -1 } : {}]]
}), [1.72, from + (to - from) / 2 + 0.01, 0, { face: 1 }], [2.95, to]].sort((a, b) => (a[0] as number) - (b[0] as number)) as Track

/* ---------- 5. The ray and the mirrors ---------- */

const M1 = { x: 106, y: -30 }
const M2 = { x: 214, y: -132 }
const SHELL_AT = { x: 152, y: -22 }
const SEAL = { x: 284, y: -66 }
const ray = (a: { x: number, y: number }, b: { x: number, y: number }, k: number): Shape[] => {
  const d = `M${a.x} ${G + a.y}L${mix(a.x, b.x, k)} ${G + mix(a.y, b.y, k)}`
  return [line(d, '#ffe9a0', 15, 0.28), line(d, '#fff8d2', 5, 0.95)]
}
const MIRROR: Shape[] = [both(oval(0, 0, 21, 8), '#dff3ff', GOLD, 4), line('M-11 -2Q-3 -5 5 -4', '#fff', 3)]

/* ---------- 6. The sly floor ---------- */

const TILES = ['sun', 'cloud', 'sun', 'cloud', 'sun', 'cloud'] as const
const tileX = (i: number) => 118 + i * 32
const FALLS = [0, 1.02, 0, 1.4, 0, 1.6]
const careful: Track = [[0, WAIT], [0.35, 90], [0.6, tileX(0), 0, { hop: 18 }], [0.75, tileX(0)], [1, tileX(2), 0, { hop: 30 }], [1.12, tileX(2)], [1.38, tileX(4), 0, { hop: 30 }], [1.48, tileX(4)], [1.65, tileX(5), 0, { hop: 12 }], [1.95, tileX(5), 27], [2.35, 334, 0, { hop: 44 }], [2.95, END]]
const careful2: Track = [[0, FOLLOW], [0.7, 80], [0.95, tileX(0), 0, { hop: 16 }], [1.15, tileX(0)], [1.42, tileX(2), 0, { hop: 26 }], [1.6, tileX(2)], [1.88, tileX(4), 0, { hop: 26 }], [2.15, tileX(4)], [2.55, REST - 2, 0, { hop: 32 }], [2.95, REST]]
const PILLOW = (f: string): Shape[] => [both('M-24 8Q-30 -8 -22 -9Q0 -14 22 -9Q30 -8 24 8Q0 13 -24 8Z', f, '#fff', 2), line('M-5 -2q5 3 10 0', '#fff', 2, 0.8)]

/* ---------- 7. Fennec again ---------- */

const POT = (f: string): Shape[] => [both('M-17 -46Q-34 -32 -28 -10Q-24 2 -12 3H12Q24 2 28 -10Q34 -32 17 -46Z', f, STONE.dark, 2.4), both(box(-21, -52, 42, 9, 4), f, STONE.dark, 2.4), line('M-29 -24l10 6l10 -6l10 6l10 -6l10 6l8 -6', '#fff2d0', 3)]
const guide: Track = [[0, 122, -20], [0.75, 122, -20], [1.05, 162, 0, { hop: 34 }], [2.05, 256, 0, { hop: 16, hops: 4 }], [2.45, 276, -92, { hop: 18 }], [2.6, 276, -92]]
const WINDOW = (shine = 0): Shape[] => [both('M-24 26V-12Q0 -36 24 -12V26Z', '#2c3578', STONE.dark, 4), ...(shine ? [] : [fill(`${oval(-10, -8, 1.6)}${oval(9, 4, 2)}${oval(4, -14, 1.3)}${oval(-12, 12, 1.3)}`, '#fff6c9')])]

/* ---------- 8. The white ribbon ---------- */

const pull = (t: number) => -13 * pulse(t, 0.5, 0.8) + 9 * pulse(t, 0.8, 1.05)
const skis = (dx: number) => (t: number) => ({ x: dx + 104 + pull(t) + 196 * ramp(t, 1.05, 2.3), y: -2, r: t > 1.05 && t < 2.3 ? 5 : 0, moving: false })
const PAWS = [0, 1, 2, 3, 4, 5, 6]

/** Out of the whole mummy remains this: red, small and very surprised */
export const KITTEN = (mood: 'wow' | 'happy', tail = 0): Shape[] => [
  line(`M16 -6Q34 -6 ${32 + tail * 5} -24`, '#f0954a', 7), both('M-18 1Q-22 -28 0 -30Q22 -28 18 1Z', '#f7a859', '#c9702f', 2.2), fill(oval(0, -10, 10, 10), '#fff0dc'), fill(`${oval(-9, 0, 7, 4)}${oval(9, 0, 7, 4)}`, '#fff0dc'),
  both('M-20 -44L-21 -66L-5 -56ZM20 -44L21 -66L5 -56Z', '#f7a859', '#c9702f', 2.2), fill('M-17 -50L-18 -60L-9 -55ZM17 -50L18 -60L9 -55Z', ROSE), both(oval(0, -40, 22, 18), '#f7a859', '#c9702f', 2.2), line('M-4 -57v7M4 -57v7M0 -58v9', '#c9702f', 2.6), fill(oval(0, -33, 11, 8), '#fff0dc'),
  ...(mood === 'wow' ? [fill(`${oval(-9, -43, 5.6, 6.6)}${oval(9, -43, 5.6, 6.6)}`, '#fff'), fill(`${oval(-9, -42, 3, 4)}${oval(9, -42, 3, 4)}`, INK), fill(oval(0, -29, 2.2, 2.6), '#a9454f')] : [line('M-13 -42q4 -6 8 0M5 -42q4 -6 8 0', INK, 2.6), line('M-5 -32q2.5 4 5 0q2.5 4 5 0', INK, 2)]),
  fill(oval(0, -36, 2.6, 2), '#c9656f'), fill(`${oval(-15, -35, 3.6, 2.5)}${oval(15, -35, 3.6, 2.5)}`, ROSE, 0.8), both('M-21 -50Q-14 -60 -5 -59L-8 -53Q-15 -53 -19 -46Z', CLOTH.main, CLOTH.edge, 1.4),
]
/** `u` — how much of the bandage is gone, from the top; `turn` — the winds run round it */
const MUMMY = (u: number, turn: number): Shape[] => {
  const top = -82 * (1 - u)
  const winds = Array.from({ length: 8 }, (_, i) => -6 - i * 11).filter(y => y > top + 6)
  return [
    ...(u < 0.2 ? [both('M-22 -64L-24 -92L-5 -78ZM22 -64L24 -92L5 -78Z', CLOTH.main, CLOTH.edge, 2.4)] : []),
    both(`M-27 2Q-34 ${top * 0.5} -25 ${top + 12}Q0 ${top - 12} 25 ${top + 12}Q34 ${top * 0.5} 27 2Z`, CLOTH.main, CLOTH.edge, 2.6),
    ...winds.map((y, i) => line(`M-28 ${y}Q${Math.sin(turn + i) * 20} ${y + (i % 2 ? 9 : -5)} 28 ${y + (i % 2 ? -4 : 5)}`, CLOTH.edge, 2.2)),
    ...(u < 0.25 ? [fill('M-21 -66Q0 -74 21 -66V-52Q0 -58 -21 -52Z', STONE.deep), fill(`${oval(-9, -61, 5, 5.6)}${oval(9, -61, 5, 5.6)}`, '#ffe28a'), fill(`${oval(-11, -61, 2.2, 3)}${oval(7, -61, 2.2, 3)}`, INK)] : []),
    ...(u < 0.35 ? [both(`${oval(-30, -40, 11, 8)}${oval(-27, -26, 11, 8)}`, CLOTH.main, CLOTH.edge, 2.2), line('M-38 -42h5M-35 -28h5M-24 -20q-6 10 0 18', CLOTH.edge, 2.4)] : []),
  ]
}
const CLEW: Shape[] = [both(oval(0, 0, 13), CLOTH.main, CLOTH.edge, 2.4), line('M-11 -5Q0 -12 11 -4M-12 4Q0 -5 12 5M-5 11Q3 0 3 -12', CLOTH.edge, 2)]

export const PYRAMID = {
  wall: {
    seconds: 2.95,
    hero: leaner,
    look: [[0, WAIT], [0.6, 160], [2, 236], [2.95, END]],
    friend: pair(leaner2),
    back: (t, w) => {
      const a = angle(t)
      const c = Math.cos(a)
      const k = 64 * Math.max(0.06, Math.abs(c))
      const slit = t === 0 ? 0.6 + Math.sin(w * 2) * 0.3 : 0.6
      return [
        { x: 200, y: G, art: [both('M-84 4V-118Q0 -158 84 -118V4Z', STONE.main, STONE.dark, 3), fill('M-68 4V-104Q0 -136 68 -104V4Z', STONE.deep), both(oval(0, 2, 74, 9), STONE.light, STONE.dark, 2.4), line(oval(0, 2, 66, 6), '#ffe28a', 2, slit)] },
        { x: 200, y: G, art: [both(`M${-k} 2V-102Q0 ${-104 - k * 0.45} ${k} -102V2Z`, c > 0 ? STONE.light : '#c99a86', STONE.dark, 2.8)] },
        ...(Math.abs(c) > 0.35 ? [{ x: 200, y: G - 78, s: Math.abs(c), art: c > 0 ? SUN('#e0655f', 13) : [line('M-24 4Q0 -18 24 4Q0 18 -24 4ZM-18 14Q-22 24 -30 22', '#4f6fb0', 3.4), fill(oval(0, 3, 6), '#4f6fb0')] }] : []),
        // for one turn somebody white stands here
        ...(t > turned(0) && t < turned(1) ? [{ x: 234, y: G, s: 0.72, art: MUMMY(0, 0) }] : []),
      ]
    },
    front: t => [...grains(200, G, t, 0.65, 9, 14), ...shout('Гр-р-р…', 200, 60, t, 0.55, SAND.light, 26), ...shout('Ти де?', 128, 110, t, 0.95, SKY, 24), ...shout('А ти де?', 262, 92, t, 1.7, PINK, 24), ...shout('Тут!', 246, 104, t, 2.3, GOLD, 28)],
  },
  hourglass: {
    seconds: 2.95,
    hero: swirl(WAIT, 0),
    still: [0.6, 2.7],
    look: [[0, WAIT], [0.8, 170], [2.05, 190], [2.95, END]],
    friend: pair(swirl(FOLLOW, 0.22)),
    back: (t, w) => {
      const r = lay(t)
      const sand = t === 0 ? 0.5 : 1 - 0.8 * ramp(t, 0.9, 1.7)
      return [{ x: GLASS.x, y: G + GLASS.y, r, art: [
        fill('M-46 -62Q-50 -22 -20 -3V3Q-50 22 -46 62H46Q50 22 20 3V-3Q50 -22 46 -62Z', '#dff3ff', 0.35),
        ...(r < 8 ? [fill(`M${-44 * (0.45 + sand * 0.55)} ${-12 - sand * 30}Q0 ${-4 - sand * 26} ${44 * (0.45 + sand * 0.55)} ${-12 - sand * 30}L14 -2H-14Z`, SAND.main), ...(t < 1.75 ? [line(`M0 -4V50`, SAND.main, 3 + Math.sin(w * 9) * 0.6)] : [])] : []), fill(`M-44 62Q-30 ${44 - (1 - sand) * 16} 0 ${40 - (1 - sand) * 20}Q30 ${44 - (1 - sand) * 16} 44 62Z`, SAND.main),
      ] }]
    },
    front: (t) => {
      const r = lay(t)
      const tight = 7 * pulse(t, 1.38, 1.68)
      return [
        { x: GLASS.x, y: G + GLASS.y, r, art: [
          line(`M-46 -62Q-50 -22 ${-20 - tight} -3V3Q-50 22 -46 62M46 -62Q50 -22 ${20 + tight} -3V3Q50 22 46 62`, '#fff', 4, 0.85), line('M-35 -48Q-36 -34 -27 -22M-35 46Q-36 36 -30 26', '#fff', 5, 0.55),
          line('M-54 -60V60M54 -60V60', '#a9653f', 6), both(box(-60, 60, 120, 10, 4), '#c98a55', '#8a5236', 2.4), line('M-60 -62H-44M44 -62H60', '#c98a55', 9),
        ] },
        ...grains(276, G - 50, t, 2.15, 12, 8), ...grains(310, G, t, 2.5, 9), ...shout('Ой, крутить!', 190, 40, t, 0.95, '#fff', 24), ...shout('Поп!', 248, 120, t, 1.62, GOLD, 28),
      ]
    },
  },
  stairs: {
    seconds: 2.95,
    look: [[0, WAIT], [1.2, 184], [2.1, 306], [2.95, END]],
    hero: climb(WAIT, 0),
    still: [1.28, 2.15],
    wind: [1.35, 2.05],
    friend: pair(climb(FOLLOW, 0.22)),
    back: (t, w) => Array.from({ length: 8 }, (_, i): Item => {
      const trick = i === 3
      const flat = i > 3 ? ramp(t, 0.98 + (i - 4) * 0.06, 1.2 + (i - 4) * 0.06) * (1 - ramp(t, 2.42 + (i - 4) * 0.12, 2.56 + (i - 4) * 0.12)) : 0
      const x = stepX(i)
      const press = trick ? 4 * ramp(t, 0.9, 1) * (1 - ramp(t, 2.3, 2.45)) : 0
      const a = G + mix(stepH(i), slope(x), flat) + press
      const b = G + mix(stepH(i), slope(x + 26), flat) + press
      const y = G + stepH(i) + press + 10
      return { art: [
        both(`M${x} ${G + 3}V${a}L${x + 26} ${b}V${G + 3}Z`, trick ? '#e6bd8b' : STONE.main, STONE.dark, 2.4), line(`M${x + 2} ${a + 3}L${x + 24} ${b + 3}`, trick ? '#fff0cc' : STONE.light, 4),
        // this one looks a little different: it blinks
        ...(trick ? [t > 0.9 && t < 2.4 ? line(`M${x + 6} ${y}q3 -4 6 0M${x + 15} ${y}q3 -4 6 0`, INK, 2) : fill(Math.sin(w * 1.1) > 0.93 ? box(x + 6, y - 1, 15, 2) : `${oval(x + 9, y, 1.9, 2.6)}${oval(x + 18, y, 1.9, 2.6)}`, INK), line(`M${x + 10} ${y + 6}q3.5 3 7 0`, INK, 1.8)] : []),
      ] }
    }),
    front: t => [...shout('Клац!', 176, 104, t, 0.92, '#fff', 26), ...shout('Вжу-у-ух!', 262, 92, t, 1.4, GOLD, 30), ...grains(306, G, t, 2, 9)],
  },
  profiles: {
    seconds: 2.95,
    hero: march(WAIT, END),
    friend: pair(march(FOLLOW, REST)),
    back: (t, w) => {
      const x = poseAt(march(0, 70), t)
      const turn = t > 1.36 && t < 1.74
      return [
        { x: 196, y: G, art: [both('M-112 -14V-118H112V-14Z', '#f3d3a0', STONE.dark, 3), line('M-106 -108H106M-106 -24H106', '#4f9fe0', 4), ...[-84, -56, -28, 0, 28, 56, 84].map(v => fill(`M${v - 6} -112L${v} -104L${v + 6} -112Z`, '#e0655f'))] },
        ...[118, 160, 202, 244].map((v, i) => ({ x: v + x.x * 0.42 - 8, y: G - 27 - (x.moving ? Math.abs(Math.sin(t * 14)) * 3 : 0), s: 0.82, art: PROFILE(x.moving ? t * 14 : 1.1, SKIRT[i]!, turn || (t === 0 && i === 3 && Math.sin(w * 0.9) > 0.8)) })),
      ]
    },
    front: t => [...BEATS.slice(0, 2).flatMap((at, i) => shout(i ? 'Дум!' : 'Бум!', 120 + i * 70, 62, t, at - 0.15, '#ffe1c9', 24)), ...shout('Хоп!', 208, 60, t, 1.34, GOLD, 28), ...shout('Бум!', 262, 62, t, 1.95, '#ffe1c9', 24)],
  },
  mirrors: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.45, 82], [0.6, 88, 0, { r: 6 }], [0.85, 88], [1.75, 96], [2.95, END]],
    friend: pair([[0, FOLLOW], [0.75, 152], [2.1, 154], [2.95, REST]]),
    back: (t, w) => {
      const up = 104 * ramp(t, 1.5, 1.95)
      const lit = ramp(t, 1.35, 1.5)
      const tilt = mix(-24 + Math.sin(w) * 3, 12, ramp(t, 0.55, 0.8))
      return [
        { art: [both(`M76 ${G}V46Q76 34 88 34H318Q330 34 330 46V${G}Z`, '#8a5750', STONE.dark, 4), fill(`M80 ${G}V48Q80 38 90 38H316Q326 38 326 48V${G}Z`, '#2a1c3c', 0.62 * (1 - lit))] },
        { x: M2.x, y: G + M2.y, r: 180, art: MIRROR },
        { x: SEAL.x, y: G - up, art: [both(box(-27, -126, 54, 129, 5), STONE.light, STONE.dark, 3), line('M-18 -112H18M-18 -14H18', STONE.main, 4)] }, { x: SEAL.x, y: G + SEAL.y - up, art: [...(lit > 0 ? [fill(oval(0, 0, 40 * lit), 'glow')] : []), ...SUN(lit > 0.5 ? '#ffd02e' : '#a8705a', 11)] },
        { art: ray({ x: M1.x, y: -240 }, M1, 1) }, ...(t > 0.75 ? [{ o: 1 - ramp(t, 2.5, 2.9), art: ray(M1, M2, ramp(t, 0.75, 0.95)) }] : []),
        { x: M1.x, y: G, art: [line('M0 2V-24M-12 2H12', '#b9761f', 5)] }, { x: M1.x, y: G + M1.y, r: tilt, art: MIRROR },
      ]
    },
    front: t => [
      ...(t > 0.95 ? [{ o: 1 - ramp(t, 1.7, 1.9), art: [...ray(M2, SHELL_AT, ramp(t, 0.95, 1.12)), ...(t > 1.12 ? ray(SHELL_AT, { x: SEAL.x - 16, y: SEAL.y }, ramp(t, 1.12, 1.35)) : [])] }] : []),
      ...ding(M2.x, G + M2.y, t, 0.92), ...ding(SHELL_AT.x, G + SHELL_AT.y, t, 1.1), ...ding(SEAL.x, G + SEAL.y, t, 1.36), ...shout('Я теж дзеркало!', 150, 96, t, 1.15, SKY, 22), ...shout('Сяє!', 250, 84, t, 1.85, GOLD, 28),
    ],
  },
  tiles: {
    seconds: 2.95,
    hole: [102, 294],
    hero: careful,
    still: [1.66, 2.4],
    friend: pair(careful2),
    back: (t, w) => [
      { art: [fill(box(102, G, 192, 900), STONE.deep)] },
      ...[126, 172, 220, 266].map((x, i) => ({ x, y: G + 44 + (i === 3 ? 7 * pulse(t, 1.85, 2.15) : 0), s: 1.1, art: PILLOW(['#8a6fd1', '#4f9fe0', '#e0655f', '#8a6fd1'][i]!) })),
      ...TILES.map((kind, i) => {
        const x = tileX(i)
        const at = kind === 'sun' ? 0 : FALLS[i]!
        const k = at && t > at ? Math.min(1, (t - at) / 0.35) ** 2 : 0
        const step = kind === 'sun' ? pulse(t, [0.58, 0, 0.98, 0, 1.36, 0][i]!, [0.8, 1, 1.2, 1, 1.6, 1][i]!) : 0
        const wobble = kind === 'cloud' && t === 0 ? Math.sin(w * 2.6 + i) * 1.4 : 0
        const sun = kind === 'sun'
        return { x, y: G + k * 27 + step * 3, r: k * (i % 4 === 1 ? 9 : -8) + wobble, art: [
          ...(step > 0.1 ? [fill(oval(0, 8, 28), 'glow')] : []), both(box(-15, 0, 30, 24, 3), sun ? '#ffe6a6' : '#a9a3cf', sun ? '#d99a2b' : '#6d6797', 2.2),
          ...(sun ? [fill(oval(0, 12, 5), '#f0852e'), line('M0 4v-1M0 21v-1M-8 12h-1M9 12h-1M-6 6l-1 -1M6 6l1 -1M-6 18l-1 1M6 18l1 1', '#f0852e', 2.4)] : [fill(`${oval(-5, 14, 5, 4)}${oval(5, 14, 5, 4)}${oval(0, 10, 5.5)}`, '#fff')]),
        ] }
      }),
    ],
    front: t => [...shout('Сонце!', 112, 100, t, 0.4, PINK, 24), ...shout('Сонце!', 174, 84, t, 0.82, PINK, 24), ...shout('Ой, сонце!', 236, 96, t, 1.2, PINK, 24), ...shout('А тут м\'яко!', 278, 112, t, 1.95, GOLD, 24)],
  },
  fennec: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.45, 70], [1.05, 72], [2.3, 250], [2.95, END]],
    friend: pair([[0, FOLLOW], [0.5, 18], [1.15, 20], [2.4, 208], [2.95, REST]]),
    back: (t, w) => {
      const p = poseAt(guide, t)
      const out = ramp(t, 2.42, 2.55)
      const ears = Math.sin(w * 1.8) * 0.5 + (t > 0 ? Math.sin(t * 15) * pulse(t, 0.15, 0.75) : 0)
      const peek = Math.sin(w * 1.3) * 2 + 5 * pulse(t, 1.2, 1.9)
      const pot = { x: 122, y: G, art: POT('#d9794f') }
      const body = { x: p.x, y: G + p.y, s: 1 - out * 0.45, r: p.y > -30 || t < 0.8 ? Math.sin(t * 12) * 4 * ramp(t, 1.05, 1.2) : -14, o: 1 - out, art: FENNEC(ears, true) }
      return [
        { x: 276, y: G - 106, s: 1.15, art: WINDOW() },
        // the second jar has ears too: small and white
        { x: 206, y: G - 44 - peek, art: [both('M-13 4L-14 -15L-2 -5ZM13 4L14 -15L2 -5Z', CLOTH.main, CLOTH.edge, 2), line('M-13 -5l8 1M6 -4l8 -2', CLOTH.edge, 1.8)] }, { x: 206, y: G, art: POT('#5d97b8') },
        ...(t < 0.9 ? [body, pot] : [pot, body]),
      ]
    },
    front: t => [...shout('Чую вихід!', 130, 72, t, 0.3, '#fff', 24), ...shout('Туди!', 196, 96, t, 1.05, GOLD, 28), ...shout('Бувайте!', 226, 66, t, 2.2, '#fff', 22)],
  },
  ribbon: {
    seconds: 2.95,
    hero: t => (t < 0.5 ? poseAt([[0, WAIT], [0.45, 100], [0.5, 104, -2]], t) : t < 2.35 ? skis(0)(t) : poseAt([[2.35, 300, -2], [2.45, 302], [2.95, END]], t)),
    still: [0.5, 2.4],
    wind: [1.2, 2.2],
    friend: pair(t => (t < 0.5 ? poseAt([[0, FOLLOW], [0.5, 56, -2]], t) : t < 2.35 ? skis(-48)(t) : poseAt([[2.35, 252, -2], [2.45, 254], [2.95, REST]], t))),
    back: (t, w) => {
      const x = t < 0.5 ? 88 + Math.max(0, Math.sin(w * 2.2)) * 10 : skis(0)(t).x - 62 * ramp(t, 0.9, 1.1)
      const lift = t < 1 ? 10 * pulse(t, 0.4, 1) : 0
      const slip = t < 1.05 ? pull(t) : 196 * ramp(t, 1.05, 2.3)
      return [
        { o: 1 - ramp(t, 2.1, 2.9), art: Array.from({ length: 14 }, (_, i) => fill(`M${170 + i * 13} ${G}V-200H700V${G}Z`, '#2a1c3c', 0.035)) },
        { o: 1 - ramp(t, 2.6, 2.9), art: [
          line(`M${x} ${G - 2 - lift}Q${x + 40} ${G - 3 - lift} ${x + 80} ${G - 1}H392`, CLOTH.edge, 11), line(`M${x} ${G - 2 - lift}Q${x + 40} ${G - 3 - lift} ${x + 80} ${G - 1}H392`, CLOTH.main, 7.5),
          ...PAWS.map(i => 120 + i * 44 + slip).filter(v => v > x + 14 && v < 388).map(v => fill(`${oval(v, G - 1, 3, 2)}${oval(v - 4, G - 4, 1.3)}${oval(v, G - 5, 1.3)}${oval(v + 4, G - 4, 1.3)}`, '#c98a6a')),
        ] },
      ]
    },
    front: t => [...shout('Смик!', 120, 108, t, 0.45, '#fff', 24), ...shout('Смик-смик!', 238, 96, t, 0.85, '#f8f1e2', 22), ...shout('Ї-ї-їдемо!', 190, 84, t, 1.35, GOLD, 28), ...shout('Мур-р-р…', 318, 70, t, 2.05, PINK, 22)],
  },
} satisfies Record<string, Obstacle>

/* ---------- The finale: somebody in the mummy ---------- */

const MX = 296
const brave: Track = [[0, WAIT], [1, 176], [2, 176], [2.6, 148, 0, { face: 1 }], [6, 148, 0, { face: 1 }], [6.9, 196], [11, 196]]
const brave2: Track = [[0, FOLLOW], [1.2, 112], [2, 112], [2.7, 88, 0, { face: 1 }], [6.2, 88, 0, { face: 1 }], [7.1, 132], [11, 132]]
/** The ball of bandage flies: to the ant, to the snail, back */
const TOSS: Track = [[8.35, 262, -12], [8.75, 262, -12], [9.15, 206, -42, { hop: 44 }], [9.6, 140, -52, { hop: 40 }], [10.2, 284, -44, { hop: 66 }], [10.6, 262, -12], [11, 262, -12]]
export const kittenFinale: Finale = {
  hero: brave,
  friend: [pair(brave2)[0]!, { who: 'ladybug', onFoot: true, track: (t) => {
    const p = poseAt(brave2, t)
    const hide = ramp(t, 1.2, 1.5) * (1 - ramp(t, 5.6, 6))
    return { x: p.x - 4 * p.face - hide * 12, y: -33 + hide * 11, r: -18 * hide, face: p.face, moving: false }
  } }],
  back: (t) => {
    const open = ramp(t, 0.4, 1.2)
    const u = ramp(t, 4.1, 5.9)
    const spin = t > 4 && t < 5.95 ? (t - 4) * 20 : 0
    const come = mix(330, MX, ramp(t, 0.9, 1.9))
    const foot = poseAt(brave, t).x - 6
    const tail = t < 8.35
    const roll = ramp(t, 7.5, 8.35)
    return [
      { x: 74, y: 92, s: 1.35, art: WINDOW(1) }, ...(t > 8.5 ? [{ x: mix(40, 74, ramp(t, 8.5, 9.3)), y: 96 + Math.sin(t * 2) * 2, s: 0.5, o: ramp(t, 8.5, 9), art: BLUE_LANTERN() }] : []),
      { x: 338, y: G, art: [both('M-64 4V-122Q0 -164 64 -122V4Z', STONE.light, STONE.dark, 3), fill('M-50 4V-110Q0 -142 50 -110V4Z', STONE.deep)] },
      // the halves of the door go to both sides
      { x: 338, y: G, art: [both(`M${-50 - open * 42} 3V-112H${-4 - open * 72}V3Z`, '#c98a63', STONE.dark, 2.6), both(`M${50 + open * 42} 3V-112H${4 + open * 72}V3Z`, '#c98a63', STONE.dark, 2.6)] },
      ...(t > 0.7
        ? [
            ...(tail ? [{ art: [line(`M${mix(foot, 262, roll)} ${G - 1}Q${mix(220, 262, roll)} ${G + (t > 3.2 && t < 4.2 ? -10 : 4)} ${come - 18} ${G - (t > 3 && t < 6 ? 22 * (1 - u) : 2)}`, CLOTH.edge, 8), line(`M${mix(foot, 262, roll)} ${G - 1}Q${mix(220, 262, roll)} ${G + (t > 3.2 && t < 4.2 ? -10 : 4)} ${come - 18} ${G - (t > 3 && t < 6 ? 22 * (1 - u) : 2)}`, CLOTH.main, 5)] }] : []),
            ...(u > 0.15 ? [{ x: MX, y: G - (t > 8.5 ? Math.abs(Math.sin(t * 6)) * 16 : 0), r: spin ? Math.sin(spin) * 7 : 0, flip: spin > 0 && Math.sin(spin) > 0, art: KITTEN(t > 7.6 ? 'happy' : 'wow', Math.sin(t * 4)) }] : []),
            ...(u < 0.98 ? [{ x: come, y: G - (t > 0.9 && t < 1.9 ? Math.abs(Math.sin(t * 9)) * 5 : 0), r: spin ? Math.sin(spin) * 5 : Math.sin(t * 5) * 3, flip: spin > 0 && Math.sin(spin) > 0, art: MUMMY(u, spin) }] : []),
            // loops that fall down
            ...(u > 0.1 ? [{ x: MX - 34, y: G, o: 1 - roll, s: 0.5 + u * 0.5, art: [line('M-30 -3q10 -12 22 -2t22 -2t20 2M-20 -9q12 -10 24 0t18 -2', CLOTH.edge, 7), line('M-30 -3q10 -12 22 -2t22 -2t20 2M-20 -9q12 -10 24 0t18 -2', CLOTH.main, 4.4)] }] : []),
          ]
        : []),
    ]
  },
  front: (t) => {
    const p = poseAt(TOSS, t)
    return [
      ...(t > 7.6 ? [{ x: t < 8.35 ? 262 : p.x, y: G - 13 + (t < 8.35 ? 0 : p.y + 12), s: ramp(t, 7.6, 8.35), r: t * 260, art: CLEW }] : []),
      ...shout('У-у-у-у!', 296, 92, t, 1, '#fff', 32), ...shout('Ой-ой!', 150, 112, t, 2.05, PINK, 24), ...shout('У-у…', 290, 92, t, 2.9, '#fff', 24), ...shout('А-а-а!', 296, 88, t, 4.2, '#fff', 28), ...shout('Няв?', 296, 110, t, 5.95, GOLD, 30),
      ...shout('Я заплутався…', 290, 108, t, 6.8, '#ffe1a0', 24), ...shout('Лови!', 226, 92, t, 8.75, SKY, 28), ...shout('Мур!', 300, 100, t, 10, GOLD, 28), ...ding(74, 92, t, 9.3, '#fff'),
    ]
  },
}

const BLOCKS: Shape[] = [line('M-80 -44H80M-80 -96H80M-80 -148H80M-80 -200H80M-40 2V-44M36 -44V-96M-52 -96V-148M28 -148V-200M62 2V-44', '#8f5d58', 2.6, 0.5)]
const PICTURE: Shape[][] = [
  [line('M-34 4Q0 22 34 4M-34 4Q-40 -4 -38 -12M34 4Q40 -4 38 -12M0 12V-30', '#6f4560', 4, 0.75), fill('M3 -30Q26 -16 4 0Z', '#4f7fb0', 0.75)],
  SUN('#d9844a', 13).map(s => ({ ...s, o: 0.75 })),
  [fill('M-26 4Q-16 -16 4 -12Q14 -24 24 -18L16 -10Q12 8 -10 8Z', '#4f7fb0', 0.75), line('M-4 8V20M4 7V20', '#6f4560', 3, 0.75), fill(oval(17, -16, 1.8), '#f3d3a0')],
]
/** Blue beetles shine out of the cracks */
const GLOW: Shape[] = [line('M-16 8L-6 -2L2 3L14 -8', STONE.deep, 4), fill(oval(-2, 0, 24), 'glow', 0.35), fill(`${oval(-6, -3, 3.4, 2.6)}${oval(6, -1, 3, 2.4)}${oval(13, -10, 2.6, 2)}`, '#8fe6ff')]
const PILLAR: Shape[] = [both(box(-19, -232, 38, 236, 2), '#a5705a', STONE.dark, 2.4), both(box(-25, -12, 50, 15, 3), '#b88064', STONE.dark, 2.4), line('M-19 -60H19M-19 -120H19', '#d9a15e', 5), line('M-12 -106l6 8l6 -8l6 8l6 -8M-12 -78l6 8l6 -8l6 8l6 -8', '#4f7fb0', 3)]
export const PYRAMID_ROOM: Room = {
  wall: '#a5705a', sky: ['#5d3d5c', '#9a6459', '#c08a62'], stripe: '', floor: '#8f5d58', board: '#cf9a6f', pit: STONE.deep,
  far: (c, w): Item[] => [
    ...along(c * 0.3, 160, 1, [BLOCKS]), ...along(c * 0.3 + 70, 210, 1, PICTURE, G - 112), ...along(c * 0.3 + 160, 270, 1, [GLOW], G - 66 + Math.sin(w * 0.7) * 1.5), ...along(c * 0.55 + 90, 420, 1, [PILLAR]),
  ],
  decor: i => [{ x: 30, y: G + 4, art: [line('M0 0V70M90 0V70M180 0V70M270 0V70M-30 36H290', '#75484c', 2.4, 0.6)] }, { x: 70 + (i % 3) * 60, y: G + 26, art: STONES }],
}
