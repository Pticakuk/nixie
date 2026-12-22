import type { Obstacle, Room } from './run'
import type { Item, Shape, Track } from './stage'
import { FENNEC, GOLD, INK, ROSE, SAND, STONES, along, ding, grains } from './desert-kit'
import { BAT } from './desert-tale/friends'
import { NEAR_GEMS, near } from './desert-tale/near'
import { mix, pulse } from './forest-kit/draw'
import { snail } from './forest-night'
import { FOLLOW, SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/** Desert, lesson 7 (docs/worlds/desert-tale.md): the cave of treasures. Everybody looks, nobody takes: gold cannot be drunk */
const G = STAGE.ground
const END = WAIT + SLOT
const REST = FOLLOW + SLOT
const SKY = '#bfe3ff'
const STONE = { light: '#d9a77c', main: '#bd8463', dark: '#8a5750', deep: '#4b3150' }
const SUN = (f: string, r = 11): Shape[] => [line(Array.from({ length: 8 }, (_, i) => `M${(Math.cos(i * 0.785) * r * 1.35).toFixed(1)} ${(Math.sin(i * 0.785) * r * 1.35).toFixed(1)}L${(Math.cos(i * 0.785) * r * 1.75).toFixed(1)} ${(Math.sin(i * 0.785) * r * 1.75).toFixed(1)}`).join(''), f, 2.8), fill(oval(0, 0, r), f)]

/* ---------- 1. The door that likes good manners ---------- */

const DOOR = { from: 166, to: 236, open: 1.72 }
const polite: Track = [[0, WAIT], [0.25, 104], [0.4, 108, 0, { hop: 10 }], [0.7, 108], [0.85, 108, 0, { hop: 10 }], [1.15, 108], [1.3, 108, 0, { hop: 14 }], [2.05, 108], [2.95, END]]
const polite2: Track = [[0, FOLLOW], [0.35, 52], [2.12, 54], [2.95, REST]]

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

const TILES = ['sun', 'moon', 'sun', 'moon', 'sun', 'moon'] as const
const tileX = (i: number) => 118 + i * 32
const FALLS = [0, 1.02, 0, 1.4, 0, 1.6]
const careful: Track = [[0, WAIT], [0.35, 90], [0.6, tileX(0), 0, { hop: 18 }], [0.75, tileX(0)], [1, tileX(2), 0, { hop: 30 }], [1.12, tileX(2)], [1.38, tileX(4), 0, { hop: 30 }], [1.48, tileX(4)], [1.65, tileX(5), 0, { hop: 12 }], [1.95, tileX(5), 27], [2.35, 334, 0, { hop: 44 }], [2.95, END]]
const careful2: Track = [[0, FOLLOW], [0.7, 80], [0.95, tileX(0), 0, { hop: 16 }], [1.15, tileX(0)], [1.42, tileX(2), 0, { hop: 26 }], [1.6, tileX(2)], [1.88, tileX(4), 0, { hop: 26 }], [2.15, tileX(4)], [2.55, REST - 2, 0, { hop: 32 }], [2.95, REST]]
const PILLOW = (f: string): Shape[] => [both('M-24 8Q-30 -8 -22 -9Q0 -14 22 -9Q30 -8 24 8Q0 13 -24 8Z', f, '#fff', 2), line('M-5 -2q5 3 10 0', '#fff', 2, 0.8)]

/* ---------- 7. Fennec again ---------- */

const POT = (f: string): Shape[] => [both('M-17 -46Q-34 -32 -28 -10Q-24 2 -12 3H12Q24 2 28 -10Q34 -32 17 -46Z', f, STONE.dark, 2.4), both(box(-21, -52, 42, 9, 4), f, STONE.dark, 2.4), line('M-29 -24l10 6l10 -6l10 6l10 -6l10 6l8 -6', '#fff2d0', 3)]
const guide: Track = [[0, 122, -20], [0.75, 122, -20], [1.05, 162, 0, { hop: 34 }], [2.05, 256, 0, { hop: 16, hops: 4 }], [2.45, 276, -92, { hop: 18 }], [2.6, 276, -92]]
const WINDOW = (shine = 0): Shape[] => [both('M-24 26V-12Q0 -36 24 -12V26Z', '#2c3578', STONE.dark, 4), ...(shine ? [] : [fill(`${oval(-10, -8, 1.6)}${oval(9, 4, 2)}${oval(4, -14, 1.3)}${oval(-12, 12, 1.3)}`, '#fff6c9')])]

/* ---------- 8. Blue beetles ---------- */

/** They sit on the wall, and every step wakes up the next one: where they are, and when */
const SPARKS = [[92, -52, 0.35], [128, -92, 0.62], [160, -58, 0.88], [198, -104, 1.14], [232, -64, 1.4], [264, -112, 1.66], [300, -72, 1.92], [334, -118, 2.18]] as const
/** A blue beetle that shines; `k` — how strong */
export const SPARK = (k: number): Shape[] => [...(k > 0 ? [fill(oval(0, 0, 30 * k), 'glow', 0.9)] : []), both(oval(0, 0, 7, 9), k > 0.4 ? '#7fe3ff' : '#4a5a92', k > 0.4 ? '#eafcff' : '#34406e', 2), line('M0 -8V8M-6 -7l-4 -5M6 -7l4 -5', k > 0.4 ? '#2f8fb8' : '#34406e', 1.8)]

export const CAVE = {
  // "Open!" does not help. "Please" does
  please: {
    seconds: 2.95,
    hole: [DOOR.from, DOOR.to],
    hero: polite,
    friend: snail(polite2),
    back: (t, w) => {
      const down = 122 * ramp(t, DOOR.open, DOOR.open + 0.36)
      const glad = t > DOOR.open - 0.14
      const no = [0.5, 0.95, 1.4].reduce((sum, at) => sum + pulse(t, at, at + 0.3), 0)
      const x = Math.sin(t * 30) * 2.4 * no
      return [
        { x: 201, y: G, art: [both('M-66 4V-128Q-60 -164 0 -166Q60 -164 66 -128V4H37V-122Q0 -140 -37 -122V4Z', STONE.main, STONE.dark, 3), line('M-52 -20V-120M52 -20V-120', '#4fb6a8', 4), line('M-52 -34h1M-52 -60h1M-52 -86h1M52 -34h1M52 -60h1M52 -86h1', GOLD, 7)] },
        { x: 201 + x, y: G + down, art: [
          both('M-35 200V-118Q0 -134 35 -118V200Z', STONE.light, STONE.dark, 3), line('M-26 -106Q0 -118 26 -106M-26 -18H26', '#4fb6a8', 4), fill(`${oval(-18, -98, 3)}${oval(0, -103, 3)}${oval(18, -98, 3)}`, '#e0655f'),
          ...(glad ? [line('M-20 -70q7 -8 14 0M6 -70q7 -8 14 0', INK, 3), line('M-11 -50q11 11 22 0', INK, 3)] : [fill(`${oval(-13, -70, 3.6, 4.8)}${oval(13, -70, 3.6, 4.8)}`, INK), line(`M-21 ${-82 + Math.sin(w) * 1}l14 4M21 ${-82 + Math.sin(w) * 1}l-14 4M-9 -48q9 -6 18 0`, INK, 3)]), fill(`${oval(-23, -58, 5, 3.4)}${oval(23, -58, 5, 3.4)}`, ROSE, 0.7),
        ] },
      ]
    },
    front: t => [...shout('Каша!', 126, 122, t, 0.3, '#fff', 24), ...shout('Кавун!', 146, 92, t, 0.72, '#fff', 25), ...shout('Апчхи!', 116, 60, t, 1.14, '#fff', 26), ...shout('Будь ласка…', 116, 130, t, 1.5, SKY, 22), ...shout('Прошу!', 208, 104, t, 1.9, GOLD, 28)],
  },
  hourglass: {
    seconds: 2.95,
    hero: swirl(WAIT, 0),
    still: [0.6, 2.7],
    look: [[0, WAIT], [0.8, 170], [2.05, 190], [2.95, END]],
    friend: snail(swirl(FOLLOW, 0.22)),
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
    friend: snail(climb(FOLLOW, 0.22)),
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
    friend: snail(march(FOLLOW, REST)),
    back: (t, w) => {
      const x = poseAt(march(0, 70), t)
      const turn = t > 1.36 && t < 1.74
      return [
        { x: 196, y: G, art: [both('M-112 -14V-118H112V-14Z', '#f3d3a0', STONE.dark, 3), line('M-106 -108H106M-106 -24H106', '#4f9fe0', 4), ...[-84, -56, -28, 0, 28, 56, 84].map(v => fill(`M${v - 6} -112L${v} -104L${v + 6} -112Z`, '#e0655f'))] },
        // the second one leads a cloud on a string, as they do
        { x: 118 + 42 + x.x * 0.42 - 8, y: G - 27, s: 0.82, art: [line('M30 -72Q26 -84 38 -92', '#e0655f', 2.2), fill(`${oval(26, -98, 11, 7)}${oval(42, -98, 12, 8)}${oval(34, -104, 11, 8)}`, '#fff'), line('M24 -96q5 4 9 0M38 -96q5 4 9 0', '#4f9fe0', 1.8)] },
        ...[118, 160, 202, 244].map((v, i) => ({ x: v + x.x * 0.42 - 8, y: G - 27 - (x.moving ? Math.abs(Math.sin(t * 14)) * 3 : 0), s: 0.82, art: PROFILE(x.moving ? t * 14 : 1.1, SKIRT[i]!, turn || (t === 0 && i === 3 && Math.sin(w * 0.9) > 0.8)) })),
      ]
    },
    front: t => [...BEATS.slice(0, 2).flatMap((at, i) => shout(i ? 'Там!' : 'Тум!', 120 + i * 70, 62, t, at - 0.15, '#ffe1c9', 24)), ...shout('Хоп!', 208, 60, t, 1.34, GOLD, 28), ...shout('Тум!', 262, 62, t, 1.95, '#ffe1c9', 24)],
  },
  mirrors: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.45, 82], [0.6, 88, 0, { r: 6 }], [0.85, 88], [1.75, 96], [2.95, END]],
    friend: snail([[0, FOLLOW], [0.75, 152], [2.1, 154], [2.95, REST]]),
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
    friend: snail(careful2),
    back: (t, w) => [
      { art: [fill(box(102, G, 192, 900), STONE.deep)] },
      ...[126, 172, 220, 266].map((x, i) => ({ x, y: G + 44 + (i === 3 ? 7 * pulse(t, 1.85, 2.15) : 0), s: 1.1, art: PILLOW(['#8a6fd1', '#4f9fe0', '#e0655f', '#8a6fd1'][i]!) })),
      ...TILES.map((kind, i) => {
        const x = tileX(i)
        const at = kind === 'sun' ? 0 : FALLS[i]!
        const k = at && t > at ? Math.min(1, (t - at) / 0.35) ** 2 : 0
        const step = kind === 'sun' ? pulse(t, [0.58, 0, 0.98, 0, 1.36, 0][i]!, [0.8, 1, 1.2, 1, 1.6, 1][i]!) : 0
        const wobble = kind === 'moon' && t === 0 ? Math.sin(w * 2.6 + i) * 1.4 : 0
        const sun = kind === 'sun'
        return { x, y: G + k * 27 + step * 3, r: k * (i % 4 === 1 ? 9 : -8) + wobble, art: [
          ...(step > 0.1 ? [fill(oval(0, 8, 28), 'glow')] : []), both(box(-15, 0, 30, 24, 3), sun ? '#ffe6a6' : '#a9a3cf', sun ? '#d99a2b' : '#6d6797', 2.2),
          ...(sun ? [fill(oval(0, 12, 5), '#f0852e'), line('M0 4v-1M0 21v-1M-8 12h-1M9 12h-1M-6 6l-1 -1M6 6l1 -1M-6 18l-1 1M6 18l1 1', '#f0852e', 2.4)] : [fill('M-2 4A8 8 0 1 0 7 16A7 7 0 0 1 -2 4Z', '#fff')]),
        ] }
      }),
    ],
    front: t => [...shout('На сонечко!', 104, 100, t, 0.3, SKY, 22), ...shout('На сонечко!', 168, 84, t, 0.82, SKY, 23), ...shout('Ой, а це місяць!', 246, 96, t, 1.42, '#fff', 22), ...shout('А тут м\'яко!', 278, 112, t, 1.95, GOLD, 24)],
  },
  fennec: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.45, 70], [1.05, 72], [2.3, 250], [2.95, END]],
    friend: snail([[0, FOLLOW], [0.5, 18], [1.15, 20], [2.4, 208], [2.95, REST]]),
    back: (t, w) => {
      const p = poseAt(guide, t)
      const out = ramp(t, 2.42, 2.55)
      const ears = Math.sin(w * 1.8) * 0.5 + (t > 0 ? Math.sin(t * 15) * pulse(t, 0.15, 0.75) : 0)
      const peek = Math.sin(w * 1.3) * 2 + 5 * pulse(t, 1.2, 1.9)
      const pot = { x: 122, y: G, art: POT('#d9794f') }
      const body = { x: p.x, y: G + p.y, s: 1 - out * 0.45, r: p.y > -30 || t < 0.8 ? Math.sin(t * 12) * 4 * ramp(t, 1.05, 1.2) : -14, o: 1 - out, art: FENNEC(ears, true) }
      return [
        { x: 276, y: G - 106, s: 1.15, art: WINDOW() },
        // the second jar has ears too: violet ones
        { x: 206, y: G - 8 - peek, art: BAT(0, 'wow').slice(5) }, { x: 206, y: G, art: POT('#5d97b8') },
        ...(t < 0.9 ? [body, pot] : [pot, body]),
      ]
    },
    front: t => [...shout('Чую вихід!', 130, 72, t, 0.3, '#fff', 24), ...shout('Туди!', 196, 96, t, 1.05, GOLD, 28), ...shout('Бувайте!', 226, 66, t, 2.2, '#fff', 22)],
  },
  sparks: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.3, 78], [2.35, 322], [2.95, END]],
    friend: snail([[0, FOLLOW], [0.4, 32], [2.45, 268], [2.95, REST]]),
    back: (t, w) => {
      const dark = 0.075 * (1 - 0.85 * ramp(t, 0.4, 2.3))
      return [
        // it gets darker step by step
        { art: Array.from({ length: 13 }, (_, i) => fill(`M${64 + i * 11} ${G}V-200H420V${G}Z`, '#1c1437', dark)) },
        ...SPARKS.map(([x, y, at], i): Item => ({ x, y: G + y + Math.sin(w * 1.4 + i) * 2, r: Math.sin(w + i * 2) * 14, s: 1 + pulse(t, at, at + 0.35) * 0.5, art: SPARK(t > at ? 0.75 + Math.sin(t * 5 + i) * 0.12 : 0) })),
      ]
    },
    front: t => [...shout('О-о…', 306, 46, t, 0.95, '#d9ccff', 24), ...shout('А можна ще?', 270, 34, t, 1.85, '#d9ccff', 22)],
  },
} satisfies Record<string, Obstacle>

