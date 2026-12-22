import type { Held } from './forest-glade'
import type { Room, Tale } from './run'
import type { Item, Pose, Shape, Track } from './stage'
import { BEAVER, BUNNY, SQUIRREL, cheeks, smile } from './forest'
import { NEEDLES } from './forest-dusk'
import { BOWL, GLADE, MAGPIE_SITTING, MAGPIE_WING, NEST, POT, TABLE_Y, brood, chick, during, fire, gladeBack, grandma, grip, magpie, spoonItems, steam, table, word } from './forest-glade'
import { PEBBLES, TUFT, along, mix, pine, pulse, ridge, round, shut } from './forest-kit/draw'
import { BEAR_UP, NIGHT_STARS, fly, snail } from './forest-night'
import { shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/**
 * How the tale of the forest ends (docs/worlds/forest-tale.md): the tallest pine stands on grandma's glade. The magpie needed
 * the spoon for five hungry children; now there is porridge for everybody, and one empty bowl for somebody the friends will meet.
 */
const G = STAGE.ground
const INK = '#3b2a4f'
const SECONDS = 36
const NEST_AT = { x: GLADE.pine + NEST.x, y: NEST.y }

/** The basket goes down, the spoon goes back, four are fed, the fifth gets a whole mountain, the empty bowl, the grain of sand */
const LOWER = 7.6
const LANDS = 10.4
const RETURN = 12.2
const SERVE = [15.5, 16.8, 18.1, 19.4] as const
const POUR = 25.6
const GIFT = 29.7
const SAND = 33.8

const heroWay: Track = [
  [0, 238, 0, { face: -1 }], [LOWER, 238, 0, { face: -1 }], [LANDS, 238, 0, { hop: 3, hops: 7, face: -1 }], [10.9, 238, 0, { face: -1 }], [11.4, 262, 0, { face: -1 }], [RETURN + 0.7, 262, 0, { face: -1 }], [RETURN + 0.9, 262, 0, { face: 1 }],
  // makes way for her: she goes along the table
  [14, 262, 0, { face: 1 }], [14.7, 336, 0, { hop: 34 }], [14.9, 336, 0, { face: -1 }], [28.2, 336, 0, { hop: 0, face: -1 }], [28.9, 308, 0, { face: -1 }], [31.3, 308, 0, { face: -1 }], [31.8, 308, 0, { hop: 12, face: -1 }], [SECONDS, 308, 0, { face: -1 }],
]
/** She serves from the right of a bowl, so the child who eats is seen */
const BESIDE = 52
const grandmaWay: Track = [
  [0, 338, 0, { face: -1 }], [14, 338, 0, { face: -1 }], [15.2, GLADE.bowls[0] + BESIDE, 0, { face: -1 }],
  ...SERVE.flatMap((at, i): [number, number, number, { face: -1 }][] => [[at + 0.8, GLADE.bowls[i]! + BESIDE, 0, { face: -1 }], [at + 1.15, GLADE.bowls[i + 1]! + BESIDE, 0, { face: -1 }]]),
  [24.1, GLADE.bowls[4] + BESIDE, 0, { face: -1 }], [24.7, 272, 0, { face: 1 }], [24.9, 272, 0, { face: -1 }], [27.5, 272, 0, { face: -1 }], [28.1, 272, 0, { face: -1 }], [28.9, 246, 0, { face: -1 }], [GIFT + 0.5, 246, 0, { face: -1 }], [GIFT + 0.7, 232, 0, { face: 1 }], [SECONDS, 232, 0, { face: 1 }],
]
/** Where the magpie stands when she gives the spoon back */
const PERCH = 190
const magpieWay: Track = [[7.3, NEST_AT.x + 30, NEST_AT.y - 30], [8.6, 226, -150], [10, 222, -66], [10.8, PERCH, -26]]
/** The pot goes up with grandma and pours */
const potWay: Track = [[24.9, GLADE.pot, 0], [POUR - 0.1, 246, -34], [POUR + 0.25, 236, -40, { r: -64 }], [27.2, 236, -40, { r: -64 }], [27.5, 246, -34], [28.1, GLADE.pot, 0]]

/** Down along the trunk the way he came, and to his place in front of the table */
const tihon = (t: number): Pose => {
  const nod = pulse(t, 4.4, 5) + pulse(t, 5, 5.6)
  if (t < 7.6) return { ...poseAt([[0, GLADE.pine + 2, NEST.y + 2], [7.2, GLADE.pine + 2, NEST.y + 2], [7.6, GLADE.pine - 12, -146, { r: -90 }]], t), ...(nod ? { r: nod * 14 } : {}) }
  if (t < 10.6) return { x: GLADE.pine - 12, y: mix(-146, -14, ramp(t, 7.6, 10.6)), r: -90, s: 1, o: 1, face: 1, moving: true }
  return poseAt([[10.6, GLADE.pine - 12, -14, { r: -90 }], [10.9, 46, 6], [12, 54, 30, { face: 1 }], [SECONDS, 54, 30, { face: 1 }]], t)
}

/** On the edge of the nest, in the beak, in his paws, in grandma's paw */
const spoonAt = (t: number): Held => {
  const hero = poseAt(heroWay, t)
  const g = poseAt(grandmaWay, t)
  const paws = { x: hero.x + 34 * hero.face, y: -32 }
  const hers = { x: g.x - 36, y: -24 }
  if (t < 7.3) return { x: NEST_AT.x + 6, y: NEST_AT.y - 13, r: 5 }
  if (t < 15.2) return poseAt([[10.8, PERCH + 44, -42, { r: 4 }], [RETURN, PERCH + 44, -42, { r: 4 }], [RETURN + 0.6, paws.x, paws.y, { r: 90 }], [RETURN + 0.9, paws.x, paws.y, { r: 90 }], [RETURN + 1.4, hers.x, hers.y - 6, { r: 180 }], [15.2, hers.x, hers.y, { r: 180 }]], t)
  const give = SERVE.reduce((sum, at) => sum + pulse(t, at, at + 0.7), 0)
  // turns it over: not a single drop
  const over = during(t, 21.7, 23.6, 0.35)
  return { x: hers.x + 2 - give * 3 + over * 6, y: hers.y - over * 30 + give * 3, r: 180 - give * 28 - over * 70 }
}

/* ---------- Who is here ---------- */

const HEDGEHOG = (): Shape[] => [both(NEEDLES(0), '#8a5f48', '#6b4636', 3), fill(oval(0, 10, 25, 28), '#f0d3ac'), shut(3, 9), fill(oval(0, 12, 5, 4), INK), cheeks(14, 17), smile(20)]
/** Everybody met on the way */
const GUESTS = [{ x: 122, at: 24.4, s: 0.92 }, { x: 158, at: 24.55, s: 0.95 }, { x: 372, at: 24.7, s: 0.8 }, { x: 402, at: 24.85, s: 0.52 }, { x: 436, at: 25, s: 0.56 }]
const BASKET_BACK: Shape[] = [fill(oval(0, -20, 34, 7), '#7a4f35')]
const BASKET_FRONT: Shape[] = [both('M-35 -21Q-33 1 -24 1H24Q33 1 35 -21Q0 -10 -35 -21Z', '#e0ab6b', '#8f5a3c', 2), line('M-30 -12Q0 -2 30 -12M-22 -17L-17 0M-8 -15V0M8 -15V0M22 -17L17 0', '#a8714b', 2)]
/** The basket hangs on the bough, next to the nest */
const BASKET_X = GLADE.pine + 124
const basketY = (t: number) => (t < LOWER ? mix(0, -128, ramp(t, 4.5, 5.9)) : mix(-128, 0, ramp(t, LOWER, LANDS))) - Math.abs(Math.sin(t * 5)) * 2 * (during(t, 4.5, 5.9) + during(t, LOWER, LANDS))
/** One of the five: in the nest, in the basket, at the table; `open` is the beak */
function chickAt(t: number, i: number): { x: number, y: number, s: number, inNest: boolean, inBasket: boolean } {
  const hop = 6 + i * 0.24
  const out = LANDS + 0.4 + i * 0.22
  const inside = { x: BASKET_X + (i - 2) * 12, y: basketY(t) - 22 }
  const seat = { x: GLADE.bowls[i]!, y: TABLE_Y - 21 }
  const size = i === 4 ? 0.8 : 1
  if (t < hop) return { x: 0, y: 0, s: size, inNest: true, inBasket: false }
  if (t < hop + 0.5) {
    const k = ramp(t, hop, hop + 0.5)
    return { x: mix(NEST_AT.x + (i - 2) * 11, inside.x, k), y: mix(NEST_AT.y - 24, inside.y, k) - Math.sin(k * Math.PI) * 30, s: size, inNest: false, inBasket: k > 0.7 }
  }
  if (t < out) return { ...inside, s: size, inNest: false, inBasket: true }
  const k = ramp(t, out, out + 0.55)
  // on the top of the mountain of porridge
  const up = i === 4 ? ramp(t, POUR + 0.3, 27.2) * 25 : 0
  const glad = Math.abs(Math.sin(t * 7 + i)) * 4 * (i < 4 && t > SERVE[i as 0]! + 0.7 && t < 21 ? 1 : during(t, POUR + 0.6, 29))
  return { x: mix(inside.x, seat.x, k), y: mix(inside.y, seat.y, k) - Math.sin(k * Math.PI) * 26 - up - glad, s: size, inNest: false, inBasket: false }
}
const fullness = (t: number, i: number) => (i < 4 ? ramp(t, SERVE[i as 0]! + 0.35, SERVE[i as 0]! + 0.75) : i === 4 ? ramp(t, POUR + 0.35, 27.2) * 2.1 : 0)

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

export const FOREST_ENDING: Tale = {
  seconds: SECONDS,
  room: NIGHT_GLADE,
  captions: [
    [0, '«Діткам каші треба. А ложки немає…»'], [4.1, '«Ходімо до нас! Каші всім вистачить.»'], [7.5, 'Та це ж бабусина галявина!'], [11.2, '«Пробачте, що не спитала.»'],
    [14.7, 'Цьому дала, цьому дала, цьому дала…'], [20.9, '«А найменшому?»'], [24.2, 'І найменшому! Ще й найбільше!'], [29.2, '«Це для того, кого ще зустрінеш.»'], [33, 'Ой! А звідки тут пісок?'],
  ],
  cam: [
    [0, 130, -104, { s: 1.6 }], [6.9, 130, -104, { s: 1.6 }], [LANDS + 0.2, 238], [11.4, 238], [12.1, 258, 0, { s: 1.5 }], [14, 258, 0, { s: 1.5 }], [15.3, 144, 0, { s: 1.6 }], [19.8, 190, 0, { s: 1.6 }],
    [20.8, 200, 6, { s: 2.1 }], [23.8, 200, 6, { s: 2.1 }], [24.6, 238], [28.2, 238], [29.3, 268, 0, { s: 1.6 }], [32.4, 274, 0, { s: 1.6 }], [33.2, 306, -4, { s: 2.8 }], [SECONDS, 306, -4, { s: 2.8 }],
  ],
  happy: t => t > LANDS && !(t > 20.8 && t < 24.2) && t < 33.4,
  night: t => 1 - ramp(t, 0, 0.9),
  hero: heroWay,
  still: [7.6, LANDS],
  friend: snail(tihon, true),
  // the bowl looks out of the backpack
  wear: (t) => {
    const hero = poseAt(heroWay, t)
    const g = poseAt(grandmaWay, t)
    const p = poseAt([[GIFT, GLADE.bowls[5], TABLE_Y], [GIFT + 0.4, g.x - 26, -46], [GIFT + 0.9, 268, -56], [GIFT + 1.4, hero.x - 14, -58], [GIFT + 2, hero.x + 6, hero.y - 29, { hop: 16 }]], t)
    const shake = pulse(t, SAND, SAND + 0.5) * Math.sin(t * 50) * 4
    return t < GIFT
      ? []
      : [
          { x: t > GIFT + 2 ? hero.x + 6 : p.x, y: G + (t > GIFT + 2 ? hero.y - 29 : p.y), r: shake, art: BOWL(0) },
          ...(t > SAND - 0.9
            ? [{ x: hero.x + 6 + Math.sin(t * 9) * 3 * (1 - ramp(t, SAND - 0.9, SAND)), y: G + hero.y - 38.6 - (1 - Math.min(1, (t - SAND + 0.9) / 0.9) ** 2) * 66 - pulse(t, SAND, SAND + 0.3) * 6, art: [fill(oval(0, 0, 4.4), '#ffe9a8', 0.5), fill(oval(0, 0, 1.7), '#ffd24d')] }]
            : []),
        ]
  },
  back: (t) => {
    const g = poseAt(grandmaWay, t)
    const spoon = spoonAt(t)
    const bird = poseAt(magpieWay, t)
    const pot = poseAt(potWay, t)
    const lifted = t > 24.9 && t < 28.1
    const spread = 1 - ramp(t, 0.6, 1.8)
    const perch = poseAt([[10.8, PERCH, 0, { face: 1 }], [13.4, PERCH, 0, { face: 1 }], [14.3, 62, 0, { hop: 46 }], [14.5, 62, 0, { face: 1 }]], t)
    const rope = ramp(t, 3.9, 4.3) * (1 - ramp(t, 10.8, 11.2))
    const hero = poseAt(heroWay, t)
    return [
      ...gladeBack(true),
      { x: GLADE.pot, y: G - 20, art: [fill(oval(0, 0, 150, 96), 'glow', 0.7)] },
      // the magpie at home, over her children
      ...(t < 7.3 ? [{ x: NEST_AT.x + 22, y: G + NEST_AT.y - 6 - pulse(t, 5.6, 6) * 8, flip: true, art: MAGPIE_SITTING(t < 1.4 ? 'afraid' : t < 5.4 ? 'calm' : 'happy', spread, t > 1.6 && t < 3.8 ? Math.max(0, Math.sin(t * 13)) : 0) }] : []),
      ...brood(NEST_AT.x, G + NEST_AT.y, i => (chickAt(t, i).inNest ? 1 : 0), i => (t < 1.2 ? 0.2 : 0.35 + 0.65 * Math.max(0, Math.sin(t * 7 + i * 1.7)))),
      ...(t < 7.3 ? [{ x: NEST_AT.x + 22, y: G + NEST_AT.y - 6, flip: true, art: MAGPIE_WING(spread) }] : []),
      ...(t < 7.3 ? spoonItems(spoon, 'grains', 1 - ramp(t, 6.9, 7.2)) : []),
      // the rope goes over the bough to his paws
      ...(rope > 0.01 ? [{ y: G, o: rope, art: [line(`M${BASKET_X} ${basketY(t) - 44}V-162M${BASKET_X + 2} -164L${hero.x - 18} -30`, '#e8d6a8', 2.6), line(`M${BASKET_X - 33} ${basketY(t) - 20}L${BASKET_X} ${basketY(t) - 46}L${BASKET_X + 33} ${basketY(t) - 20}`, '#e8d6a8', 2.6)] }] : []),
      ...(t < 12.2 ? [{ x: BASKET_X, y: G + basketY(t), o: 1 - ramp(t, 11.7, 12.1), art: BASKET_BACK }] : []),
      ...[0, 1, 2, 3, 4].flatMap((i): Item[] => {
        const c = chickAt(t, i)
        return c.inBasket ? [{ x: c.x, y: G + c.y, s: c.s * 0.9, art: chick(i, t > LOWER && t < LANDS ? 0.5 + 0.5 * Math.sin(t * 9 + i) : 0) }] : []
      }),
      ...(t < 12.2 ? [{ x: BASKET_X, y: G + basketY(t), o: 1 - ramp(t, 11.7, 12.1), art: BASKET_FRONT }] : []),
      ...(t >= 7.3 && t < 10.8 ? magpie(bird.x, bird.y, { t, loot: 'nothing', mood: 'happy', face: t < 8.6 ? 1 : -1, s: 0.9 }) : []),
      ...(t >= 10.8 ? [{ x: perch.x, y: G + perch.y - (t > 25 && t < 28 ? Math.abs(Math.sin(t * 6)) * 5 : 0), art: MAGPIE_SITTING(t > 13 && !(t > 21 && t < 24.2) ? 'happy' : 'calm', 0, t > 11.3 && t < 12.1 ? Math.max(0, Math.sin(t * 14)) : 0) }] : []),
      // everybody comes to the porridge
      ...GUESTS.map(({ x, at, s }, i): Item => ({
        x, y: (i === 3 ? G - 25 : G) - Math.abs(Math.sin(t * 5 + i)) * (i === 4 ? 3 : 7) * during(t, at, 28.8), s: s * ramp(t, at, at + 0.35), r: i === 3 ? Math.sin(t * 6) * 4 : 0, flip: i > 1,
        art: t > at ? [BUNNY, SQUIRREL, BEAVER, HEDGEHOG(), BEAR_UP(t, true)][i] : [],
      })),
      ...GUESTS.slice(2).map(({ x, at }, i): Item => ({ x: x - 4 - i * 2, y: G + 6, s: 0.9 * ramp(t, at + 0.1, at + 0.4), art: BOWL(t > at ? 1 : 0) })),
      ...(t > 25 ? [{ x: 432, y: G - 12, s: 0.4 * ramp(t, 25, 25.4), art: BUNNY }] : []),
      fire(t),
      ...(lifted ? [] : [{ x: GLADE.pot, y: G, art: POT(t < 25 ? 1 : 0.3) }, ...steam(t, GLADE.pot, -46, 0.8)]),
      grandma({
        x: g.x, y: g.y, face: g.face, step: g.moving ? t * 13 : undefined, mood: t > 21 && t < 24 ? 'sad' : t > 11.4 ? 'happy' : 'calm',
        arm: lifted ? { x: pot.x + 14, y: pot.y - 16 } : t > RETURN + 1.1 && t < 24.6 ? grip(spoon) : t > GIFT && t < GIFT + 1.6 ? { x: g.x + g.face * 22, y: -30 } : undefined,
      }),
      ...(lifted ? [{ x: pot.x, y: G + pot.y, r: pot.r, art: POT(1 - ramp(t, POUR + 0.3, 27.2) * 0.7) }] : []),
      ...(t > 24.6 && t < 28.6 ? spoonItems({ x: 312, y: -4, r: -6 }) : []),
    ]
  },
  front: (t) => {
    const serving = SERVE.findIndex(at => t > at && t < at + 0.8)
    const left = 1 - SERVE.reduce((sum, at) => sum + 0.25 * ramp(t, at + 0.3, at + 0.6), 0)
    const flow = during(t, POUR + 0.3, 27.2, 0.2)
    const pot = poseAt(potWay, t)
    const tears = t > 21.6 && t < 24
    const eating = t > 26.6
    return [
      ...[0, 1, 2, 3, 4].flatMap((i): Item[] => {
        const c = chickAt(t, i)
        if (c.inNest || c.inBasket) return []
        const mine = i < 4 ? SERVE[i as 0]! : POUR
        // waits with an open beak, then eats; the smallest looks into the empty bowl
        const beak = i === 4 && tears ? 0 : t > mine - 0.6 && t < mine + 0.5 ? 1 : t > mine + 0.7 && t < mine + 2 ? Math.abs(Math.sin(t * 9)) * 0.7 : eating ? Math.abs(Math.sin(t * 6 + i)) * 0.6 : 0.16 * Math.sin(t * 5 + i)
        return [{ x: c.x, y: G + c.y, s: c.s, r: i === 4 && tears ? Math.sin(t * 2) * 3 : Math.sin(t * 5 + i) * 4 * (t > 21 && t < 24 ? 0 : 1), art: chick(i, beak, i === 4 && tears) }]
      }),
      table(),
      ...GLADE.bowls.slice(0, t < GIFT ? 6 : 5).map((x, i): Item => ({ x, y: G + TABLE_Y, art: BOWL(fullness(t, i)) })),
      // the smallest sits on the top
      ...(t > POUR + 0.5 ? [{ x: GLADE.bowls[4], y: G + chickAt(t, 4).y, s: 0.8, r: Math.sin(t * 6) * 6, art: chick(4, eating ? Math.abs(Math.sin(t * 7)) : 1) }] : []),
      ...(flow > 0.02 ? [{ y: G, o: flow, art: [line(`M${pot.x - 47} ${pot.y + 10}Q${GLADE.bowls[4] + 1} ${pot.y + 12} ${GLADE.bowls[4]} ${-14 - fullness(t, 4) * 6}`, '#ffdc8c', 11), line(`M${pot.x - 48} ${pot.y + 8}Q${GLADE.bowls[4] - 1} ${pot.y + 12} ${GLADE.bowls[4] - 2} ${-16 - fullness(t, 4) * 6}`, '#fff0c2', 3)] }] : []),
      // the spoon in the paws; it is full at the first of them and empty at the fifth
      ...(t > 10.8 && t < 24.6 ? spoonItems(spoonAt(t), t > 14.6 && t < 21 ? 'porridge' : 'nothing', ramp(t, 14.6, 14.9) * left) : []),
      ...(serving >= 0 ? [{ x: GLADE.bowls[serving]!, y: G - 12 + ((t - SERVE[serving]!) / 0.8) * 16, o: during(t, SERVE[serving]! + 0.25, SERVE[serving]! + 0.65, 0.1), art: [fill(oval(0, 0, 6, 4.5), '#ffdc8c')] }] : []),
      // Тихон has a bowl of his own
      { x: 88, y: G + 36, s: ramp(t, 24.4, 24.7), art: BOWL(1) },
      // the fireflies light the table
      ...Array.from({ length: 12 }, (_, i): Item => fly(70 + i * 32 + Math.sin(t * 0.9 + i * 2) * 14, 92 + (i * 37) % 60 + Math.cos(t * 1.1 + i) * 9, 2.4, (0.35 + 0.35 * Math.sin(t * 2 + i * 1.6)) * ramp(t, 9, 11))),
      ...(t > SAND && t < SAND + 0.7 ? [{ x: 314, y: G - 38, s: 0.5 + (t - SAND) * 0.9, o: 1 - (t - SAND) / 0.7, art: [line('M0 -10V-19M-9 -6L-16 -13M9 -6L16 -13M-12 2H-21M12 2H21', '#ffd24d', 2.6)] }] : []),
      ...shout('Пі-пі-пі!', 124, 18, t, 1.6, '#fff6cf', 18), ...word('?', 180, -2, during(t, 4.6, 5.5), '#fff', 24), ...shout('Ходімо!', 84, -6, t, 5, '#bfe8ff', 20), ...shout('Донизу-у-у!', 240, 16, t, 8.4, '#ffe08a', 28), ...shout('Дякую!', 322, 124, t, RETURN + 1.4, '#ffc3d2', 24),
      ...SERVE.flatMap((at, i) => shout(['Раз!', 'Два!', 'Три!', 'Чотири!'][i]!, GLADE.bowls[i]!, 154, t, at + 0.5, '#ffe08a', 20)),
      ...word('…', 252, 138, during(t, 22.4, 24), '#cfe0ff', 26), ...shout('Плюх!', 190, 130, t, POUR + 0.5, '#ffe08a', 34), ...shout('Ого-го!', 188, 104, t, 26.6, '#fff', 32), ...shout('Ха-ха!', 376, 96, t, 26.9, '#ffe08a', 30), ...shout('Смачно!', 120, 110, t, 27.6, '#ffc3d2', 30),
      ...shout('Дзень!', 314, 142, t, SAND, '#ffe9a8', 13), ...word('?', 282, 152, ramp(t, 34.9, 35.2), '#fff', 20),
    ]
  },
}
