import type { Finale, Obstacle, Room, Run } from './run'
import type { Item, Pose, Shape, Track } from './stage'
import { BEETLE, BUNNY, JUMPER, WOODPECKER, WORM, bright, mole } from './forest-kit/animals'
import { ACORN, BUSH, FOREST_OBSTACLES, STUMP, cheeks, smile } from './forest'
import { ANT_HEAD, BUD_COLOURS, tulip } from './forest-day'
import { FROM, OLD_SPIDER, TUFT, along, bird, drop, mix, pine, pulse, ridge, round, shut, splash, snores } from './forest-kit/draw'
import { SUNSET, hollow, lily, water } from './forest-kit/water'
import { gullyNear, stumpsNear } from './forest-kit/near'
import { gift } from './forest-glade'
import { SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/**
 * The forest day goes on (docs/worlds/forest.md): lesson 5 (afternoon, the gully full of leaves, the hedgehog)
 * and lesson 6 (sunset, the glade with stumps, Тихон the snail is found).
 */
const G = STAGE.ground
const INK = '#3b2a4f'
const END = WAIT + SLOT
const GREEN = '#5cb978'
const LEAF = '#459a60'
const BARK = '#a8714b'
const DARK = '#7a4f35'
const GOLD = '#ffd76b'

/* ---------- Who and what is here ---------- */

const FALLEN = ['#f2a14a', '#e8743f', '#ffc94d', '#d9604a', '#f6b75e']
const FALL_LEAF = (i: number): Shape[] => [both('M-9 0Q-3 -8 10 0Q-3 8 -9 0Z', FALLEN[i % 5]!, '#b9683a', 1.2), line('M-13 0H6', '#b9683a', 1.2)]
/** A crown of leaves around somebody's head */
const CROWN: Shape[] = [-12, -6, 0, 6, 12].map((x, i) => both(`M${x - 4} 2Q${x - 6} -8 ${x} -${13 + (i % 2) * 4}Q${x + 6} -8 ${x + 4} 2Z`, FALLEN[i]!, '#b9683a', 1.2))
const APPLE: Shape[] = [fill('M0 -8Q-8 -13 -13 -5Q-16 8 -5 13Q0 11 5 13Q16 8 13 -5Q8 -13 0 -8Z', '#ef5d5d'), fill(oval(-7, -2, 2.6, 4), '#ffb3a8'), line('M0 -8q1 -6 5 -8', DARK, 2.4), fill('M3 -12q7 -6 11 0q-6 4 -11 0Z', GREEN)]
const CAP: Shape[] = [both(box(-4.5, -9, 9, 11, 3.5), '#fff3e4', '#e2cfb4', 1.5), both('M-14 -7Q-12 -20 0 -20Q12 -20 14 -7Q0 -3 -14 -7Z', '#ffb43d', '#fff', 1.5), fill(`${oval(-5, -13, 2.2)}${oval(5, -12, 2.4)}`, '#fff')]
/** A prickly ball of a burdock */
const BURR = (r: number): Shape[] => [line(Array.from({ length: 11 }, (_, i) => (i / 11) * Math.PI * 2).map(a => `M0 0L${Math.cos(a) * r * 1.45} ${Math.sin(a) * r * 1.45}`).join(''), '#6f8a3a', 2.2), fill(oval(0, 0, r), '#8fae4c'), fill(oval(0, -r * 0.3, r * 0.6, r * 0.55), '#c56fd0')]
const NOTE: Shape[] = [fill(oval(-3, 0, 5, 4), INK), line('M1.5 -1V-17q7 2 8 8', INK, 2.4)]
const note = (x: number, y: number, k: number, c: string): Item => ({ x: x + Math.sin(k * 7) * 8, y: y - k * 54, s: 0.7 + k * 0.4, o: Math.sin(k * Math.PI), art: NOTE.map(n => ({ ...n, ...(n.f ? { f: c } : { stroke: c }) })) })

/* ---------- Lesson 5: the gully full of leaves ---------- */

const pile = (x: number) => -80 * Math.max(0, 1 - ((x - 198) / 112) ** 2) ** 0.8
const underPile: Track = [[0, 106], [0.5, 112], [1.15, 208], [1.45, 168], [2.15, 284], [2.95, 300]]
const PILE = Array.from({ length: 40 }, (_, i) => {
  const x = 100 + ((i * 53) % 197)
  return { x, k: 0.12 + ((i * 29) % 88) / 100, r: (i * 71) % 180, i }
})
const pileHero: Track = [[0, WAIT], [0.28, 72], [0.55, 122, -26, { hop: 46, r: 35 }], [0.62, 126, 0, { o: 0, r: 35 }], [2.1, 288, -14, { o: 0 }], [2.14, 290, -20], [2.5, 332, 0, { hop: 34 }], [2.95, END]]

const CORE = { x: 202, y: -76 }
/** Rolls around his own middle, not around his feet */
const spin = (x: number, y: number, r: number): Pose => {
  const a = (r * Math.PI) / 180
  return { x: x - 17 * Math.sin(a), y: y - 17 + 17 * Math.cos(a), r: r % 360, s: 1, o: 1, face: 1, moving: false }
}
const slope = (x: number) => (x < 64 || x > 306 ? 0 : -46 * Math.sin(((x - 64) / 242) * Math.PI) ** 1.2)
const burrX = (t: number) => mix(132, 292, Math.min(1, Math.max(0, (t - 1.2) / 0.95)) ** 1.5)
const burrHero = (t: number): Pose => {
  if (t < 1.2) {
    const p = poseAt([[0, WAIT], [0.5, 112], [0.7, 124], [1.2, 132]], t)
    return { ...p, y: slope(p.x), r: t > 0.55 ? Math.sin(t * 34) * 7 * pulse(t, 0.55, 1.2) : 0, moving: t < 1 }
  }
  if (t < 2.15) return spin(burrX(t), slope(burrX(t)), (burrX(t) - 132) * 4.5)
  return poseAt([[2.15, 292, slope(292)], [2.6, 350, 0, { hop: 44 }], [2.95, END]], t)
}
const STUCK = Array.from({ length: 9 }, (_, i) => ({ a: (i / 9) * Math.PI * 2, at: 0.5 + i * 0.08 }))

const ECHOES = [{ x: 132, y: -26, at: 1.15 }, { x: 184, y: -44, at: 1.45 }, { x: 236, y: -34, at: 1.75 }, { x: 286, y: -16, at: 2.05 }]
const CAR: Track = [[0, 176], [1.1, 176], [2.1, 244], [3, 244]]
const CARRIED: Track = [[0, 128], [0.8, 128], [2, 284], [2.95, 290]]
const walkers = (t: number, w: number) => [APPLE, FALL_LEAF(1), CAP].map((art, i) => {
  const flee = ramp(t, 2.1, 2.7)
  const x = mix(poseAt(CARRIED, t).x + i * 34 * (1 - ramp(t, 1.7, 2.1)) + (t ? 0 : Math.sin(w * 0.4 + i * 0.3) * 6), 284 + i * 8, flee)
  return { x, art, i, gone: flee > 0.97 }
})

const GULLY_OBSTACLES = {
  /** A hump runs about under the leaves and loses its way */
  leafPile: {
    seconds: 2.95,
    hero: pileHero,
    look: [[0, WAIT], [0.6, 110], [1.15, 170], [1.45, 168], [2.2, 285], [2.95, END]],
    still: [0.28, 2.5],
    back: (t) => {
      const up = ramp(t, 2.2, 2.45)
      return up ? [{ x: 262, y: G - 34 - up * 24 + pulse(t, 2.5, 2.9) * 6, s: 1.1, art: BEETLE(1) }, { x: 248, y: G - 64 - up * 8 + pulse(t, 2.5, 2.9) * 6, s: 0.62, o: up, art: CROWN }] : []
    },
    front: (t, w) => {
      const x = poseAt(underPile, t).x
      const hump = t > 0.55 && t < 2.2 ? 1 : 0
      const p = poseAt(pileHero, t)
      const floating = (w * 0.17) % 1
      return [
        { y: G, art: [
          both(`M78 6${Array.from({ length: 13 }, (_, i) => 86 + i * 18.7).map(a => `L${a} ${pile(a) - (hump ? 24 * Math.exp(-(((a - x) / 22) ** 2)) : 0)}`).join('')}L320 6Z`, '#e08a42', '#c97236', 3),
        ] },
        ...PILE.map((l) => {
          const lift = hump ? 24 * Math.exp(-(((l.x - x) / 22) ** 2)) : 0
          return { x: l.x, y: G + pile(l.x) * l.k - lift * l.k, r: l.r + lift * 1.5, s: 1.15, art: FALL_LEAF(l.i) }
        }),
        // one more leaf comes down, very quietly
        ...(t ? [] : [{ x: 198 + Math.sin(floating * 12) * 20, y: G - 170 + floating * 88, r: Math.sin(floating * 12 + 1) * 40, s: 1.2, art: FALL_LEAF(2) }]),
        ...[0.55, 2.12].flatMap((at, j) => Array.from({ length: 10 }, (_, i) => {
          const go = t - at
          return { x: (j ? 286 : 122) + (i - 4.5) * go * 34, y: G - 34 - go * (150 + (i % 3) * 40) + go * go * 260, r: i * 50 + go * 300, o: go > 0 && go < 0.8 ? 1 - ramp(go, 0.5, 0.8) : 0, art: FALL_LEAF(i) }
        })),
        ...(t > 2.14 ? [{ x: p.x + 17, y: G + p.y - 37, r: 6, s: 0.78, o: 1 - ramp(t, 2.8, 2.95), art: CROWN }] : []),
        ...shout('Шур-р-рх!', 196, 78, t, 0.6, '#ffe08a', 32), ...shout('Ваша величносте!', 270, 74, t, 2.1, '#fff', 20),
      ]
    },
  },
  /** Somebody lives in the apple. One may go through, if one rings the bell */
  apple: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.42, 122], [0.7, 122], [0.95, 164], [1, 166, 0, { o: 0 }], [2.1, 240, 0, { o: 0 }], [2.15, 242], [2.95, END]],
    back: (t, w) => {
      const open = ramp(t, 0.5, 0.68) * (1 - ramp(t, 1.05, 1.2))
      const out = ramp(t, 1.95, 2.1) * (1 - ramp(t, 2.6, 2.8))
      const door = (x: number, k: number): Shape[] => [both(`M${x - 17} 2V-38Q${x - 17} -56 ${x} -56Q${x + 17} -56 ${x + 17} -38V2Z`, '#ffe9a8', DARK, 3), ...(k < 1 ? [both(`M${x - 17} 2V-38Q${x - 17} -56 ${x - 17 * k} -56Q${x + 17 - 34 * k} -56 ${x + 17 - 34 * k} -38V2Z`, '#b9774a', DARK, 2.5)] : []), ...(k < 0.4 ? [fill(oval(x + 9, -24, 2.4), GOLD)] : [])]
      const lit = [0.98, 1.32, 1.66].map(at => t > at && t < at + 0.46)
      return [
        { x: CORE.x, y: G, art: [
          line('M2 -148Q4 -168 16 -178', DARK, 7), fill('M10 -166Q34 -190 56 -170Q32 -152 10 -166Z', GREEN), line('M12 -166Q34 -172 52 -170', LEAF, 2),
          both('M0 -142Q-38 -162 -72 -134Q-98 -98 -78 -42Q-62 4 -26 5Q-8 2 0 2Q8 2 26 5Q62 4 78 -42Q98 -98 72 -134Q38 -162 0 -142Z', '#ef5d5d', '#cf4444', 3.5), fill('M-66 -122Q-80 -96 -72 -62Q-60 -92 -52 -124Q-58 -130 -66 -122Z', '#ff8d85'), line('M-14 -142Q0 -132 14 -142', '#cf4444', 3),
        ] },
        ...[[168, -92], [202, -108], [236, -92]].map(([x, y], i) => ({ x, y: G + y!, art: [both(oval(0, 0, 14), lit[i] ? '#ffe9a8' : '#a83a44', '#fff', 2.5), ...(lit[i] ? [] : [line('M0 -13V13M-13 0H13', '#fff', 1.8)])] })),
        ...[[168, -92], [202, -108], [236, -92]].flatMap(([x, y], i) => (lit[i] ? [{ x: x! - 2, y: G + y! + 4, s: 0.66, art: ANT_HEAD }, { x, y: G + y!, art: [line(oval(0, 0, 14), '#fff', 3)] }] : [])),
        { y: G, art: door(166, open) }, { y: G, art: door(242, out) },
        ...(open > 0.3 ? [{ x: 176, y: G, s: open * 0.95, flip: true, art: WORM }] : []),
        { x: 143, y: G - 50, r: t > 0.42 && t < 0.9 ? Math.sin(t * 40) * 20 : Math.sin(w) * 3, art: [line('M0 -8V0', DARK, 2), fill('M-6 8Q-6 -3 0 -3Q6 -3 6 8Z', GOLD), fill(oval(0, 9, 2.2), DARK)] },
      ]
    },
    front: (t) => {
      const p = poseAt(GULLY_OBSTACLES.apple.hero, t)
      return [
        ...(t > 2.15 ? [{ x: p.x + 26, y: G - 20, r: -18, o: 1 - ramp(t, 2.8, 2.95), art: [both('M-10 -4Q0 12 10 -4Q0 1 -10 -4Z', '#fff6dc', '#ef5d5d', 2.4)] }] : []),
        ...shout('Дзень!', 112, 124, t, 0.36, '#ffe08a', 28), ...shout('Прошу!', 168, 72, t, 0.75, '#d9f5b0', 26), ...shout('Смачного!', 262, 92, t, 2.05, '#d9f5b0', 26),
      ]
    },
  },
  /** One burr, two burrs… and he is a prickly ball himself, like somebody he is going to meet */
  burrs: {
    seconds: 2.95,
    hero: burrHero,
    still: [1, 2.6],
    back: (_, w) => [
      { y: G, art: [both(`M62 4${Array.from({ length: 21 }, (_, i) => 64 + i * 12.1).map(x => `L${x} ${slope(x)}`).join('')}L310 4Z`, '#a3c069', '#86a552', 3)] },
      ...[96, 152, 206, 252].map((x, i) => ({ x, y: G + slope(x), art: [line(`M0 2Q${i % 2 ? 4 : -4} -18 0 -36M0 -14l${i % 2 ? 12 : -12} -12`, '#6f8f45', 3.5), fill(`${oval(-10, -8, 11, 5)}${oval(11, -5, 10, 5)}`, '#7fa650')] })),
      ...[96, 152, 206, 252].flatMap((x, i) => [{ x, y: G + slope(x) - 40, r: Math.sin(w + i) * 8, art: BURR(7) }, { x: x + (i % 2 ? 13 : -13), y: G + slope(x) - 28, s: 0.75, art: BURR(7) }]),
      { x: 324, y: G, s: 0.9, art: STUMP(26, 17) },
    ],
    front: (t, w) => {
      const p = burrHero(t)
      const a = (p.r * Math.PI) / 180
      const c = { x: p.x + 17 * Math.sin(a), y: p.y - 17 * Math.cos(a) }
      const off = t - 2.15
      return [
        // the first one has already let go
        ...(t < 0.4 ? [{ x: 262 + Math.sin(w * 0.5) * 12, y: G + slope(262 + Math.sin(w * 0.5) * 12) - 7, r: Math.sin(w * 0.5) * 100, art: BURR(7) }] : []),
        ...STUCK.filter(b => t > b.at).map((b, i) => {
          const r = 21 + (i % 2) * 5
          const at = { x: c.x + Math.cos(b.a + a) * r * 1.15, y: c.y + Math.sin(b.a + a) * r }
          const keep = i === 8
          if (off <= 0) return { ...at, y: G + at.y, r: b.a * 60 + p.r, art: BURR(7) }
          return keep
            ? { x: p.x - 8, y: G + p.y - 32, o: 1 - ramp(t, 2.8, 2.95), s: 0.8, art: BURR(7) }
            : { x: 310 + Math.cos(b.a) * off * 190, y: G - 34 + Math.sin(b.a) * off * 120 - off * 90 + off * off * 280, r: off * 500, o: 1 - ramp(off, 0.45, 0.7), art: BURR(7) }
        }),
        ...shout('Чіп!', 92, 100, t, 0.45, '#f3c9f7', 24), ...shout('Чіп-чіп!', 176, 70, t, 0.8, '#f3c9f7', 28), ...shout('Бух!', 318, 92, t, 2.12, '#ffe08a', 34),
      ]
    },
  },
  /** The gully answers, and an answer is as good as a bridge */
  echo: {
    seconds: 2.95,
    hole: [100, 312],
    hero: [[0, WAIT], [0.3, 82], [0.95, 82, 0, { hop: 5, hops: 2 }], ...ECHOES.map((e): [number, number, number, { hop: number }] => [e.at + 0.1, e.x, e.y, { hop: 20 }]), [2.5, 332, 0, { hop: 22 }], [2.95, END]],
    back: (t, w) => {
      const fall = (w * 0.3) % 1
      return [
        { y: G, art: [both('M98 -2Q112 30 102 70V400H60V-2ZM314 -2Q300 34 312 80V400H350V-2Z', '#9c7a52', '#7f6241', 2.5), line('M104 22q6 4 10 2M306 34q-8 2 -8 8', '#7f6241', 3)] },
        ...(t ? [] : [{ x: 106 + fall * 20, y: G + 6 + fall * fall * 110, r: fall * 400, art: [fill(oval(0, 0, 5, 4), '#cfc9dd')] }]),
        ...ECHOES.map((e, i) => {
          const up = ramp(t, 0.45 + i * 0.14, 0.95 + i * 0.14)
          const gone = ramp(t, e.at + 0.32, e.at + 0.62)
          return { x: e.x, y: G + mix(60, e.y + 18, up) + gone * 14, s: 0.6 + up * 0.4, o: up * (1 - gone), art: [{ text: i === 3 ? 'Привіт!' : 'Агов!', size: i === 3 ? 21 : 23, f: ['#ffe08a', '#ffc56b', '#f7a978', '#c9f0a8'][i]!, stroke: INK, w: 6 }] }
        }),
      ]
    },
    front: t => [
      // the paws at the mouth
      ...(t > 0.3 && t < 0.95 ? [{ x: 108, y: G - 24, art: [line('M0 -5L12 -10M2 0H14M0 5L12 10', '#fff', 3.5)] }] : []),
      ...shout('Агов!', 122, 120, t, 0.3, '#fff', 34),
    ],
  },
  /** The mole has grown his burrow into an underground */
  metro: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.45, 104], [0.72, 104], [0.95, 128], [1, 130, 0, { o: 0 }], [2.1, 290, 0, { o: 0 }], [2.15, 292], [2.95, END]],
    back: (t, w) => {
      const x = poseAt(CAR, t).x
      const cut = ramp(t, 0.9, 1.15) * (1 - ramp(t, 2.2, 2.5))
      const go = t > 1 && t < 2.1
      const rock = go ? Math.sin(t * 30) * 1.2 : 0
      const arch = (a: number): Shape => both(`M${a - 19} 3V-34Q${a - 19} -56 ${a} -56Q${a + 19} -56 ${a + 19} -34V3Z`, '#4a3040', '#e8c89a', 4)
      return [
        { y: G, art: [both('M88 5Q86 -84 132 -108Q206 -142 278 -108Q326 -84 322 5Z', '#a8795a', '#86603f', 3), fill('M96 -62Q104 -98 138 -112Q206 -144 274 -112Q306 -98 314 -62Q282 -98 206 -98Q128 -98 96 -62Z', '#97b85c'), fill(`${oval(154, -84, 7, 4)}${oval(250, -84, 8, 5)}`, '#8f6446')] },
        { y: G, art: [arch(128), arch(290)] },
        // the sign and its lamp
        { x: 128, y: G - 76, art: [fill(oval(0, -2, 24 + Math.sin(w * 2) * 2), 'glow'), both(box(-15, -11, 30, 19, 6), '#5d7fe0', '#fff', 2.5), line('M-7 -2H7M2 -6.500L7 -2L2 3', '#fff', 3)] },
        ...(cut
          ? [
              { y: G, o: cut, art: [both(box(150, -72, 122, 74, 22), '#3d2c3e', '#86603f', 3), line('M156 -4H266', '#c9b8a0', 3), line('M166 -4v4M186 -4v4M206 -4v4M226 -4v4M246 -4v4', '#c9b8a0', 2.5), fill(`${oval(172, -64, 3)}${oval(212, -66, 3)}${oval(250, -64, 3)}`, GOLD)] },
              { x, y: G - 5 + rock, s: 0.72, o: cut, r: t > 1.75 ? -3 * ramp(t, 1.75, 2) : 0, art: [both(box(-52, -46, 104, 40, 10), '#ffb43d', '#fff', 2.5), fill(box(-50, -17, 100, 8, 3), '#ef7b5d'), ...[-32, 0, 32].map(a => fill(box(a - 13, -40, 26, 20, 5), '#fff6d9')), fill(`${oval(-30, -4, 6)}${oval(30, -4, 6)}`, INK), fill(`${oval(-30, -4, 2)}${oval(30, -4, 2)}`, '#fff')] },
              ...[[-32, mole(), 0.42, -18], [0, ANT_HEAD, 0.68, -26], [32, WORM, 0.72, -19]].map(([a, art, s, y]) => ({ x: x + (a as number) * 0.72, y: G - 5 + rock + (y as number) * 0.72 + Math.sin(t * 9 + (a as number)), s: (s as number) * 0.72, o: cut, art: art as Shape[] })),
              // lamps of the tunnel run past
              ...(go ? [{ y: G, o: 0.8, art: [line([0, 1, 2].map(i => `M${262 - ((t * 210 + i * 36) % 100)} -58h-12`).join(''), GOLD, 3)] }] : []),
            ]
          : []),
        // the conductor
        ...(t < 1 ? [{ x: 160, y: G + 2, s: 0.86, o: 1 - ramp(t, 0.9, 1), art: [...mole({ helmet: false }), both('M-21 -36Q-20 -54 0 -54Q20 -54 21 -36Z', '#5d7fe0', '#4563b8', 2), line('M-24 -36H16', '#33488f', 4), fill(oval(0, -45, 3.4), GOLD)] }] : []),
      ]
    },
    front: t => [
      ...(t > 0.42 && t < 0.9 ? [{ x: 134, y: G - 22 + pulse(t, 0.5, 0.75) * -6, r: -12, art: [...FALL_LEAF(2), ...(t > 0.62 ? [fill(oval(3, 0, 2.2), INK)] : [])] }] : []),
      ...shout('Клац!', 108, 118, t, 0.55, '#ffe08a', 24), ...shout('Обережно, двері!', 206, 56, t, 0.72, '#fff', 24), ...shout('Ту-ду-ду!', 220, 72, t, 1.5, '#ffe08a', 30),
    ],
  },
  /** The hint: things do not walk by themselves. These do */
  walkingThings: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.3, 78], [0.5, 80, 0, { r: 12 }], [0.8, 128, -44, { hop: 26 }], [2, 284, -44], [2.45, 340, 0, { hop: 40 }], [2.95, END]],
    still: [0.3, 2.45],
    back: (t, w) => {
      const step = t > 0.55 && t < 2.75 ? t * 34 : w * 3
      const shake = t > 2.05 ? Math.sin(t * 40) * 2 : 0
      return [
        { x: 206, y: G + 8, art: [fill(oval(0, 0, 50, 8), '#7cc9ef'), line('M-30 -1h20M8 3h24', '#e4f7ff', 2.4)] },
        ...walkers(t, w).filter(i => !i.gone).map(({ x }) => ({ x, y: G, art: [
          line([-8, -3, 4, 9].map((a, j) => `M${a} -9L${a + Math.sin(step + j * 1.9) * 3.5} ${1 - Math.max(0, Math.cos(step + j * 1.9)) * 3}`).join(''), '#8a5f48', 4),
          // under every thing there is a piece of somebody prickly
          fill('M-15 -7L-13 -13L-10 -9L-7 -15L-3 -10L0 -16L3 -10L7 -15L10 -9L13 -13L15 -7Z', '#8a5f48'),
        ] })).flatMap((legs, j) => {
          const { x, art, i } = walkers(t, w)[j]!
          return [legs, { x, y: G - (i === 0 ? 27 : 17), s: i === 0 ? 1.25 : 1.15, r: Math.sin(step * 0.5 + i) * 4, art }]
        }),
        { x: 292, y: G + 2, r: shake, art: BUSH(62, 32) },
        ...(t > 0.9 && t < 2 ? splash(poseAt(CARRIED, t).x + 14, G + 4, (t * 2) % 0.5, 0, 4) : []),
      ]
    },
    front: t => [
      ...shout('?', 106, 124, t, 0.28, '#fff', 34), ...shout('Туп-туп-туп!', 206, 92, t, 1, '#ffe08a', 28), ...shout('Ой…', 270, 116, t, 2.12, '#ffc3d2', 24),
    ],
  },
} satisfies Record<string, Obstacle>

