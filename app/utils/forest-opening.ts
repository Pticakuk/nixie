import type { Held } from './forest-glade'
import type { Tale } from './run'
import type { Item, Track } from './stage'
import { BOWL, GLADE, MAGPIE_FEATHER, NEST, POT, TABLE_Y, brood, during, fire, gladeBack, grandma, grip, magpie, spoonItems, steam, table, thought, word } from './forest-glade'
import { STUMP } from './forest'
import { pulse } from './forest-kit/draw'
import { SLOT, WAIT, shout } from './run'
import { STAGE, fill, oval, poseAt, ramp } from './stage'

/**
 * How the tale of the forest begins (docs/worlds/forest-tale.md): grandma cooks porridge for the whole wood and trusts
 * the hero with her painted spoon, and the magpie snatches it. The end of the tale is in forest-ending.ts, on the same glade.
 */
const G = STAGE.ground
const SECONDS = 32

/** The heroes stand on two little stumps, so they reach into the pot */
const STOOL = 18
const HERO_STOOL = GLADE.pot - 56
/** What he holds is this far in front of him, so his face is seen */
const PAWS = 34
const GRANDMA_STOOL = GLADE.pot + 50
/** Grandma lets him taste, gives him the spoon, the magpie takes it, he falls into the moss */
const TASTE = 5.9
const TRUST = 7.7
const SNATCH = 15.2
const DROP = 17.2
const LANDS = 17.8
/** Grandma comes back; he tells the truth */
const BACK = 22.2
const TRUTH = 23.3

const heroWay: Track = [
  [0, 66], [1.2, 184, 0, { hop: 10, hops: 4 }], [1.35, 184], [1.6, 184, 0, { hop: 12 }], [2.3, HERO_STOOL, -STOOL, { hop: 16 }], [2.8, HERO_STOOL, -STOOL], [3.6, HERO_STOOL, -STOOL, { hop: 7, hops: 2 }],
  [TASTE + 0.35, HERO_STOOL, -STOOL], [TASTE + 1, HERO_STOOL, -STOOL, { hop: 12, hops: 2 }], [TRUST + 0.7, HERO_STOOL, -STOOL], [TRUST + 1, HERO_STOOL, -STOOL, { hop: 7 }],
  // proud; then he looks up
  [11.8, HERO_STOOL, -STOOL], [12.3, HERO_STOOL, -STOOL, { r: -13 }], [SNATCH, HERO_STOOL, -STOOL, { r: -13 }],
  [15.6, HERO_STOOL + 8, -44, { r: 6 }], [16.3, 268, -92, { r: 14 }], [DROP, 334, -112, { r: 20 }], [LANDS, GLADE.moss - 6, -12, { r: 4 }], [18.05, GLADE.moss - 6, -18], [18.3, GLADE.moss - 6, -12],
  [19.9, GLADE.moss - 6, -12], [20.6, 318, 0, { hop: 12, face: 1 }], [21.7, 318, 0, { face: 1 }], [BACK, 322, 0, { face: 1 }], [TRUTH, 322], [TRUTH + 0.4, 322, 0, { r: 12 }], [25.9, 322, 0, { r: 12 }],
  [26.3, 322], [26.9, 322, 0, { hop: 16 }], [29.9, 322, 0, { face: 1 }], [SECONDS, 2 * SLOT + WAIT, 0, { hop: 12, hops: 3 }],
]
const grandmaWay: Track = [
  [0, GRANDMA_STOOL, -STOOL, { face: -1 }], [8.7, GRANDMA_STOOL, -STOOL, { face: -1 }], [9.2, GRANDMA_STOOL + 20, 0, { hop: 8, face: 1 }], [10.5, GLADE.house - 2, 0, { face: 1 }], [10.7, GLADE.house, 0, { o: 0 }],
  [BACK, GLADE.house, 0, { o: 0, face: -1 }], [BACK + 0.2, GLADE.house - 4, 0, { face: -1 }], [BACK + 0.9, 402, 0, { face: -1 }], [30.2, 402, 0, { face: -1 }], [30.4, 402, 0, { face: 1 }], [SECONDS, 402, 0, { face: 1 }],
]
/** The magpie: the middle of her body. She dives from the crown of the pine */
const magpieWay: Track = [
  [14.4, 60, -250], [SNATCH, HERO_STOOL - 27, -34], [15.6, HERO_STOOL - 26, -70], [16.3, 226, -120], [DROP, 292, -142], [LANDS, 340, -172], [21.9, 418, -262, { s: 0.2 }],
]
const stirred = (t: number): Held => {
  const swing = Math.sin(t * 3.6)
  return { x: GLADE.pot + 9 + swing * 7, y: -50 + Math.cos(t * 3.6) * 1.5, r: 125 + swing * 7 }
}
/** In the pot, at his mouth, in his paws; later the magpie has it */
const spoonAt = (t: number): Held => {
  const hero = poseAt(heroWay, t)
  const start = stirred(5.1)
  if (t < 5.1) return stirred(t)
  if (t < TRUST + 0.7) return poseAt([[5.1, start.x, start.y, { r: start.r }], [TASTE, HERO_STOOL + 43, -STOOL - 28, { r: 171 }], [6.8, HERO_STOOL + 43, -STOOL - 28, { r: 171 }], [TRUST, GLADE.pot + 4, -62, { r: 200 }], [TRUST + 0.7, HERO_STOOL + PAWS, -STOOL - 30, { r: 270 }]], t)
  return { x: hero.x + PAWS, y: hero.y - 30, r: 270 + Math.sin(t * 2) * 2 }
}
/** Down from the sky from side to side, into his paws, later into the backpack */
const featherAt = (t: number) => {
  if (t < 21.5) {
    const k = ramp(t, 18.1, 21.5) * 0.6 + Math.min(1, Math.max(0, (t - 18.1) / 3.4)) * 0.4
    return { x: 352 + Math.sin((t - 18.1) * 2.7) * 26 * (1 - k * 0.6), y: -206 + k * 200, r: 90 + Math.cos((t - 18.1) * 2.7) * 48 * (1 - k * 0.7), s: 1 }
  }
  const hero = poseAt(heroWay, t)
  const p = poseAt([[21.5, 352, -6, { r: 95 }], [22, 38, -12, { r: 32 }], [27, 38, -14, { r: 24 }], [27.5, 2, -58, { r: -10 }], [27.9, -7, -26, { r: -6, s: 0.6 }]], t)
  return t < 22 ? { ...poseAt([[21.5, 352, -6, { r: 95 }], [22, hero.x + 38, -12, { r: 32 }]], t) } : { x: hero.x + p.x, y: hero.y + p.y, r: p.r, s: p.s }
}

