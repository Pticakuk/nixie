import type { Obstacle, Room } from './run'
import type { Item, Key, Shape, Track } from './stage'
import { MARKS, SPARROW, STORK, banks, cumulus, face, mix, puff, pulse, softFloor, under } from './cloud-kit'
import { GOLD, INK } from './desert-kit'
import { scarf } from './desert-stars'
import { snail } from './forest-night'
import { FOLLOW, SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'
import { PLACES } from './cloud-tale/places'

/** The cloud city, lesson 5 (docs/worlds/clouds.md): afternoon, the streets */
const G = STAGE.ground
const END = WAIT + SLOT
const REST = FOLLOW + SLOT
const SKY = '#bfe3ff'
const PINK = '#ffd3d8'
const C = { f: '#fff', edge: '#c6d8f0', shade: '#c3d6ee', deep: '#e3eefb' }
const below = (a: number, b: number) => under(a, b, C.deep, '#b4cbea')
const WALL = '#fff6ea'
const TRIM = '#e2cdb5'
const ROOFS = ['#ff8f7a', '#7fcfc0', '#ffc95c', '#a99be8']

/** A little house with a sharp roof; the peak is 16 over the wall */
const HOUSE = (w: number, h: number, roof: string, window = true): Shape[] => [
  both(box(-w / 2, -h, w, h, 3), WALL, TRIM, 2), both(`M${-w / 2 - 5} ${-h + 2}L0 ${-h - 16}L${w / 2 + 5} ${-h + 2}Z`, roof, '#fff', 2),
  ...(window ? [both(box(-7, -h * 0.62 - 7, 14, 14, 3), '#cfe9ff', TRIM, 1.6), line(`M0 ${-h * 0.62 - 7}v14M-7 ${-h * 0.62}h14`, TRIM, 1.2)] : []),
]
const recolor = (art: Shape[], map: Record<string, string>): Shape[] => art.map(s => ({ ...s, f: s.f && (map[s.f] ?? s.f), stroke: s.stroke && (map[s.stroke] ?? s.stroke) }))
/** A pigeon of the air post, in a blue cap */
const PIGEON = (o: { wing?: number, mood?: 'calm' | 'happy' } = {}): Shape[] => [
  ...recolor(SPARROW(o), { '#b7896a': '#c3c8de', '#9b7660': '#a9afc9', '#fff1dc': '#eadcf3', '#8f6750': '#7f86a8', '#8a6f86': '#8c92b0' }),
  both('M-8 -24Q-6 -34 3 -34Q12 -33 12 -24Z', '#5b8fd9', '#3f6cae', 1.3), line('M9 -24h8', '#3f6cae', 2.6), fill(oval(4, -29, 2.4), '#ffd76b'),
]

/* ---------- 1. Over the roofs ---------- */

const ROW = [{ x: 76, h: 30 }, { x: 118, h: 52 }, { x: 160, h: 74 }]
const TOP = -108
const roofHop: Track = [[0, WAIT], [0.4, 58], [0.62, 76, -46, { hop: 20 }], [0.84, 118, -68, { hop: 22 }], [1.06, 160, -90, { hop: 22 }], [1.28, 232, TOP, { hop: 18 }], [1.65, 232, TOP], [2, 300, 0, { hop: 20 }], [2.95, END]]
const roofCrawl: Track = [[0, FOLLOW], [0.4, 56], [0.45, 60, 0, { r: -42 }], [1.4, 180, -106, { r: -42 }], [1.5, 190, TOP, { r: 0 }], [1.85, 240, TOP], [1.9, 250, -100, { r: 90 }], [2.35, 250, -6, { r: 90 }], [2.45, 262, 0, { r: 0 }], [2.8, 304], [2.95, REST]]

/* ---------- 2. A sock looks for its pair ---------- */

const rope = (x: number) => G - 60 + 10 * (1 - ((x - 198) / 102) ** 2)
const SHIRT = (f: string): Shape[] => [both('M-20 0L-33 12L-26 21L-18 15V44H18V15L26 21L33 12L20 0Q0 7 -20 0Z', f, '#fff', 2), line('M-6 2q6 5 12 0', '#fff', 1.6)]
const SOCK = (mood: 'sad' | 'happy' | 'none'): Shape[] => [
  both('M-6 0V20Q-6 30 4 30H10Q15 30 15 24Q15 19 8 19H6V0Z', '#fff', '#ff9fb4', 1.6), line('M-6 6H6M-6 13H6M-6 20H7', '#ff9fb4', 2.6),
  ...(mood === 'none' ? [] : [fill(`${oval(-2.5, 2, 1.1, 1.4)}${oval(2.5, 2, 1.1, 1.4)}`, INK), line(mood === 'sad' ? 'M-2 5.500q2 -1.500 4 0' : 'M-2 4.500q2 1.500 4 0', INK, 1.1)]),
]
const PEG: Shape[] = [both(box(-2, -4, 4, 8, 1), '#ffd76b', '#d9a93a', 1)]
const tunnel: Track = [[0, WAIT], [0.3, 96], [0.95, 214], [1.15, 228], [1.4, 236, -34, { hop: 6 }], [1.65, 236, -34], [1.9, 268, 0], [2.95, END]]
const tunnel2: Track = [[0, FOLLOW], [0.5, 90], [1.4, 200], [2, 252], [2.55, 304], [2.95, REST]]

/* ---------- 3. The air post ---------- */

const envelope = (t: number) => ({ x: mix(140, 300, ramp(t, 0.95, 1.9)), y: -70 * pulse(t, 0.95, 1.9) })
const posted = (dx: number, path: Key[], off: number, out: Key[]): Track => (t) => {
  if (t < path[path.length - 1]![0]) return poseAt(path, t)
  if (t < off) {
    const e = envelope(t)
    return { x: e.x + dx, y: e.y - 8, moving: false }
  }
  return poseAt(out, t)
}
const letterAnt = posted(34, [[0, WAIT], [0.35, 120], [0.6, 174, -8, { hop: 24 }]], 2.05, [[2.05, 334, -8], [2.35, 350, 0, { hop: 20 }], [2.95, END]])
const letterSnail = posted(0, [[0, FOLLOW], [0.45, 110], [0.72, 140, -8, { hop: 20 }]], 2.15, [[2.15, 300, -8], [2.45, 304, 0, { hop: 14 }], [2.95, REST]])
const PAPER = '#fffaf0'
const EDGE = '#c9b8a0'

/* ---------- 4. The crane at the crossing ---------- */

const CRANE = (o: { wing?: number, mood?: 'calm' | 'happy' } = {}): Shape[] => [
  ...recolor(STORK({ mood: o.mood }), { '#f0616d': '#6d6680', '#c9434f': '#4f4962', '#fff': '#eceff7', '#b4bfdb': '#a3adc9' }), fill(oval(22, -93, 5), '#ff6b6b'),
  both('M11 -93Q12 -108 24 -108Q36 -107 37 -93Z', '#5b8fd9', '#3f6cae', 1.4), line('M34 -93h11', '#3f6cae', 2.8), line('M12 -96H36', '#dbe7fb', 2), fill(oval(27, -101, 2.6), '#ffd76b'),
  // a whistle on a red string
  line('M14 -62Q22 -54 27 -60', '#f0616d', 1.8), both(oval(23, -55, 3.6), '#ffd76b', '#c98a2b', 1.2),
]
const green = (t: number) => t > 1.05
/** Geese, balloons and paper planes go across the street, down from the sky */
const traffic = (k: number) => ({ x: 250 - 60 * k, y: G - 150 + 156 * k })
const careful: Track = (t) => {
  const p = poseAt([[0, WAIT], [0.3, 104], [0.45, 96], [1.15, 96], [2.3, 320], [2.95, END]], t)
  return { ...p, face: t > 0.6 && t < 0.85 ? -1 : 1 }
}
const careful2: Track = [[0, FOLLOW], [0.4, 56], [1.25, 56], [2.45, 290], [2.7, 304], [2.95, REST]]

/* ---------- 5. The magic word ---------- */

const bus = (t: number) => mix(150, 290, ramp(t, 0.95, 1.9))
const onBus = (dx: number, path: Key[], off: number, out: Key[]): Track => (t) => {
  if (t < path[path.length - 1]![0]) return poseAt(path, t)
  if (t < off) return { x: bus(t) + dx, y: -18 + Math.abs(Math.sin(t * 14)) * 2 * pulse(t, 0.95, 1.9), moving: false }
  return poseAt(out, t)
}
const busAnt = onBus(40, [[0, WAIT], [0.6, 150], [0.85, 190, -18, { hop: 16 }]], 2.0, [[2.0, 330, -18], [2.3, 344, 0, { hop: 12 }], [2.95, END]])
const busSnail = onBus(0, [[0, FOLLOW], [0.62, 112], [0.9, 150, -18, { hop: 14 }]], 2.1, [[2.1, 290, -18], [2.4, 300, 0, { hop: 10 }], [2.95, REST]])
const WHEEL = (a: number): Shape[] => [both(oval(0, 0, 8), '#8b7ea3', '#fff', 2), line(`M${Math.cos(a) * 6} ${Math.sin(a) * 6}L${-Math.cos(a) * 6} ${-Math.sin(a) * 6}`, '#fff', 1.6)]
const FLAG = (t: number): Shape[] => [line('M0 2V-30', '#b98455', 3), both(`M1 -29Q12 ${-34 + Math.sin(t * 9) * 3} 24 -26Q12 ${-20 + Math.sin(t * 9) * 3} 1 -13Z`, '#ff9fb4', '#d9638a', 1.6)]
const TICKET = (f: string): Shape[] => [both(box(-8, -5, 16, 10, 2), f, '#fff', 1.4), line('M-3 -5v10', '#fff', 1.2, 0.8)]

/* ---------- 6. The town clock ---------- */

const CLOCK = { x: 190, y: -52, r: 62 }
/** The long hand, in degrees: 9 o'clock is 180, 12 is 90, 3 is 0 */
const hand = (t: number) => 180 - 90 * ramp(t, 0.6, 1.45) - 90 * ramp(t, 1.75, 2.15)
const onHand = (d: number, path: Key[], off: number, out: Key[]): Track => (t) => {
  if (t < path[path.length - 1]![0]) return poseAt(path, t)
  if (t < off) {
    const a = (hand(t) * Math.PI) / 180
    return { x: CLOCK.x + d * Math.cos(a), y: CLOCK.y - d * Math.sin(a), moving: false }
  }
  return poseAt(out, t)
}
const clockAnt = onHand(52, [[0, WAIT], [0.3, 116], [0.55, 138, -52, { hop: 14 }]], 2.2, [[2.2, 242, -52], [2.55, 330, 0, { hop: 20 }], [2.95, END]])
const clockSnail = onHand(34, [[0, FOLLOW], [0.35, 120], [0.58, 156, -52, { hop: 16 }]], 2.25, [[2.25, 224, -52], [2.6, 290, 0, { hop: 14 }], [2.9, 304], [2.95, REST]])
const CUCKOO = (open: number, yawn: boolean): Shape[] => [
  both('M-16 0V-20H16V0Z', '#ffe7c2', '#d9a862', 1.6), both('M-20 -18L0 -32L20 -18Z', '#ff8f7a', '#fff', 1.6), fill(box(-7, -16, 14, 13, 2), '#6d5f80'),
  ...(open ? [{ ...both(oval(4 * open + 2, -10, 7, 6), '#ffc95c', '#d99a2b', 1.4) }, fill(`M${10 * open + 6} -11l6 2l-6 2Z`, '#ff8f7a'), yawn ? line(`M${4 * open} -12q2 -2 4 0`, INK, 1.4) : fill(oval(4 * open + 4, -12, 1.2, 1.6), INK)] : []),
]

/* ---------- 7. The bubble fountain ---------- */

const bubbleAnt: Track = [[0, WAIT], [0.35, 130], [0.5, 150, -14], [1.1, 230, -70], [1.75, 322, -60], [2.05, 336, 0], [2.95, END]]
const bubbleSnail: Track = [[0, FOLLOW], [0.45, 120], [0.62, 150, -14], [1.2, 214, -80], [1.95, 284, -56], [2.25, 296, 0], [2.95, REST]]

/* ---------- 8. The street leans ---------- */

/** Something heavy steps behind the corner: the street leans that way and back */
const lean = (t: number) => 9 * (ramp(t, 0.75, 0.9) - ramp(t, 1.7, 1.85)) || 0
const street = (x: number, t: number) => (x <= 100 || x >= 300 ? 0 : (x - 200) * Math.tan((lean(t) * Math.PI) / 180))
const leaning = (path: Key[]): Track => (t) => {
  const p = poseAt(path, t)
  return { ...p, y: street(p.x, t), r: p.x > 100 && p.x < 300 ? lean(t) || 0 : 0, face: 1 }
}
const leanAnt = leaning([[0, WAIT], [0.72, 184], [1.05, 236], [1.8, 236], [2.55, 330], [2.95, END]])
const leanSnail = leaning([[0, FOLLOW], [0.72, 142], [1.85, 142], [2.65, 304], [2.95, REST]])

export const STREETS = {
  roofs: {
    seconds: 2.95,
    hero: roofHop,
    look: [[0, WAIT], [0.6, 110], [1.3, 200], [2.1, 300], [2.95, END]],
    friend: snail(roofCrawl),
    back: (t, w) => [
      ...ROW.map((h, i) => ({ x: h.x, y: G, art: HOUSE(38, h.h, ROOFS[i]!) })),
      { x: 214, y: G, art: [both(box(-33, -104, 66, 104, 3), WALL, TRIM, 2), both(box(-37, -108, 74, 6, 3), ROOFS[3]!, '#fff', 1.8), line('M-31 -108v-8M-10 -108v-8M10 -108v-8M31 -108v-8M-33 -115H33', '#fff', 2), both(box(-8, -74, 16, 18, 3), '#cfe9ff', TRIM, 1.6), both(box(-9, -22, 18, 22, 4), '#ffd9a6', TRIM, 1.6)] },
      // a sparrow in every window, and a mark when the ant has hopped over
      ...ROW.flatMap((h, i) => {
        const at = 0.72 + i * 0.22
        const k = ramp(t, at, at + 0.2)
        return [
          { x: h.x - 2, y: G - h.h * 0.62 + 5, s: 0.45, art: SPARROW({ mood: k ? 'happy' : 'calm', wing: t === 0 ? Math.max(0, Math.sin(w * 2 + i)) * 0.4 : 0 }) },
          ...(k ? [{ x: h.x + 16, y: G - h.h * 0.62 + 2 - k * 10, s: 0.72 * k + 0.01, r: 8, art: MARKS }] : []),
        ]
      }),
    ],
    front: t => [
      ...[0.32, 0.54, 0.76].flatMap((at, i) => shout('Гоп!', ROW[i]!.x, G - ROW[i]!.h - 50, t, at, GOLD, 26)),
      ...shout('Зустрілися!', 214, 56, t, 1.5, PINK, 24),
    ],
  },
  socks: {
    seconds: 2.95,
    hero: tunnel,
    friend: snail(tunnel2),
    back: (t, w) => {
      const hung = t > 1.5
      const swing = hung ? Math.sin((t - 1.5) * 6) * 12 * (1 - ramp(t, 2.4, 2.95) * 0.6) : Math.sin(w * 1.2) * 3
      return [
        { art: [line(`M96 ${G + 2}V${G - 62}M300 ${G + 2}V${G - 62}`, '#b98455', 4), line(`M96 ${G - 60}Q198 ${G - 40} 300 ${G - 60}`, '#d9c8e6', 2)] },
        { x: 256, y: rope(256), r: swing, art: [...SOCK(hung ? 'happy' : 'sad'), ...PEG] },
        ...(hung ? [{ x: 242, y: rope(242), r: swing, art: [...SOCK('happy'), ...PEG] }, { x: 249, y: rope(249) + 27, r: swing, o: ramp(t, 1.6, 1.8), art: [line('M-6 0q6 -6 12 0q-6 6 -12 0', '#ff9fb4', 1.8)] }] : []),
        { x: 284, y: rope(284), r: Math.sin(w * 1.4) * 4, art: [both('M-9 0H9V16Q0 20 -9 16Z', '#bfe3ff', '#fff', 1.6), ...PEG] },
      ]
    },
    front: (t, w) => {
      const a = poseAt(tunnel, t)
      return [
        ...[132, 176].map((x, i) => ({ x, y: rope(x), r: Math.sin(w * 1.2 + i) * 3 + 6 * pulse(t, 0.35 + i * 0.3, 0.75 + i * 0.3), art: [...SHIRT(['#8fd1f2', '#ffc95c'][i]!), ...PEG] })),
        ...(t > 0.95 && t < 1.5 ? [{ x: a.x + 2, y: G + a.y - 40, r: -20, art: SOCK('none') }] : []),
        ...shout('Тунель!', 132, 112, t, 0.45, '#fff', 22), ...shout('Така сама!', 236, 96, t, 1.15, PINK, 22), ...shout('Дзень!', 250, 112, t, 1.5, GOLD, 20),
      ]
    },
  },
  post: {
    seconds: 2.95,
    hole: [206, 234],
    hero: letterAnt,
    still: [0.6, 2.05],
    look: [[0, WAIT], [0.6, 150], [1.9, 310], [2.95, END]],
    friend: snail(letterSnail),
    back: (t, w) => {
      const e = envelope(t)
      const flap = t === 0 ? Math.sin(w * 1.6) * 6 : 0
      const open = ramp(t, 1.95, 2.1)
      return [
        below(206, 234),
        { x: e.x, y: G + e.y, art: [both(box(-60, -56, 120, 56, 6), PAPER, EDGE, 2), both(`M-60 -56L0 ${-84 - flap - open * 10}L60 -56Z`, '#fff3dc', EDGE, 2)] },
        { x: 222, y: G, art: PIGEON({ wing: t > 0.7 && t < 0.95 ? 0.6 : 0, mood: t > 0.9 ? 'happy' : 'calm' }) },
        { x: 380, y: G, art: PIGEON({ wing: pulse(t, 1.3, 1.8) + (t > 2 ? 0.6 + Math.sin(t * 20) * 0.4 : 0), mood: t > 2 ? 'happy' : 'calm' }) },
      ]
    },
    front: (t) => {
      const e = envelope(t)
      const stamp = ramp(t, 0.85, 0.95)
      const hit = pulse(t, 0.7, 0.95)
      return [
        { x: e.x, y: G + e.y, art: [both('M-60 -40L0 -14L60 -40V-4Q60 0 56 0H-56Q-60 0 -60 -4Z', PAPER, EDGE, 2), ...(stamp ? [{ ...both(box(34, -36, 18, 16, 2), '#ffb3c7', '#fff', 1.6) }, fill(oval(43, -28, 3), '#fff')] : [])] },
        { x: 236, y: G - 30 - hit * 26, art: [line('M0 0V-14', '#b98455', 3), both(box(-7, 0, 14, 6, 2), '#ff8fb1', '#d9638a', 1.4)] },
        ...shout('Гуп!', 200, 112, t, 0.88, GOLD, 26), ...shout('Вжух!', 220, 70, t, 1.15, '#fff', 24), ...shout('Ой!', 384, 100, t, 1.5, SKY, 20), ...shout('Доставлено!', 330, 84, t, 2.0, PINK, 22),
      ]
    },
  },
  crossing: {
    seconds: 2.95,
    hero: careful,
    friend: snail(careful2),
    back: (t, w) => {
      const go = green(t)
      return [
        // the zebra
        { art: [fill(Array.from({ length: 5 }, (_, i) => `M${160 + i * 18} ${G + 2}h10v10h-10Z`).join(''), '#fff'), line(`M150 ${G + 1}H256M150 ${G + 13}H256`, C.edge, 2)] },
        ...[0, 1, 2, 3, 4, 5].flatMap((i) => {
          // on red everybody crosses the street; on green those before the stop line wait there, the others fly on
          const from = (w * 0.25 + i / 6) % 1
          const was = (from + (go ? 1.05 : t) * 0.5) % 1
          const k = go ? (was < 0.5 ? Math.min(0.5, was) : was + (t - 1.05) * 1.6) : was
          if (k > 1) return []
          const p = traffic(k)
          const kind = i % 3
          return [{ x: p.x, y: p.y, s: 0.7 + 0.5 * k, o: 1 - ramp(k, 0.9, 1), r: go && kind === 2 && k <= 0.5 ? 14 * pulse(t, 1.1, 1.6) : 0, art: kind === 0 ? SPARROW({ wing: go && k <= 0.5 ? 0.3 : Math.sin(w * 20 + t * 20 + i) }) : kind === 1 ? [line('M0 0V22', '#d9c8e6', 1.4), both(oval(0, -10, 11, 13), ['#ff9fb4', '#8fd1f2', '#ffc95c'][i % 3]!, '#fff', 1.6)] : [both('M-16 0L16 -6L-4 6Z', '#fff', '#c9cfe6', 1.4), line('M16 -6L-6 2', '#c9cfe6', 1.2)] }]
        }),
        { x: 280, y: G, art: CRANE({ mood: go ? 'happy' : 'calm' }) },
        { x: 258, y: G - 66 - (go ? 6 : 0), r: go ? 12 : -8, art: [line('M0 0V-30', '#b98455', 3), both('M1 -30L20 -24L1 -16Z', go ? '#5fd197' : '#ff6b6b', '#fff', 1.4)] },
      ]
    },
    front: t => [...shout('Стій!', 270, 70, t, 0.08, '#ffb3b3', 24), ...shout('Чекаємо', 60, 100, t, 0.35, '#c8f2d8', 22), ...shout('Ліворуч…', 90, 66, t, 0.6, '#fff', 18), ...shout('…праворуч', 150, 66, t, 0.85, '#fff', 18), ...shout('Йди!', 270, 70, t, 1.08, '#c8f2d8', 26), ...shout('Дякую!', 214, 64, t, 1.4, SKY, 18)],
  },
  bus: {
    seconds: 2.95,
    hero: busAnt,
    still: [0.85, 2.0],
    look: [[0, WAIT], [0.6, 140], [1.9, 300], [2.95, END]],
    friend: snail(busSnail),
    back: (t, w) => {
      const changed = t > 0.62
      const x = changed ? bus(t) : 190 + Math.sin(w * 1.1) * 12
      const spin = changed ? (bus(t) - 150) / 8 : Math.cos(w * 1.1) * 2
      return [
        { x: 64, y: G, art: [line('M0 2V-56', '#8b7ea3', 3), both(oval(0, -62, 11), '#fff', '#8b7ea3', 2), both(box(-6, -66, 12, 8, 2), '#8fd1f2', '#fff', 1)] },
        ...(changed
          ? [{ x, y: G - 8, o: ramp(t, 0.62, 0.8), art: [...cumulus(140, 50, '#fff', C.edge), ...[-44, -4, 36].map(dx => both(box(dx - 13, -38, 26, 20, 6), '#e3f3ff', C.edge, 1.6)), ...face(-14, 'happy', 7, 56, 0.7)] },
              { x: x - 46, y: G - 6, art: WHEEL(spin) }, { x: x + 46, y: G - 6, art: WHEEL(spin) }, { x: x - 30, y: G - 50, art: FLAG(t) }]
          : [{ x, y: G - 12, art: [...cumulus(60, 34, '#fff', C.edge), ...face(-14, 'calm', 7, 4, 0.8)] }, { x: x - 16, y: G - 6, art: WHEEL(spin) }, { x: x + 16, y: G - 6, art: WHEEL(spin) }]),
      ]
    },
    front: t => [
      ...shout('Автобус, будь ласка!', 150, 80, t, 0.25, GOLD, 21), ...puff(190, G - 20, t, 0.58, 14), ...shout('Бі-бі!', 240, 104, t, 1.0, '#fff', 24), ...shout('Дякуємо!', 300, 84, t, 2.05, PINK, 25),
      ...(t > 2.3 ? [0, 1].map(i => ({ x: [360, 324][i]!, y: G - 56 - ramp(t, 2.3, 2.5) * 8, r: -8 + i * 16, o: 1 - ramp(t, 2.75, 2.95), art: TICKET(['#ffd76b', '#8fd1f2'][i]!) })) : []),
    ],
  },
  clock: {
    seconds: 2.95,
    hero: clockAnt,
    still: [0.55, 2.2],
    look: [[0, WAIT], [0.6, 150], [1.6, 200], [2.3, 300], [2.95, END]],
    friend: snail(clockSnail),
    back: (t, w) => {
      const a = ((t === 0 ? 182 + Math.sin(w * 0.5) * 2 : hand(t)) * Math.PI) / 180
      const out = pulse(t, 1.45, 2.1)
      return [
        { x: CLOCK.x, y: G + CLOCK.y, art: [
          both(oval(0, 0, CLOCK.r + 6), '#a99be8', '#fff', 2.4), both(oval(0, 0, CLOCK.r), '#fffaf0', '#d9c8e6', 2),
          { text: '12', size: 13, f: '#8b7ea3', y: -46 } as Shape, { text: '3', size: 13, f: '#8b7ea3', x: 48, y: 5 } as Shape, { text: '6', size: 13, f: '#8b7ea3', y: 54 } as Shape, { text: '9', size: 13, f: '#8b7ea3', x: -48, y: 5 } as Shape,
          line('M0 0L22 18', '#6d5f80', 5), line(`M0 0L${(Math.cos(a) * 56).toFixed(1)} ${(-Math.sin(a) * 56).toFixed(1)}`, '#6d5f80', 4), fill(oval(0, 0, 5), '#6d5f80'),
        ] },
        { x: CLOCK.x, y: G + CLOCK.y - CLOCK.r - 4, art: CUCKOO(out, t === 0 && Math.sin(w * 0.8) > 0.6) },
      ]
    },
    front: t => [...shout('Цок', 150, 92, t, 0.7, '#fff', 18), ...shout('цок', 168, 76, t, 1.05, '#fff', 18), ...shout('Ку-ку!', 230, 56, t, 1.5, GOLD, 26), ...shout('Ї-і-і!', 260, 100, t, 2.0, PINK, 24)],
  },
  fountain: {
    seconds: 2.95,
    hero: bubbleAnt,
    still: [0.5, 2.05],
    friend: snail(bubbleSnail),
    back: (t, w) => [
      { x: 150, y: G, art: [both('M-40 0Q-42 -18 -30 -20H30Q42 -18 40 0Z', '#e3eefb', '#b4cbea', 2), both('M-6 -20V-40H6V-20Z', '#e3eefb', '#b4cbea', 2), both(oval(0, -42, 14, 5), '#e3eefb', '#b4cbea', 2)] },
      ...[0, 1, 2, 3, 4].map((i) => {
        const k = (w * 0.2 + t * 0.15 + i / 5) % 1
        return { x: 150 + Math.sin(k * 8 + i) * 12, y: G - 48 - k * 90, o: Math.sin(k * Math.PI), art: [fill(oval(0, 0, 4 + (i % 3) * 2), '#cfeaff', 0.4), line(oval(0, 0, 4 + (i % 3) * 2), '#fff', 1.6)] }
      }),
      // little birds wait for their turn
      ...[0, 1, 2].map(i => ({ x: 226 + i * 26, y: G - Math.abs(Math.sin(w * 2 + i)) * 3, s: 0.6, art: SPARROW({ mood: t > 1.7 ? 'happy' : 'calm' }) })),
    ],
    front: (t) => {
      const list = [[bubbleAnt, 0.45, 1.75, 26, -18], [bubbleSnail, 0.6, 1.95, 28, -22]] as const
      return [
        ...list.flatMap(([track, from, to, r, dy]) => {
          const p = poseAt(track, t)
          return t > from && t < to ? [{ x: p.x, y: G + p.y + dy, s: ramp(t, from, from + 0.25) + 0.01, art: bubbleArt(r) }] : []
        }),
        ...[1.75, 1.95].flatMap((at, i) => shout('Поп!', [330, 286][i]!, [96, 80][i]!, t, at, [GOLD, '#fff'][i]!, 24)), ...shout('І клубочок летить!', 206, 58, t, 1.05, PINK, 20),
      ]
    },
  },
  lean: {
    seconds: 2.95,
    hole: [100, 300],
    hero: leanAnt,
    friend: snail(leanSnail),
    back: t => [
      below(100, 300),
      { x: 200, y: G, r: lean(t), art: [...cumulus(214, 26, '#fff', C.edge), fill(Array.from({ length: 8 }, (_, i) => `M${-88 + i * 24} -3h12v3h-12Z`).join(''), '#e3eefb')] },
    ],
    front: t => [...shout('Туп…', 330, 96, t, 0.7, '#c9b8e0', 28), ...shout('Я прилип!', 140, 92, t, 0.95, PINK, 22), ...shout('Вибачте!', 340, 120, t, 1.15, '#fff', 16), ...shout('Туп…', 330, 96, t, 1.65, '#c9b8e0', 28), ...shout('Вибачте!', 340, 120, t, 2.1, '#fff', 16), ...shout('Стоїмо!', 220, 76, t, 2.05, SKY, 22)],
    wear: (t, w) => (t > 0.85 && t < 2 ? scarf(poseAt(leanAnt, t), undefined, poseAt(leanSnail, t), w + t, 0.2).map(i => ({ ...i, o: ramp(t, 0.85, 1) * (1 - ramp(t, 1.88, 2)) })) : []),
  },
} satisfies Record<string, Obstacle>

function bubbleArt(r: number): Shape[] {
  return [fill(oval(0, 0, r), '#cfeaff', 0.3), line(oval(0, 0, r), '#fff', 2.4, 0.95), line(`M${-r * 0.68} ${-r * 0.3}Q${-r * 0.5} ${-r * 0.7} ${-r * 0.12} ${-r * 0.76}`, '#fff', r * 0.1 + 1)]
}

/* ---------- The place ---------- */

export const STREETS_ROOM: Room = {
  wall: '#e8f4ff', sky: ['#7cc4f5', '#bfe3fb', '#eef7ff'], stripe: '', floor: C.f, board: C.f, pit: '#d6e6fa',
  far: (c, w): Item[] => [
    { x: 380 - c * 0.02, y: 50, art: [fill(oval(0, 0, 80), 'glow'), fill(oval(0, 0, 20), '#fff3b0')] },
    ...banks(c, [[0.18, G - 28, 1, '#e2effd', '#fff']]), ...PLACES.streets.far(c, w), ...banks(c, [[0.36, G + 7, 0.62, '#f7fbff', '#fff']]),
  ],
  decor: i => [...softFloor(C.f, C.shade)(i), ...PLACES.streets.ground(i), ...(i % 2 ? [{ x: 24, y: G + 1, art: [both(box(-8, -24, 16, 12, 3), '#5b8fd9', '#fff', 1.4), line('M0 0V-12', '#8b7ea3', 3), fill(oval(0, -18, 2.2), '#ffd76b')] }] : [])],
}
