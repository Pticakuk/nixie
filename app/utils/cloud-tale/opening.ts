import type { Tale } from '../run'
import type { Item, Shape, Track } from '../stage'
import { GOOSE, SHEEP, SPARROW, STORK, cumulus } from '../cloud-kit'
import { perch } from '../desert-kit'
import { snores } from '../desert-tale/friends'
import { during, thought, word } from '../forest-glade'
import { mix, pulse } from '../forest-kit/draw'
import { snail } from '../forest-night'
import { FOLLOW, SLOT, WAIT, shout } from '../run'
import { STAGE, both, fill, line, oval, poseAt, ramp } from '../stage'
import { BENCH, NEEDLES, NEST, ROOF, SHEEP_AT, bush, square, trail } from './city'
import { corners } from './near'
import { PETELKA } from './friends'
import { HUG, IN_BASKET, STRIP, WIND, basket, big } from './wind'
import type { Spot } from './yarn'
import { YARN, ahead, curve, hic, hopping, radius, resting, strand, tip } from './yarn'

/**
 * How the tale of the clouds begins (docs/worlds/clouds-tale.md): everybody dozes, and Grandmother Петелька falls asleep over her knitting.
 * A little barefoot Wind creeps up, hides and looks out, and takes the ball of yarn from her basket. Only the child sees it: his own hiccup
 * wakes them all, but behind their backs he slips away. Nobody knows who it was, and the thread that runs after him is the riddle.
 */
const G = STAGE.ground
const END = 34.5
const NODS = 2.5
const PEEKS = 4
const DUCKS = 5.1
const RISES = 6.2
const SNORES = 6.9
const GRABS = 8.3
const STEALS = 9.5
const HIDES = 10.8
const GOES = 11.2
const LURKS = 12.3
const HIC = 13.3
const FLEES = 14.7
const GONE = 15.8
const WONDER = 15.9
const FAR = 17.5
const COME = 18.3
const TASK = 20.8
const WINDS = 26.8
const THROWS = 28.7
const LANDS = 29.6
const RUNS_OFF = 31
const HICS = [HIC, FAR]
const PINK = '#ffd3d8'
const BLUE = '#bfe3ff'
const GOLD = '#ffe08a'
/** The biggest ball in the basket: as big as the one the friends bring back */
const FULL = 8