export const FOREST_OPENING: Tale = {
  seconds: SECONDS,
  leaves: [29.9, 31.7],
  captions: [
    [0, 'Сьогодні бабуся варить кашу на весь ліс!'], [4.1, 'Найсмачніше виходить саме цією ложкою.'], [7.6, '«Потримай, Мандрику! Я по сіль.»'], [11.1, 'Ой! А чия це тінь?'],
    [14.6, 'Сороко, стривай! Це бабусина ложка!'], [18.8, 'Навіщо ж Сороці дерев\'яна ложка?'], [22.4, '«Пробач, бабусю. Не втримав…»'], [26.7, 'Повернемо ложку до вечері?'],
  ],
  cam: [
    [0, 236], [3.5, 236], [4.6, 268, 0, { s: 1.6 }], [7.4, 268, 0, { s: 1.6 }], [8.6, 272, 0, { s: 1.45 }], [11, 262, 0, { s: 1.45 }], [14.4, 238], [21.6, 240], [22.8, 354, 0, { s: 1.5 }], [SECONDS, 354, 0, { s: 1.5 }],
  ],
  happy: t => t < 11.6 || t > 26.3,
  hero: heroWay,
  still: [SNATCH, 19.9],
  night: t => 0.12 * during(t, 11.2, 15.4, 0.9),
  back: (t) => {
    const g = poseAt(grandmaWay, t)
    const hero = poseAt(heroWay, t)
    const spoon = spoonAt(t)
    const holds = t < TRUST + 0.4
    const nod = t > 25 && t < 26.2 ? Math.sin((t - 25) * 10) * 5 : 0
    const pat = during(t, 25, 26.3)
    const wave = during(t, 27.4, SECONDS + 9)
    const bird = poseAt(magpieWay, t)
    // two little heads look out of the nest: nobody notices them the first time
    const peep = during(t, 1.2, 3.2, 0.5)
    return [
      ...gladeBack(false),
      ...brood(GLADE.pine + NEST.x, G + NEST.y, i => (i === 1 || i === 3 ? peep : 0) * 0.8, i => (i === 1 ? pulse(t, 1.7, 2.7) : 0)),
      // she grows small over the wood
      ...(t > LANDS && t < 21.9 ? magpie(bird.x, bird.y, { t, loot: 'nothing', s: bird.s }) : []),
      { x: HERO_STOOL, y: G, art: STUMP(STOOL, 15) }, { x: GRANDMA_STOOL, y: G, art: STUMP(STOOL, 15) },
      fire(t), { x: GLADE.pot, y: G, art: POT(1) }, ...steam(t, GLADE.pot, -46),
      ...(t < TRUST ? spoonItems(spoon, t > 5.2 && t < TASTE + 0.5 ? 'porridge' : 'nothing', ramp(t, 5.2, 5.5) * (1 - ramp(t, TASTE + 0.2, TASTE + 0.5))) : []),
      grandma({
        x: g.x, y: g.y, face: g.face, o: g.o, r: -nod, step: g.moving ? t * 13 : undefined, mood: t < 11 || t > 25 ? 'happy' : 'calm',
        arm: holds ? grip(spoon) : pat > 0.1 ? { x: hero.x + 26, y: hero.y - 50 + Math.sin(t * 12) * 2 } : t > BACK && t < 25 ? { x: g.x - 24, y: -20 } : wave > 0.5 && t < SECONDS ? { x: g.x + g.face * 20, y: -52 + Math.sin(t * 9) * 5 } : undefined,
      }),
      // the salt
      ...(t > BACK + 0.2 && t < 25 ? [{ x: g.x - 24, y: G - 10, art: [fill('M-7 0Q-10 -12 -3 -15H3Q10 -12 7 0Z', '#fff'), fill('M-4 -15Q-7 -20 0 -20Q7 -20 4 -15Z', '#fff'), { d: 'M-4 -15H4', stroke: '#e5484d', w: 2 }] }] : t >= 25 ? [{ x: 420, y: G + 10, art: [fill('M-7 0Q-10 -12 -3 -15H3Q10 -12 7 0Z', '#fff'), fill('M-4 -15Q-7 -20 0 -20Q7 -20 4 -15Z', '#fff'), { d: 'M-4 -15H4', stroke: '#e5484d', w: 2 }] }] : []),
    ]
  },
  front: (t) => {
    const hero = poseAt(heroWay, t)
    const bird = poseAt(magpieWay, t)
    const feather = featherAt(t)
    // over the glade from left to right, back again and larger, and then she is here
    const shade = t < 12.9 ? { x: -90 + ramp(t, 11.2, 12.9) * 640, s: 1, flip: false } : { x: 520 - ramp(t, 13.1, 14.5) * 480, s: 1.35, flip: true }
    const taken = t > SNATCH
    return [
      ...(t > 11.2 && t < 14.5 ? [{ x: shade.x, y: G + 12, s: shade.s, flip: shade.flip, art: [fill(`${oval(0, 0, 30, 6)}${oval(30, -1, 13, 4.5)}M-22 -3L-92 -5L-92 5L-22 4ZM12 -3L-22 -22L-34 -20L-12 0L-34 22L-20 24L14 4Z`, '#3b2a4f', 0.32)] }] : []),
      // the spoon in his paws
      ...(t >= TRUST && !taken ? spoonItems(spoonAt(t)) : []),
      ...(t > TRUST + 0.9 && t < TRUST + 1.9 ? [{ x: HERO_STOOL + PAWS, y: G - STOOL - 58, s: pulse(t, TRUST + 0.9, TRUST + 1.9), r: t * 60, art: [fill('M0 -12L2.700 -2.700L12 0L2.700 2.700L0 12L-2.700 2.700L-12 0L-2.700 -2.700Z', '#fff')] }] : []),
      ...(t > 14.4 && t <= LANDS ? magpie(bird.x, bird.y, { t, loot: taken ? 'nothing' : undefined }) : []),
      table(),
      ...GLADE.bowls.map((x, i): Item => {
        // the last one he brings himself
        if (i !== 4) return { x, y: G + TABLE_Y, art: BOWL(0) }
        const put = ramp(t, 1.35, 1.7)
        return { x: hero.x * (1 - put) + x * put + (1 - put) * 2, y: (G + hero.y - 52) * (1 - put) + (G + TABLE_Y) * put - Math.sin(put * Math.PI) * 14, art: BOWL(0) }
      }),
      ...(t > 18.1 && t < 27.9 ? [{ x: feather.x, y: G + feather.y, r: feather.r, s: feather.s, art: MAGPIE_FEATHER }] : []),
      // what he tells her, in pictures
      ...thought(296, -98, during(t, TRUTH, 25.2), (x, y) => [...magpie(x - 6, y + 1, { t: t * 0.6, loot: 'nothing', s: 0.36 })]),
      ...shout('М-м-м!', 246, 122, t, 2.9, '#ffe08a', 26), ...shout('Мням!', 236, 120, t, TASTE + 0.5, '#ffe08a', 24), ...shout('Клац!', 214, 110, t, SNATCH, '#fff', 30), ...shout('Ой-ой!', 300, 40, t, 16.2, '#ffe08a', 32), ...shout('Бух!', 360, 142, t, LANDS, '#fff', 32),
      ...word('?', HERO_STOOL + 14, 112, during(t, 12.4, 14.4), '#fff', 34), ...word('…', 322, 134, during(t, 20.7, 22.2), '#fff', 36),
      ...shout('Буває!', 404, 122, t, 25.3, '#ffc3d2', 24), ...shout('Знайду!', 326, 128, t, 26.5, '#ffe08a', 24), ...word('Допоможеш?', 340, 128, during(t, 27.7, 29.9), '#ffe08a', 27),
    ]
  },
}
