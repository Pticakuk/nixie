import type { Obstacle, Room } from './run'
import type { Item, Key, Shape, Track } from './stage'
import { STORK, banks, cumulus, face, mix, puff, pulse, softFloor, under } from './cloud-kit'
import { FEATHER } from './cloud-dawn'
import { GOLD, INK, ROSE, placed } from './desert-kit'
import { drop } from './forest-kit/draw'
import { snail } from './forest-night'
import { FOLLOW, SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'
import { PLACES } from './cloud-tale/places'

/** The cloud city, lesson 6 (docs/worlds/clouds.md): sunset, the hill of kites */
const G = STAGE.ground
const END = WAIT + SLOT
const REST = FOLLOW + SLOT
const SKY = '#d9ecff'
const PINK = '#ffd3d8'
const C = { f: '#fff1ea', edge: '#e9b29c', shade: '#e8b3a0', deep: '#f6d2c4' }
const below = (a: number, b: number) => under(a, b, C.deep, '#dda08c')
const SHADE = '#8a6f9c'

/* ---------- 1. The tail of a kite ---------- */

/** Everybody stands on a bow of the tail; the wind carries the whole row over the gap */
const ride = (t: number) => ({ x: mix(100, 300, ramp(t, 0.6, 2.1)), y: -58 * pulse(t, 0.6, 2.1) + Math.sin(t * 6) * 3 * pulse(t, 0.7, 2) })
const onTail = (dx: number, walk: Key[], out: Key[]): Track => (t) => {
  if (t < 0.6) return poseAt(walk, t)
  if (t < 2.1) {
    const p = ride(t)
    return { x: p.x + dx, y: p.y, moving: false }
  }
  return poseAt(out, t)
}
const tailAnt = onTail(0, [[0, WAIT], [0.55, 100], [0.6, 100]], [[2.1, 300], [2.95, END]])
const tailSnail = onTail(-48, [[0, FOLLOW], [0.55, 52], [0.6, 52]], [[2.1, 252], [2.95, REST]])
const kite = (t: number, w: number) => ({ x: mix(184, 386, ramp(t, 0.6, 2.2)) + Math.sin(w * 0.8) * 6, y: -100 - 34 * pulse(t, 0.5, 2.3) + Math.cos(w * 1.1) * 4 })
export const KITE = (smile: number): Shape[] => [
  both('M0 -34L24 0L0 30L-24 0Z', '#ffc95c', '#fff', 2.4), fill('M0 -34L24 0L0 0Z', '#ff9f7a'), fill('M0 0L-24 0L0 30Z', '#8fd1f2'),
  fill(`${oval(-7, -6, 2.4, 3)}${oval(7, -6, 2.4, 3)}`, INK), line(`M${-4 - smile * 4} 3q${4 + smile * 4} ${4 + smile * 4} ${8 + smile * 8} 0`, INK, 2), fill(`${oval(-12, 2, 3.4, 2.2)}${oval(12, 2, 3.4, 2.2)}`, ROSE, 0.6),
]
export const BOW = (f: string): Shape[] => [both('M0 0L-9 -6V6ZM0 0L9 -6V6Z', f, '#fff', 1.4), fill(oval(0, 0, 2.4), '#fff')]

/* ---------- 2. Static ---------- */

const zapAnt: Track = [[0, WAIT], [1.5, 240], [1.95, 246], [2.95, END]]
const zapSnail: Track = [[0, FOLLOW], [1.55, 214], [1.95, 214], [2.65, 304], [2.95, REST]]
/** How much fluff sticks to everybody */
const fluffy = (t: number) => ramp(t, 0.55, 1.1) * (1 - ramp(t, 1.75, 2.15))
const FLUFF: Shape[] = [line('M0 4V-4M-4 0H4M-3 -3L3 3M3 -3L-3 3', '#fff', 1.6), fill(oval(0, 0, 1.6), '#fff')]
const fluffAround = (x: number, y: number, r: number, k: number, seed: number): Item[] => Array.from({ length: 6 }, (_, i) => ({ x: x + Math.cos(i + seed) * r, y: y + Math.sin(i * 1.7 + seed) * r * 0.7 + (1 - k) * 30, o: k, art: FLUFF }))

/* ---------- 3. A feather for two ---------- */

const feather = (t: number, w = 0) => {
  if (t < 0.5) return { x: 150 + Math.sin(w * 0.9) * 14 * (1 - ramp(t, 0, 0.3)), y: -64 + 34 * ramp(t, 0, 0.5), r: Math.cos(w * 0.9) * 8 * (1 - ramp(t, 0, 0.3)) }
  const k = ramp(t, 0.6, 2.45)
  const a = (t - 0.5) * 4.6
  const live = 1 - ramp(t, 2.0, 2.4)
  return { x: mix(150, 300, k) + Math.sin(a) * 18 * live, y: mix(-30, -5, ramp(t, 1.6, 2.4)) - 52 * pulse(t, 0.55, 2.3), r: Math.cos(a) * 12 * live * ramp(t, 0.5, 0.8) }
}
const glide = (dx: number, from: number, at: number, off: number, to: number): Track => (t) => {
  if (t < at) return poseAt([[0, from], [at - 0.34, from + 46], [at, placed(feather(0.5), dx, -7).x, placed(feather(0.5), dx, -7).y, { hop: 22 }]], t)
  if (t < off) return placed(feather(t), dx, -7)
  const s = placed(feather(off), dx, -7)
  return poseAt([[off, s.x, s.y], [off + 0.22, to - 16, 0, { hop: 8 }], [2.95, to]], t)
}

/* ---------- 4. Big shadows ---------- */

const looksBack = (t: number) => t > 1.85 && t < 2.05
const shadowed = (path: Key[]): Track => (t) => {
  const p = poseAt(path, t)
  return { ...p, face: looksBack(t) ? -1 : 1 }
}
const shadowAnt = shadowed([[0, WAIT], [0.35, 196], [2.05, 196], [2.95, END]])
const shadowSnail = shadowed([[0, FOLLOW], [0.4, 152], [2.1, 152], [2.7, 304], [2.95, REST]])
/** What their shadows together look like, in turn */
const SHADOWS = {
  beast: (wave: number): Shape[] => [fill(`M-80 0Q-86 -60 -50 -80L-56 -110L-30 -86Q0 -96 30 -86L56 -110L50 -80Q86 -60 80 0Z`, SHADE), fill(`${oval(66, -66, 13, 20)}${oval(74 + wave * 8, -94, 15, 13)}${oval(64 + wave * 8, -107, 5.5)}${oval(76 + wave * 8, -110, 5.5)}${oval(88 + wave * 8, -104, 5.5)}`, SHADE), fill('M-60 0V12H-40V0ZM40 0V12H60V0Z', SHADE)],
  bird: (flap: number): Shape[] => [fill(`M-20 -40Q0 -56 20 -40Q0 -30 -20 -40Z`, SHADE), fill(`M-14 -44Q-60 ${-90 + flap * 30} -100 ${-60 + flap * 20}Q-60 -50 -14 -36Z`, SHADE), fill(`M14 -44Q60 ${-90 + flap * 30} 100 ${-60 + flap * 20}Q60 -50 14 -36Z`, SHADE), fill('M18 -46L34 -44L18 -38Z', SHADE)],
  flower: (): Shape[] => [line('M0 0V-50', SHADE, 8), fill(`${oval(0, -80, 16)}${oval(-24, -64, 16)}${oval(24, -64, 16)}${oval(-16, -42, 14)}${oval(16, -42, 14)}`, SHADE), fill('M0 -24Q-26 -36 -34 -18Q-14 -14 0 -24Z', SHADE)],
}

/* ---------- 5. The cloud with the spoon ---------- */

const boat = (t: number) => mix(150, 300, ramp(t, 0.85, 2.0))
const aboard = (dx: number, path: Key[], off: number, out: Key[]): Track => (t) => {
  if (t < path[path.length - 1]![0]) return poseAt(path, t)
  if (t < off) return { x: boat(t) + dx, y: -20 + Math.sin(t * 5) * 2, moving: false }
  return poseAt(out, t)
}
const boatAnt = aboard(36, [[0, WAIT], [0.4, 150], [0.65, 186, -20, { hop: 16 }]], 2.05, [[2.05, 336, -20], [2.35, 348, 0, { hop: 14 }], [2.95, END]])
const boatSnail = aboard(0, [[0, FOLLOW], [0.5, 110], [0.75, 150, -20, { hop: 14 }]], 2.15, [[2.15, 300, -20], [2.45, 304, 0, { hop: 10 }], [2.95, REST]])
/** A real spoon: a wide bowl and a flat handle that gets wider at the end; the bowl goes into the cloud */
export const SPOON: Shape[] = [both('M-2.500 -6L-4 -30Q-6 -38 0 -38Q6 -38 4 -30L2.500 -6Z', '#eef1fa', '#b9bfd6', 1.6), both(oval(0, 4, 12, 9), '#eef1fa', '#b9bfd6', 1.8), fill(oval(-4, 1, 4, 3), '#fff', 0.9)]
const BASKET: Shape[] = [both('M-14 0L-16 -12H16L14 0Z', '#e0b04a', '#b98632', 1.4), fill(`${oval(-6, -13, 7, 3)}${oval(5, -15, 7, 3)}`, '#f6c56a'), line('M-16 -12Q0 -26 16 -12', '#b98632', 1.6)]

/* ---------- 6. Wind chimes ---------- */

const CHIMES = [130, 158, 186, 214, 242, 270]
/** A shell, a key and a spoon, again and again */
const CHIME = (i: number): Shape[] => i % 3 === 0
  ? [both('M-8 6Q-10 -6 0 -8Q10 -6 8 6Q0 10 -8 6Z', '#ffd9c7', '#e9a98f', 1.4), line('M-4 4L0 -6M0 5V-7M4 4L0 -6', '#e9a98f', 1)]
  : i % 3 === 1
    ? [both(oval(0, -4, 5), 'none', '#e0b04a', 2.4), line('M0 1V12M0 8H4M0 11H4', '#e0b04a', 2.4)]
    : [line('M0 -8V4', '#c9cfe6', 2.4), both(oval(0, 8, 4, 6), '#eef1fa', '#c9cfe6', 1.4)]
const chimeAnt: Track = [[0, WAIT], [0.6, 120], [0.85, 160, 0, { hop: 12 }], [1.4, 230], [1.65, 260, 0, { hop: 12 }], [2.95, END]]
const chimeSnail: Track = [[0, FOLLOW], [2.5, 304], [2.95, REST]]
const swing = (i: number, t: number, w: number) => Math.sin(w * 1.4 + i) * 4 + 16 * Math.sin(t * 7 + i) * pulse(t, 0.3, 2.3) + (i === 5 ? 20 * pulse(t, 2.1, 2.9) : 0)

/* ---------- 7. Drops hurry home ---------- */

const STEPS = [{ x: 140, y: -24 }, { x: 182, y: -40 }, { x: 224, y: -30 }]
const dropAnt: Track = [[0, WAIT], [0.6, 110], [0.9, 140, -24, { hop: 18 }], [1.25, 224, -30, { hop: 30 }], [1.55, 286, 0, { hop: 20 }], [2.95, END]]
const dropSnail: Track = [[0, FOLLOW], [0.8, 100], [1.1, 140, -24, { hop: 16 }], [1.4, 182, -40, { hop: 16 }], [1.7, 224, -30, { hop: 16 }], [2.0, 272, 0, { hop: 16 }], [2.6, 304], [2.95, REST]]
const ORANGE = '#ffc4a0'

/* ---------- 8. Little knots ---------- */

/** Five tails hang down from somewhere above, all leaning one way: he pushes between them, the wool gives way */
const TAILS = [124, 162, 200, 238, 276]
const knotsAnt: Track = [[0, WAIT], [0.6, 112], [1.0, 150], [1.15, 146], [1.9, 296], [2.95, END]]
const knotsSnail: Track = [[0, FOLLOW], [0.9, 92], [1.3, 128], [2.35, 280], [2.7, 304], [2.95, REST]]

export const KITES = {
  tail: {
    seconds: 2.95,
    hole: [106, 200],
    hero: tailAnt,
    still: [0.6, 2.1],
    wind: [0.8, 2],
    look: [[0, WAIT], [0.6, 120], [2.1, 300], [2.95, END]],
    friend: snail(tailSnail),
    back: (t, w) => {
      const k = kite(t, w)
      const a = poseAt(tailAnt, Math.max(t, 0.6))
      const b = poseAt(tailSnail, Math.max(t, 0.6))
      const spots = [{ x: k.x - 2, y: G + k.y + 30 }, { x: a.x, y: G + a.y + 1 }, { x: b.x, y: G + b.y + 1 }, { x: b.x - 40, y: G + b.y + 1 + (t > 0.6 && t < 2.1 ? 10 : 0) }, { x: b.x - 70, y: G + b.y + 3 + (t > 0.6 && t < 2.1 ? 24 : 0) }]
      return [
        below(106, 200),
        { art: [line(`M${spots.map(p => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L')}`, '#fff', 2)] },
        ...spots.slice(1).map((p, i) => ({ ...p, art: BOW(['#ff9fb4', '#ffc95c', '#8fd1f2', '#c8f2d8'][i]!) })),
        { x: k.x, y: G + k.y, r: Math.sin(w * 0.8 + t * 3) * 8, art: KITE(ramp(t, 2.1, 2.5)) },
      ]
    },
    front: t => [...shout('Тримайтеся за бантик!', 150, 92, t, 0.3, GOLD, 20), ...shout('Ух!', 180, 70, t, 1.0, '#fff', 30), ...shout('Летимо рядком!', 220, 64, t, 1.4, PINK, 22), ...puff(300, G, t, 2.05, 9)],
  },
  static: {
    seconds: 2.95,
    hero: zapAnt,
    friend: snail(zapSnail),
    back: (t, w) => [
      { x: 150, y: G - 30 + Math.sin(w * 1.2) * 3, art: [...cumulus(70, 34, '#cfe6ff', '#8fb4e8'), ...face(-14, t > 0.4 && t < 1.8 ? 'wow' : 'calm', 7, 2, 0.8)] },
      // the fluff stands up around the little cloud, and soft blue crackles
      ...Array.from({ length: 7 }, (_, i) => ({ x: 110 + i * 13, y: G - 6 - (i % 2) * 8 - Math.abs(Math.sin(w * 3 + i)) * 2, o: 1 - ramp(t, 0.5, 1.0), art: [line('M0 0V-9', '#fff', 1.4), fill(oval(0, -11, 2.6), '#fff')] })),
      ...Array.from({ length: 4 }, (_, i) => ({ x: 130 + i * 14 + Math.sin(w * 7 + i) * 4, y: G - 52 - (i % 2) * 8, o: Math.max(0, Math.sin(w * 9 + i * 2 + t * 12)) * 0.8, art: [line('M-3 0q3 -3 6 0', '#a9ccff', 1.6)] })),
    ],
    front: (t) => {
      const a = poseAt(zapAnt, t)
      const b = poseAt(zapSnail, t)
      const k = fluffy(t)
      return [
        ...(k ? [...fluffAround(a.x, G + a.y - 26, 18, k, 1), ...fluffAround(b.x, G + b.y - 18, 16, k, 3)] : []),
        // the ball of yarn stands on end too
        ...(k ? fluffAround(b.x - 4, G + b.y - 44, 14, k, 5) : []),
        ...shout('Трі-трі', 150, 96, t, 0.45, '#cfe6ff', 20), ...shout('Ой, пух!', 200, 80, t, 0.95, PINK, 22), ...shout('Цок', 214, 120, t, 1.72, GOLD, 24), ...shout('Клубочок-їжачок!', 230, 70, t, 1.25, '#fff', 19),
      ]
    },
  },
  feather: {
    seconds: 2.95,
    hero: glide(40, WAIT, 0.5, 2.36, END),
    still: [0.5, 2.36],
    wind: [1.2, 2.3],
    look: [[0, WAIT], [0.5, 160], [2.3, 300], [2.95, END]],
    friend: snail(glide(4, FOLLOW, 0.62, 2.46, REST)),
    back: (t, w) => {
      const p = feather(t, w)
      const fly = ramp(t, 0.2, 2.5)
      return [
        { x: mix(-40, 420, fly), y: mix(60, G, ramp(t, 1.9, 2.5)) - 20 * (1 - fly), s: 0.7, o: ramp(t, 0.15, 0.3), art: t < 2.5 ? STORK({ wing: t < 2.3 ? Math.sin(t * 12) : undefined, legs: t > 2.3 ? 'stand' : 'back', mood: 'happy' }) : STORK({ mood: 'happy' }) },
        { x: p.x, y: G + p.y, r: p.r, art: FEATHER },
      ]
    },
    front: t => [...shout('Привіт!', 120, 60, t, 0.4, '#fff', 20), ...shout('І раз…', 140, 92, t, 0.95, '#c8f2d8', 24), ...shout('…і два!', 240, 84, t, 1.45, '#c8f2d8', 24), ...shout('З першого разу!', 330, 104, t, 2.45, PINK, 18), ...puff(300, G, t, 2.3, 9)],
  },
  shadows: {
    seconds: 2.95,
    hero: shadowAnt,
    friend: snail(shadowSnail),
    back: (t) => {
      const now = t < 1.32 ? 'beast' : t < 1.72 ? 'bird' : 'flower'
      const shown = t === 0 ? 0 : ramp(t, 0.3, 0.5) * (1 - ramp(t, 2.0, 2.3))
      return [
        { x: 200, y: G - 20, art: [fill(box(-110, -130, 220, 130, 30), '#f3d9ef'), line('M-100 -126Q0 -136 100 -126', '#fff', 3, 0.8)] },
        // the friends' own shadows when nothing happens
        ...(shown < 1 ? [{ x: 200, y: G - 24, o: (1 - shown) * 0.25, art: [fill(`${oval(-40, -20, 14, 20)}${oval(0, -18, 12, 18)}`, SHADE)] }] : []),
        ...(shown ? [{ x: 192, y: G - 26, o: shown * 0.55, art: now === 'beast' ? SHADOWS.beast(pulse(t, 0.95, 1.32) * Math.sin(t * 20)) : now === 'bird' ? SHADOWS.bird(Math.sin(t * 14)) : SHADOWS.flower() }] : []),
        // one shadow too many, with a curl, for a moment
        ...(t > 1.5 && t < 1.85 ? [{ x: 286, y: G - 50, o: 0.45 * pulse(t, 1.5, 1.85), art: [line('M8 22Q-18 14 -14 -6Q-8 -24 10 -18Q22 -10 12 0Q2 4 0 -5', SHADE, 9)] }] : []),
      ]
    },
    front: t => [...shout('У-у-у…', 200, 60, t, 0.5, '#c9b8e0', 26), ...shout('Ой!', 130, 112, t, 0.75, PINK, 26), ...shout('Це ж ми!', 200, 70, t, 1.1, GOLD, 24), ...shout('Пташка!', 210, 64, t, 1.4, '#fff', 22), ...shout('Квітка!', 210, 64, t, 1.75, '#fff', 22), ...shout('Хто там?', 240, 96, t, 1.88, SKY, 18)],
  },
  spoon: {
    seconds: 2.95,
    hole: [120, 280],
    hero: boatAnt,
    still: [0.65, 2.05],
    look: [[0, WAIT], [0.6, 140], [2.0, 300], [2.95, END]],
    friend: snail(boatSnail),
    back: (t, w) => {
      const x = t === 0 ? 150 + Math.sin(w * 0.9) * 4 : boat(t)
      return [
        below(120, 280),
        { x, y: G - 4 + Math.sin((t === 0 ? w : t) * 3) * 2, art: [...cumulus(140, 44, '#ffd3e0', '#e3a3b8'), ...face(-14, 'happy', 8, 56, 0.8)] },
        { x: x - 54, y: G - 30, art: BASKET },
      ]
    },
    front: (t) => {
      const x = t === 0 ? 150 : boat(t)
      const row = t > 0.85 && t < 2 ? Math.sin(t * 8) * 28 : 0
      return [{ x: x + 70, y: G - 4, r: 160 + row, art: SPOON }, ...shout('Сідайте!', 160, 100, t, 0.2, PINK, 22), ...shout('Гур-р!', 230, 92, t, 1.2, '#e3a3b8', 28), ...shout('Гур-р!', 200, 70, t, 1.55, GOLD, 26), ...shout('Хі-хі!', 290, 100, t, 1.9, '#fff', 20)]
    },
  },
  chimes: {
    seconds: 2.95,
    hero: chimeAnt,
    friend: snail(chimeSnail),
    back: (t, w) => [
      { x: 200, y: G - 112, art: cumulus(190, 40, C.f, C.edge) },
      ...CHIMES.flatMap((x, i) => {
        const len = 34 + (i % 3) * 8
        const r = swing(i, t, w)
        const a = (r * Math.PI) / 180
        return [{ x, y: G - 118, r, art: [line(`M0 0V${len}`, '#fff', 1.6)] }, { x: x - Math.sin(a) * (len + 12), y: G - 118 + Math.cos(a) * (len + 12), r, s: 1.6, art: CHIME(i) }]
      }),
    ],
    front: (t) => {
      return [
        ...[0.5, 0.75, 1.0, 1.25, 1.5].flatMap((at, i) => shout(['дінь', 'дон', 'дінь', 'ділі', 'дон'][i]!, CHIMES[i]!, 92 - (i % 2) * 10, t, at, '#fff', 16)), ...shout('ДІНЬ!', 274, 70, t, 2.2, GOLD, 26),
        ...shout('І я!', 296, 112, t, 2.3, PINK, 22),
      ]
    },
  },
  drops: {
    seconds: 2.95,
    hole: [120, 250],
    hero: dropAnt,
    friend: snail(dropSnail),
    back: (t, w) => [
      below(120, 250),
      // they hurry up in little bunches
      ...Array.from({ length: 9 }, (_, i) => {
        const k = ((w * 0.5 + t * 0.9) + i / 9) % 1
        return { x: 128 + (i * 37) % 118, y: G + 50 - k * 230, o: Math.sin(k * Math.PI) * 0.85, r: 180, art: [drop(0, 0, 4 + (i % 3) * 2, ORANGE)] }
      }),
      ...STEPS.map((p, i) => ({ x: p.x, y: G + p.y + 16 + Math.sin((t === 0 ? w : t) * 3 + i) * 2, r: 180, art: [{ ...drop(0, 0, 16, ORANGE), stroke: '#fff', w: 2 }, fill(oval(5, 2, 3, 5), '#fff', 0.8)] })),
    ],
    front: t => [...shout('Дин!', 140, 120, t, 0.9, '#fff', 20), ...shout('Дин-дин!', 224, 104, t, 1.25, GOLD, 22), ...shout('Додому!', 262, 80, t, 1.7, '#c8f2d8', 21)],
  },
  knots: {
    seconds: 2.95,
    hero: knotsAnt,
    sag: [90, 300, G - 150],
    friend: snail(knotsSnail),
    back: () => [],
    front: (t, w) => {
      const near = [knotsAnt, knotsSnail].map(tr => poseAt(tr, t).x)
      return [
        ...TAILS.flatMap((x, i): Item[] => {
          const push = near.reduce((sum, p) => sum + Math.max(0, 1 - Math.abs(p + 8 - x) / 30), 0)
          // somebody above pulls: all of them jerk at once
          const jerk = 7 * pulse(t, 1.45, 1.75) + (t === 0 ? Math.max(0, Math.sin(w * 1.3) - 0.8) * 14 : 0)
          const at = (k: number) => ({ x: x + (k * k) * (10 + Math.sin(w * 1.2 + i) * 4 + push * 34), y: -30 + k * (G - 6 - (i % 2) * 16) - jerk })
          const f = ['#ff9fb4', '#ffc95c', '#8fd1f2', '#c8f2d8', '#d9b8f0'][i]!
          return [
            { art: [line(`M${Array.from({ length: 13 }, (_, j) => at(j / 12)).map(p => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L')}`, '#fff', 2.2)] },
            ...[0.55, 0.72, 0.88, 1].map((k, j) => ({ ...at(k), r: 78 + push * 20, art: BOW(j % 2 ? '#fff6e4' : f) })),
          ]
        }),
        ...shout('Самі хвости!', 150, 96, t, 0.35, GOLD, 23), ...shout('Рятуйте моїх зміїв!', 250, 46, t, 1.4, '#fff', 20), ...shout('Біжимо!', 290, 96, t, 2.0, PINK, 24),
      ]
    },
  },
} satisfies Record<string, Obstacle>

/* ---------- The place ---------- */

export const KITES_ROOM: Room = {
  wall: '#fbd9c8', sky: ['#f39a7c', '#fbc6a4', '#e4c6ee'], stripe: '', floor: C.f, board: C.f, pit: '#f3c6b6',
  far: (c, w): Item[] => [
    { x: 120 - c * 0.02, y: 150, art: [fill(oval(0, 0, 110), 'glow'), fill(oval(0, 0, 30), '#ffb36b')] },
    // kites over the hill
    ...[0, 1, 2].map(i => ({ x: ((i * 170 + 60 - c * 0.06) % 520 + 520) % 520 - 20, y: 40 + i * 18 + Math.sin(w * 0.7 + i) * 6, r: Math.sin(w * 0.6 + i) * 10, s: 0.45, art: [...KITE(0.3).map(s => ({ ...s, f: s.f && (s.f === '#ffc95c' ? ['#ffc95c', '#8fd1f2', '#c8f2d8'][i]! : s.f) })), line('M0 30Q-10 50 4 70Q14 90 0 110', '#fff', 2)] })),
    // a cloud on the horizon
    { x: 430 - c * 0.04, y: 132, s: 0.6, art: cumulus(200, 70, '#f7d9e4', '#e3b3c4') },
    ...banks(c, [[0.18, G - 28, 1, '#fbd2c2', '#fff1ea']]), ...PLACES.kites.far(c, w), ...banks(c, [[0.36, G + 7, 0.7, '#ffe3d6', '#fff1ea']]),
  ],
  decor: i => [...softFloor(C.f, C.shade)(i), ...PLACES.kites.ground(i)],
}