/* ---------- Finale 5: the hedgehog is a fir tree ---------- */

const ON_NEEDLES: { x: number, y: number, art: Shape[], at: number, s: number }[] = [
  { x: -34, y: 10, art: APPLE, at: 0.35, s: 0.85 }, { x: 33, y: 2, art: CAP, at: 0.6, s: 0.8 }, { x: -22, y: -26, art: FALL_LEAF(1), at: 0.8, s: 1.3 }, { x: 20, y: -32, art: ACORN, at: 1, s: 0.95 },
  { x: 2, y: -44, art: FALL_LEAF(2), at: 1.2, s: 1.3 }, { x: -42, y: 34, art: [fill(`${oval(-4, 0, 5)}${oval(5, 1, 5)}${oval(1, -6, 5)}`, '#e8476f')], at: 1.4, s: 1 }, { x: 42, y: 30, art: APPLE, at: 1.6, s: 0.7 },
]
const HOG = 330
const hogRoll: Track = [[0, 560, -96], [0.9, 452, -20], [1.2, 420, 0, { hop: 12 }], [2.3, HOG], [11, HOG]]
/** From a prickly ball (0) to a fir tree (1) */
const tree = (x: number, y: number, k: number) => ({ x: x * mix(1, 0.34 + Math.max(0, y + 58) / 100, k), y: mix(y, y * 1.18 - 12, k) })
export const NEEDLES = (k: number) => `${Array.from({ length: 30 }, (_, i) => {
  const a = (i / 30) * Math.PI * 2 - Math.PI / 2
  const r = i % 2 ? 0.8 : 1.04
  const p = tree(Math.cos(a) * 50 * r, Math.sin(a) * 50 * r, k)
  return `${i ? 'L' : 'M'}${p.x} ${p.y}`
}).join('')}Z`
/** Quills over the back, in two rows */
export const QUILLS = (k: number) => [[46, 34], [30, 20]].flatMap(([far, near], row) => Array.from({ length: 16 }, (_, i) => {
  const a = ((i + row / 2) / 16) * Math.PI * 2
  const [p, q] = [far!, near!].map(d => tree(Math.cos(a) * d, Math.sin(a) * d, k))
  return `M${p!.x} ${p!.y}L${q!.x} ${q!.y}`
})).join('')
/** A yellow maple leaf from the ground: the star on top of the tree */
const STAR: Shape[] = [line('M0 6L1 17', '#b9803a', 2.6), both('M0 -17L4 -7L11 -12L10 -3L18 -2L11 4L14 11L4 8L0 12L-4 8L-14 11L-11 4L-18 -2L-10 -3L-11 -12L-4 -7Z', '#ffd24d', '#e0a02a', 1.8), line('M0 10V-9M0 3L10 -2M0 3L-10 -2', '#e0a02a', 1.4)]
const starWay: Track = [[4.6, 250, 4, { r: 70 }], [4.95, 246, -44, { r: 0 }], [5.6, HOG, -122, { hop: 34, r: 360 }], [7.1, HOG, -126, { r: 360 }]]
const hogFinale: Finale = {
  hero: [[0, WAIT], [1.3, 150], [2, 150, 0, { hop: 16 }], [3.2, 226], [4.4, 226, 0, { face: 1 }], [4.6, 226, 0, { r: -10 }], [4.8, 226, 0, { r: 8 }], [4.95, 226, 0, { hop: 18, face: 1 }], [5.6, 226, 0, { hop: 26, face: 1 }], [8.2, 216, 0, { face: 1 }], [9.2, 216, 0, { hop: 14, hops: 3, face: 1 }], [9.7, 236, 0, { face: 1 }], [11, 236, 0, { face: 1 }]],
  night: t => 0.08 * ramp(t, 6, 7.2),
  bowls: t => (t < 9.8 ? 3 : 2),
  back: (t) => {
    const p = poseAt(hogRoll, t)
    const k = ramp(t, 6, 7.1)
    const ball = t < 2.3
    const turn = ball ? (p.x - HOG) * 1.25 : 0
    const a = (turn * Math.PI) / 180
    const sad = t < 5.6
    const proud = ramp(t, 6, 6.6)
    const hide = ramp(t, 3.2, 3.5) * (1 - ramp(t, 5, 5.4))
    const sway = t > 7.4 ? Math.sin(t * 4.5) * 3 : 0
    const y = G - 48 - k * 6
    return [
      ...mice(t, false),
      ...(k ? [{ x: HOG, y, o: k, art: [fill(oval(0, -10, 104), 'glow')] }] : []),
      { x: p.x, y: y + p.y, r: turn + sway, art: [both(NEEDLES(k), '#8a5f48', '#6b4636', 3), line(QUILLS(k), '#b98a68', 2.4), ...(k ? [{ ...both(NEEDLES(k), '#4fae6e', '#2f7f50', 3), o: k }, line(QUILLS(k), '#86cf90', 2.4, k)] : [])] },
      ...(ball
        ? []
        : [{ x: HOG, y: G, r: sway * 0.4, art: [
            both(`${oval(-19, -58, 6)}${oval(19, -58, 6)}`, '#e2bd90', '#a87f58', 1.8), both(oval(0, -34, 25, 28), '#f0d3ac', '#a87f58', 1.8), fill(oval(0, -16, 15, 9), '#fae8cd'), ...(hide > 0.6 ? [] : t > 7.2 ? [shut(-41, 9)] : bright(-42, 9, 0, sad ? 3 : 3.4)), fill(oval(0, -33, 5, 4), INK), fill(oval(-1.6, -34.4, 1.4, 1), '#fff', 0.8), cheeks(-31, 17), sad ? line('M-4 -22q4 -5 8 0', INK, 2.4) : line('M-6 -25q6 8 12 0', INK, 2.6),
            fill(`${oval(-13, -2, 10, 5)}${oval(13, -2, 10, 5)}`, '#e2bd90'),
            // hides his eyes; later the paws go wide apart
            line(`M-20 -20Q-30 ${mix(-18, -30, Math.max(hide, proud))} ${mix(mix(-22, -9, hide), -36, proud)} ${mix(mix(-10, -42, hide), -32, proud)}M20 -20Q30 ${mix(-18, -30, Math.max(hide, proud))} ${mix(mix(22, 9, hide), 36, proud)} ${mix(mix(-10, -42, hide), -32, proud)}`, '#e2bd90', 9),
          ] }]),
      ...ON_NEEDLES.map((thing, i) => {
        const at = tree(thing.x, thing.y, k)
        const x = at.x * Math.cos(a) - at.y * Math.sin(a)
        const z = at.x * Math.sin(a) + at.y * Math.cos(a)
        return { x: p.x + x, y: y + p.y + z, r: turn + Math.sin(t * 3 + i) * 5, s: thing.s, o: t > thing.at ? 1 : 0, art: thing.art }
      }),
    ]
  },
  front: (t) => {
    const star = poseAt(starWay, t)
    const k = ramp(t, 6, 7.1)
    return [
      { x: 284, y: G + 14, art: [fill(oval(0, 0, 40, 9), '#7cc9ef'), { ...fill(oval(16, 1, 13, 5), k ? '#4fae6e' : '#8a5f48'), o: t > 2.4 ? 0.5 : 0 }, line('M-26 -2h16', '#e4f7ff', 2.4)] },
      { x: star.x, y: G + star.y, s: 0.9 + k * 0.25, r: star.r + (t > 5.6 ? Math.sin(t * 5) * 5 : 0), art: [...(k ? [fill(oval(0, 0, 40 * k), 'glow')] : []), ...STAR] },
      ...(k > 0.6 ? ON_NEEDLES.map((thing, i) => ({ x: HOG + tree(thing.x, thing.y, 1).x, y: G - 54 + tree(thing.x, thing.y, 1).y, o: 0.35 + 0.35 * Math.sin(t * 5 + i * 2), art: [fill(oval(0, 0, 19), 'glow')] })) : []),
      ...mice(t, true),
      ...shout('Ой-ой, кочуся-а!', 360, 84, t, 0.5, '#ffe08a', 28), ...shout('Який я смішний…', 320, 92, t, 3.1, '#cfe0ff', 26), ...shout('Хм-м…', 226, 120, t, 4.1, '#fff', 24), ...shout('Ідея!', 222, 112, t, 4.85, '#ffe08a', 30), ...shout('Ялинка!', 320, 34, t, 6.8, '#d9f5b0', 40), ...gift(t, 9.8, 2, poseAt(hogFinale.hero, t), { x: HOG, y: -12 }),
    ]
  },
}
/** Three mice hold hands and go round: half of them behind the tree, half in front */
function mice(t: number, near: boolean): Item[] {
  if (t < 7.7) return []
  const come = ramp(t, 7.7, 8.5)
  return [0, 1, 2, 3].flatMap((i) => {
    const a = t * 1.9 + (i * Math.PI) / 2
    if ((Math.sin(a) > 0) !== near) return []
    return [{ x: HOG + Math.cos(a) * mix(230, 92, come), y: G + 4 + Math.sin(a) * 13 - Math.abs(Math.sin(t * 7 + i)) * 9, s: 0.72 + Math.sin(a) * 0.1, flip: near, art: [...JUMPER, line('M-11 -20L-20 -27M11 -20L20 -27', '#b9b3c9', 4.5)] }]
  })
}

