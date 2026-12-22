import type { Held } from './forest-glade'
import type { Guest } from './forest-guests'
import type { Room, Tale } from './run'
import type { Item, Pose, Shape, Track } from './stage'
import { BOWL, GLADE, MAGPIE_SITTING, MAGPIE_WING, NEST, POT, TABLE_Y, brood, chick, during, grandma, grip, magpie, spoonItems, table, word } from './forest-glade'
import { HILL, NEST_AT, POT_X, bowlInPaws, bowlsGlade, flames, guest, potWithSpoon, stirGrip } from './forest-guests'
import { PEBBLES, TUFT, along, mix, pine, pulse, ridge, round } from './forest-kit/draw'
import { NIGHT_STARS, fly, snail } from './forest-night'
import { shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/**
 * How the tale of the forest ends (docs/worlds/forest-tale.md): all six have come with their bowls, and in the nest over the table
 * there are five more. They get bowls too, and the smallest gets a whole mountain.
 */
const G = STAGE.ground
const BASKET_BACK: Shape[] = [fill(oval(0, -20, 34, 7), '#7a4f35')]
const BASKET_FRONT: Shape[] = [both('M-35 -21Q-33 1 -24 1H24Q33 1 35 -21Q0 -10 -35 -21Z', '#e0ab6b', '#8f5a3c', 2), line('M-30 -12Q0 -2 30 -12M-22 -17L-17 0M-8 -15V0M8 -15V0M22 -17L17 0', '#a8714b', 2)]

/** The glade of the opening, a night later in the same day: the same hills and trees in the colours of the night */
const NIGHT_GLADE: Room = {
  wall: '#33407f', sky: ['#1b2460', '#3d4f9e', '#8f86c8'], stripe: '', floor: '#48807a', board: '#7db59c', pit: '#1a2450',
  far: (c, w) => [
    ...NIGHT_STARS(c, w, 34),
    { x: 330 - Math.max(0, c - 2560) * 0.02, y: 26, art: [{ ...fill(oval(0, 0, 88), '#fff6cf'), o: 0.1 }, { ...fill(oval(0, 0, 56), '#fff6cf'), o: 0.16 }, fill(oval(0, 0, 34), '#fff3c4'), fill(`${oval(-11, -7, 6, 5)}${oval(10, 9, 8, 6)}${oval(9, -14, 4)}`, '#eddc9c')] },
    ridge(c * 0.05, 168, '#3d6296', 300, 60),
    ...along(c * 0.12, 74, 0.8, [pine('#335a84', '#436c95', '#2a3f6c'), round('#38628a', '#48739b', '#2a3f6c'), pine('#376088', '#477098', '#2a3f6c')]),
    { x: Math.sin(w * 0.25) * 16, y: 178, o: 0.22, art: [fill([0, 1, 2, 3, 4, 5].map(i => box(-420 + i * 300, (i % 2) * -22, 210, 13, 6.5)).join(''), '#cfe0ff')] },
    ...along(c * 0.3 + 60, 178, 1.02, [round('#2a5a6c', '#3d7482', '#2a3358'), pine('#24506a', '#356a80', '#2a3358')]),
  ],
  decor: i => [{ x: 40, y: G + 52, art: i % 2 ? TUFT : PEBBLES }, { x: 330, y: G + 40, art: TUFT }],
}

const LAST = 45
/** The clock of the supper `u`: the basket goes down 7.6–10.4, four are served 15.5–20, the heap 25.6–27.2 */
const CLOCK: [number, number][] = [[0, 0], [12, 4.3], [17.8, 11.9], [18, 14], [22, 14], [31, 24.2], [36, 29]]
const supper = (t: number) => {
  const i = CLOCK.findIndex(p => p[0] > t)
  if (i < 0) return 29
  const [a, b] = [CLOCK[Math.max(0, i - 1)]!, CLOCK[i]!]
  return a === b ? a[1] : a[1] + (b[1] - a[1]) * ((t - a[0]) / (b[0] - a[0]))
}
const LOWER = 7.6
const LANDS = 10.4
const SERVE = [15.5, 16.8, 18.1, 19.4]
const POUR = 25.6
/** Five more bowls are put on the empty table from this second on */
const MORE = 18.5
const FIVE = [111, 133, 155, 177, 199]
const BESIDE = 52
/** Her place: between the table and the fire */
const PLACE = 262
const HERO = 384
const BASKET_X = GLADE.pine + 124
const grandmaNight: Track = [
  [0, PLACE, 0, { face: 1 }], [11.9, PLACE, 0, { face: 1 }], [12.2, PLACE, 0, { face: -1 }], [14, PLACE, 0, { face: -1 }], [15.2, FIVE[0]! + BESIDE, 0, { face: -1 }],
  ...SERVE.flatMap((at, i): [number, number, number, { face: -1 }][] => [[at + 0.8, FIVE[i]! + BESIDE, 0, { face: -1 }], [at + 1.15, FIVE[i + 1]! + BESIDE, 0, { face: -1 }]]),
  [24.1, FIVE[4]! + BESIDE, 0, { face: -1 }], [24.7, PLACE + 4, 0, { face: -1 }], [29, PLACE + 4, 0, { face: -1 }],
]
const potWay: Track = [[24.9, POT_X, 0], [POUR - 0.1, 257, -36, { hop: 34 }], [POUR + 0.25, 247, -40, { r: -64 }], [27.2, 247, -40, { r: -64 }], [27.5, 257, -36], [28.2, POT_X, 0, { hop: 34 }]]
const basketY = (u: number) => (u < LOWER ? mix(0, -128, ramp(u, 4.5, 5.9)) : mix(-128, 0, ramp(u, LOWER, LANDS)))
const full = (u: number, i: number) => (i < 4 ? ramp(u, SERVE[i]! + 0.35, SERVE[i]! + 0.75) : ramp(u, POUR + 0.35, 27.2) * 2.1)
function chickAt(u: number, i: number): { x: number, y: number, at: 'nest' | 'basket' | 'table' } {
  const hop = 6 + i * 0.24
  const leave = LANDS + 0.3 + i * 0.18
  const inside = { x: BASKET_X + (i - 2) * 12, y: basketY(u) - 22 }
  if (u < hop) return { x: 0, y: 0, at: 'nest' }
  if (u < hop + 0.5) {
    const k = ramp(u, hop, hop + 0.5)
    return { x: mix(NEST_AT.x + (i - 2) * 11, inside.x, k), y: mix(NEST_AT.y - 24, inside.y, k) - Math.sin(k * Math.PI) * 30, at: 'basket' }
  }
  if (u < leave) return { ...inside, at: 'basket' }
  const k = ramp(u, leave, leave + 0.5)
  // the smallest rises on the mountain of porridge
  return { x: mix(inside.x, FIVE[i]!, k), y: mix(inside.y, TABLE_Y - 21, k) - Math.sin(k * Math.PI) * 26 - (i === 4 ? ramp(u, POUR + 0.3, 27.2) * 25 : 0), at: 'table' }
}
/** The spoon in grandma's paw, bowl to the left */
function herSpoon(u: number): Held {
  const x = poseAt(grandmaNight, u).x - 34
  const give = SERVE.reduce((sum, at) => sum + pulse(u, at, at + 0.7), 0)
  // turns it over: not a single drop
  const over = during(u, 21.7, 23.6, 0.35)
  return { x: x - give * 3 + over * 2, y: -24 - over * 26 + give * 3, r: 180 - give * 28 - over * 40 }
}
const tihon = (t: number): Pose => {
  const u = supper(t)
  if (t < 9.6) return poseAt([[-9, 54, 30, { face: 1 }], [5.6, 54, 30, { face: 1 }], [6, GLADE.pine - 12, -14, { r: -90, face: 1 }], [9.6, GLADE.pine - 12, -146, { r: -90, face: 1 }]], t)
  if (u < 7.6) return poseAt([[9.6, GLADE.pine - 12, -146, { r: -90 }], [10, GLADE.pine + 2, NEST.y + 2], [14, GLADE.pine + 2, NEST.y + 2], [14.5, GLADE.pine - 12, -146, { r: -90 }]], t)
  if (u < 10.6) return { x: GLADE.pine - 12, y: mix(-146, -14, ramp(u, 7.6, 10.6)), r: -90, s: 1, o: 1, face: 1, moving: true }
  return poseAt([[10.6, GLADE.pine - 12, -14, { r: -90 }], [10.9, 46, 6], [11.8, 54, 30, { face: 1 }], [40, 54, 30, { face: 1 }]], u)
}
/** Three on the hillock behind the table, two close to the pot; with Тихон by the pine all six are in one shot */
const GUESTS = [{ who: 'bunny', x: 104, y: HILL }, { who: 'beaver', x: 138, y: HILL }, { who: 'squirrel', x: 172, y: HILL }, { who: 'bear', x: 438, y: 0 }] as const
const IN_FRONT = { who: 'hedgehog', x: 410, y: 33 } as const

function withBowl({ who, x, y }: { who: Exclude<Guest, 'tihon'>, x: number, y: number }, i: number, t: number): Item[] {
  const at = y - Math.abs(Math.sin(t * 4 + i)) * 5 * (t < 4.4 || t > 32.5 ? 1 : 0.1)
  return [...guest(who, x, at, 1, t, x > POT_X), ...bowlInPaws(who, x, at, t < 4.6 || t > 36 ? Math.max(0, Math.sin(t * 4 + i * 1.3)) : 0)]
}

/** The camera first looks at the six with their porridge; the rest of the tale is counted from here */
const LATE = 1
const EVENING: Tale = {
  seconds: LAST,
  room: NIGHT_GLADE,
  captions: [[-LATE, 'Прийшли всі шестеро! І кожен має кашу.'], [4.6, 'Пі-пі-пі! А хто це там угорі?'], [8.8, '«А нас ніхто не покликав…»'], [12.2, '«Ой! Ходіть до нас!»'], [18, 'Ще п\'ять мисочок!'], [22, 'Цьому дала, цьому дала, цьому дала…'], [28, '«А найменшому?»'], [31.4, 'І найменшому! Ще й найбільше!'], [37, 'Тепер за столом справді всі!']],
  cam: [
    [-LATE, 248, 0, { s: 0.94 }], [6.4, 248, 0, { s: 0.94 }], [7.8, 130, -104, { s: 1.6 }], [8.6, 130, -104, { s: 1.6 }], [9.8, 138, -122, { s: 2.1 }], [12.2, 138, -122, { s: 2.1 }], [14.4, 248, 0, { s: 0.94 }], [17.6, 248, 0, { s: 0.94 }],
    [18.6, 186, 0, { s: 1.4 }], [21.8, 186, 0, { s: 1.4 }], [23, 160, 0, { s: 1.6 }], [26.6, 205, 0, { s: 1.6 }], [28, 212, 6, { s: 2.1 }], [30.8, 212, 6, { s: 2.1 }], [31.6, 236, 0, { s: 1.1 }], [36.2, 236, 0, { s: 1.1 }],
    // the mother with her bowl over her five
    [37.4, 168, -76, { s: 1.35 }], [40, 168, -76, { s: 1.35 }], [41.4, 248, 0, { s: 0.94 }], [LAST, 248, 0, { s: 0.94 }],
  ],
  night: t => 1 - ramp(t, -LATE, 0.9 - LATE),
  happy: t => !(t > 8.8 && t < 12) && !(t > 27.8 && t < 31.4),
  hero: [[0, HERO, 0, { face: -1 }], [13.6, HERO, 0, { face: -1 }], [17.4, HERO, 0, { hop: 3, hops: 7, face: -1 }], [36.6, HERO, 0, { face: -1 }], [LAST, HERO, 0, { hop: 6, hops: 7, face: -1 }]],
  friend: snail(tihon, true),
  back: (t) => {
    const u = supper(t)
    const g = poseAt(grandmaNight, u)
    const pot = poseAt(potWay, u)
    const lifted = u > 24.9 && u < 28.2
    const hers = u >= 14.4 && u < 24.5
    const rope = ramp(u, 4.3, 4.6) * (1 - ramp(u, 10.7, 11))
    const basket = ramp(u, 4.31, 4.5) * (1 - ramp(u, 11.4, 11.8))
    const by = basketY(u)
    // she hides them under her wing
    const cover = during(t, 8, 12.4, 0.8) * 0.5
    const comes = poseAt([[5.4, 420, -250, { s: 0.7 }], [7.6, NEST_AT.x + 40, NEST_AT.y - 28]], t)
    return [
      ...bowlsGlade(true),
      { x: POT_X, y: G - 20, art: [fill(oval(0, 0, 150, 96), 'glow', 0.7)] },
      // the mother comes home, and watches the supper from her bough
      ...(t > 5.4 && t < 7.6 ? [magpie(comes.x, comes.y, { t, s: comes.s, face: -1 })] : []),
      ...(t >= 7.6 ? [{ x: u < 6 ? NEST_AT.x + 22 : 152, y: G + NEST_AT.y - (u < 6 ? 6 : 3), flip: u < 6, art: MAGPIE_SITTING(t < 12 ? 'calm' : 'happy', cover, during(t, 9, 11.4) * Math.max(0, Math.sin(t * 13))) }] : []),
      ...(t > 37 ? [{ x: 189, y: G + NEST_AT.y - 3, s: 0.8 * ramp(t, 37, 37.4), art: BOWL(1) }] : []),
      ...GUESTS.flatMap((g, i) => withBowl(g, i, t)),
      ...brood(NEST_AT.x, G + NEST_AT.y, i => (chickAt(u, i).at === 'nest' ? ramp(t, 4.4, 5) : 0), i => (t < 8.4 ? Math.abs(Math.sin(t * 7 + i)) : 0.2)),
      ...(cover ? [{ x: NEST_AT.x + 22, y: G + NEST_AT.y - 6, flip: true, art: MAGPIE_WING(cover) }] : []),
      ...(rope > 0.01 ? [{ y: G, o: rope, art: [line(`M${BASKET_X} ${by - 44}V-162M${BASKET_X + 2} -164L${HERO - 18} -30`, '#e8d6a8', 2.6), line(`M${BASKET_X - 33} ${by - 20}L${BASKET_X} ${by - 46}L${BASKET_X + 33} ${by - 20}`, '#e8d6a8', 2.6)] }] : []),
      ...(basket ? [{ x: BASKET_X, y: G + by, o: basket, art: BASKET_BACK }] : []),
      ...FIVE.flatMap((_, i): Item[] => {
        const c = chickAt(u, i)
        return c.at === 'basket' ? [{ x: c.x, y: G + c.y, s: i === 4 ? 0.72 : 0.9, art: chick(i, 0.4 + 0.4 * Math.sin(t * 9 + i)) }] : []
      }),
      ...(basket ? [{ x: BASKET_X, y: G + by, o: basket, art: BASKET_FRONT }] : []),
      flames(t),
      ...(lifted ? [] : potWithSpoon(t, u < 11.9 ? t : 0, -1, { level: u < 25 ? 1 - SERVE.reduce((sum, at) => sum + ramp(u, at, at + 0.4) * 0.05, 0) : 0.3, spoon: !hers })),
      grandma({ x: g.x, face: g.face, step: g.moving ? t * 13 : undefined, mood: u > 21 && u < 24 ? 'sad' : 'happy', arm: lifted ? { x: pot.x + 14, y: pot.y - 16 } : u < 11.9 ? stirGrip(t, -1) : hers ? grip(herSpoon(u)) : t > MORE - 0.4 && t < MORE + 2.8 ? { x: g.x - 28, y: -18 } : undefined }),
      ...(lifted ? [{ x: pot.x, y: G + pot.y, r: pot.r, art: POT(1 - ramp(u, POUR + 0.3, 27.2) * 0.7) }] : []),
    ]
  },
  front: (t) => {
    const u = supper(t)
    const pot = poseAt(potWay, u)
    const sad = u > 21.4 && full(u, 4) < 0.1
    const flow = during(u, POUR + 0.3, 27.2, 0.2)
    const left = 1 - SERVE.reduce((sum, at) => sum + 0.25 * ramp(u, at + 0.3, at + 0.6), 0)
    const child = (i: number): Item[] => {
      const c = chickAt(u, i)
      if (c.at !== 'table') return []
      const eats = full(u, i) > 0.9
      return [{ x: c.x, y: G + c.y - (eats ? Math.abs(Math.sin(t * 7 + i)) * 3 : 0), s: i === 4 ? 0.8 : 1, r: Math.sin(t * 5 + i) * (sad ? 1 : 4), art: chick(i, i === 4 && sad ? 0 : eats ? Math.abs(Math.sin(t * 6 + i)) * 0.7 : 0.3 + 0.2 * Math.sin(t * 5 + i), i === 4 && sad) }]
    }
    const heap = full(u, 4) > 0.3
    return [
      ...FIVE.flatMap((_, i) => (i === 4 && heap ? [] : child(i))),
      table(),
      // the table is empty until she brings five more
      ...(t > MORE - 0.4
        ? FIVE.map((x, i): Item => {
            const k = ramp(t, MORE + i * 0.55, MORE + 0.45 + i * 0.55)
            return { x: mix(PLACE - 32, x, k), y: G + mix(-12 - (4 - i) * 5.5, TABLE_Y, k) - Math.sin(k * Math.PI) * 26, s: ramp(t, MORE - 0.4, MORE - 0.1), art: BOWL(full(u, i)) }
          }).reverse()
        : []),
      ...FIVE.flatMap((x, i) => shout(String(i + 1), x, G + 46, t, MORE + 0.4 + i * 0.55, '#ffe08a', 26)),
      ...(heap ? child(4) : []),
      ...(flow > 0.02 ? [{ y: G, o: flow, art: [line(`M${pot.x - 47} ${pot.y + 10}Q${FIVE[4]! + 1} ${pot.y + 12} ${FIVE[4]} ${-14 - full(u, 4) * 6}`, '#ffdc8c', 11), line(`M${pot.x - 48} ${pot.y + 8}Q${FIVE[4]! - 1} ${pot.y + 12} ${FIVE[4]! - 2} ${-16 - full(u, 4) * 6}`, '#fff0c2', 3)] }] : []),
      ...(u >= 14.4 && u < 24.5 ? spoonItems(herSpoon(u), u < 21 ? ramp(u, 14.4, 14.7) * left : 0) : []),
      { x: 88, y: G + 34, art: BOWL(1) },
      ...withBowl(IN_FRONT, 4, t),
      // and those who were busy eat too
      ...(t > 36.6 ? [{ x: PLACE - 30, y: G + 4, s: ramp(t, 36.8, 37.2), art: BOWL(1) }, { x: HERO - 32, y: G + 4, s: ramp(t, 37, 37.4), art: BOWL(1) }] : []),
      ...Array.from({ length: 14 }, (_, i): Item => fly(30 + i * 33 + Math.sin(t * 0.9 + i * 2) * 14, 92 + (i * 37) % 60 + Math.cos(t * 1.1 + i) * 9, 2.4, 0.35 + 0.35 * Math.sin(t * 2 + i * 1.6))),
      ...shout('Смачно!', 250, 60, t, 1.2, '#ffc3d2', 32), ...word('?', 270, 112, during(t, 5, 6.6), '#fff', 32), ...shout('Пі-пі-пі!', 128, 6, t, 5, '#fff6cf', 28), ...shout('Пі…', 96, 18, t, 9.6, '#fff6cf', 18), ...shout('Донизу-у!', 300, 26, t, 15, '#ffe08a', 30),
      ...word('…', 226, 132, during(t, 28.6, 30.6), '#cfe0ff', 24), ...shout('Плюх!', 196, 96, t, 32.6, '#ffe08a', 34), ...shout('Ого-го!', 190, 84, t, 34, '#fff', 34), ...shout('Ха-ха!', 380, 96, t, 34.8, '#ffe08a', 30), ...shout('Дякую!', 240, -34, t, 38, '#ffc3d2', 26), ...shout('Смачно!', 250, 50, t, 42, '#ffc3d2', 44),
    ]
  },
}
const later = <T>(draw: (t: number) => T) => (t: number) => draw(t - LATE)
export const FOREST_ENDING: Tale = {
  ...EVENING,
  seconds: LAST + LATE,
  captions: EVENING.captions.map(([at, text]) => [at + LATE, text]),
  cam: EVENING.cam.map(([at, ...rest]) => [at + LATE, ...rest]),
  hero: later(t => poseAt(EVENING.hero, t)),
  friend: snail(later(tihon), true),
  night: later(EVENING.night!),
  happy: later(EVENING.happy!),
  back: later(EVENING.back),
  front: later(EVENING.front!),
}
