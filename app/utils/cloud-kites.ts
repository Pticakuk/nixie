import type { Finale, FinaleFriend, Obstacle, Room } from './run'
import type { Item, Key, Shape, Track } from './stage'
import { PANDA, SHEEP, STORK, banks, behind, cumulus, face, mix, puff, pulse, softFloor, trio, under } from './cloud-kit'
import { FEATHER } from './cloud-dawn'
import { GOLD, INK, ROSE, ding, pair, placed } from './desert-kit'
import { drop } from './forest-kit/draw'
import { FOLLOW, SLOT, TAIL, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/** The cloud city, lesson 6 (docs/worlds/clouds.md): sunset, the hill of kites. The finale: the lightning was a little cloud taking pictures */
const G = STAGE.ground
const END = WAIT + SLOT
const REST = FOLLOW + SLOT
const BACK = TAIL + SLOT
const SKY = '#d9ecff'
const PINK = '#ffd3d8'
const C = { f: '#fff1ea', edge: '#e9b29c', shade: '#e8b3a0', deep: '#f6d2c4' }
const below = (a: number, b: number) => under(a, b, C.deep, '#dda08c')
const SHADE = '#8a6f9c'
const DUSK = '#6f6a86'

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
const tailFrog = onTail(-90, [[0, TAIL], [0.55, 10], [0.6, 10]], [[2.1, 210], [2.95, BACK]])
const kite = (t: number, w: number) => ({ x: mix(184, 386, ramp(t, 0.6, 2.2)) + Math.sin(w * 0.8) * 6, y: -100 - 34 * pulse(t, 0.5, 2.3) + Math.cos(w * 1.1) * 4 })
const KITE = (smile: number): Shape[] => [
  both('M0 -34L24 0L0 30L-24 0Z', '#ffc95c', '#fff', 2.4), fill('M0 -34L24 0L0 0Z', '#ff9f7a'), fill('M0 0L-24 0L0 30Z', '#8fd1f2'),
  fill(`${oval(-7, -6, 2.4, 3)}${oval(7, -6, 2.4, 3)}`, INK), line(`M${-4 - smile * 4} 3q${4 + smile * 4} ${4 + smile * 4} ${8 + smile * 8} 0`, INK, 2), fill(`${oval(-12, 2, 3.4, 2.2)}${oval(12, 2, 3.4, 2.2)}`, ROSE, 0.6),
]
const BOW = (f: string): Shape[] => [both('M0 0L-9 -6V6ZM0 0L9 -6V6Z', f, '#fff', 1.4), fill(oval(0, 0, 2.4), '#fff')]

/* ---------- 2. Static ---------- */

const zapAnt: Track = [[0, WAIT], [1.5, 240], [1.95, 246], [2.95, END]]
const zapSnail: Track = [[0, FOLLOW], [1.55, 214], [1.95, 214], [2.65, 304], [2.95, REST]]
const zapFrog = behind(zapSnail)
/** How much fluff sticks to everybody */
const fluffy = (t: number) => ramp(t, 0.55, 1.1) * (1 - ramp(t, 1.75, 2.15))
const FLUFF: Shape[] = [line('M0 4V-4M-4 0H4M-3 -3L3 3M3 -3L-3 3', '#fff', 1.6), fill(oval(0, 0, 1.6), '#fff')]
const fluffAround = (x: number, y: number, r: number, k: number, seed: number): Item[] => Array.from({ length: 6 }, (_, i) => ({ x: x + Math.cos(i + seed) * r, y: y + Math.sin(i * 1.7 + seed) * r * 0.7 + (1 - k) * 30, o: k, art: FLUFF }))

/* ---------- 3. A feather for four ---------- */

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
const shadowFrog = shadowed([[0, TAIL], [0.45, 110], [2.15, 110], [2.8, BACK], [2.95, BACK]])
/** What the three shadows together look like, in turn */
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
const boatFrog = aboard(-36, [[0, TAIL], [0.55, 80], [0.85, 114, -20, { hop: 22 }]], 2.25, [[2.25, 264, -20], [2.55, BACK, 0, { hop: 16 }], [2.95, BACK]])
/** A real spoon: a wide bowl and a flat handle that gets wider at the end; the bowl goes into the cloud */
const SPOON: Shape[] = [both('M-2.500 -6L-4 -30Q-6 -38 0 -38Q6 -38 4 -30L2.500 -6Z', '#eef1fa', '#b9bfd6', 1.6), both(oval(0, 4, 12, 9), '#eef1fa', '#b9bfd6', 1.8), fill(oval(-4, 1, 4, 3), '#fff', 0.9)]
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
const chimeFrog: Track = [[0, TAIL], [1.0, 100], [1.3, 170, 0, { hop: 22 }], [1.85, 226, 0, { hop: 22 }], [2.25, BACK, 0, { hop: 56 }], [2.95, BACK]]
const swing = (i: number, t: number, w: number) => Math.sin(w * 1.4 + i) * 4 + 16 * Math.sin(t * 7 + i) * pulse(t, 0.3, 2.3) + (i === 5 ? 20 * pulse(t, 2.1, 2.9) : 0)

/* ---------- 7. Drops hurry home ---------- */

const STEPS = [{ x: 140, y: -24 }, { x: 182, y: -40 }, { x: 224, y: -30 }]
const dropAnt: Track = [[0, WAIT], [0.6, 110], [0.9, 140, -24, { hop: 18 }], [1.25, 224, -30, { hop: 30 }], [1.55, 286, 0, { hop: 20 }], [2.95, END]]
const dropFrog: Track = (t) => {
  const p = poseAt([[0, TAIL], [0.5, 182, -40, { hop: 60 }], [1.0, 182, -40], [1.25, 224, -30, { hop: 26 }], [1.55, 262, 0, { hop: 20 }], [2.95, BACK]], t)
  return { ...p, face: t > 0.55 && t < 1.0 ? -1 : 1 }
}
const dropSnail: Track = [[0, FOLLOW], [0.8, 100], [1.1, 140, -24, { hop: 16 }], [1.4, 182, -40, { hop: 16 }], [1.7, 224, -30, { hop: 16 }], [2.0, 272, 0, { hop: 16 }], [2.6, 304], [2.95, REST]]
const ORANGE = '#ffc4a0'

/* ---------- 8. Pictures on a string ---------- */

const flash = (t: number) => pulse(t, 0.95, 1.4)
const posing = (path: Key[], at = 1.0, back = 1.5): Track => (t) => {
  const p = poseAt(path, t)
  return { ...p, moving: p.moving && !(t > at && t < back) }
}
const photoAnt = posing([[0, WAIT], [0.95, 170], [1.0, 172, 0, { r: 12 }], [1.5, 172, 0, { r: 12 }], [1.6, 180], [2.6, 340], [2.95, END]])
const photoSnail = posing([[0, FOLLOW], [0.95, 120], [1.0, 120, 0, { r: -10 }], [1.5, 120, 0, { r: -10 }], [1.6, 124], [2.6, 304], [2.95, REST]])
const photoFrog = posing([[0, TAIL], [0.95, 76], [1.0, 80, -22], [1.5, 80, -22], [1.65, 90, 0], [2.75, BACK], [2.95, BACK]])
const PEG: Shape[] = [both(box(-2, -4, 4, 8, 1), '#ffd76b', '#d9a93a', 1)]
/** Little pictures of what happened today */
const PICTURE = (what: 'ant' | 'snail' | 'dot' | 'none'): Shape[] => [
  both(box(-15, 0, 30, 36, 2), '#fff', '#d9c8e6', 1.4), fill(box(-12, 3, 24, 24, 1), what === 'none' ? '#f4f1f8' : '#ffe9dc'),
  ...(what === 'ant'
    ? [fill(oval(0, 18, 7), '#f08a5d'), fill(`${oval(-2.5, 17, 1.2, 1.6)}${oval(2.5, 17, 1.2, 1.6)}`, INK), both(oval(0, 10, 9, 2.6), '#f6c56a', '#d9963f', 1)]
    : what === 'snail'
      ? [both(oval(0, 19, 7), '#8fd1f2', '#fff', 1.2), line('M0 19m-3 0a3 3 0 1 0 3 -3', '#fff', 1.2), fill(`${oval(-4, 11, 3)}${oval(0, 9, 3.4)}${oval(4, 11, 3)}`, '#fff')]
      : what === 'dot'
        ? [fill(oval(0, 14, 6), '#ff6b6b'), fill(`${oval(-2.5, 13, 1.2)}${oval(2.5, 15, 1.2)}`, INK), fill(`${oval(-3, 21, 3)}${oval(0, 23, 3.4)}${oval(3, 21, 3)}`, '#fff')]
        : []),
]

export const KITES = {
  tail: {
    seconds: 2.95,
    hole: [106, 200],
    hero: tailAnt,
    still: [0.6, 2.1],
    wind: [0.8, 2],
    look: [[0, WAIT], [0.6, 120], [2.1, 300], [2.95, END]],
    friend: trio(pair(tailSnail), tailFrog),
    back: (t, w) => {
      const k = kite(t, w)
      const a = poseAt(tailAnt, Math.max(t, 0.6))
      const b = poseAt(tailSnail, Math.max(t, 0.6))
      const c = poseAt(tailFrog, Math.max(t, 0.6))
      const spots = [{ x: k.x - 2, y: G + k.y + 30 }, { x: a.x, y: G + a.y + 1 }, { x: b.x, y: G + b.y + 1 }, { x: c.x, y: G + c.y + 1 }, { x: c.x - 30, y: G + c.y + 1 + (t > 0.6 && t < 2.1 ? 10 : 0) }]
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
    friend: trio(pair(zapSnail), zapFrog),
    back: (t, w) => [
      { x: 150, y: G - 30 + Math.sin(w * 1.2) * 3, art: [...cumulus(70, 34, '#cfe6ff', '#8fb4e8'), ...face(-14, t > 0.4 && t < 1.8 ? 'wow' : 'calm', 7, 2, 0.8)] },
      // the fluff stands up around the little cloud, and soft blue crackles
      ...Array.from({ length: 7 }, (_, i) => ({ x: 110 + i * 13, y: G - 6 - (i % 2) * 8 - Math.abs(Math.sin(w * 3 + i)) * 2, o: 1 - ramp(t, 0.5, 1.0), art: [line('M0 0V-9', '#fff', 1.4), fill(oval(0, -11, 2.6), '#fff')] })),
      ...Array.from({ length: 4 }, (_, i) => ({ x: 130 + i * 14 + Math.sin(w * 7 + i) * 4, y: G - 52 - (i % 2) * 8, o: Math.max(0, Math.sin(w * 9 + i * 2 + t * 12)) * 0.8, art: [line('M-3 0q3 -3 6 0', '#a9ccff', 1.6)] })),
    ],
    front: (t) => {
      const a = poseAt(zapAnt, t)
      const b = poseAt(zapSnail, t)
      const c = poseAt(zapFrog, t)
      const k = fluffy(t)
      const ball = ramp(t, 0.7, 1.1) * (1 - ramp(t, 2.3, 2.6))
      return [
        ...(k ? [...fluffAround(a.x, G + a.y - 26, 18, k, 1), ...fluffAround(b.x, G + b.y - 18, 16, k, 3), ...fluffAround(c.x, G + c.y - 18, 14, k, 5)] : []),
        // Крапка has become a ball of fluff and likes it very much
        ...(ball ? [{ x: b.x - 2, y: G + b.y - 34, s: ball, art: [fill(Array.from({ length: 10 }, (_, i) => oval(Math.cos(i * 0.63) * 11, Math.sin(i * 0.63) * 9, 4)).join(''), '#fff', 0.85)] }] : []),
        ...shout('Трі-трі', 150, 96, t, 0.45, '#cfe6ff', 20), ...shout('Ой, пух!', 200, 80, t, 0.95, PINK, 22), ...shout('Цок', 214, 120, t, 1.72, GOLD, 24), ...shout('А мені подобається!', 230, 70, t, 2.15, '#fff', 18),
      ]
    },
  },
  feather: {
    seconds: 2.95,
    hero: glide(40, WAIT, 0.5, 2.36, END),
    still: [0.5, 2.36],
    wind: [1.2, 2.3],
    look: [[0, WAIT], [0.5, 160], [2.3, 300], [2.95, END]],
    friend: trio(pair(glide(4, FOLLOW, 0.62, 2.46, REST)), glide(-34, TAIL, 0.74, 2.56, BACK)),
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
    friend: trio(pair(shadowSnail), shadowFrog),
    back: (t) => {
      const now = t < 1.32 ? 'beast' : t < 1.72 ? 'bird' : 'flower'
      const shown = t === 0 ? 0 : ramp(t, 0.3, 0.5) * (1 - ramp(t, 2.0, 2.3))
      return [
        { x: 200, y: G - 20, art: [fill(box(-110, -130, 220, 130, 30), '#f3d9ef'), line('M-100 -126Q0 -136 100 -126', '#fff', 3, 0.8)] },
        // the friends' own shadows when nothing happens
        ...(shown < 1 ? [{ x: 200, y: G - 24, o: (1 - shown) * 0.25, art: [fill(`${oval(-40, -20, 14, 20)}${oval(0, -18, 12, 18)}${oval(-80, -14, 10, 14)}`, SHADE)] }] : []),
        ...(shown ? [{ x: 192, y: G - 26, o: shown * 0.55, art: now === 'beast' ? SHADOWS.beast(pulse(t, 0.95, 1.32) * Math.sin(t * 20)) : now === 'bird' ? SHADOWS.bird(Math.sin(t * 14)) : SHADOWS.flower() }] : []),
        // a fifth shadow with a curl, for a moment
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
    friend: trio(pair(boatSnail), boatFrog),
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
    friend: trio(pair(chimeSnail), chimeFrog),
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
      const f = poseAt(chimeFrog, t)
      return [
        ...[0.5, 0.75, 1.0, 1.25, 1.5].flatMap((at, i) => shout(['дінь', 'дон', 'дінь', 'ділі', 'дон'][i]!, CHIMES[i]!, 92 - (i % 2) * 10, t, at, '#fff', 16)), ...shout('ДІНЬ!', 274, 70, t, 2.2, GOLD, 26),
        ...(t > 2.4 ? [{ x: f.x + 3, y: G + f.y - 21, o: pulse(t, 2.4, 2.95) * 0.9, art: [fill(`${oval(-6, 0, 4, 2.6)}${oval(10, 0, 4, 2.6)}`, '#ff7aa2')] }] : []), ...shout('Та сама пісенька!', 200, 64, t, 2.4, PINK, 18),
      ]
    },
  },
  drops: {
    seconds: 2.95,
    hole: [120, 250],
    hero: dropAnt,
    friend: trio(pair(dropSnail), dropFrog),
    back: (t, w) => [
      below(120, 250),
      // they hurry up in little bunches
      ...Array.from({ length: 9 }, (_, i) => {
        const k = ((w * 0.5 + t * 0.9) + i / 9) % 1
        return { x: 128 + (i * 37) % 118, y: G + 50 - k * 230, o: Math.sin(k * Math.PI) * 0.85, r: 180, art: [drop(0, 0, 4 + (i % 3) * 2, ORANGE)] }
      }),
      ...STEPS.map((p, i) => ({ x: p.x, y: G + p.y + 16 + Math.sin((t === 0 ? w : t) * 3 + i) * 2, r: 180, art: [{ ...drop(0, 0, 16, ORANGE), stroke: '#fff', w: 2 }, fill(oval(5, 2, 3, 5), '#fff', 0.8)] })),
    ],
    front: t => [...shout('Дин!', 140, 120, t, 0.9, '#fff', 20), ...shout('Лапку!', 182, 88, t, 0.6, '#c8f2d8', 22), ...shout('Дин-дин!', 224, 104, t, 1.25, GOLD, 22), ...shout('Як удома!', 262, 80, t, 1.6, '#c8f2d8', 20)],
  },
  photos: {
    seconds: 2.95,
    hero: photoAnt,
    friend: trio(pair(photoSnail), photoFrog),
    back: t => [
      { x: 380, y: G - 96, art: [fill(oval(0, 0, 70), 'glow'), ...cumulus(120, 50, '#8d88a6', '#6f6a86')], o: 0.5 + flash(t) * 0.5 },
      { art: [line(`M100 ${G + 2}V${G - 74}M300 ${G + 2}V${G - 74}`, '#b98455', 4), line(`M100 ${G - 72}Q200 ${G - 60} 300 ${G - 72}`, '#d9c8e6', 2)] },
      { x: 380, y: G - 96, o: flash(t), art: [fill(oval(0, 0, 90), 'glow')] },
    ],
    front: (t, w) => {
      const near = [photoAnt, photoSnail, photoFrog].map(tr => poseAt(tr, t).x)
      return [
        ...(['ant', 'snail', 'dot', 'none'] as const).map((what, i) => {
          const x = 140 + i * 42
          const push = near.reduce((sum, p) => sum + Math.max(0, 1 - Math.abs(p - x) / 22), 0)
          return { x, y: G - 70 + i * 0.6, r: Math.sin(w * 1.3 + i) * 3 + push * 26, art: [...PEG, ...PICTURE(what)] }
        }),
        ...shout('Це ж ми!', 150, 96, t, 0.45, PINK, 24), ...shout('Клац', 300, 80, t, 1.05, '#fff', 20), ...shout('Біжимо!', 240, 100, t, 1.65, GOLD, 22), ...shout('А тут нікого…', 266, 74, t, 2.15, SKY, 18),
      ]
    },
  },
} satisfies Record<string, Obstacle>

/* ---------- The finale: who takes the pictures ---------- */

const hero6: Track = [[0, WAIT], [0.7, 150], [1.0, 172, 0, { s: 0.85 }], [3.8, 172, 0, { s: 0.85 }], [4.2, 172, 0, { s: 1 }], [6.2, 172], [6.6, 176], [9.8, 176, 0, { face: -1 }], [10.6, 176, 0, { face: 1 }], [11, 176]]
const snail6: Track = [[0, FOLLOW], [0.9, 200], [6.2, 200], [6.6, 210], [9.8, 210, 0, { face: -1 }], [10.6, 210, 0, { face: 1 }], [11, 210]]
const frog6: Track = [[0, TAIL], [1.0, 148, 0, { hop: 20 }], [6.2, 148], [6.6, 246, 0, { hop: 34 }], [9.8, 246, 0, { face: -1 }], [10.6, 246, 0, { face: 1 }], [11, 246]]
/** The grey little cloud comes out of the dark one */
const shy = (t: number) => ({ x: mix(420, 350, ramp(t, 2.3, 2.8)), y: G - mix(70, 30, ramp(t, 3.4, 4.2)), o: ramp(t, 2.3, 2.5) })
const CAMERA: Shape[] = [both(box(-16, -12, 32, 22, 4), '#5f5478', '#fff', 1.6), both(oval(-2, -1, 8), '#8fd1f2', '#fff', 2), fill(oval(-4, -3, 2.4), '#fff'), both(box(6, -18, 10, 6, 2), '#d9c8e6', '#fff', 1)]
const soft = (t: number) => pulse(t, 0.4, 0.95) + pulse(t, 2.1, 2.6) + pulse(t, 7.5, 8.0)
const GUESTS = (t: number): Item[] => [
  { x: mix(-50, 34, ramp(t, 6.0, 6.8)), y: G, s: 0.7, o: ramp(t, 6.0, 6.3), art: PANDA({ mood: t > 7.4 ? 'happy' : 'calm' }) },
  { x: mix(-40, 74, ramp(t, 6.1, 6.9)), y: G, s: 0.62, o: ramp(t, 6.1, 6.4), art: STORK({ mood: t > 7.4 ? 'happy' : 'calm', step: t * 8 * (t < 6.9 ? 1 : 0) }) },
  { x: mix(-30, 114, ramp(t, 6.2, 7.0)), y: G, s: 0.7, o: ramp(t, 6.2, 6.5), art: SHEEP(0.3, t > 7.4 ? 'happy' : 'calm', t * 10 * (t < 7 ? 1 : 0)) },
]
/** The picture of everybody comes up slowly, and somebody is in it whom nobody saw */
const PHOTO = (k: number): Shape[] => [
  both(box(-80, -52, 160, 104, 4), '#fff', '#d9c8e6', 2), fill(box(-72, -44, 144, 80, 2), '#fbe3d6'),
  { ...fill(box(-72, -44, 144, 80, 2), '#f3c6b6'), o: k * 0.5 },
  ...[
    fill(`${oval(30, -12, 22, 14)}${oval(46, -20, 16, 12)}${oval(56, -8, 14, 10)}`, '#e7d6f0'),
    line('M50 -26Q40 -32 42 -40Q46 -46 52 -42Q56 -38 52 -34', '#8fb4e8', 3), fill(`${oval(44, -22, 1.6, 2)}${oval(52, -22, 1.6, 2)}`, INK), line('M44 -15q4 -3 8 0', INK, 1.4), both(box(58, -18, 10, 7, 1), '#fffaf0', '#c9b8a0', 0.8),
    fill(`${oval(-56, 22, 9)}${oval(-60, 12, 3)}${oval(-52, 12, 3)}`, '#3d3550'), fill(oval(-56, 22, 6), '#fff'),
    both(oval(-36, 20, 7, 9), '#fff', '#cbd3ea', 1), fill('M-32 14L-24 16L-32 18Z', '#f0616d'),
    fill(oval(-18, 24, 8, 7), '#fff'),
    fill(oval(0, 22, 7), '#f08a5d'), both(oval(18, 24, 7), '#8fd1f2', '#fff', 1), fill(oval(18, 14, 3.4), '#ff6b6b'), fill(oval(34, 24, 6.5, 6), '#5fd197'),
  ].map(s => ({ ...s, o: k })),
]
export const photoFinale: Finale = {
  hero: hero6,
  friend: [...pair(snail6), { who: 'frog', track: frog6 } satisfies FinaleFriend],
  back: (t) => {
    const s = shy(t)
    return [
      { x: 400, y: G - 20, art: cumulus(220, 120, DUSK, '#57526e') },
      { x: 380, y: G - 80, o: soft(t), art: [fill(oval(0, 0, 80), 'glow')] },
      { x: s.x, y: s.y, o: s.o, art: [...cumulus(70, 40, '#c9c5d8', '#9d98b4'), ...face(-14, t < 4.2 ? 'calm' : t < 6 ? 'happy' : 'calm', 7, -6, 0.8)] },
      { x: s.x - 34, y: s.y - 18, o: s.o, art: CAMERA },
      ...GUESTS(t),
    ]
  },
  front: (t) => {
    const k = ramp(t, 8.2, 9.6)
    return [
      ...shout('Ховайтеся!', 160, 96, t, 0.55, PINK, 22), ...shout('Не ворушіться…', 330, 96, t, 2.6, '#fff', 20), ...shout('Ой, знову розмито!', 320, 76, t, 3.3, '#fff', 20),
      ...shout('Ви так гарно стрибали…', 320, 92, t, 4.4, '#fff', 18), ...shout('То зніми нас разом!', 180, 84, t, 5.3, GOLD, 22), ...shout('Усміхніться!', 330, 84, t, 7.0, PINK, 24), ...shout('Клац', 330, 108, t, 7.6, '#fff', 22),
      ...(t > 8.0 ? [{ x: 240, y: 74, s: ramp(t, 8.0, 8.4) + 0.01, r: -3, art: PHOTO(k) }] : []), ...ding(240, 20, t, 9.6), ...shout('Хто це?..', 150, 110, t, 9.9, SKY, 20),
    ]
  },
}

export const KITES_ROOM: Room = {
  wall: '#fbd9c8', sky: ['#f39a7c', '#fbc6a4', '#e4c6ee'], stripe: '', floor: C.f, board: C.f, pit: '#f3c6b6',
  far: (c, w): Item[] => [
    { x: 120 - c * 0.02, y: 150, art: [fill(oval(0, 0, 110), 'glow'), fill(oval(0, 0, 30), '#ffb36b')] },
    // kites over the hill
    ...[0, 1, 2].map(i => ({ x: ((i * 170 + 60 - c * 0.06) % 520 + 520) % 520 - 20, y: 40 + i * 18 + Math.sin(w * 0.7 + i) * 6, r: Math.sin(w * 0.6 + i) * 10, s: 0.45, art: [...KITE(0.3).map(s => ({ ...s, f: s.f && (s.f === '#ffc95c' ? ['#ffc95c', '#8fd1f2', '#c8f2d8'][i]! : s.f) })), line('M0 30Q-10 50 4 70Q14 90 0 110', '#fff', 2)] })),
    // the dark cloud on the horizon, where a soft light blinks now and then
    { x: 430 - c * 0.04, y: 132, s: 0.6, art: [...cumulus(200, 70, DUSK, '#57526e'), ...(Math.sin(w * 0.8) > 0.9 ? [fill(oval(0, -34, 40), 'glow')] : [])] },
    ...banks(c, [[0.18, G - 28, 1, '#fbd2c2', '#fff1ea'], [0.36, G - 6, 0.9, '#ffe3d6', '#fff1ea']]),
  ],
  decor: i => softFloor(C.f, C.shade)(i),
}