/* ---------- Lesson 6: the glade with stumps ---------- */

const CUPS = [{ x: 112, h: 92 }, { x: 166, h: 70 }, { x: 220, h: 48 }, { x: 274, h: 28 }]
const CLOSES = [0.55, 1, 1.42, 1.84]

const BOW: Track = [[0, 128], [0.5, 128], [0.95, 178], [1.35, 132], [2.05, 254], [2.4, 236], [2.95, 180]]
const CRICKET = (w: number, wink: boolean): Shape[] => [
  line('M-4 -10L-16 -2L-12 2M12 -12L26 -34L22 2', '#5f9a3f', 4), fill('M-12 -8Q-14 -34 2 -38Q18 -30 16 -8Q4 0 -12 -8Z', '#8bc65a'), fill('M4 -34Q22 -26 18 -4Q8 -8 4 -34Z', '#6fae48'),
  line(`M-8 -60Q-14 -82 ${-30 + Math.sin(w * 2) * 3} -80M0 -62Q0 -86 ${-10 + Math.sin(w * 2 + 1) * 3} -92`, '#5f9a3f', 2.4), fill(oval(-4, -50, 15, 14), '#8bc65a'), ...(wink ? [line('M-16 -51q4 -4 8 0M-5 -51q4 -4 8 0', INK, 2.2)] : bright(-52, 5.8, -7, 2.7)), cheeks(-45, 10, -6), smile(-44, -7),
  line('M-11 -28q8 4 15 2M-12 -21q8 4 16 2M-12 -14q8 4 16 2', '#6fae48', 1.8), line('M9 -28Q15 -20 14 -10', '#a8d97c', 2),
  // a bow tie: he plays in the evenings
  fill('M-4 -35L-13 -40V-30ZM-4 -35L5 -40V-30Z', '#ef5d5d'),
]
const VIOLIN: Shape[] = [both('M-20 -2Q-24 -12 -12 -11Q-4 -8 4 -11Q15 -12 13 0Q14 11 3 10Q-4 7 -12 10Q-24 10 -20 -2Z', '#c9743f', DARK, 2), line('M10 -1H34M30 -5v8', DARK, 3.5), line('M-14 -1H30', '#ffe9c4', 1.2)]