/** Behind the basket, behind the sheep, behind the low cloud, and away. The thread lies on the ground and touches nobody */
const WAY: Spot[] = [NEEDLES, { x: 252, y: G + 17 }, { x: 296, y: G + 24 }, { x: 326, y: G + 4 }, { x: 354, y: G - 14 }, { x: 396, y: G - 4 }, { x: 430, y: G + 4 }, { x: 500, y: G - 34 }, { x: 640, y: G - 92 }]
const PATH = curve(WAY)
/** The number of the point of PATH where a point of WAY lies */
const NODE = WAY.map((_, i) => (i ? curve(WAY.slice(0, i + 1)).length - 1 : 0))
const [BY_BASKET, BY_SHEEP, BY_CLOUD] = [NODE[2]!, NODE[4]!, NODE[6]!]
/** How far he has got: he stops behind everything one can hide behind */
const flown = (t: number) => BY_BASKET + (BY_SHEEP - BY_BASKET) * ramp(t, STEALS, HIDES) + (BY_CLOUD - BY_SHEEP) * ramp(t, GOES, LURKS) + (PATH.length - 1 - BY_CLOUD) * Math.min(1, Math.max(0, (t - FLEES) / (GONE - FLEES))) ** 2
/** A place on the way, also between two points of it: he goes smoothly */
const onWay = (i: number): Spot => {
  const [a, b] = [PATH[Math.floor(i)]!, PATH[Math.min(PATH.length - 1, Math.floor(i) + 1)]!]
  return { x: mix(a.x, b.x, i % 1), y: mix(a.y, b.y, i % 1) }
}
const SMALL = 0.85
const BEHIND = { sheep: { x: 354, y: -9 }, basket: { x: 296, y: 36 } }
/** Before he has the ball: like a fin behind the sheep, then behind the basket */
const creeps: Track = [[0, 480, -9, { face: -1 }], [PEEKS - 0.9, 480, -9, { face: -1 }], [PEEKS, BEHIND.sheep.x, BEHIND.sheep.y, { face: -1 }], [DUCKS + 0.2, BEHIND.sheep.x, BEHIND.sheep.y, { face: -1 }], [RISES - 0.3, BEHIND.basket.x, BEHIND.basket.y, { face: -1 }], [END, BEHIND.basket.x, BEHIND.basket.y, { face: -1 }]]
/** He looks out, ducks when she snores, waits, and looks out again */
const height = (t: number) => {
  const up = (from: number, soft: number) => ramp(t, from, from + soft)
  if (t < STEALS) return 0.25 + 0.75 * up(PEEKS, 0.45) - 0.95 * up(DUCKS, 0.2) + 0.9 * up(RISES, 0.4) - 0.95 * up(SNORES, 0.12) + 0.95 * up(GRABS - 0.55, 0.5)
  return 0.95 - 0.35 * up(STEALS, 0.3) - 0.3 * during(t, HIDES - 0.2, GOES + 0.2, 0.2) - 0.4 * during(t, LURKS - 0.3, LURKS + 0.2, 0.2) + 0.4 * up(LURKS + 0.1, 0.35) - 0.95 * up(HIC + 0.4, 0.15) + 0.6 * up(FLEES, 0.3)
}
/** He and the side on which he holds the ball: −1 left, 1 right */
const thief = (t: number) => {
  const step = (x: number) => Math.abs(Math.sin(x)) * 2
  // on tiptoe, to see over the sheep and over the ball
  const tiptoe = Math.max(0, height(t) - 0.25) / 0.75 * (t < DUCKS + 0.4 ? 17 : 9) * (1 - ramp(t, STEALS, STEALS + 0.3))
  if (t < STEALS) {
    const p = poseAt(creeps, t)
    return { x: p.x, y: G + p.y - tiptoe - (p.moving ? step(t * 11) : 0), face: -1, side: -1 + 2 * ramp(t, STEALS - 0.35, STEALS), s: SMALL }
  }
  const at = onWay(flown(t))
  const rise = 11 * Math.max(0, height(t) - 0.6) / 0.4 * during(t, LURKS, FLEES, 0.3)
  return { x: at.x, y: at.y + 12 - tiptoe - rise - ((t > GOES && t < LURKS) || t < HIDES ? step(t * 11) : 0), face: t > LURKS + 0.1 && t < FLEES ? -1 : 1, side: 1, s: SMALL }
}

