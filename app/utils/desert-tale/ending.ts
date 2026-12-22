import type { Room, Tale } from '../run'
import type { Item, Track } from '../stage'
import { during, word } from '../forest-glade'
import { drop, mix, pulse } from '../forest-kit/draw'
import { NIGHT_STARS } from '../forest-night'
import { shout } from '../run'
import { STAGE, both, fill, line, oval, poseAt, ramp } from '../stage'
import { BOARD_AT, BOARD_TIP, CHAIN, CHAIN_LINK, CROC, CROC_BALL, CROC_LOW, CROC_SWIMS, DIVING_BOARD, MOUND, SIGN, crown, net, spray } from './croc'
import { BAT, BEETLE, BULK, BUTTERFLY, DZEN, GOTSA, HAT_AT, HOUSE, POVOLI, SHTRYK, SKY_HIGH, SPIDER, STRAW_HAT, SWALLOW, mriaka, rope, snores, web } from './friends'
import { BANANA, BANANA_WHOLE, DAY_SKY, PALM_H, PALM_X, PEEL, POND, SAND, UNDER_LEAF, corners, hills, lake, leafShift, meadow, nearPalm, palm, plants, rainbow, reeds, shower, skyOver, thicket, wading } from './oasis'
import { HER, STONE } from './opening'

/**
 * How the tale of the desert ends (docs/worlds/desert-tale.md): the cloud is whole and wakes up. A chain falls out of her side, as in an
 * old cistern; Мандрик pulls it, it gurgles in her, and it rains, first a few drops, then over the whole oasis. The rain knocks at the shell, the friends come back, one after another and each in his own
 * funny way. The cloud stays over the oasis.
 */
const G = STAGE.ground
const END = 44.2
const WAKE = 6.4
/** The chain comes down, he hangs on it, he pulls it, it rains */
const CHAIN_DOWN = 8.4
const GRAB = 10.1
const PULL = 11.6
const RAIN = 13.2
const KNOCK = 15.4
const OUT = 17.9
/** The lizard comes under the sand, looks out, jumps — and the green begins under her */
const DIGS = 19.4
const PEEKS = 21.2
const BURST = 22.4
const GREEN = 22.7
const TOSS = 23.8
/** One after another, so that there is always one thing to look at. First Мережка weaves a house for herself */
const WEAVES = 25.5
const WOVEN = 28
/** Then Дзень eats a banana on his palm; by the way, without a close-up */
const BANANAS = 29.1
/** Then Бовть: comes, puts the board, is up in the air, is in the water */
const COMES = 31.3
const BOARD_DOWN = 32.9
const JUMP = 35.1
const SPLASH = 36.9
/** And the rainbow at the very end */
const BOW = 38.4
const PARTY = 40
/** They dance when it gets green and at the feast; between that they sit and look */
const dance = (t: number) => ramp(t, GREEN + 0.4, GREEN + 0.8) * (1 - during(t, WEAVES - 0.2, BOW, 0.4))

const BEFORE_DAWN: Room = {
  wall: '#7f7fc0', sky: ['#3f4d9c', '#9a8fd0', '#ffd6ae'], stripe: '', floor: '#e9c690', board: '#f6dcae', pit: SAND.edge,
  far: (c, w) => NIGHT_STARS(c, w, 26),
  decor: () => [],
}