const DISC = { x: 200, y: -36, rx: 100, ry: 17 }
const discHero = (t: number): Pose => {
  const base = poseAt([[0, WAIT], [0.45, 128, -28, { hop: 24 }], [0.5, 130, -28], [1.2, 152, -24], [1.35, 148, -26, { face: -1 }], [1.45, 146, -28, { face: -1 }]], Math.min(t, 1.45))
  if (t < 1.45) return { ...base, moving: t < 1.25 }
  if (t < 2.2) {
    // rides along the far side of the record, sitting backwards
    const k = ramp(t, 1.45, 2.2)
    return { ...base, x: mix(146, 272, k), y: -28 - Math.sin(k * Math.PI) * 18, face: -1, moving: false }
  }
  return poseAt([[2.2, 272, -28], [2.55, 330, 0, { hop: 20 }], [2.95, END]], t)
}
/** Forward while he is carried, backward while he runs against it */
const discTurn = (t: number) => -Math.min(t, 1.35) * 150 + Math.max(0, t - 1.4) * 120

const PIVOT = { x: 204, y: -168 }
const swingHero = (t: number): Pose => {
  if (t < 0.85) return poseAt([[0, WAIT], [0.4, 98], [0.85, 98, 0, { face: 1 }]], t)
  if (t < 2.05) {
    const k = ramp(t, 0.85, 2.05)
    const a = mix(-1, 1, k) * 0.62
    const long = 181 + Math.sin(k * Math.PI) * 8
    return { x: PIVOT.x + Math.sin(a) * long, y: Math.min(14, PIVOT.y + Math.cos(a) * long + 21), r: -a * 22 * Math.sin(k * Math.PI), s: 1, o: 1, face: 1, moving: false }
  }
  return poseAt([[2.05, 309.2, 0], [2.45, 318, 0, { face: 1 }], [2.95, END]], t)
}