const SHADE = '#8d82c4'
/** Who may it be? Two wrong guesses look out from behind the cloud: long ears, sharp ears */
const GUESSES: Shape[][] = [
  [fill(`${oval(0, 0, 11, 10)}${oval(-5, -15, 3.6, 10)}${oval(5, -15, 3.6, 10)}`, SHADE)],
  [fill(`${oval(0, 0, 12, 10)}M-11 -3L-11 -17L-1 -8ZM11 -3L11 -17L1 -8Z`, SHADE)],
]
const heroWay: Track = [[COME, -60, 20], [COME + 1.7, 122, 24, { hop: 8, hops: 5 }], [LANDS + 0.4, 122, 24, { face: 1 }], [LANDS + 0.8, 122, 24, { hop: 16, face: 1 }], [RUNS_OFF, 122, 24, { face: 1 }], [RUNS_OFF + 1.2, 292, 34, { hop: 8, hops: 3 }], [END, 2 * SLOT + WAIT, 0, { hop: 8, hops: 4 }]]
const tihonWay: Track = [[COME + 0.2, -110, 22], [COME + 2.1, 74, 26], [LANDS, 74, 26, { face: 1 }], [LANDS + 0.14, 74, 29, { face: 1 }], [LANDS + 0.36, 74, 26, { face: 1 }], [RUNS_OFF + 0.2, 74, 26, { face: 1 }], [RUNS_OFF + 1.7, 238, 36], [END, 2 * SLOT + FOLLOW]]
/** The new ball: she winds it, throws it, and it lies on the shell */
const ball = (t: number): Spot & { n: number } => {
  const n = -2.6 * (1 - ramp(t, WINDS + 0.4, THROWS))
  const wing = { x: NEST.x + 44, y: G + NEST.y - 74 }
  const seat = resting(poseAt(perch(tihonWay), t), 0)
  const k = Math.min(1, Math.max(0, (t - THROWS) / (LANDS - THROWS)))
  return { x: mix(wing.x, seat.x, k), y: mix(wing.y, G + seat.y, k) - Math.sin(k * Math.PI) * 52, n }
}
export const CLOUDS_OPENING: Tale = {
  seconds: END,
  leaves: [END - 2.2, END - 0.3],
  captions: [[0, 'Тихий ранок. Бабуся Петелька задрімала.'], [PEEKS - 0.5, 'Аж тут хтось тихенько підкрався…'], [GRABS - 0.1, '…і нишком узяв клубочок.'], [HIDES - 0.2, 'Ніхто нічого не помітив!'], [HIC - 0.1, 'Аж раптом — гик! Усі прокинулися.'], [WONDER - 0.2, 'Клубочок зник! Хто ж його взяв?'], [TASK, '«Змотайте нитку — і дізнаємося, хто там!»'], [WINDS + 0.4, 'А клубочок повезе Тихон.'], [RUNS_OFF - 0.4, 'Куди нитка — туди й ми!']],
  cam: [
    [0, 230, 6, { s: 1.25 }], [NODS + 0.4, 230, 6, { s: 1.25 }], [PEEKS, 314, 0, { s: 1.6 }], [DUCKS, 314, 0, { s: 1.6 }], [RISES + 0.1, 268, 14, { s: 1.8 }], [STEALS - 0.1, 268, 14, { s: 1.8 }], [HIDES - 0.2, 312, 6, { s: 1.5 }], [LURKS, 316, 4, { s: 1.2 }], [FLEES + 0.5, 316, 4, { s: 1.2 }], [WONDER + 0.5, 236, 0, { s: 0.98 }],
    [TASK - 0.6, 236, 0, { s: 0.98 }], [TASK + 0.6, 162, 0, { s: 1.3 }], [LANDS + 0.7, 162, 0, { s: 1.3 }], [RUNS_OFF + 0.3, 236, 0, { s: 0.98 }], [END, 236, 0, { s: 0.98 }],
  ],
  happy: t => t > LANDS,
  hero: heroWay,
  friend: snail(tihonWay),
  back: t => hopping(square(t, { blow: pulse(t, FLEES, GONE + 0.5) * 1.2 + Math.sin(t * 1.2) * 0.12 }), t, HICS, 7, 380),
  front: (t) => {
    // she winds the first of it
    const free = ramp(t, WINDS + 0.5, THROWS)
    const wakes = pulse(t, HIC, HIC + 0.7)
    const breath = (i: number) => Math.sin(t * 2.3 + i) * 0.9
    const b = ball(t)
    const me = thief(t)
    const lifts = ramp(t, GRABS, GRABS + 0.8)
    const hugged = { x: me.x + HUG.x * me.s * me.side, y: me.y + HUG.y * me.s - (1 - Math.abs(me.side)) * 9 }
    // slowly, slowly out of the basket
    const loot = { x: mix(IN_BASKET.x, hugged.x, lifts), y: mix(G + IN_BASKET.y, hugged.y, lifts) - Math.sin(lifts * Math.PI) * 12 }
    const n = mix(FULL, 1.5, ramp(t, STEALS, GONE))
    const here = t > PEEKS - 0.9 && t < GONE
    const asleep = t > NODS && t < HIC + 0.12
    const knits = t < NODS ? t * mix(11, 6, t / NODS) : 0
    const to = t < STEALS ? BY_BASKET : flown(t)
    // she takes the end of the thread off her needles; what lay on the ground runs into the ball, and the rest straightens out
    const lead = ramp(t, WINDS, WINDS + 0.5)
    const end = tip(b, b.n)
    const from = { x: mix(NEEDLES.x, end.x, lead), y: mix(NEEDLES.y, end.y, lead) }
    const wound = [from, ...WAY.slice(1).map((p, i, all) => ({ x: mix(p.x, mix(from.x + 30, 640, i / (all.length - 1)), free), y: mix(p.y, G - 104 + Math.sin(i * 1.3) * 7, free) }))]
    const winds = t >= WINDS && t <= THROWS + 0.2
    // from her needles to the basket: always before everything; the rest creeps after him behind their backs
    const near = (): Item[] => {
      if (t > END) return []
      if (t < STEALS) return [{ art: strand(curve([NEEDLES, WAY[1]!, { x: loot.x - 8, y: loot.y + 8 }])) }]
      if (t < WINDS) return [{ art: strand(PATH.slice(0, NODE[1]! + 1)) }]
      if (winds) return [{ art: strand(curve(wound).slice(0, curve(wound.slice(0, 2)).length), 260 * free) }]
      const s = 2 * SLOT
      return [{ x: s, art: ahead({ x: end.x - s, y: end.y }, 700, { flow: 260 }) }]
    }
    const behind: Item[] = [
      ...(t >= STEALS && t < WINDS ? [{ art: strand([...PATH.slice(NODE[1], Math.floor(to) + 1), ...(t < GONE ? [loot] : [])]) }] : []),
      ...(winds ? [{ art: strand(curve(wound).slice(curve(wound.slice(0, 2)).length - 1), 260 * free) }] : []),
      ...(here ? [{ x: me.x, y: me.y, s: me.s, r: t > FLEES ? 9 : t > STEALS && t < LURKS ? 5 * me.face : 0, flip: me.face < 0, art: WIND(t > HIC - 0.05 ? 'wow' : (t > GRABS + 0.5 && t < STEALS - 0.3) || t > LURKS + 0.2 ? 'happy' : 'calm', {}, Math.sin(t * 7) * 1.2, height(t)) }] : []),
      ...(here && t >= GRABS + 0.4 ? [big(loot.x, loot.y, n, t > STEALS ? to * -9 : 0)] : []),
      { ...bush(), r: here && t > HIC ? Math.sin(t * 30) * 2.5 * during(t, HIC + 0.4, FLEES + 0.3, 0.1) : 0 },
    ]
    // they wake and turn to the basket, look round, hear him far away, and then the friends come
    const right = (first: boolean, late: number) => {
      const at = t - late
      return at < HIC + 0.3 ? first : at < WONDER + 0.3 ? false : at < WONDER + 0.8 ? true : at < FAR + 0.1 ? false : at < COME + 0.6 ? true : at > RUNS_OFF + 0.8
    }
    const task = during(t, TASK + 0.6, WINDS - 0.2, 0.35)
    const throwing = pulse(t, THROWS - 0.35, THROWS + 0.45)
    const talks = t > TASK - 0.4 && t < WINDS
    const stare = (t > HIC + 0.05 && t < HIC + 1.6) || (t > FAR && t < FAR + 0.9)
    const dozes = t < HIC + 0.05
    const calm = dozes || t > LANDS
    const city: Item[] = [
      // the stork in his nest, the goose on her bench, the sheep on her grass
      { x: ROOF.x - 4, y: G + ROOF.y + 4, s: 0.64, flip: !right(false, 0.1), art: STORK({ mood: dozes ? 'asleep' : stare ? 'wow' : calm ? 'happy' : 'calm', legs: dozes ? 'one' : 'stand' }) },
      { x: ROOF.x, y: G + ROOF.y + 4, art: [both('M-26 -8Q-24 6 0 6Q24 6 26 -8Q0 -1 -26 -8Z', '#c99a5f', '#8a6238', 2), line('M-20 -4L-4 3M-8 -3L10 4M8 -2L22 -4', '#8a6238', 1.6, 0.7)] },
      { x: BENCH.x, y: G + BENCH.y - 9 + breath(1) * 0.4, s: 0.94, flip: !right(true, 0), art: GOOSE(0, { mood: dozes ? 'asleep' : calm ? 'happy' : 'calm', flap: wakes * 0.7 }) },
      ...behind,
      { x: SHEEP_AT.x, y: G + SHEEP_AT.y, s: 1.05, flip: !right(true, 0.15), art: SHEEP(0.5, dozes ? 'asleep' : stare ? 'wow' : calm ? 'happy' : 'calm', 0, true) },
      // two sparrows sit on the rope with the washing
      ...[0, 1].map((i): Item => ({ x: 176 + i * 15, y: G - 92 - i * 1.5 + breath(i + 3) * 0.5, s: 0.5, flip: i > 0 ? t < HIC : false, art: SPARROW({ wing: wakes, mood: calm ? 'happy' : 'calm' }) })),
      { x: NEST.x, y: G + NEST.y + (asleep ? Math.sin(t * 2) * 0.8 : 0), flip: t < COME + 0.6 || t > THROWS - 0.4, art: PETELKA(asleep ? 'asleep' : stare ? 'wow' : t < NODS || talks || t > THROWS ? 'happy' : 'calm', knits, t > HIC && t < COME ? pulse(t, HIC + 0.6, WONDER) : t > WINDS ? Math.max(ramp(t, WINDS, WINDS + 0.4) * (1 - ramp(t, LANDS, LANDS + 0.5)), throwing) : 0) },
      // a little striped scarf hangs from her needles
      ...(t < COME + 0.6 ? [{ x: NEEDLES.x, y: NEEDLES.y + 1, r: Math.sin(knits) * 3 + (t > STEALS && t < LURKS ? Math.sin(t * 13) * 4 : 0), art: STRIP(0.42) }] : []),
      ...basket(G, t < GRABS + 0.4 ? [big(loot.x, loot.y, FULL)] : []),
    ]
    return [
      ...hopping(city, t, HICS, 8, 380),
      ...hopping(near(), t, HICS, 4, 380),
      ...(asleep ? snores(t, NEST.x + 26, G - 54, ramp(t, NODS + 0.3, NODS + 0.8) * (1 - during(t, SNORES - 0.2, SNORES + 1, 0.15))) : []),
      ...trail(452, G - 8, t, FLEES + 0.2),
      ...(t > WINDS + 0.4 && t < END ? [{ x: b.x, y: b.y, s: radius(b.n) / 6, r: t < THROWS ? t * 420 : b.x * 5, art: YARN(0) }] : []),
      // a riddle: the ball runs along the thread to a cloud, and who is behind it?
      ...thought(NEST.x - 6, -112, task * 1.25, (x, y) => {
        const k = ramp(t, TASK + 1.1, TASK + 2.3)
        const it = { x: mix(x - 34, x - 14, k), y: G + y + 13 }
        const den = { x: x + 14, y: G + y + 23 }
        const pops = (i: number) => during(t, TASK + 2.4 + i * 1.05, TASK + 3.1 + i * 1.05, 0.16)
        const asks = ramp(t, TASK + 4.5, TASK + 4.75)
        return [
          { art: strand(curve([it, { x: mix(it.x, den.x, 0.4), y: it.y - 9 * (1 - k) }, { x: den.x, y: den.y - 6 }]), k * 40) },
          ...GUESSES.map((art, i): Item => ({ x: den.x, y: den.y - 7 - 12 * pops(i), s: 0.5 + 0.5 * pops(i), art })),
          { ...den, r: Math.sin(t * 26) * 3 * (pops(0) + pops(1) + pulse(t, TASK + 4.2, TASK + 4.9)), art: cumulus(46, 25, '#d9d3f5', '#a79fd6') },
          { ...it, r: k * 400, s: mix(0.7, 1.3, k), art: YARN(0) },
          ...word('?', den.x + Math.sin(t * 5) * 1.5, den.y - 34 + 14 * (1 - asks), asks * task, GOLD, 34),
        ]
      }),
      ...corners(t),
      ...shout('цок-цок', NEST.x + 4, 138, t, 0.5, '#fff3d6', 19), ...shout('цок…', NEST.x + 20, 140, t, 1.9, '#fff3d6', 15),
      ...shout('ХР-Р-Р!', NEST.x + 36, 156, t, SNORES - 0.05, '#fff', 17), ...shout('Тепленький…', 296, 178, t, GRABS + 0.75, '#e4f6ff', 11),
      ...hic(t, HIC, 5, 418, 128), ...shout('Мій клубочок!', 266, 112, t, HIC + 0.75, GOLD, 27),
      ...shout('Хто це був?', 218, 112, t, WONDER + 0.3, GOLD, 25), ...shout('?', ROOF.x - 6, 26, t, WONDER + 0.5, PINK, 28), ...shout('?', BENCH.x + 4, 136, t, WONDER + 0.7, '#fff', 28), ...shout('?', SHEEP_AT.x - 4, 158, t, WONDER + 0.9, BLUE, 28),
      ...hic(t, FAR, 3, 376, 116), ...shout('Що сталося?', 124, 148, t, COME + 1.4, '#fff', 23),
      ...shout('Зайчик?', 128, 144, t, TASK + 2.5, '#fff', 17), ...shout('Котик?', 82, 156, t, TASK + 3.55, BLUE, 17), ...shout('Хто ж там?', 122, 144, t, TASK + 4.7, '#fff', 18),
      ...shout('Лови!', NEST.x + 8, 104, t, THROWS - 0.1, GOLD, 24), ...shout('Є!', 76, 146, t, LANDS + 0.15, '#fff', 25), ...shout('Дякую!', 212, 118, t, LANDS + 1, PINK, 26), ...shout('Біжімо!', 150, 142, t, RUNS_OFF, GOLD, 26),
      ...(t > THROWS && t < THROWS + 0.9 ? [{ x: b.x + 22, y: b.y + 2, o: 0.6, art: [fill(oval(0, 0, 2.4), '#fff'), fill(oval(11, 3, 1.8), '#fff')] }] : []),
    ]
  },
}
