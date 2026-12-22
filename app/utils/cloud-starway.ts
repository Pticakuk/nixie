import type { Finale, FinaleFriend, Obstacle, Room } from './run'
import type { Item, Key, Shape, Track } from './stage'
import { LETTER, PANDA, PILLOW, SHEEP, STORK, banks, behind, cumulus, face, flier, mix, puff, pulse, softFloor, starPath, trio, under } from './cloud-kit'
import { GOLD, INK, ROSE, pair, perch } from './desert-kit'
import { scarf } from './desert-stars'
import { FOLLOW, SLOT, TAIL, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/** The cloud city, lesson 7 (docs/worlds/clouds.md): evening, the starry street. The finale: Кумка sings, and the Moon comes out */
const G = STAGE.ground
const END = WAIT + SLOT
const REST = FOLLOW + SLOT
const BACK = TAIL + SLOT
const C = { f: '#c4bdf0', edge: '#8f86cf', shade: '#9e95d8', deep: '#8a80c8' }
const below = (a: number, b: number) => under(a, b, C.deep, '#6f66b0')
const SILVER = '#e4e8ff'
const STAR_ON = '#ffe48a'
const STAR_OFF = '#6d679e'
const NIGHT = '#2f2a6e'
const SKY = '#bfe3ff'
const PINK = '#ffc3dc'

/** A star that is off or on; `on` 0–1 */
const STAR = (r: number, on: number): Shape[] => [...(on > 0 ? [fill(oval(0, 0, r * 2.6 * on), 'glow')] : []), both(starPath(r), on > 0.5 ? STAR_ON : STAR_OFF, on > 0.5 ? '#fff' : '#8a84bd', 1.4)]
/** Somebody rides on a thing that moves along `at`; before that and after it they walk */
const riding = (at: (t: number) => { x: number, y: number }, dx: number, dy: number, path: Key[], off: number, out: Key[]): Track => (t) => {
  if (t < path[path.length - 1]![0]) return poseAt(path, t)
  if (t < off) {
    const p = at(t)
    return { x: p.x + dx, y: p.y + dy, moving: false }
  }
  return poseAt(out, t)
}
/** The second at which `test` first becomes true */
const when = (test: (t: number) => boolean) => {
  for (let t = 0; t < 3; t += 0.01) if (test(t)) return t
  return 3
}

/* ---------- 1. The young stork lights the stars ---------- */

const storkAt = (t: number) => ({ x: mix(130, 290, ramp(t, 0.85, 2.2)), y: -70 * pulse(t, 0.85, 2.35) })
const lights = [150, 180, 210, 240, 270, 300].map((x, i) => ({ x, y: G - 128 - (i % 2) * 16 }))
/** Each star lights up when the beak passes under it; the first one is on already */
const litAt = lights.map((p, i) => (i ? when(t => t > 0.85 && storkAt(t).x + 34 > p.x) : -1))
const storkAnt = riding(storkAt, 8, -50, [[0, WAIT], [0.5, 110], [0.7, 138, -50, { hop: 26 }]], 2.4, [[2.4, 298, -50], [2.65, 320, 0, { hop: 10 }], [2.95, END]])
const storkSnail = riding(storkAt, -20, -50, [[0, FOLLOW], [0.55, 90], [0.78, 110, -50, { hop: 22 }]], 2.4, [[2.4, 270, -50], [2.65, 290, 0, { hop: 8 }], [2.95, REST]])
const storkFrog = riding(storkAt, -46, -50, [[0, TAIL], [0.6, 60], [0.82, 84, -50, { hop: 30 }]], 2.4, [[2.4, 244, -50], [2.65, 256, 0, { hop: 14 }], [2.95, BACK]])

/* ---------- 2. Join the stars ---------- */

/** The Big Dipper: the four stars of the cart, then the handle */
const DIPPER = [{ x: -90, y: -62 }, { x: -58, y: -60 }, { x: -30, y: -44 }, { x: -6, y: -30 }, { x: 0, y: 0 }, { x: 96, y: 0 }, { x: 104, y: -34 }, { x: -6, y: -30 }]
const cartX = (t: number) => mix(120, 270, ramp(t, 1.25, 2.3))
/** How much of the silver thread Крапка has already pulled */
const thread = (t: number) => ramp(t, 0.3, 0.98)
const along = (k: number) => {
  const n = DIPPER.length - 1
  const i = Math.min(n - 1, Math.floor(k * n))
  const f = k * n - i
  return { x: mix(DIPPER[i]!.x, DIPPER[i + 1]!.x, f), y: mix(DIPPER[i]!.y, DIPPER[i + 1]!.y, f), i }
}
const cart = (t: number) => ({ x: cartX(t), y: 0 })
const cartAnt = riding(cart, 64, -8, [[0, WAIT], [0.9, 100], [1.15, 184, -8, { hop: 30 }]], 2.35, [[2.35, 334, -8], [2.55, 344, 0, { hop: 8 }], [2.95, END]])
const cartSnail = riding(cart, 30, -8, [[0, FOLLOW], [0.95, 90], [1.2, 150, -8, { hop: 24 }]], 2.35, [[2.35, 300, -8], [2.6, 304, 0, { hop: 8 }], [2.95, REST]])
const cartFrog = riding(cart, -8, -30, [[0, TAIL], [1.0, 80], [1.25, 112, -30, { hop: 30 }]], 2.35, [[2.35, 262, -30], [2.6, 264, 0, { hop: 6 }], [2.95, BACK]])
const WHEEL = (turn: number): Shape[] => [both(oval(0, 0, 8), '#4b4690', SILVER, 1.6), line(`M${Math.cos(turn) * 6} ${Math.sin(turn) * 6}L${-Math.cos(turn) * 6} ${-Math.sin(turn) * 6}M${-Math.sin(turn) * 6} ${Math.cos(turn) * 6}L${Math.sin(turn) * 6} ${-Math.cos(turn) * 6}`, SILVER, 1.4)]

/* ---------- 3. The night cat ---------- */

const pull = (t: number) => 110 * ramp(t, 0.75, 2.2)
const sled = (t: number) => ({ x: pull(t), y: 0 })
const catAnt = riding(sled, 140, -6, [[0, WAIT], [0.5, 120], [0.7, 140, -6, { hop: 14 }]], 2.3, [[2.3, 250, -6], [2.5, 266, 0, { hop: 10 }], [2.95, END]])
const catSnail = riding(sled, 100, -6, [[0, FOLLOW], [0.5, 86], [0.62, 100, -6, { hop: 8 }]], 2.3, [[2.3, 210, -6], [2.5, 224, 0, { hop: 8 }], [2.95, REST]])
const catFrog = riding(sled, 64, -6, [[0, TAIL], [0.55, 44], [0.68, 64, -6, { hop: 16 }]], 2.3, [[2.3, 174, -6], [2.5, 190, 0, { hop: 14 }], [2.95, BACK]])
const BLANKET = (w: number): Shape[] => [both(box(0, -6, w, 11, 5), '#3d4796', '#8f9be8', 1.6), fill([0.1, 0.27, 0.45, 0.62, 0.8, 0.93].map((k, i) => starPath(2.6 + (i % 2)).replace(/(-?\d+\.\d) (-?\d+\.\d)/g, (_, a, b) => `${(+a + k * w).toFixed(1)} ${(+b - 0.5).toFixed(1)}`)).join(''), STAR_ON)]
/** A big dark-blue cat, sitting, looking to the left; `blink` 0–1 */
const CAT = (blink: number, paw: number): Shape[] => [
  fill(oval(0, -46, 52, 46), NIGHT), fill(oval(4, -40, 30, 28), '#3a3580'),
  fill(`M-46 -114L-38 -144L-20 -124ZM6 -124L22 -144L28 -112Z`, NIGHT), fill(`M-40 -120L-36 -134L-26 -124ZM10 -124L20 -134L22 -118Z`, '#ff9fbd', 0.6),
  fill(oval(-10, -104, 38, 32), NIGHT),
  ...(blink > 0.5 ? [line('M-34 -108q7 5 14 0M-6 -108q7 5 14 0', STAR_ON, 2.8)] : [fill(`${oval(-27, -108, 8, 6)}${oval(1, -108, 8, 6)}`, STAR_ON), fill(`${oval(-27, -108, 2, 5)}${oval(1, -108, 2, 5)}`, INK)]),
  fill('M-17 -96l4 4l4 -4Z', '#ff9fbd'), line('M-13 -92q-4 5 -9 2M-13 -92q4 5 9 2', '#8f9be8', 1.6), line('M-30 -96H-50M-30 -92L-48 -86M4 -96H24M4 -92L22 -86', '#8f9be8', 1.4),
  fill(`${oval(-36, -98, 6, 3.6)}${oval(10, -98, 6, 3.6)}`, ROSE, 0.5),
  // the paw that holds the corner of the blanket
  fill(oval(-40 - paw * 10, -10, 14, 10), NIGHT), fill(oval(22, -6, 16, 9), NIGHT),
]
const BENCH: Shape[] = [both(box(-34, -26, 68, 7, 3), '#c9a3d9', '#9a77b0', 1.4), line('M-26 -19V0M26 -19V0', '#9a77b0', 4)]

/* ---------- 4. The comet with a broom ---------- */

/** Where the tail sweeps the star dust now */
const sweepAt = (t: number, w: number) => (t === 0 ? 210 + Math.sin(w * 1.4) * 70 : poseAt([[0, 250], [0.5, 110], [1.0, 290], [1.5, 110], [2.0, 290], [2.45, 150]], t).x)
const HEAD = { x: 214, y: G - 156 }
const COMET = (sx: number): Shape[] => {
  const dx = sx - HEAD.x
  const tail = (off: number, f: string, o: number) => fill(`M${-8 + off * 0.2} 6Q${dx * 0.4 - 30 + off} 80 ${dx - 34 + off} 152Q${dx + off} 160 ${dx + 34 + off} 152Q${dx * 0.4 + 30 + off} 80 ${8 + off * 0.2} 6Z`, f, o)
  return [
    tail(0, '#bfe3ff', 0.45), tail(-6, '#e4e8ff', 0.5), tail(6, '#ffe9f4', 0.4),
    line(`M${dx - 30} 150q6 -12 2 -22M${dx - 10} 154q4 -14 0 -26M${dx + 10} 154q-4 -14 0 -26M${dx + 30} 150q-6 -12 -2 -22`, '#fff', 2, 0.7),
    fill(oval(0, 0, 40), 'glow'), both(starPath(22), STAR_ON, '#fff', 2.4), ...face(-1, 'happy', 6, 0, 0.6),
  ]
}
const combAnt: Track = [[0, WAIT], [0.45, 112], [0.62, 136, 0, { hop: 26 }], [0.95, 186], [1.12, 208, 0, { hop: 26 }], [1.45, 236], [1.62, 258, 0, { hop: 26 }], [2.0, 280], [2.45, 338, 0, { hop: 74 }], [2.95, END]]
const combSnail: Track = [[0, FOLLOW], [0.55, 70], [0.72, 92, 0, { hop: 20 }], [1.05, 140], [1.22, 160, 0, { hop: 20 }], [1.55, 192], [1.72, 210, 0, { hop: 20 }], [2.05, 228], [2.5, 286, 0, { hop: 62 }], [2.7, REST], [2.95, REST]]
const combFrog = behind(combSnail)

/* ---------- 5. The sheep count the friends ---------- */

const FENCE: Shape[] = [line('M-16 -19H16M-16 -8H16', '#e0a66a', 5), both('M-20 2V-21L-16 -27L-12 -21V2Z', '#f0bd82', '#c98a4e', 1.8), both('M12 2V-21L16 -27L20 -21V2Z', '#f0bd82', '#c98a4e', 1.8)]
const countAnt: Track = [[0, WAIT], [0.45, 158], [0.75, 226, 0, { hop: 48 }], [2.95, END]]
const countSnail: Track = [[0, FOLLOW], [1.15, 160], [1.5, 224, 0, { hop: 42 }], [2.95, REST]]
const countFrog: Track = [[0, TAIL], [1.55, 150], [1.95, 232, 0, { hop: 58 }], [2.95, BACK]]
const COUNT = ['Один…', 'Два…', 'Три…', 'Чотири…']
const COUNT_AT = [0.6, 1.05, 1.35, 1.8]
const asleep = (t: number) => t > 2.05

/* ---------- 6. The planet with a ring ---------- */

const RING = { x: 190, y: G - 6, rx: 110, ry: 20 }
const PLANET = { x: 190, y: G - 60, r: 38 }
const ringAt = (u: number) => ({ x: RING.x - RING.rx * Math.cos(u * Math.PI), y: RING.y - G + RING.ry * Math.sin(u * Math.PI) })
const onRing = (from: number, u0: number, u1: number, to: number, hop: number, lag: number): Track => (t) => {
  const a = ringAt(u0)
  if (t < 0.45 + lag) return poseAt([[0, from], [0.3 + lag, a.x - 14], [0.45 + lag, a.x, a.y, { hop }]], t)
  if (t < 1.25) return { ...a, moving: t < 1.15 }
  if (t < 2.3) return { ...ringAt(mix(u0, u1, ramp(t, 1.25, 2.3))), moving: false }
  const e = ringAt(u1)
  return poseAt([[2.3, e.x, e.y], [2.55, Math.min(to, e.x + 10), 0, { hop: 10 }], [2.95, to]], t)
}
const ringAnt = onRing(WAIT, 0.3, 0.95, END, 16, 0)
const ringSnail = onRing(FOLLOW, 0.17, 0.85, REST, 12, 0.05)
const ringFrog = onRing(TAIL, 0.03, 0.72, BACK, 20, 0.1)
const ringHalf = (top: boolean, turn: number): Shape[] => {
  const d = `M${RING.x - RING.rx} ${RING.y}A${RING.rx} ${RING.ry} 0 0 ${top ? 1 : 0} ${RING.x + RING.rx} ${RING.y}`
  const marks = Array.from({ length: 8 }, (_, i) => {
    const a = ((i / 8) * Math.PI * 2 + turn) % (Math.PI * 2)
    const front = Math.sin(a) > 0
    return front === !top ? oval(RING.x - RING.rx * 0.9 * Math.cos(a), RING.y + RING.ry * 0.9 * Math.sin(a), 3, 1.6) : ''
  }).join('')
  return [line(d, '#d9b8f0', 12), line(d, '#f3e2ff', 6), ...(marks ? [fill(marks, '#fff', 0.85)] : [])]
}
/** The tiny gardener walks on the planet and waters one flower in the shade */
const GARDENER: Shape[] = [fill(oval(0, -6, 4.6, 5.4), '#ffb36b'), fill(oval(0, -14, 4), '#ffe0c4'), fill(oval(1.5, -14.5, 0.9), INK), both('M4 -8h6l2 -3', 'none', '#8fd1f2', 1.6)]

/* ---------- 7. The path that listens ---------- */

const STONES = [116, 148, 180, 212]
/** Somebody looks back at Кумка; the friends look away so she can sing */
const away = (path: Key[]): Track => (t) => {
  const p = poseAt(path, t)
  return { ...p, face: t > 1.05 && t < 1.85 ? -1 : 1 }
}
const listenFrog: Track = (t) => {
  const p = poseAt([[0, TAIL], [0.4, 80, 0, { hop: 50 }], [0.6, 116, -4, { hop: 14 }], [1.15, 116, -4], [1.32, 148, -4, { hop: 14 }], [1.5, 180, -4, { hop: 14 }], [1.68, 212, -4, { hop: 14 }], [1.95, 264, 0, { hop: 18 }], [2.95, BACK]], t)
  return { ...p, face: t > 0.75 && t < 1.0 ? -1 : 1 }
}
const listenAnt = away([[0, WAIT], [0.3, 60], [1.9, 60], [2.04, 116, -4, { hop: 14 }], [2.16, 148, -4, { hop: 12 }], [2.28, 180, -4, { hop: 12 }], [2.4, 212, -4, { hop: 12 }], [2.62, 300, 0, { hop: 40 }], [2.95, END]])
const listenSnail = away([[0, FOLLOW], [0.3, 20], [1.9, 20], [2.15, 116, -4, { hop: 10 }], [2.3, 148, -4, { hop: 10 }], [2.45, 180, -4, { hop: 10 }], [2.6, 212, -4, { hop: 10 }], [2.8, 280, 0, { hop: 30 }], [2.95, REST]])
/** How bright each stone is */
const stone = (i: number, t: number) => {
  const first = i === 0 ? ramp(t, 0.55, 0.7) * (1 - 0.8 * pulse(t, 0.75, 1.2)) : 0
  const later = [1.3, 1.48, 1.66][i - 1]
  return i === 0 ? first : ramp(t, later! - 0.06, later! + 0.08)
}
const humming = (t: number) => (t > 0.4 && t < 0.78) || (t > 1.12 && t < 2.1)

/* ---------- 8. «Oh, don't look!» ---------- */

const hideAnt: Track = [[0, WAIT], [0.8, 112], [1.25, 120], [2.95, END]]
const hideSnail: Track = [[0, FOLLOW], [0.85, 70], [1.3, 76], [2.78, REST], [2.95, REST]]
const hideFrog = behind(hideSnail, 0.15)
const peek = (t: number, w: number) => (t === 0 ? 0.35 + Math.sin(w * 0.7) * 0.2 : 0.5 + 0.5 * ramp(t, 0.1, 0.6) - ramp(t, 0.85, 1.15))
const dark = (t: number) => ramp(t, 1.0, 1.4) * (1 - ramp(t, 2.5, 2.95))
/** The Moon: round, warm and shy; `peek` — how much of the face is out */
const MOON = (mood: 'shy' | 'happy' | 'calm', eyes = 2): Shape[] => [
  both(oval(0, 0, 52), '#fff3c4', '#f0d27a', 3), fill(`${oval(-24, 22, 7)}${oval(28, -24, 6)}${oval(16, 34, 4)}`, '#f7e2a2'),
  ...(mood === 'happy' ? [line(`M-26 -10q6 -7 12 0${eyes > 1 ? 'M12 -10q6 -7 12 0' : ''}`, INK, 3)] : [fill(`${oval(-20, mood === 'shy' ? -6 : -10, 4, 5)}${eyes > 1 ? oval(18, mood === 'shy' ? -6 : -10, 4, 5) : ''}`, INK)]),
  fill(`${oval(-30, 8, 10, 6)}${eyes > 1 ? oval(30, 8, 10, 6) : ''}`, '#ffb3b3', 0.7),
  ...(mood === 'shy' ? [line('M-6 14q6 -3 12 0', INK, 2.6)] : [line('M-12 12q12 12 24 0', INK, 3)]),
]

export const STARWAY = {
  stork: {
    seconds: 2.95,
    hero: storkAnt,
    still: [0.7, 2.4],
    wind: [1.0, 2.2],
    look: [[0, WAIT], [0.7, 150], [2.3, 300], [2.95, END]],
    friend: trio(pair(storkSnail), storkFrog),
    back: (t, w) => {
      const s = storkAt(t)
      const fly = t > 0.85 && t < 2.3
      return [
        ...lights.map((p, i) => {
          const at = litAt[i]!
          const on = t === 0 ? (i ? 0 : 1) : at < 0 ? 1 : ramp(t, at, at + 0.15)
          // the one the ant lights is a little crooked
          return { x: p.x, y: p.y + (i === 3 && on ? 6 : 0), r: i === 3 ? 22 : Math.sin(w + i) * 6, art: STAR(9, on) }
        }),
        { x: s.x, y: G + 50 + s.y + (t === 0 ? Math.sin(w * 1.3) * 1.5 : 0), s: 1.6, art: STORK({ wing: fly ? Math.sin(t * 11) : undefined, legs: 'back', mood: t > 2.3 ? 'happy' : 'calm' }) },
      ]
    },
    front: t => [
      ...lights.flatMap((p, i) => (litAt[i]! > 0 ? shout(i === 3 ? 'Дзинь!' : 'дзинь', p.x, p.y - 16, t, litAt[i]!, i === 3 ? GOLD : '#fff', i === 3 ? 18 : 14) : [])),
      ...shout('Сідайте рядком!', 140, 70, t, 0.3, PINK, 18), ...shout('Ой, кривенька…', 280, 150, t, 1.95, SKY, 16), ...puff(300, G, t, 2.55, 9, C.f),
    ],
  },
  dipper: {
    seconds: 2.95,
    hole: [120, 266],
    hero: cartAnt,
    still: [1.15, 2.35],
    look: [[0, WAIT], [1.1, 150], [2.35, 320], [2.95, END]],
    friend: trio(flier(cartSnail, 0.25, 1.4, (t) => {
      const p = along(thread(t))
      return { x: 120 + p.x, y: p.y - 14, face: 1 }
    }), cartFrog),
    back: (t, w) => {
      const x = cartX(t)
      const k = t === 0 ? 0 : thread(t)
      const p = along(k)
      const sewn = DIPPER.slice(0, p.i + 1).map(q => `${(x + q.x).toFixed(1)} ${(G + q.y).toFixed(1)}`)
      const done = ramp(t, 1.0, 1.15)
      return [
        below(120, 266),
        // the Little Dipper far away, and a little star riding in it
        { x: 330 + Math.sin(w * 0.3) * 6, y: G - 156, s: 0.5, o: 0.8, art: [line('M-60 -20L-36 -14L-14 -4L0 0H44L48 -18L2 -16', SILVER, 2, 0.6), ...[[-60, -20], [-36, -14], [-14, -4], [0, 0], [44, 0], [48, -18], [2, -16]].map(([a, b]) => ({ ...fill(starPath(5).replace(/(-?\d+\.\d) (-?\d+\.\d)/g, (_, c, d) => `${(+c + a!).toFixed(1)} ${(+d + b!).toFixed(1)}`), STAR_ON) })), fill(starPath(6).replace(/(-?\d+\.\d) (-?\d+\.\d)/g, (_, c, d) => `${(+c + 22).toFixed(1)} ${(+d - 8 - Math.abs(Math.sin(w * 2)) * 4).toFixed(1)}`), '#fff')] },
        ...(done ? [{ o: done * 0.6, art: [fill(`M${x} ${G}L${x + 96} ${G}L${x + 104} ${G - 34}L${x - 6} ${G - 30}Z`, '#3c3778')] }] : []),
        ...(k ? [{ art: [line(`M${[...sewn, `${(x + p.x).toFixed(1)} ${(G + p.y).toFixed(1)}`].join('L')}`, SILVER, 2.2)] }] : []),
        ...DIPPER.slice(0, 7).map((q, i) => ({ x: x + q.x, y: G + q.y + Math.sin(w * 1.5 + i) * (1 - done) * 2, art: STAR(7, 1) })),
        ...(done ? [16, 80].map(dx => ({ x: x + dx, y: G + 4, o: done, art: WHEEL(t * 9) })) : []),
      ]
    },
    front: (t) => {
      const x = cartX(t)
      return [
        ...(t > 1.0 ? [{ o: ramp(t, 1.0, 1.15), art: [line(`M${x} ${G}H${x + 96}`, SILVER, 2.6), fill(`${oval(x, G, 3)}${oval(x + 96, G, 3)}`, STAR_ON)] }] : []),
        ...[0.45, 0.6, 0.75, 0.9].flatMap((at, i) => shout(['ля', 'ля', 'ді', 'дон'][i]!, 120 + DIPPER[i + 2]!.x, G + DIPPER[i + 2]!.y - 20, t, at, '#fff', 14)),
        ...shout('Віз!', 170, 120, t, 1.05, GOLD, 26), ...shout('Рип-рип', 230, 140, t, 1.6, SILVER, 18),
      ]
    },
  },
  cat: {
    seconds: 2.95,
    hero: catAnt,
    still: [0.7, 2.3],
    friend: trio(pair(catSnail), catFrog),
    back: (t, w) => {
      const x = pull(t)
      const cover = ramp(t, 2.3, 2.75)
      return [
        { x: 300, y: G, s: 0.8, art: BENCH },
        { x: 300, y: G - 18, s: 0.56, art: PANDA({ mood: 'happy', sit: true }) },
        ...(t > 2.3 || cover ? [{ x: 282, y: G - 30, o: cover, art: BLANKET(36) }] : []),
        { x: 30 + x, y: G, art: BLANKET(220) },
        { x: 366 + x * 0.5, y: G + 2 + Math.sin(w * 1.2) * 1.2, art: CAT(t > 2.2 && t < 2.5 ? 1 : 0, Math.sin(t * 6) * pulse(t, 0.75, 2.2)) },
      ]
    },
    front: t => [
      ...shout('Мур-р-р…', 330, 60, t, 0.3, '#8f9be8', 22),
      ...shout('Як на санчатах!', 180, 96, t, 1.1, PINK, 20), ...shout('Добраніч, пандочко', 300, 140, t, 2.35, SKY, 14),
    ],
  },
  comet: {
    seconds: 2.95,
    hero: combAnt,
    wind: [2.05, 2.5],
    friend: trio(pair(combSnail), combFrog),
    back: (t, w) => [
      { x: HEAD.x, y: HEAD.y + Math.sin(w * 1.1) * 4, art: COMET(sweepAt(t, w)) },
      ...Array.from({ length: 10 }, (_, i) => ({ x: 100 + ((i * 47 + (t === 0 ? w * 20 : t * 60)) % 220), y: G - 3 - (i % 3) * 3, art: [fill(oval(0, 0, 1.6 + (i % 2)), STAR_ON, 0.8)] })),
    ],
    front: (t) => {
      const s = poseAt(combSnail, t)
      const shiny = ramp(t, 2.3, 2.6)
      return [
        ...shout('Шур!', 120, 120, t, 0.5, SILVER, 20), ...shout('Шур!', 280, 120, t, 1.0, SILVER, 20), ...shout('Шур!', 120, 120, t, 1.5, SILVER, 20), ...shout('Гоп!', 300, 80, t, 2.05, GOLD, 28),
        ...(shiny ? Array.from({ length: 5 }, (_, i) => ({ x: s.x + Math.cos(i * 1.3) * 16, y: G + s.y - 16 + Math.sin(i * 2.1) * 12, o: shiny * Math.abs(Math.sin(t * 6 + i)), art: [fill(starPath(3), '#fff')] })) : []),
        ...shout('Я блискучий!', 300, 110, t, 2.5, STAR_ON, 16),
      ]
    },
  },
  sheep: {
    seconds: 2.95,
    hero: countAnt,
    friend: trio(flier(countSnail, 0.8, 1.75, [[0.8, 160, -40], [1.05, 196, -66], [1.35, 236, -34], [1.75, 236, -34]]), countFrog),
    back: (t, w) => [
      { x: 190, y: G - 2, s: 1.3, art: FENCE },
      ...[[132, 0.45, 1], [256, 0.5, -1], [300, 0.35, -1]].map(([x, wool, side], i) => ({ x: x!, y: G + 4 + Math.sin(w * 1.1 + i) * (asleep(t) ? 1.5 : 0), s: 0.8, flip: side! < 0, art: SHEEP(wool!, asleep(t) ? 'asleep' : t > 0 ? 'wow' : 'calm', 0, true) })),
      { x: 348, y: G + 2, s: 1.1, art: PILLOW('#fff') },
      { x: 348, y: G - 8, s: 0.6, art: SHEEP(0, t === 0 || asleep(t) ? 'asleep' : 'calm') },
    ],
    front: (t, w) => [
      ...COUNT.flatMap((n, i) => shout(n, 140 + i * 40, 104 - (i % 2) * 14, t, COUNT_AT[i]!, '#fff', 20)),
      ...(t === 0 || asleep(t) ? [0, 1].map(i => ({ x: 140 + i * 160 + Math.sin(w + i) * 3, y: G - 60 - ((w * 6 + i * 10) % 20), o: 0.8, art: [{ text: 'хр-р', size: 11, f: '#fff' } satisfies Shape] })) : []),
      ...shout('Хр-р…', 270, 130, t, 2.2, SKY, 18),
    ],
  },
  planet: {
    seconds: 2.95,
    hole: [96, 250],
    hero: ringAnt,
    still: [1.25, 2.3],
    friend: trio(pair(ringSnail), ringFrog),
    back: (t, w) => {
      const turn = w * 0.6 + t * 2.4
      const g = -Math.PI / 2 + Math.sin(w * 0.5) * 0.5
      return [
        below(96, 250),
        { art: ringHalf(true, turn) },
        { x: PLANET.x, y: PLANET.y, art: [both(oval(0, 0, PLANET.r), '#a68ce0', '#fff', 2), fill(`${oval(-12, -10, 7, 5)}${oval(14, 12, 5, 4)}${oval(-6, 18, 4, 3)}`, '#9076d0'), fill('M-38 0A38 38 0 0 0 38 0A40 14 0 0 1 -38 0Z', '#8a70c8', 0.5)] },
        // the gardener and the one flower in the shade
        { x: PLANET.x + Math.cos(g) * PLANET.r, y: PLANET.y + Math.sin(g) * PLANET.r, r: (g * 180) / Math.PI + 90, art: GARDENER },
        { x: PLANET.x - 26, y: PLANET.y + 28, r: -135, art: [line('M0 0V-7', '#63bd78', 1.6), fill(`${oval(-3, -9, 2.6)}${oval(3, -9, 2.6)}${oval(0, -12, 2.6)}`, '#ff9fbd'), fill(oval(0, -9, 1.6), GOLD)] },
        { art: ringHalf(false, turn) },
      ]
    },
    front: t => [...shout('Біжимо!', 140, 110, t, 0.6, PINK, 20), ...shout('А ми стоїмо…', 190, 90, t, 0.9, SKY, 18), ...shout('Не біжіть', 120, 120, t, 1.18, GOLD, 22), ...shout('Ву-у-у', 200, 70, t, 1.6, '#d9b8f0', 20)],
  },
  listen: {
    seconds: 2.95,
    hole: [100, 244],
    hero: listenAnt,
    friend: trio(pair(listenSnail), listenFrog),
    back: (t, w) => [
      below(100, 244),
      ...STONES.map((x, i) => {
        const k = t === 0 ? 0 : stone(i, t)
        return { x, y: G - 4 + Math.sin(w + i) * 1.2, art: [...(k > 0 ? [fill(oval(0, 0, 26 * k), 'glow')] : []), both(oval(0, 4, 15, 6), k > 0.3 ? '#fff3c4' : '#5c568f', k > 0.3 ? '#ffe48a' : '#7a74b0', 1.6)] }
      }),
    ],
    front: (t) => {
      const f = poseAt(listenFrog, t)
      const a = poseAt(listenAnt, t)
      return [
        { o: 0.35 * ramp(t, 0.05, 0.3) * (1 - ramp(t, 2.5, 2.95)), art: [fill('M-500 -300H900V600H-500Z', '#1f1b40')] },
        ...STONES.map((x, i) => ({ x, y: G - 1, o: t === 0 ? 0 : stone(i, t) * 0.9, art: [fill(oval(0, 0, 14, 5), '#fff3c4')] })),
        ...(humming(t) ? [0, 1].map(i => ({ x: f.x + 10 + i * 12, y: G + f.y - 64 - ((t * 30 + i * 12) % 22), o: 0.9, art: [{ text: i ? '♫' : '♪', size: 16, f: '#c8f2d8' } satisfies Shape] })) : []),
        // the ant tries very hard not to look: the antennae tremble
        ...(t > 1.1 && t < 1.85 ? [{ x: a.x - 6, y: G - 44, o: 0.8, art: [line(`M-6 0q${Math.sin(t * 60) * 3} -4 0 -8M6 0q${-Math.sin(t * 60) * 3} -4 0 -8`, '#fff', 1.6)] }] : []),
        ...shout('Ой…', 120, 120, t, 0.8, PINK, 20), ...shout('Ми не дивимось!', 70, 100, t, 1.05, GOLD, 18), ...shout('Ля-ля…', 180, 100, t, 1.3, '#c8f2d8', 20),
      ]
    },
  },
  peek: {
    seconds: 2.95,
    hero: hideAnt,
    friend: trio(pair(hideSnail), hideFrog),
    wear: (t, w) => (t > 1.1 ? scarf(poseAt(hideAnt, t), poseAt(perch(hideSnail), t), poseAt(hideSnail, t), w, 0.2) : []),
    back: (t, w) => {
      const k = peek(t, w)
      return [
        { x: 330, y: G - 62 - 80 * k, art: MOON('shy', 1) },
        { x: 316, y: G - 6, art: cumulus(240, 130, '#4b4690', '#36326e') },
      ]
    },
    front: (t) => {
      const d = dark(t)
      return [
        ...(d ? [{ x: mix(520, 200, d), y: G - 30, o: 0.9 * d, art: cumulus(420, 180, '#3c3778', '#2f2a6e') }, { o: d * 0.45, art: [fill('M-500 -300H900V600H-500Z', '#1f1b40')] }] : []),
        ...shout('Хто там?', 220, 110, t, 0.35, SKY, 18), ...shout('Ой, не дивіться!', 320, 60, t, 0.9, '#fff3c4', 20), ...shout('Тримайтеся за шарф', 180, 90, t, 1.5, PINK, 16),
        ...(d > 0.5 ? [0, 1, 2, 3].map(i => ({ x: 150 + i * 40, y: G + 14, o: pulse(t, 1.5 + i * 0.25, 1.9 + i * 0.25), art: [{ text: 'туп', size: 11, f: '#c9c5d8' } satisfies Shape] })) : []),
      ]
    },
  },
} satisfies Record<string, Obstacle>

/* ---------- The finale: the shy Moon ---------- */

const hero7: Track = [[0, WAIT], [1.0, 140], [2.0, 140], [2.3, 140, 0, { hop: 8 }], [4.2, 140], [4.6, 160, 0, { s: 0.9 }], [11, 160, 0, { s: 0.9 }]]
const snail7: Track = [[0, FOLLOW], [1.1, 100], [4.3, 100], [4.8, 124], [11, 124]]
const frog7: Track = [[0, TAIL], [1.3, 200, 0, { hop: 30, hops: 2 }], [11, 200]]
const moonY = (t: number) => G - 150 + 22 * ramp(t, 2, 2.6) - 30 * ramp(t, 6.5, 7.1) - 42 * ramp(t, 7.8, 8.6)
const night7 = (t: number) => 0.3 * (1 - ramp(t, 6.6, 8.6))
export const moonFinale: Finale = {
  night: night7,
  hero: hero7,
  friend: [...pair(snail7), { who: 'frog', track: frog7 } satisfies FinaleFriend],
  back: (t) => {
    const k = ramp(t, 8.4, 9.4)
    const fly = ramp(t, 9.0, 10.8)
    return [
      ...(k ? [{ x: 350, y: moonY(t), o: k, art: [fill(oval(0, 0, 160), 'glow')] }] : []),
      // far away: the castle with weathervanes, and somebody hums the tune from there
      { x: 460, y: G - 48, s: 0.5, o: 0.4 + k * 0.6, art: [fill('M-50 0V-60L-40 -80L-30 -60V-20H-10V-90L0 -116L10 -90V-20H30V-60L40 -80L50 -60V0Z', '#5c568f'), fill(`${box(-3, -76, 6, 9, 2)}${box(-43, -50, 6, 8, 2)}${box(37, -50, 6, 8, 2)}`, '#ffe48a', 0.4 + k * 0.6), line('M0 -116V-130M-40 -80V-90M40 -80V-90', '#5c568f', 2)] },
      ...(fly && fly < 1 ? [{ x: mix(170, 450, fly), y: mix(60, 140, fly) + Math.sin(t * 4) * 8, r: Math.sin(t * 5) * 14, o: Math.sin(fly * Math.PI), art: LETTER }] : []),
      { x: 350, y: moonY(t), r: t < 2 ? Math.sin(t * 3) * 4 : 0, art: MOON(t < 7.8 ? 'shy' : t < 8.3 ? 'calm' : 'happy', t > 6.5 && t < 7.4 ? 1 : 2) },
      { x: 350, y: G - 12, art: cumulus(240, 150, '#4b4690', '#36326e') },
    ]
  },
  front: (t) => {
    const f = poseAt(frog7, t)
    const sway = ramp(t, 8.4, 9)
    return [
      // the little stars sway to the song
      ...[[60, 30], [130, 56], [230, 24], [300, 48], [420, 30]].map(([x, y], i) => ({ x: x!, y: y!, r: Math.sin(t * 3 + i) * 18 * sway, art: STAR(6, 0.3 + ramp(t, 7.2 + i * 0.2, 7.6 + i * 0.2) * 0.7) })),
      ...(t > 4.8 && t < 9
        ? [0, 1, 2].map((i) => {
            const k = (t * 0.5 + i / 3) % 1
            return { x: f.x + 16 + k * 90, y: G - 74 - k * 50 + Math.sin(k * 8 + i) * 8, o: Math.sin(k * Math.PI), art: [{ text: i % 2 ? '♫' : '♪', size: 20, f: ['#c8f2d8', '#fff3c4', PINK][i]! } satisfies Shape] }
          })
        : []),
      ...shout('Вийду — і всі дивитимуться!', 330, 60, t, 0.4, '#fff3c4', 16), ...shout('Геть усі!', 340, 84, t, 1.3, '#fff3c4', 20),
      ...shout('Як же так?', 150, 110, t, 2.2, GOLD, 18), ...shout('Я теж так боюся', 210, 96, t, 2.9, '#c8f2d8', 18), ...shout('Ми послухаємо', 140, 104, t, 4.1, PINK, 18),
      ...shout('Ля-ля-ля…', 230, 90, t, 5.2, '#c8f2d8', 22), ...shout('Привіт!', 350, 40, t, 8.6, '#fff3c4', 26), ...shout('у-у-ля-ля…', 440, 120, t, 9.8, '#a9b4e8', 14),
    ]
  },
}

export const STARWAY_ROOM: Room = {
  wall: '#2d2a6e', sky: ['#17143f', '#2d2a6e', '#5a4f9c'], stripe: '', floor: C.f, board: '#e4dfff', pit: '#24205a', dusk: 0.04,
  far: (c, w): Item[] => [
    ...Array.from({ length: 26 }, (_, i) => ({ x: ((i * 97 - c * 0.02) % 520 + 520) % 520 - 20, y: 14 + (i * 41) % 120, o: 0.5 + Math.sin(w * 1.4 + i * 1.9) * 0.4, art: [fill(i % 6 ? oval(0, 0, 1.2 + (i % 3) * 0.6) : starPath(4), i % 4 ? '#fff6d6' : '#bfe3ff')] })),
    ...banks(c, [[0.18, G - 28, 1, '#3e3a85', '#4f4a99'], [0.36, G - 6, 0.9, '#504a9e', '#625cb0']]),
  ],
  decor: i => [
    ...softFloor(C.f, C.shade)(i),
    // the street is a path of star dust
    ...Array.from({ length: 7 }, (_, j) => ({ x: 20 + j * 46 + (i % 3) * 6, y: G + 8 + (j % 3) * 7, art: [fill(j % 3 ? oval(0, 0, 1.6) : starPath(3), STAR_ON, 0.75)] })),
  ],
}