const RAY = { from: [-240, -430], to: [300, 14] }
const rayHero: Track = [[0, WAIT], [0.35, 112, -44, { hop: 14 }], [0.68, 152, -96, { hop: 14 }], [0.9, 162, -98], [1.95, 296, -2, { r: 26 }], [2.15, 312, 0], [2.95, END]]
const LINED = [128, 190, 252]
/** Hopscotch: five squares, a hop each */
const SQUARES = [104, 152, 200, 248, 296]
const LANDS = [0.5, 0.85, 1.2, 1.55, 1.9]
const hopscotch: Track = [[0, WAIT], [0.2, 62], ...SQUARES.map((x, i): [number, number, number, { hop: number }] => [LANDS[i]!, x, 8, { hop: 30 }]), [2.1, 302, 4], [2.3, 304, 2, { r: 10 }], [2.65, 304, 2, { r: 10 }], [2.95, END]]

/** The bridge is a little humped: the height of its deck at x */
const deck = (x: number) => -13 * Math.max(0, 1 - ((x - 202) / 100) ** 2)
const bridgeHero = (t: number): Pose => {
  const p = poseAt([[0, WAIT], [0.4, 100], [0.95, 170], [1.45, 236, 0, { hop: 36 }], [2, 302], [2.95, END]], t)
  return { ...p, y: p.y + deck(p.x) }
}