/** The wall of the cave: arches one over another */
const ARCHES: Shape[] = [line('M-80 -18Q-80 -96 0 -118Q80 -96 80 -18M-56 -14Q-56 -72 0 -92Q56 -72 56 -14', '#7c5a86', 4, 0.6), fill(`${oval(-80, -14, 5)}${oval(80, -14, 5)}${oval(0, -122, 5)}`, '#4fb6a8', 0.8)]
const PICTURE: Shape[][] = [
  [fill('M-26 8Q-28 -14 0 -20Q28 -14 26 8Z', '#4fb6a8', 0.75), line('M0 -20V-30M-14 8V22M14 8V22M-22 8H22', '#7c5a86', 3, 0.8)],
  SUN('#e09a5a', 13).map(s => ({ ...s, o: 0.75 })),
  [fill(`${oval(-14, 0, 14, 9)}${oval(12, 0, 15, 10)}${oval(0, -8, 14, 11)}`, '#f3e3f5', 0.6), line('M-14 14v7M0 14v7M14 14v7', '#8fd6ea', 3, 0.8)],
]
/** Heaps of gold nobody needs: one cannot drink it */
const TREASURE: Shape[] = [both('M-58 4Q-40 -14 -22 -20Q0 -36 22 -22Q44 -14 58 4Z', '#f0b94a', '#b9822f', 2.4), fill(`${oval(-28, -10, 6, 4)}${oval(-6, -20, 6, 4)}${oval(18, -12, 6, 4)}${oval(36, -4, 6, 4)}${oval(2, -6, 6, 4)}`, '#ffe28a'), both('M-14 -24L-20 -32L-13 -40H-1L6 -32L0 -24Z', '#7fb4f0', '#4a6fb8', 2), both(oval(30, -22, 7), '#e0655f', '#a93a4a', 2)]
/** Blue beetles shine out of the cracks */
const GLOW: Shape[] = [line('M-16 8L-6 -2L2 3L14 -8', STONE.deep, 4), fill(oval(-2, 0, 24), 'glow', 0.35), fill(`${oval(-6, -3, 3.4, 2.6)}${oval(6, -1, 3, 2.4)}${oval(13, -10, 2.6, 2)}`, '#8fe6ff')]
const PILLAR: Shape[] = [both(box(-19, -232, 38, 236, 2), '#a5705a', STONE.dark, 2.4), both(box(-25, -12, 50, 15, 3), '#b88064', STONE.dark, 2.4), line('M-19 -60H19M-19 -120H19', '#d9a15e', 5), line('M-12 -106l6 8l6 -8l6 8l6 -8M-12 -78l6 8l6 -8l6 8l6 -8', '#4f7fb0', 3)]
export const CAVE_ROOM: Room = {
  wall: '#8a5a72', sky: ['#3d2f63', '#7a4f7a', '#b9795f'], stripe: '', floor: '#8f5d58', board: '#cf9a6f', pit: STONE.deep,
  far: (c, w): Item[] => [
    ...along(c * 0.3, 190, 1, [ARCHES], G - 6), ...along(c * 0.3 + 95, 190, 1, PICTURE, G - 112), ...along(c * 0.42 + 40, 340, 0.8, [TREASURE], G - 4), ...along(c * 0.3 + 160, 270, 1, [GLOW], G - 66 + Math.sin(w * 0.7) * 1.5), ...along(c * 0.55 + 90, 420, 1, [PILLAR]),
  ],
  near: near([[], [394, NEAR_GEMS], [], [396, NEAR_GEMS, 0.85], []]),
  decor: i => [{ x: 30, y: G + 4, art: [line('M0 0V70M90 0V70M180 0V70M270 0V70M-30 36H290', '#75484c', 2.4, 0.6)] }, { x: 70 + (i % 3) * 60, y: G + 26, art: STONES }],
}