/** Where the handle of the chain hangs when nobody pulls it */
const HANDLE = { x: 286, y: -62 }
/** How far the chain is pulled out: once for nothing, and then — click! */
const pulled = (t: number) => pulse(t, GRAB + 0.45, GRAB + 0.95) * 5 + ramp(t, PULL - 0.08, PULL + 0.08) * 15 * (1 - ramp(t, RAIN + 0.3, RAIN + 0.5))
const heroKeys: Track = [
  [0, 480, 0, { face: -1 }], [4, HANDLE.x + 9, -2, { hop: 7, hops: 7, face: -1 }], [GRAB - 0.4, HANDLE.x + 9, -2, { face: -1 }], [GRAB, HANDLE.x + 9, HANDLE.y + 25, { r: 58, face: -1 }], [RAIN + 0.3, HANDLE.x + 9, HANDLE.y + 25, { r: 58, face: -1 }], [RAIN + 0.45, HANDLE.x + 9, HANDLE.y + 25, { face: -1 }],
  // over the shell with one jump, to the other side of it
  [RAIN + 1.35, 169, -2, { hop: 40, face: -1 }], [RAIN + 1.5, 169, -2, { face: 1 }], [END, 169, -2, { face: 1 }],
]
const heroWay: Track = (t) => {
  const p = poseAt(heroKeys, t)
  const hangs = t > GRAB && t < RAIN + 0.3
  const swings = hangs ? Math.sin((t - GRAB) * 5) * 9 : 0
  const glad = Math.abs(Math.sin(t * 4.2 + 1)) * 6 * dance(t)
  return { ...p, r: p.r + swings, y: p.y - glad + (hangs ? pulled(t) : 0) }
}
const tihonWay: Track = [[0, 540, 0, { face: -1 }], [4.2, 334, -2, { face: -1 }], [RAIN + 0.4, 334, -2, { face: -1 }], [RAIN + 2, 220, -2, { face: -1 }], [RAIN + 2.15, 220, -2, { face: 1 }], [END, 220, -2, { face: 1 }]]
/** The top of the big palm */
const TOP = { x: PALM_X + 14, y: -PALM_H - 4 }
const SKY = { x: 236, y: -122 }
const cloudWay: Track = [
  [0, SKY.x, SKY.y, { s: 1.1 }], [RAIN + 1, SKY.x, SKY.y, { s: 1.1 }], [KNOCK, SKY.x, SKY.y - 14, { s: 1.24 }], [JUMP - 1, SKY.x, SKY.y - 14, { s: 1.24 }], [JUMP, 196, SKY.y - 22, { s: 1.14 }], [BOW + 1, 196, SKY.y - 22, { s: 1.14 }], [BOW + 2.4, SKY.x, SKY.y - 40, { s: 1.24 }],
]
/** They lead her by a string, as a balloon: she sleeps and floats a little behind */
const hand = (t: number) => {
  const h = poseAt(heroWay, t)
  return { x: h.x + 12 * h.face, y: h.y - 24 }
}
const cloudAt = (t: number) => {
  const c = poseAt(cloudWay, t)
  const k = ramp(t, 3.4, 5.2)
  return { x: mix(poseAt(heroWay, Math.min(t, 4)).x + 22, c.x, k), y: mix(c.y + 4 + Math.sin(t * 2.6) * 4, c.y, k), s: mix(1, c.s, k) }
}
/** The bump runs under the sand from the right, stops by the stone and trembles */
const moundWay: Track = [[DIGS, 560, 42], [PEEKS, STONE.x + 6, 42], [BURST + 0.2, STONE.x + 6, 42]]

/** Grains behind the bump */
const dust = (x: number, k: number): Item => ({ x: x + k * 26, y: G + 36 - Math.sin(k * Math.PI) * 14, o: 1 - k, art: [fill(oval(0, 0, 3.4), '#e8c184')] })