const STUMPS_OBSTACLES = {
  /** An old stone bridge; a flower grows between its stones, and he jumps so as not to crush it */
  stoneBridge: {
    seconds: 2.95,
    hole: [112, 292],
    hero: bridgeHero,
    still: [0.95, 1.45],
    back: (t, w) => {
      const nod = t > 1.45 ? Math.sin(t * 9) * 14 * (1 - ramp(t, 2.2, 2.95)) : Math.sin(w * 1.3) * 5
      const stones = Array.from({ length: 12 }, (_, i) => 110 + i * 16.7)
      return [
        // the low wall on the far side
        { y: G, art: [both('M104 0V-16Q202 -42 300 -16V0Q202 -26 104 0Z', '#a796ad', '#74647f', 2.5), line([130, 160, 190, 220, 250, 276].map(x => `M${x} ${deck(x)}V${deck(x) - 15}`).join(''), '#8d7c96', 2)] },
        // the arch, and the sky of the gully under it
        { y: G, art: [both('M98 2Q202 -28 306 2V60H284Q270 8 202 8Q134 8 120 60H98Z', '#c4b3c2', '#74647f', 3), line('M118 14q10 6 4 20M286 14q-10 6 -4 20M140 -2l7 13M170 -8l4 14M202 -11V7M234 -8l-4 14M264 -2l-7 13', '#9a889f', 2.5), fill(`${oval(128, 2, 10, 3)}${oval(270, 0, 12, 3)}${oval(106, 20, 6, 4)}`, '#8fa358')] },
        // the cobbles he runs on
        ...stones.map((x, i) => ({ x, y: G + deck(x) + 2, r: (202 - x) * -0.14, art: [both(box(-8, -2, 16, 7, 3), i % 2 ? '#d8cad5' : '#cbbac9', '#74647f', 1.8)] })),
        // the flower
        { x: 203, y: G - 12, r: nod, art: [line('M0 0Q-2 -9 0 -17M0 -5q6 -5 9 -3M0 -4q-6 -5 -9 -3', LEAF, 2.5), fill([0, 1, 2, 3, 4].map(i => oval(Math.cos(i * 1.2566 - 1.57) * 5.5, -21 + Math.sin(i * 1.2566 - 1.57) * 5.5, 4, 4)).join(''), '#fff'), fill(oval(0, -21, 3.6), '#ffc53d')] },
      ]
    },
    front: t => [...shout('Рости велика!', 214, 92, t, 1.05, '#ffe9c4', 26)],
  },
  /** The tulips of the morning go to bed, and let him down one by one */
  sleepyTulips: {
    seconds: 2.9,
    hero: [[0, WAIT], [0.42, 112, -104, { hop: 26 }], [0.8, 112, -78], [1, 166, -80, { hop: 12 }], [1.25, 166, -56], [1.43, 220, -58, { hop: 10 }], [1.67, 220, -34], [1.85, 274, -38, { hop: 10 }], [2.1, 274, -16], [2.35, 316, 0, { hop: 10 }], [2.5, 316, 0, { face: -1 }], [2.65, 318, 0, { face: 1 }], [2.9, END]],
    still: [0.2, 2.35],
    back: (t, w) => CUPS.map(({ x, h }, i) => {
      const shutting = ramp(t, CLOSES[i]!, CLOSES[i]! + 0.45)
      const yawning = !t && Math.sin(w * 0.9 + i * 1.6) > 0.55 ? 0.5 : 0
      return { x, y: G, r: Math.sin(w * 0.8 + i) * 1.5, art: tulip(h + 12 - ramp(t, CLOSES[i]! - 0.1, CLOSES[i]! + 0.28) * 24, 1 - shutting, BUD_COLOURS[3 - i]!, yawning || (shutting > 0 && shutting < 1 ? 0.5 : 0)) }
    }),
    front: (t, w) => [...(t > 2.3 ? snores(112, G - 92, w + t) : []), ...CLOSES.flatMap((at, i) => (t > at && t < at + 0.9 ? [note(CUPS[i]!.x + 14, G - CUPS[i]!.h - 20, (t - at) / 0.9, ['#ff9fbd', '#ffc56b', '#b9a0f5', '#fff'][i]!)] : [])), ...shout('На добраніч!', 290, 118, t, 2.08, '#e2d6ff', 24)],
  },
  /** A ride on the bow of the cricket; the longest note is the farthest */
  cricket: {
    seconds: 2.95,
    hole: [106, 262],
    hero: (t) => {
      if (t < 0.5) return poseAt([[0, WAIT], [0.2, 74], [0.5, 128, -46, { hop: 26 }]], t)
      if (t < 2.05) return { x: poseAt(BOW, t).x, y: -46, face: 1, moving: false }
      return poseAt([[2.05, 254, -46], [2.5, 340, 0, { hop: 56 }], [2.95, END]], t)
    },
    still: [0.2, 2.5],
    back: (t, w) => [
      { x: 298, y: G, art: STUMP(26, 27) },
      { x: 306, y: G - 28, art: CRICKET(w + t, t > 1.1 && t < 1.8) },
      { x: 288, y: G - 58, r: -8, art: VIOLIN },
    ],
    front: (t, w) => {
      const x = t ? poseAt(BOW, t).x : 128 + Math.sin(w * 1.2) * 9
      const k = (w * 0.3 + t * 0.6) % 1
      const off = t > 0.5 && t < 0.95
      return [
        { x, y: G - 46, art: [line('M-26 2L176 -14', '#8a5a3a', 4), line('M-24 5L172 -8', '#fff6e0', 2.4), line('M-26 2v5M176 -14v6', '#8a5a3a', 4)] },
        { x: 286 + (x - 190) * 0.12, y: G - 58, art: [line('M16 2Q6 10 0 2', '#5f9a3f', 4.5)] },
        note(270, G - 84, k, off ? '#ef5d5d' : '#fff3c9'), note(250, G - 74, (k + 0.5) % 1, off ? '#ef5d5d' : '#ffd0a8'),
        ...shout('Пі-і-у!', 210, 96, t, 0.55, '#ffc3d2', 26), ...shout('Ля-а-а-а!', 206, 74, t, 1.4, '#fff3c9', 34),
      ]
    },
  },
  /** An old stump is a record; whoever runs backwards plays it backwards */
  record: {
    seconds: 2.95,
    hero: discHero,
    still: [1.3, 2.55],
    back: (t, w) => {
      const a0 = ((discTurn(t) + w * 24) * Math.PI) / 180
      return [
        { x: 244, y: G - 72, s: 1.1, r: -12 + Math.sin(w * 5 + t * 14) * 2, art: WOODPECKER },
        { x: DISC.x, y: G, art: [
          both(`M-114 5Q-101 -6 -100 ${DISC.y}H100Q101 -6 114 5Z`, BARK, DARK, 3), line('M-70 -14v10M-30 -10v8M22 -12v10M66 -15v11', DARK, 2.5),
          both(oval(0, DISC.y, DISC.rx, DISC.ry), '#f0d09a', DARK, 3), line([0.82, 0.62, 0.42].map(k => oval(0, DISC.y, DISC.rx * k, DISC.ry * k)).join(''), '#c99a63', 2), fill(oval(0, DISC.y, 20, 4.5), '#ef7b5d'), fill(oval(0, DISC.y, 3, 1.4), INK),
          // knots and cracks show how it turns
          line([0, 1, 2].map((i) => {
            const a = a0 + (i * Math.PI * 2) / 3
            return `M${Math.cos(a) * 46} ${DISC.y + Math.sin(a) * 8}L${Math.cos(a) * 88} ${DISC.y + Math.sin(a) * 15}`
          }).join(''), '#b07f4c', 3),
        ] },
      ]
    },
    front: (t, w) => {
      const back = t > 0.45 && t < 1.35
      const k = back ? 1 - ((t * 1.2) % 1) : (w * 0.3 + t * 0.8) % 1
      return [note(226, G - 60, k, '#fff3c9'), note(170, G - 64, (k + 0.45) % 1, '#ffd0a8'), ...shout('Ой-ой!', 190, 78, t, 0.6, '#e2d6ff', 28), ...shout('Вальс!', 210, 70, t, 1.5, '#fff3c9', 32)]
    },
  },
  /** The spider winds up his web for the night; one thread is still good for a lift */
  spiderLift: {
    seconds: 2.95,
    hole: [116, 294],
    hero: swingHero,
    look: [[0, WAIT], [0.6, 100], [0.9, 110], [2.05, 300], [2.95, END]],
    still: [0.8, 2.3],
    back: (t, w) => [
      water(116, 294, t * 1.4 + w, SUNSET), lily(262, w, SUNSET),
      { x: PIVOT.x, y: G + PIVOT.y, art: [line('M-170 -34Q-40 0 112 -8M-30 -8L-44 -30M60 -6L80 -26', '#8f5f55', 9), fill(`${oval(-120, -34, 34, 18)}${oval(106, -14, 30, 17)}${oval(-52, -32, 18, 11)}`, '#7d9a5a')] },
    ],
    front: (t, w) => {
      const p = swingHero(t)
      const tied = t > 0.55 && t < 2.2
      const wind = ramp(t, 2.2, 2.7)
      const spool = t ? t * 260 : w * 90
      const end = tied ? { x: p.x - 2, y: p.y - 22 } : t < 0.55 ? { x: mix(176, 96, ramp(t, 0, 0.5)), y: mix(-96, -22, ramp(t, 0, 0.5)) } : { x: mix(307, PIVOT.x + 6, wind), y: mix(-22, PIVOT.y + 14, wind) }
      return [
        { y: G, art: [line(`M${PIVOT.x} ${PIVOT.y + 8}Q${mix(PIVOT.x, end.x, 0.5) + (tied && t > 0.85 ? 0 : Math.sin(w) * 8)} ${mix(PIVOT.y, end.y, 0.5)} ${end.x} ${end.y}`, '#fff', 2.2), ...(tied ? [line(oval(p.x - 2, p.y - 17, 12, 9), '#fff', 2.4)] : [])] },
        { x: PIVOT.x + 33, y: G + PIVOT.y + 14, r: spool, s: 0.75 + wind * 0.2, art: [both(oval(0, 0, 12), '#fff', '#cfc6e6', 2), line('M-9 -4Q0 2 9 -4M-9 3Q0 9 9 3M-4 -10Q2 0 -4 10', '#cfc6e6', 1.8)] },
        { x: PIVOT.x - 4, y: G + PIVOT.y + 16, s: 1.2, art: OLD_SPIDER({ look: [Math.max(-1, Math.min(1, (p.x - PIVOT.x) / 60)), 0.9], wiggle: w * 1.4 + t * 6, sleepy: t > 2.1 || (!t && Math.sin(w) > 0.7) }) },
        // time for bed
        { x: PIVOT.x - 39, y: G + PIVOT.y + 24 + Math.sin(w * 2) * 1.5, r: Math.sin(w * 2) * 10, art: [line('M3 -10L6 -18', '#e0a93d', 1.8), both(oval(0, 0, 9), '#fff6d9', '#e0a93d', 2.6), line('M0 0V-5M0 0L4 2', INK, 1.6)] },
        ...splash(204, G + 14, t, 1.38, 8, '#cfc6f2'),
        ...shout('Рип-рип…', 282, 84, t, 0.7, '#e2d6ff', 24), ...shout('Лечу-у-у!', 214, 108, t, 1.15, '#ffe9c4', 32),
      ]
    },
  },
  /** The last sunbeam of the day is a slide, and it goes out right behind him */
  lastRay: {
    seconds: 2.95,
    hero: rayHero,
    still: [0.7, 2.15],
    back: (t, w) => {
      const o = 1 - ramp(t, 1.95, 2.45)
      const [x1, y1] = RAY.from as [number, number]
      const [x2, y2] = RAY.to as [number, number]
      return [
        { x: 42, y: G, art: [both('M44 5Q56 -34 76 -42Q84 -90 112 -96Q146 -98 154 -46Q164 -6 184 5Z', '#8fa358', '#728645', 3), line('M66 -20q8 -4 12 0M118 -60q8 -4 14 0M140 -22q8 -4 12 0', '#728645', 3), fill(oval(112, -92, 24, 7), '#a9bb6a')] },
        { y: G, o: o * (0.82 + Math.sin(w * 1.4) * 0.08), art: [fill(`M${x1 - 16} ${y1}L${x1 + 46} ${y1 - 16}L${x2 + 38} ${y2 - 2}Q${x2 + 6} ${y2 + 12} ${x2 - 34} ${y2}Z`, '#ffe08a'), fill(`M${x1 + 4} ${y1}L${x1 + 22} ${y1 - 8}L${x2 + 16} ${y2 - 2}H${x2 - 12}Z`, '#fff6cf', 0.8)] },
        { x: 302, y: G + 2, o, art: [fill(oval(0, 0, 46), 'glow'), fill(oval(0, 0, 36, 6), '#fff0b5')] },
        ...Array.from({ length: 12 }, (_, i) => {
          const k = ((i * 0.37 + w * 0.05) % 1 + 1) % 1
          return { x: mix(x1, x2, k) + Math.sin(w + i * 2) * 10, y: G + mix(y1, y2, k) + Math.cos(w * 0.8 + i) * 8, o: o * (0.5 + 0.5 * Math.sin(w * 2 + i)), art: [fill(oval(0, 0, 2 + (i % 2)), '#fff')] }
        }),
      ]
    },
    front: (t) => {
      const p = poseAt(rayHero, t)
      const gold = ramp(t, 0.8, 1.1) * (1 - ramp(t, 2.35, 2.85))
      return [
        ...(gold ? [{ x: p.x, y: G + p.y - 18, o: gold, art: [fill(oval(4, -4, 40), 'glow')] }, ...Array.from({ length: 6 }, (_, i) => ({ x: p.x + 14 + Math.cos(i + t * 3) * 14, y: G + p.y - 50 + Math.sin(i * 2 + t * 4) * 9, o: gold, art: [fill(oval(0, 0, 2.2), i % 2 ? '#fff6cf' : GOLD)] }))] : []),
        ...shout('Дзень-дзелень…', 220, 70, t, 1.1, '#fff6cf', 28),
      ]
    },
  },
  /** The bunnies count themselves before they go home. Is nobody missing? */
  allHere: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.85, 78], [1.9, 296], [2.1, 316], [2.35, 316, 0, { face: -1 }], [2.6, 317, 0, { face: -1 }], [2.65, 318, 0, { face: 1 }], [2.95, END]],
    back: (t, w) => LINED.map((x, i) => {
      const jump = pulse(t, 0.02 + i * 0.22, 0.26 + i * 0.22) * 12
      const go = ramp(t, 2.05, 2.95)
      return { x: x - go * 60, y: G - 4 - jump - (t ? 0 : Math.abs(Math.sin(w * 1.6 + i)) * 3) - (go && go < 1 ? Math.abs(Math.sin(t * 12 + i)) * 10 : 0), s: 1.2, o: 1 - ramp(t, 2.55, 2.95), art: BUNNY }
    }),
    front: (t, w) => {
      const up = ramp(t, 0.7, 0.9) * (1 - ramp(t, 1.95, 2.1))
      const bye = t > 2.05 ? Math.sin(t * 26) * 5 : 0
      const go = ramp(t, 2.05, 2.95)
      const fade = 1 - ramp(t, 2.55, 2.95)
      return [
        ...LINED.slice(1).map((x, i) => ({ x: (x + LINED[i]!) / 2 - go * 60, y: G - 24, o: fade, art: bye ? [line(`M-18 -2L-24 ${-20 + bye}`, '#e7dff0', 7)] : [line(`M-18 2Q0 ${mix(2, -70, up)} 18 2`, '#d9cfe6', 8.5), line(`M-18 2Q0 ${mix(2, -70, up)} 18 2`, '#efe9f6', 6)] })),
        // the high grass by the road
        { x: 344, y: G + 8, r: t > 2.15 && t < 2.7 ? Math.sin(t * 40) * 3 : Math.sin(w) * 1.5, art: [line('M-18 0Q-22 -26 -28 -38M-10 0Q-10 -32 -14 -48M0 0V-44M9 0Q10 -30 16 -46M17 0Q22 -22 28 -34', '#7d9a4e', 5)] },
        ...shout('Один!', 128, 104, t, 0.02, '#fff', 24), ...shout('Два!', 190, 98, t, 0.24, '#fff', 24), ...shout('Три!', 252, 92, t, 0.46, '#fff', 24), ...shout('Усі!', 190, 66, t, 0.95, '#ffe08a', 34),
        ...shout('а я?..', 338, 142, t, 2.1, '#cfe0ff', 18),
      ]
    },
  },
  /** The hint: the hopscotch of the bunnies ends at a pile of leaves, where a blue shell peeps out */
  hopscotch: {
    seconds: 2.95,
    hero: hopscotch,
    still: [0.5, 2.65],
    back: t => [
      ...SQUARES.map((x, i) => {
        const on = pulse(t, LANDS[i]! - 0.03, LANDS[i]! + 0.4)
        return { x, y: G + 15, s: 1 + on * 0.06, art: [
          both('M-17 -11H23L17 11H-23Z', ['#ff9fbd', '#ffc56b', '#8fd1f2', '#b9a0f5', '#8fd16a'][i]!, '#fff', 2.5),
          ...(on ? [fill('M-17 -11H23L17 11H-23Z', '#fff', on * 0.6)] : []),
        ] }
      }),
      ...SQUARES.map((x, i) => ({ x, y: G + 21.5, o: t > LANDS[i]! ? 0 : 1, art: [{ text: String(i + 1), size: 19, f: '#fff', stroke: INK, w: 4 }] })),
      // the chalk they have forgotten
      { x: 66, y: G + 17, r: -18, art: [both(box(-8, -2.5, 16, 5, 2), '#fff', '#cfc6e6', 1.5)] },
    ],
    front: t => [
      ...SQUARES.flatMap((x, i) => shout(String(i + 1), x, 132 - i * 4, t, LANDS[i]!, ['#ffc3d2', '#ffe08a', '#bfe8ff', '#e2d6ff', '#d9f5b0'][i]!, 34)),
      ...shout('А там хто?', 310, 72, t, 2.14, '#ffe9c4', 26),
    ],
  },
} satisfies Record<string, Obstacle>