export const DESERT_ENDING: Tale = {
  seconds: END,
  room: BEFORE_DAWN,
  captions: [
    [0, 'Ми зібрали хмаринку!'], [3.2, 'А вона міцно спить…'], [WAKE, '«Ой, я знову ціла!»'], [CHAIN_DOWN + 0.5, '«Щоб пішов дощ, смикніть ланцюжок!»'], [RAIN - 0.2, 'Крап-крап — і ось він, дощик!'], [KNOCK + 0.4, '«Тук-тук!» — «Хто там?» — «Дощ!»'], [DIGS, 'А хто це біжить під піском?'], [GREEN - 0.2, 'І все зазеленіло!'], [WEAVES - 0.1, 'Павучок плете собі хатку.'], [COMES, 'А Бовть приніс трамплін!'], [BOW, 'Ого, яка веселка!'],
    [PARTY + 1, 'Оаза знову цвіте!'],
  ],
  cam: [
    [0, 244, 0, { s: 0.96 }], [5.2, 244, 0, { s: 0.96 }], [WAKE + 0.4, 244, -36, { s: 1.4 }], [RAIN + 0.4, 244, -36, { s: 1.4 }], [RAIN + 1.5, 236, -20, { s: 1.1 }], [KNOCK - 0.1, 236, -4, { s: 1.75 }], [OUT + 0.9, 236, -4, { s: 1.75 }], [DIGS + 0.4, 224, 0, { s: 1.04 }], [PEEKS + 0.1, 178, 0, { s: 1.5 }], [BURST, 178, 0, { s: 1.5 }],
    [GREEN + 0.7, 244, 0, { s: 0.96 }],
  ],
  happy: t => t < 4.6 || (t > WAKE && t < CHAIN_DOWN) || t > RAIN,
  hero: heroWay,
  friend: { who: 'snail', track: tihonWay },
  back: (t) => {
    const day = ramp(t, 8, 15)
    const green = ramp(t, GREEN, GREEN + 3)
    const water = ramp(t, GREEN - 0.4, GREEN + 2.2)
    const alive = ramp(t, GREEN + 0.6, GREEN + 2.4)
    const c = cloudAt(t)
    // click — and she fills with water; then it rains, and she is white again
    const full = ramp(t, PULL + 0.2, RAIN) * (1 - ramp(t, RAIN + 0.6, KNOCK))
    const life = ramp(t, WAKE - 0.2, WAKE + 1.4)
    const sway = Math.sin(t * 1.3) * 2 + pulse(t, SPLASH, SPLASH + 1.2) * 12
    const waves = during(t, WAKE + 0.3, CHAIN_DOWN - 0.4)
    // the chain falls out of her other side, and goes back when the rain has begun
    const chain = ramp(t, CHAIN_DOWN, CHAIN_DOWN + 0.4) * (1 - ramp(t, RAIN + 0.4, RAIN + 0.8))
    const inside = c.y - 30
    const bounce = during(t, CHAIN_DOWN + 0.6, CHAIN_DOWN + 1.3, 0.1) * Math.sin((t - CHAIN_DOWN) * 22) * 4 * (1 - ramp(t, CHAIN_DOWN + 0.6, CHAIN_DOWN + 1.3))
    return [
      ...skyOver(DAY_SKY, day),
      { x: 336, y: mix(G + 10, 26, ramp(t, 9, 19)), o: ramp(t, 9, 11), art: [fill(oval(0, 0, 60), 'glow'), fill(oval(0, 0, 21), '#fff3b8')] },
      ...hills(1, day * mix(0.35, 1, green)),
      ...rainbow(ramp(t, BOW - 0.2, BOW + 1.6)),
      ...thicket(green), ...meadow(green), ...plants(green),
      { x: 560, y: G - 2, art: palm(120, alive, sway) }, { x: -70, y: G - 2, art: palm(104, alive, sway) },
      { x: PALM_X, y: G, art: palm(PALM_H, alive, sway, 1, 'bananas') },
      ...lake(water, t), ...reeds(green, sway * 0.5),
      ...(chain > 0.02 ? [{ x: HANDLE.x, y: G + inside + pulled(t) + bounce, r: t > GRAB && t < RAIN + 0.4 ? Math.sin((t - GRAB) * 5) * -2.5 : 0, art: CHAIN(((HANDLE.y - inside) / CHAIN_LINK) * chain) }] : []),
      { x: c.x, y: G + c.y + Math.sin(t * 2) * 2 * (1 - chain) + pulled(t) * 0.25, r: pulled(t) * 0.35, s: c.s * (1 + full * (0.09 + Math.sin(t * 11) * 0.015)), art: mriaka({ life, full, tint: 1 - ramp(t, WAKE, WAKE + 2), mood: t < WAKE ? 'asleep' : t < WAKE + 0.4 || (t > PULL && t < PULL + 0.7) ? 'wow' : 'happy', wave: waves > 0.05 ? 0.5 + Math.sin(t * 12) / 2 : t > PARTY + 1.6 ? 0.5 + Math.sin(t * 8) / 2 : 0 }) },
    ]
  },
  front: (t) => {
    const green = ramp(t, GREEN, GREEN + 3)
    const glad = t > GREEN + 1
    /** They sit down in the shade again, everybody at the old place; and dance only at the feast */
    const feast = t > PARTY
    const hop = (i: number, k = 1) => Math.abs(Math.sin(t * 4.2 + i)) * 8 * k * dance(t)
    const comes = (x: number, y: number, from: number, at: number, i: number): { x: number, y: number, moving: boolean } => {
      const k = ramp(t, at, at + 2.4)
      const moving = k > 0 && k < 1
      return { x: mix(from, x, k), y: y - (moving ? Math.abs(Math.sin(t * 9 + i)) * 6 : 0), moving }
    }
    const mood = glad || (t > WAKE && t < CHAIN_DOWN) || (t > RAIN && t < DIGS) ? 'happy' as const : t > PULL && t < RAIN ? 'wow' as const : 'calm' as const
    const shtryk = comes(78, 16, -80, 0.6, 2)
    const dzen = comes(109, 4, -110, 1, 3)
    const bulk = comes(398, -2, 590, 2, 4)
    const beetle = comes(424, 16, 610, 1.6, 0)
    // the palm stands up and throws Дзень who has been holding its leaf: he lands on its top, right by the bananas
    const fly = ramp(t, TOSS, TOSS + 0.1) * Math.min(1, (t - TOSS) / 1.7)
    const air = fly > 0 && fly < 1
    const dzenAt = { x: mix(dzen.x, TOP.x, fly), y: mix(dzen.y, TOP.y, fly) - 4 * 96 * fly * (1 - fly), r: air ? fly * 360 : 0 }
    const bat = poseAt([[0.4, -60, -190], [2.6, 112, -60], [2.7, 112, -98, { r: 180 }], [END, 112, -98, { r: 180 }]], t)
    const batFlies = t < 2.7
    const swallow = (i: number): Item => {
      const a = t * 1.5 + i * 2.6
      const k = ramp(t, 1 + i * 0.4, 4 + i * 0.4)
      return { x: mix(600, 346 + Math.cos(a) * 24, k), y: G + mix(-220, -182 + Math.sin(a) * 18, k) - during(t, JUMP - 0.4, SPLASH, 0.6) * 62, s: 0.85, flip: k < 1 || Math.sin(a) > 0, art: SWALLOW(i ? '#ffb35c' : '#ff7f6a', 0.5 + 0.5 * Math.sin(t * 17 + i * 2), glad ? 'happy' : 'calm') }
    }

    // Пані Поволі
    const tuck = 1 - ramp(t, OUT - 0.4, OUT + 0.1)
    const wet = ramp(t, GREEN + 0.8, GREEN + 2.2)
    const lifted = pulse(t, SPLASH, SPLASH + 1.5)
    const right = t > COMES + 0.6
    const side = right ? 1 : -1
    const her = { x: HER.x, y: HER.y + wet * 3 + Math.sin(t * 2) * wet - lifted * 44, r: lifted * side * -8 }
    const knocks = [KNOCK, KNOCK + 0.55, KNOCK + 0.8]
    const jolt = knocks.reduce((sum, at) => sum + pulse(t, at, at + 0.22), 0)
    const hat = { x: her.x + side * mix(HAT_AT.x, -8, tuck), y: her.y + mix(HAT_AT.y, -40, tuck) - pulse(t, OUT - 0.4, OUT + 0.4) * 16 - pulse(t, SPLASH + 0.1, SPLASH + 1.7) * 60, r: side * -tuck * 8 + pulse(t, SPLASH + 0.1, SPLASH + 1.7) * 160 }
    const signOff = ramp(t, OUT - 0.2, OUT + 0.6)

    // Гоца
    const mound = poseAt(moundWay, t)
    const peek = ramp(t, PEEKS + 0.2, PEEKS + 0.5)
    const leap = ramp(t, BURST, BURST + 0.8)
    const gotsa = { x: mix(STONE.x + 6, STONE.x - 2, leap), y: mix(92 - peek * 27, STONE.y - 3, leap) - Math.sin(leap * Math.PI) * 74 - (leap >= 1 ? hop(1) : 0) }

    // Бовть
    const croc = poseAt([[COMES, 580, 32], [BOARD_DOWN - 0.2, 420, 32, { hop: 6, hops: 5 }], [BOARD_DOWN + 0.3, 420, 32], [BOARD_DOWN + 0.8, 414, BOARD_TIP.y, { hop: 26 }], [BOARD_DOWN + 1.5, BOARD_TIP.x, BOARD_TIP.y]], t)
    const carried = 1 - ramp(t, BOARD_DOWN - 0.2, BOARD_DOWN + 0.05)
    const bounce = t > BOARD_DOWN + 1.5 && t < JUMP ? Math.abs(Math.sin((t - BOARD_DOWN - 1.5) * Math.PI / 0.7)) : 0
    const bend = t > BOARD_DOWN + 0.8 && t < JUMP ? 6 - bounce * 8 : t < JUMP + 1 ? Math.sin((t - JUMP) * 30) * 6 * (1 - ramp(t, JUMP, JUMP + 1)) : 0
    const k = Math.min(1, (t - JUMP) / (SPLASH - JUMP))
    const jump = { x: mix(BOARD_TIP.x, 322, k), y: mix(BOARD_TIP.y, POND.y, k) - 4 * 178 * k * (1 - k) }
    const swims = { x: 324, y: POND.y + 6 + Math.sin(t * 3) * 1.5 - hop(5, 0.6) }
    const boom = (t - SPLASH) / 1.7

    // Дзень picks a banana; the peel falls down and becomes a hat
    const eaten = ramp(t, BANANAS + 0.5, BANANAS + 1.6)
    const chews = t > BANANAS + 0.4 && t < BANANAS + 1.7 ? Math.sin(t * 13) : 0
    const falls = ramp(t, BANANAS + 1.7, BANANAS + 2.4)
    const paw = { x: TOP.x + 17, y: TOP.y - 4 + chews }
    const peel = { x: mix(paw.x, shtryk.x - 18, falls), y: mix(paw.y, -34, falls ** 1.4), r: falls * 350 }

    const c = cloudAt(t)
    // the net has done its work: it stands on the skate of Тихон as a flag
    const snail = poseAt(tihonWay, t)
    const flag = { x: snail.x - (snail.face < 0 ? 12 : 10) * snail.face, y: snail.y - 14 }
    const limp = during(t, 4, RAIN + 0.6, 0.6)
    // the string they lead her by; she has woken up — and it slips off her and falls down
    const slips = ramp(t, WAKE + 0.2, WAKE + 0.7)
    const held = hand(t)
    const moth = ramp(t, BOW + 0.4, BOW + 2.4)
    const gurgling = t > PULL + 0.25 && t < RAIN + 0.1
    const pours = 1 - ramp(t, WEAVES - 1.4, WEAVES + 0.2)
    // Мережка: goes round and round with her thread, and at last sits in the middle
    const weaving = (t - WEAVES) / (WOVEN - WEAVES)
    const palmSway = Math.sin(t * 1.1) * 1.6 - pulse(t, SPLASH, SPLASH + 1.2) * 7
    // a fresh web after the rain: with drops, as soon as it is ready
    const house = web(weaving, { dew: ramp(t, WOVEN - 0.3, WOVEN + 0.4), shift: leafShift(palmSway) })
    const climbs = ramp(t, WEAVES - 0.5, WEAVES)
    const lives = { x: mix(UNDER_LEAF.x, HOUSE.x + house.at.x, climbs), y: mix(UNDER_LEAF.y - (1 - ramp(t, 0.8, 3.4)) * 350 + during(t, 3, 4.6, 0.3) * Math.sin(t * 7) * 5, HOUSE.y + house.at.y, climbs) - (t > WOVEN ? Math.abs(Math.sin(t * 4.2)) * 3 : 0) }
    return [
      { x: flag.x, y: G + flag.y, s: 0.86, flip: snail.face < 0, r: -8 + Math.sin(t * 3) * 1.5, art: net(0, Math.sin(t * 4) * 3 + limp * 20) },
      swallow(0), swallow(1),
      { x: bulk.x, y: G + bulk.y - hop(4), flip: true, art: BULK(mood, bulk.moving || hop(4) > 1 ? 0.5 + 0.5 * Math.sin(t * 14) : undefined) },
      { x: dzenAt.x, y: G + dzenAt.y + chews * 0.8 - (air ? 0 : hop(3, 0.8)), r: dzenAt.r, s: 0.95, art: DZEN },
      { x: shtryk.x, y: G + shtryk.y - hop(2, 0.6), art: SHTRYK(mood, t * 4) },
      { x: beetle.x, y: G + beetle.y - hop(0), flip: beetle.moving, art: BEETLE(mood, Math.sin(t * 7) * (glad ? 1 : 0.2)) },
      // the bat: upside down, as always
      { x: bat.x, y: G + bat.y, r: bat.r, s: 0.9, art: BAT(batFlies ? 0.6 + 0.4 * Math.sin(t * 16) : feast ? 0.25 + 0.2 * Math.sin(t * 8) : 0, mood) },
      ...(t > BANANAS - 0.4 && t < BANANAS + 1.7 ? [{ x: paw.x, y: G + paw.y, s: 0.9 * ramp(t, BANANAS - 0.4, BANANAS - 0.1), r: -16, art: t < BANANAS + 0.3 ? BANANA_WHOLE : BANANA(eaten) }] : []),
      ...(falls > 0 ? [{ x: falls < 1 ? peel.x : shtryk.x - 18, y: G + (falls < 1 ? peel.y : shtryk.y - 50 - hop(2, 0.6)), r: falls < 1 ? peel.r : -10 + Math.sin(t * 3) * 3, s: 0.95, art: PEEL }] : []),
      // the board and its owner
      ...(t > COMES
        ? [
            { x: mix(BOARD_AT.x, croc.x + 6, carried), y: G + mix(BOARD_AT.y, croc.y - 30, carried), r: carried * -5, art: DIVING_BOARD(bend) },
            ...(t < JUMP + 0.45
              ? [{ x: t < JUMP ? croc.x : jump.x, y: G + (t < JUMP ? croc.y + bend - bounce * 20 : jump.y), flip: true, art: CROC('happy', t < BOARD_DOWN + 1.4 ? (carried > 0.1 ? 1 : 0) : 1, croc.moving ? t * 14 : 0) }]
              : t < SPLASH ? [{ x: jump.x, y: G + jump.y - 18, r: (t - JUMP) * -250, flip: true, art: CROC_BALL }] : []),
            // first only the eyes, and then all of him
            ...(t > SPLASH + 2.3 ? [{ x: swims.x, y: G + swims.y, flip: true, art: CROC_SWIMS(0.5 + 0.5 * Math.sin(t * 5)) }, wading(swims.x, POND.y + 9, t, 1, 28)] : t > SPLASH + 1 ? [{ x: swims.x, y: G + POND.y + 2, flip: true, s: 0.88, art: CROC_LOW({ look: Math.sin(t * 6) * 1.6 }) }, wading(swims.x, POND.y + 8, t, 1, 40)] : []),
          ]
        : []),
      { x: her.x, y: G + her.y - jolt * 2, r: her.r + jolt * 3, flip: !right, art: POVOLI(t < OUT + 0.7 ? 'wow' : glad || t < DIGS ? 'happy' : 'calm', lifted * 6, tuck) },
      { x: hat.x, y: G + hat.y - jolt * 5, r: hat.r, flip: !right, art: STRAW_HAT },
      ...(wet > 0.02 && lifted < 0.3 ? [wading(her.x, HER.y + 6, t, wet * (1 - lifted * 3), 50)] : []),
      ...(signOff < 1 ? [{ x: HER.x + 4 + signOff * 26, y: G + HER.y - 14 + signOff * 16, r: jolt * 9 + signOff * 70, o: 1 - ramp(signOff, 0.6, 1), art: SIGN }] : []),
      ...(t < WAKE && t > 3.4 ? snores(t, c.x - 40, G + c.y - 56, ramp(t, 3.4, 3.8) * (1 - ramp(t, WAKE - 0.4, WAKE))) : []),
      ...(t > OUT - 3 && t < OUT - 0.9 ? snores(t, HER.x + 46, G + HER.y - 34, 1 - ramp(t, KNOCK - 0.1, KNOCK + 0.1)) : t < 5.4 ? snores(t, HER.x - 30, G + HER.y - 34, 0.9 * (1 - ramp(t, 3, 3.6))) : []),
      // the drops knock at the shell
      ...knocks.flatMap((at, i): Item[] => {
        const f = (t - at + 0.45) / 0.45
        const x = HER.x + [6, -14, 16][i]!
        return f <= 0 ? [] : f < 1 ? [{ x, y: G - 112 + f * f * 102, s: 1.7, art: [drop(0, 0, 4, '#4fb0e4')] }] : spray(x, HER.y - 40, t, at, 6, 26, 26, () => [drop(0, 0, 2.2, '#5bbbe8')], 0.5)
      }),
      // a warm stone by the water, and who comes out of the sand there
      { x: STONE.x, y: G + STONE.y, art: [fill(oval(0, 1, 27, 9), '#a98c78'), fill(oval(-1, -2, 25, 7.5), '#d3b8a0'), fill(oval(-7, -4, 9, 2.6), '#ecd8c4')] },
      ...(peek > 0 ? [{ x: gotsa.x, y: G + gotsa.y, s: 0.88, r: leap > 0 && leap < 1 ? leap * 360 : 0, art: GOTSA(t * (glad ? 8 : 0), 'happy').slice(leap > 0 ? 0 : 5) }] : []),
      ...(t > DIGS && t < BURST + 0.15 ? [{ x: mound.x + (t > PEEKS ? Math.sin(t * 40) * 1.2 : 0), y: G + mound.y + 8, s: 1.25, art: MOUND(t) }] : []),
      ...(t > DIGS && t < PEEKS + 0.3 ? [0, 1, 2, 3].map(i => dust(mound.x + 26, (t * 3 + i / 4) % 1)) : []),
      ...spray(STONE.x + 6, 40, t, BURST, 22, 92, 66, i => [fill(oval(0, 0, 2.6 + (i % 3)), i % 2 ? '#e3b26c' : '#f3d79c')], 1.1),
      ...(slips < 1
        ? [{ o: 1 - ramp(slips, 0.6, 1), art: [line(`M${held.x} ${G + held.y}Q${mix(held.x, c.x + 4, 0.5) + 9 + Math.sin(t * 3) * 5 + slips * 14} ${G + mix(held.y, mix(c.y, held.y + 14, slips), 0.45) + 8} ${mix(c.x + 4, held.x - 16, slips)} ${G + mix(c.y + 1, held.y + 22, slips)}`, '#e0655f', 2.4)] }]
        : []),
      // the butterfly that began it all sits down on the net, and is afraid of nobody
      ...(moth > 0 ? [{ x: mix(-40, flag.x, moth) + (moth < 1 ? Math.sin(t * 4) * 10 : 0), y: G + mix(-150, flag.y - 70, moth), s: 0.8, r: moth < 1 ? Math.sin(t * 5) * 14 : -14, o: ramp(moth, 0, 0.1), art: BUTTERFLY(0.5 + 0.5 * Math.sin(t * (moth < 1 ? 20 : 3))) }] : []),
      ...(gurgling
        ? [0, 1, 2, 3, 4].map((i): Item => {
            const k = (t * 1.6 + i / 5) % 1
            return { x: c.x + (i - 2) * 32 + Math.sin(t * 9 + i) * 4, y: G + c.y - [34, 60, 72, 64, 40][i]! - k * 34, s: 0.6 + k * 0.7, o: Math.sin(k * Math.PI), art: [both(oval(0, 0, 6), '#bfeafb', '#6fc0e4', 1.8), fill(oval(-2, -2, 1.8), '#fff')] }
          })
        : []),
      ...shower(SKY.x, G + SKY.y - 6, t, RAIN, pours),
      // the big splash: a crown of water, drops up to the sky
      ...(boom > 0 && boom < 1 ? [...crown(322, POND.y + 4, boom * 1.15), ...spray(322, POND.y, t, SPLASH, 44, 250, 210, i => [drop(0, 0, 3 + (i % 4), i % 3 ? '#7fd9f0' : '#c9f2fb')], 1.9)] : []),
      nearPalm(ramp(t, GREEN + 0.6, GREEN + 2.4), palmSway),
      { x: HOUSE.x, y: G + HOUSE.y, art: house.art },
      // she comes down her thread from the very top; then ties it to the leaf, and the long part falls down and is gone
      ...rope(lives.x, lives.y, mix(SKY_HIGH, UNDER_LEAF.leaf, ramp(t, 4.4, 5.1)), t, { pull: during(t, 4.4, 5.1, 0.1), o: 1 - climbs }),
      { x: lives.x, y: G + lives.y, s: 0.74, art: SPIDER(mood, t * (weaving > 0 && weaving < 1 ? 20 : glad ? 5 : 1.5)) },
      ...corners(green, Math.sin(t * 1.3) * 2 + pulse(t, SPLASH, SPLASH + 1.2) * 14),
      ...shout('Агов!', 326, 128, t, 5.4, '#fff', 26), ...shout('Ой!', 306, 56, t, WAKE, '#ffc3d2', 22), ...shout('А дощ?', 236, 124, t, WAKE + 1.3, '#a9d8ff', 20), ...shout('Дзелень!', 222, 124, t, CHAIN_DOWN + 0.3, '#dfe7f7', 20),
      ...shout('Смик!', 226, 126, t, GRAB + 0.45, '#fff', 20), ...shout('СМИК!', 222, 126, t, PULL - 0.1, '#ffe08a', 28), ...shout('Буль-буль-буль…', 236, 0, t, PULL + 0.6, '#d6f6ff', 22), ...shout('Крап!', 334, 118, t, RAIN + 0.4, '#d6f6ff', 20), ...shout('Крап-крап!', 330, 112, t, RAIN + 1.2, '#d6f6ff', 24),
      ...shout('Тук!', 262, 146, t, KNOCK, '#d6f6ff', 22), ...shout('Тук-тук!', 262, 142, t, KNOCK + 0.75, '#d6f6ff', 24), ...shout('Хто там?', 306, 164, t, KNOCK + 1.5, '#d9f0b8', 20), ...shout('Дощ!', 250, 130, t, OUT, '#ffe08a', 30),
      ...word('?', 206, 104, during(t, DIGS + 0.6, PEEKS - 0.2), '#ffe08a', 30), ...shout('Ку-ку!', 176, 100, t, PEEKS + 0.4, '#ffe08a', 24), ...shout('Це я!', 212, 104, t, BURST + 0.15, '#fff', 26), ...shout('Ю-ху-у!', 150, 40, t, TOSS + 0.3, '#ffe08a', 28),
      ...shout('Я зараз!', 296, 128, t, COMES + 0.5, '#d9f7a8', 26), ...shout('Бултих!', 236, 60, t, SPLASH + 0.1, '#fff', 46),
      ...shout('Ням!', 128, 62, t, BANANAS + 0.7, '#ffe08a', 18), ...shout('Моя хатка!', 312, 126, t, WOVEN - 0.1, '#e9c9f2', 22), ...shout('Ура-а!', 246, 118, t, PARTY + 0.9, '#ffe08a', 40), ...shout('Дякую!', 236, -36, t, PARTY + 2.2, '#ffc3d2', 28),
    ]
  },
}