/* ---------- Finale 6: found ---------- */

const SNAIL = 304
const PEEP: Shape[] = [fill(oval(0, 0, 13.5), '#5dbbea'), line('M0 0q2.5 -3 4.5 0.5q1 5.5 -4.5 6q-7.5 -0.5 -7.5 -7.5q1 -8.5 9 -8.5q9.5 1 9.5 10.5', '#fff', 2.3)]
const snailWay: Track = [[0, SNAIL, 0, { face: -1 }], [5.8, SNAIL, 0, { face: -1 }], [6.4, SNAIL, 0, { hop: 8, hops: 2, face: -1 }], [11, SNAIL, 0, { face: -1 }]]
const REST = Array.from({ length: 22 }, (_, i) => {
  const dx = ((i * 37) % 88) - 44
  return { dx, h: ((i * 23) % 44) * (1 - Math.abs(dx) / 62), i }
})
const foundFinale: Finale = {
  hero: [[0, WAIT], [1.2, 196], [1.6, 236, 0, { r: 8 }], [2.2, 238, 0, { r: 8 }], [2.5, 200, 0, { hop: 20, face: 1 }], [3.4, 200, 0, { face: 1 }], [4.2, 226], [5.4, 226, 0, { face: 1 }], [5.9, 226, 0, { hop: 42, face: 1 }], [6.5, 226, 0, { hop: 30, face: 1 }], [8.7, 214, 0, { face: 1 }], [11, 214, 0, { face: 1 }]],
  bowls: t => (t < 9.2 ? 2 : 1),
  friend: { who: 'snail', onFoot: true, track: t => ({ ...poseAt(snailWay, t), o: t > 2.25 ? 1 : 0 }) },
  night: t => 0.34 * ramp(t, 7.6, 10.4),
  back: (t) => {
    const boom = Math.max(0, t - 2.3)
    const breath = t < 2.3 ? Math.sin(t * 4) * 2.5 : 0
    const come = ramp(t, 6.7, 7.4)
    return [
      // the shell peeps out of the pile until the sneeze
      ...(t < 2.3 ? [{ x: SNAIL + 3, y: G - 51 - breath, art: PEEP }] : []),
      ...REST.map(({ dx, h, i }) => ({
        x: SNAIL + dx * (1 + breath * 0.02) + (t > 1.8 && !boom ? Math.sin(t * 50 + i) * 2.5 : 0) + boom * dx * 4.2, y: boom > 0.85 && i % 3 === 0 ? G + 16 + (i % 4) * 5 : G - 6 - h - breath * (h / 20) - boom * (200 - Math.abs(dx) * 2) + boom * boom * 215, r: i * 47 + Math.min(boom, 0.85) * 380, o: boom > 0.85 && i % 3 ? 0 : 1, s: 1.5, art: FALL_LEAF(i),
      })),
      // the bunnies come back, out of breath
      ...[0, 1, 2].map(i => ({ x: mix(520 + i * 34, [352, 396, 440][i]!, come) + ramp(t, 8.9, 9.6) * 130, y: G - (come < 1 ? Math.abs(Math.sin(t * 10 + i)) * 16 : t > 8.9 ? Math.abs(Math.sin(t * 9 + i)) * 10 : 0), s: 1.1, flip: t < 8.9, o: come ? 1 - ramp(t, 9.3, 9.6) : 0, art: BUNNY })),
    ]
  },
  front: (t) => {
    const p = poseAt(snailWay, t)
    const face = p.face
    const eye = (dx: number) => p.x + dx * face
    const lids = t > 2.25 && t < 5.7
    const one = t > 3.6
    const wreath = ramp(t, 7.6, 8)
    return [
      // he shuts his eyes when he hides; then opens one of them
      ...(lids ? [{ y: G + p.y, art: [fill(`${oval(eye(22), -24, 5.2)}${one ? '' : oval(eye(13.5), -24, 5.2)}`, '#ffd77d'), line(`M${eye(22) - 4} -23.500q4 3 8 0${one ? '' : `M${eye(13.5) - 4} -23.500q4 3 8 0`}`, INK, 1.9)] }] : []),
      ...(wreath ? [{ x: p.x - 4 * face, y: G + p.y - 24 - (1 - wreath) * 40, o: wreath, art: Array.from({ length: 7 }, (_, i) => (i / 6) * Math.PI + Math.PI).flatMap((a, i) => [fill(oval(Math.cos(a) * 15 + 5, Math.sin(a) * 4 + 12 - Math.sin(-a) * 3, 4.5, 3), GREEN), fill(oval(Math.cos(a) * 15, Math.sin(a) * 4 + 11, 4), [GOLD, '#ff9fbd', '#fff'][i % 3]!)]) }] : []),
      ...(t > 8 && t < 8.9 ? [{ x: 332, y: G - 78, s: 0.8 + pulse(t, 8, 8.9) * 0.4, o: pulse(t, 8, 8.9), art: [fill('M0 12Q-22 -4 -12 -13Q-4 -18 0 -8Q4 -18 12 -13Q22 -4 0 12Z', '#ff8fb1')] }] : []),
      ...(t > 4.3 && t < 5.5 ? [{ x: 246, y: G - 64, o: pulse(t, 4.3, 5.5), art: [drop(0, 0, 3.4, '#a9c9f2')] }] : []),
      ...(t < 1.9 ? shout('Хр-р… хр-р…', SNAIL, 124, t, 0.9, '#e2d6ff', 22) : []), ...shout('А-а-а…', SNAIL, 112, t, 1.65, '#bfe0ff', 26), ...shout('АПЧХИ!', 290, 72, t, 2.3, '#ffe08a', 42), ...shout('Я виграв?', 320, 122, t, 3.7, '#fff', 26), ...shout('Ти виграв!', 226, 92, t, 5.6, '#ffe08a', 38), ...shout('Ось де ти!', 370, 104, t, 7, '#fff', 30), ...shout('Пробач…', 384, 108, t, 8, '#ffc3d2', 26), ...shout('Ходімо разом!', 300, 96, t, 10.1, '#ffe9c4', 28), ...gift(t, 9.2, 1, poseAt(foundFinale.hero, t), { x: 264, y: 4 }),
    ]
  },
}

/* ---------- Places ---------- */

const MAPLES = [round('#f0b45c', '#ffd58a', '#9c6f52'), round('#e8915a', '#f8b684', '#9c6f52'), round('#d9c25e', '#f0de8d', '#9c6f52')]
const HEAP: Shape[] = [fill('M-26 3Q-18 -14 0 -14Q18 -14 26 3Z', '#e59a52'), ...[[-13, -3, 0], [2, -9, 2], [14, -2, 3]].map(([x, y, i]) => fill(oval(x!, y!, 7, 3.4), FALLEN[i!]!))]
const LITTER: Shape[] = [fill(oval(-12, 0, 7, 3), FALLEN[0]!), fill(oval(6, -3, 6, 3), FALLEN[2]!), fill(oval(18, 2, 6, 2.6), FALLEN[3]!)]
const SMALL_STUMP: Shape[] = [fill(oval(-40, 6, 52, 5), '#5c5a7c', 0.35), both('M-20 4Q-15 -4 -15 -18H15Q15 -4 20 4Z', '#a06a52', '#7d4f45', 2), both(oval(0, -18, 15, 4.5), '#f3c995', '#7d4f45', 2), line(oval(0, -18, 7, 2), '#c99368', 1.5)]
const HIGH_GRASS: Shape[] = [fill(oval(-30, 5, 38, 4), '#5c5a7c', 0.35), line('M-12 3Q-14 -20 -20 -30M-4 3Q-5 -26 -8 -38M4 3Q5 -24 10 -34M12 3Q15 -14 22 -22', '#7d9a4e', 3.4)]

const ROOMS = {
  /** Warm light from the side, the wind has shaken down half of the leaves */
  gully: {
    wall: '#ffe7b8', sky: ['#8ccdf0', '#ffe9bd', '#ffd79a'], stripe: '', floor: '#b5bd62', board: '#d9d684', pit: '#7a5a48', near: gullyNear, hollow: hollow({ earth: '#a67f57', pebble: '#e2cda8', grass: '#b5bd62', back: '#684a3d', bush: '#a8743f' }),
    far: (c, w) => [
      { x: 70, y: 70 + Math.min(c, 2600) * 0.01, art: [fill(oval(0, 0, 170), 'glow'), fill(oval(0, 0, 30), '#ffcf55')] },
      ridge(c * 0.05, 164, '#f2d79a', 320, 74), ridge(c * 0.09, 182, '#e6c47f', 240, 50),
      ...along(c * 0.12, 84, 0.76, [round('#f0cd88', '#f9e2ab', '#c9a27c'), pine('#b5c488', '#cbd69f', '#c9a27c'), round('#eab882', '#f6d1a5', '#c9a27c')]),
      ...along(c * 0.3 + 60, 176, 1.02, [MAPLES[0]!, MAPLES[1]!, pine('#8aa35e', '#a5bb78', '#9c6f52'), MAPLES[2]!]),
      // leaves go down all the time, one by one
      ...Array.from({ length: 12 }, (_, i) => {
        const k = ((w * (0.035 + (i % 3) * 0.008) + i * 0.137) % 1 + 1) % 1
        return { x: ((i * 127 - c * 0.5 + k * 90) % 1340 + 1340) % 1340 + FROM, y: -60 + k * 262, r: Math.sin(w * 1.2 + i) * 60, s: 0.75, art: FALL_LEAF(i) }
      }),
    ],
    decor: i => [{ x: 8, y: G + 5, art: i % 2 ? TUFT : HEAP }, { x: 76 + (i % 3) * 56, y: G + 34, art: LITTER }, { x: 250 - (i % 2) * 44, y: G + 22, flip: true, art: LITTER }, { x: 296, y: G + 38, s: 0.8, art: i % 2 ? HEAP : ACORN }],
  },
  /** Orange sky, long blue shadows, everybody goes home */
  stumps: {
    wall: '#ffc79a', sky: ['#7f78c4', '#f58f7c', '#ffd08a'], stripe: '', floor: '#97a45f', board: '#cfc07c', pit: '#443b66', near: stumpsNear, hollow: hollow({ earth: '#75564e', pebble: '#b8a6b4', grass: '#97a45f', back: '#382f58', bush: '#54487a' }),
    far: (c, w) => [
      { x: 300, y: 128 + Math.min(c, 2600) * 0.018, art: [fill(oval(0, 0, 190), 'glow'), fill(oval(0, 0, 44), '#ffe08a')] },
      ...[0, 1, 2, 3].map(i => ({ x: ((i * 330 + w * 2.5 - c * 0.05) % 1320 + 1320) % 1320 + FROM, y: 34 + (i % 2) * 36, o: 0.7, art: [fill(`${box(-60, 0, 130, 9, 4.5)}`, '#ffb59a'), fill(box(-30, -8, 80, 9, 4.5), '#ffcbaa')] })),
      ridge(c * 0.05, 170, '#d98d86', 320, 70),
      ...along(c * 0.12, 74, 0.8, [pine('#b5747f', '#c4868b', '#8f5f72'), round('#bf7d80', '#cd9090', '#8f5f72'), pine('#ab6c7c', '#ba7c87', '#8f5f72')]),
      ...[0, 1].map(i => bird(((i * 40 + w * 10 - c * 0.1) % 1300 + 1300) % 1300 + FROM, 84 + i * 12, Math.sin(w * 5 + i), '#6d5486')),
      ...along(c * 0.3 + 60, 196, 1, [pine('#75577a', '#87678a', '#5d4468'), round('#7f5d7a', '#926f8b', '#5d4468')]),
    ],
    decor: i => [{ x: i % 2 ? 6 : 2, y: G + 6, s: 0.9, art: i % 2 ? HIGH_GRASS : SMALL_STUMP }, { x: 92 + (i % 3) * 56, y: G + 36, art: i === 7 ? TUFT : i % 2 ? SMALL_STUMP : HIGH_GRASS }, { x: 268 - (i % 2) * 40, y: G + 38, s: 0.9, art: TUFT }],
  },
} satisfies Record<string, Room>

/* ---------- The lessons ---------- */

const f = FOREST_OBSTACLES as Record<keyof typeof FOREST_OBSTACLES, Obstacle>
const a: Record<keyof typeof GULLY_OBSTACLES, Obstacle> = GULLY_OBSTACLES
const b: Record<keyof typeof STUMPS_OBSTACLES, Obstacle> = STUMPS_OBSTACLES
export const FOREST_DUSK = {
  gully: { room: ROOMS.gully, bowls: 3, finale: hogFinale, obstacles: [a.leafPile, f.bees, a.apple, a.burrs, a.echo, a.metro, f.zip, a.walkingThings] },
  stumps: { room: ROOMS.stumps, bowls: 2, finale: foundFinale, obstacles: [b.stoneBridge, b.sleepyTulips, b.cricket, b.record, b.spiderLift, b.lastRay, b.allHere, b.hopscotch] },
} satisfies Record<string, Run>
