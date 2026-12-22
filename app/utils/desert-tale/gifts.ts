import type { Finale } from '../run'
import type { Item, Shape, Track } from '../stage'
import { SPARK } from '../desert-cave'
import { FENNEC, GOLD, INK, JERBOA, ding } from '../desert-kit'
import { MEERKAT } from '../desert-dawn'
import { WOOL } from '../desert-melons'
import { mix, pulse } from '../forest-kit/draw'
import { SHELL, snail } from '../forest-night'
import { FOLLOW, WAIT, shout } from '../run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from '../stage'
import { BAT, BEETLE, BULK, DZEN, GOTSA, SHTRYK, SPIDER, SWALLOW, snores } from './friends'
import { PIECE, caught, gift } from './led'

/**
 * The finales of the desert (docs/worlds/desert-tale.md): somebody has made something of a piece of the cloud, and that is funny; he gives it
 * away, and something good comes back to him. The piece goes into the net and up to the string.
 */
const G = STAGE.ground
const BLUE = '#a9d8ff'
const WARM = '#ffd9b0'
/** Everybody walks in: Мандрик to `x`, Тихон behind him */
const walks = (x: number, at = 1.4): Track => [[0, WAIT], [at, x], [11, x]]
const follows = (x: number, at = 1.6): Track => [[0, FOLLOW], [at, x], [11, x]]
/** The camera comes a little closer while they talk, and goes back when something big happens */
const closer = (from: number, to: number, x = 246, s = 1.2): Finale['cam'] => [[from, 240], [from + 0.9, x, 0, { s }], [to, x, 0, { s }], [to + 0.9, 240], [11, 240]]
const HEART: Shape[] = [fill('M0 6Q-13 -3 -7 -10Q-2 -13 0 -7Q2 -13 7 -10Q13 -3 0 6Z', '#ff8fb1')]
const hearts = (x: number, y: number, t: number, from: number): Item[] => [0, 1, 2].flatMap((i): Item[] => {
  const k = (t - from - i * 0.35) / 1.3
  return k <= 0 || k >= 1 ? [] : [{ x: x + (i - 1) * 17 + Math.sin(k * 5 + i) * 4, y: y - k * 46, s: 0.6 + k * 0.5, o: 1 - k, art: HEART }]
})

/* ---------- 1. Туманчик stands on his head ---------- */

const flips = (x: number, from: number, start: number, high = -52): Track => [[0, start], [1.4 + from * 0.1, x], [2.4 + from, x], [2.85 + from, x, high, { r: 180, hop: 10 }], [4.7 + from, x, high, { r: 180 }], [5.15 + from, x, 0, { r: 360, hop: 10 }], [5.16 + from, x], [11, x]]
const dizzy = flips(204, 0, WAIT)
const dizzy2 = flips(140, 0.25, FOLLOW, -41)
const MOSS: Shape[] = [both('M-22 8Q-28 -4 -16 -7Q-10 -14 0 -10Q10 -15 17 -7Q28 -4 22 8Q0 12 -22 8Z', '#6fbf73', '#3f8f52', 2.2), line('M-12 0v-4M-4 3v-5M5 1v-5M13 3v-4', '#c4f0b8', 2)]
const pillow = caught(7.1, 0)
const mistFinale: Finale = {
  hero: dizzy,
  still: [2.4, 5.2],
  friend: snail(dizzy2),
  ...pillow,
  cam: closer(1.6, 7.4, 236),
  back: (t) => {
    // head down until he sees what his pillow is, and head down again on the moss
    const up = ramp(t, 5.7, 6.1) * (1 - ramp(t, 9, 9.4))
    const wag = Math.sin(t * 6) * 0.8
    const roll = ramp(t, 8.2, 8.8)
    return [
      ...(t < 6.35 ? [{ x: 300, y: G - 5, s: 1.15, art: PIECE(0) }] : []),
      ...(roll > 0 ? [{ x: mix(160, 300, roll), y: G - 6 - Math.sin(roll * Math.PI) * 26, r: roll * 360, art: MOSS }] : []),
      { x: 300, y: G + mix(-61, 0, up) - Math.sin(up * Math.PI) * 16, r: mix(180, 0, up), s: 1.12, art: BEETLE(t > 9.3 ? 'happy' : t > 5.3 && t < 7.4 ? 'wow' : 'calm', up < 0.1 ? wag : 0) },
    ]
  },
  front: t => [
    ...gift(t, 7.1, { x: 300, y: -5, s: 1.15 }, dizzy, 0),
    ...shout('Добрий ранок!', 300, 106, t, 0.9, BLUE, 24), ...shout('Угору лапками!', 292, 100, t, 1.95, BLUE, 22), ...shout('Ой, твердо!', 182, 112, t, 3.1, '#fff', 26), ...shout('А в мене подушка!', 296, 96, t, 4, BLUE, 22),
    ...shout('Та це ж хмаринка!', 222, 104, t, 5.35, GOLD, 26), ...shout('Візьми мох!', 156, 118, t, 8, BLUE, 24), ...shout('М\'яко!', 300, 104, t, 9.5, GOLD, 30),
  ],
}

/* ---------- 2. Гоца in white slippers ---------- */

const catcher = walks(190)
const slippers = caught(7.5, 1)
const shadeAt = (t: number) => ({ x: mix(178, 306, ramp(t, 5.5, 6.2)), y: mix(-92, -104, ramp(t, 5.5, 6.2)) })
const SLIPPER: Shape[] = [both(`${oval(-4, -3, 8, 5)}${oval(5, -4, 9, 6.5)}`, '#fff', '#b3c1dd', 2.6), fill(`${oval(-4, -3, 8, 5)}${oval(5, -4, 9, 6.5)}`, '#ffeef4'), fill(oval(8, -8, 3.4), '#ffc2d6')]
const slippersFinale: Finale = {
  hero: catcher,
  friend: snail(follows(132)),
  ...slippers,
  float: { track: shadeAt, k: t => ramp(t, 5.3, 5.7) },
  cam: closer(1.4, 6, 248),
  back: (t) => {
    const x = poseAt([[0, 352], [1.9, 306]], t).x
    const bare = [t > 4.3, t > 4.95]
    const hot = t > 4.3 && t < 6.2
    const joy = t > 8.4
    const hop = hot ? Math.abs(Math.sin(t * 9)) * 15 : joy ? Math.abs(Math.sin(t * 6)) * 7 : 0
    const cool = ramp(t, 5.8, 6.4)
    // one slipper flies off, then the other
    const off = [ramp(t, 4.2, 4.6), ramp(t, 4.85, 5.25)]
    return [
      { x: 306, y: G + 5, s: 1, o: cool, art: [fill(oval(0, 0, 56, 10), '#7f8fc8', 0.5)] },
      ...[0, 1].filter(i => t < 6.75 && bare[i]).map((i): Item => ({ x: 306 + (i ? 9 : -7) + (i ? 34 : 50) * off[i]!, y: G - 2 - Math.sin(off[i]! * Math.PI) * 24, r: off[i]! * 360, art: SLIPPER })),
      { x, y: G - hop - (t < 1.9 ? Math.abs(Math.sin(t * 5)) * 2 : 4 * (bare[0] ? 0 : 1)), s: 1.15, art: GOTSA(hot ? t * 18 : joy ? t * 7 : t < 1.9 ? t * 5 : 0, hot ? 'wow' : 'happy') },
      ...[0, 1].filter(i => !bare[i]).map((i): Item => ({ x: x + (i ? 11 : -8), y: G - (t < 1.9 ? Math.max(0, Math.sin(t * 5 + i * Math.PI)) * 4 : 0), art: SLIPPER })),
      ...(joy ? [0, 1].map((i): Item => ({ x: 306 + (i ? 52 : -46), y: G - 40 - ((t * 24 + i * 20) % 40), o: 0.9 - ((t * 24 + i * 20) % 40) / 50, art: [line('M-4 6V-8L6 -11V3', '#fff', 2.6), fill(`${oval(-7, 6, 3.6, 2.8)}${oval(3, 3, 3.6, 2.8)}`, '#fff')] })) : []),
    ]
  },
  front: t => [
    ...gift(t, 7.5, { x: 346, y: -8, s: 0.9 }, catcher, 1, { x: 306, y: -104 }),
    ...shout('Гарні капці?', 304, 106, t, 1.3, WARM, 25), ...shout('Білі… м\'якенькі…', 184, 112, t, 2.35, '#fff', 21), ...shout('Це ж хмаринка!', 226, 96, t, 3.3, GOLD, 27), ...shout('Ай!', 318, 112, t, 4.35, WARM, 28), ...shout('Ай-ай!', 306, 96, t, 5, WARM, 30),
    ...shout('О… не пече!', 290, 60, t, 6.3, BLUE, 26), ...shout('Можна танцювати!', 270, 56, t, 8.9, WARM, 26),
  ],
}

/* ---------- 3. Бульк has had a good breakfast ---------- */

const breakfast = caught(6.9, 2)
/** `k` 1 — round as a ball, 0 — as thin as he is. Without the head */
const TUMMY = (k: number): Shape[] => [
  line('M-4 -5V1M7 -5V1M-4 1h5M7 1h5', '#c9855a', 2.4), both(`M${-13 - k * 12} ${-17 - k * 6}L${-31 - k * 10} ${-14 - k * 5}L${-14 - k * 12} ${-7 - k * 6}Z`, '#c99657', '#a3743c', 2), both(oval(0, -18 - k * 12, 18 + k * 16, 15 + k * 14), '#e8bd7e', '#b8864a', 2),
  fill(`${oval(3, -11 - k * 6, 12 + k * 14, 8 + k * 9)}`, '#fff5e2'), ...(k > 0.4 ? [fill(oval(5, -16, 2.2, 2.6), '#d9b483')] : []),
]
const sneezer = walks(186)
const breakfastFinale: Finale = {
  hero: sneezer,
  friend: snail(follows(128)),
  ...breakfast,
  cam: closer(1.4, 6.6, 246),
  back: (t) => {
    const tickle = pulse(t, 2.9, 3.6) * 0.16 + pulse(t, 3.7, 4.8) * 0.3
    const k = t < 4.8 ? 1 + tickle : 1 - ramp(t, 4.8, 5)
    const up = ramp(t, 8.2, 9.2)
    const a = (t - 8.2) * 2.6
    const p = up > 0 ? { x: 306 - Math.sin(a) * 62 * up, y: G - 84 * up - Math.sin(a * 2) * 14 * up } : { x: 306, y: G - 9 * pulse(t, 4.8, 5.2) - Math.abs(Math.sin(t * 7)) * (t > 5.4 && t < 6.4 ? 10 : 0) }
    const back = up > 0.5 && Math.cos(a) > 0
    const mood = t < 2.8 ? 'happy' : t < 5.3 ? 'wow' : 'happy'
    const flies = up > 0
    return [
      { x: p.x, y: p.y, s: 1.12, flip: !back, r: t > 3.7 && t < 4.8 ? -10 * ramp(t, 3.7, 4.7) : 0, art: flies ? BULK('happy', (Math.sin(t * 16) + 1) / 2) : TUMMY(Math.max(0, k)) },
      ...(flies ? [] : [{ x: p.x - 13.5 * k * 0.5, y: p.y - k * 24, s: 1.12, flip: true, r: t > 3.7 && t < 4.8 ? 14 * ramp(t, 3.7, 4.7) : 0, art: BULK(mood).slice(4) }]),
      // the piece of cloud flies out of him and hangs in the air
      ...(t > 4.85 && t < 6.1 ? [{ x: mix(282, 236, ramp(t, 4.85, 5.3)), y: G + mix(-46, -128, ramp(t, 4.85, 5.3)) + Math.sin(t * 4) * 4, s: ramp(t, 4.85, 5.2), r: (1 - ramp(t, 4.85, 5.4)) * 300, art: PIECE(2) }] : []),
    ]
  },
  front: t => [
    ...gift(t, 6.9, { x: 236, y: -128 }, sneezer, 2),
    ...shout('Я добре поснідав!', 300, 84, t, 1.2, WARM, 23), ...shout('Чимось білим…', 306, 82, t, 2.15, WARM, 21), ...shout('Ап…', 288, 88, t, 3, '#fff', 25), ...shout('ап…', 288, 80, t, 3.8, '#fff', 29), ...shout('АПЧХИ!', 268, 72, t, 4.75, '#fff', 40),
    ...shout('Це ж хмаринка!', 200, 104, t, 5.7, GOLD, 26), ...shout('Ой, як легко!', 304, 106, t, 7.2, WARM, 25), ...shout('Лечу-у-у!', 268, 60, t, 8.9, WARM, 32),
  ],
}

/* ---------- 4. Штрик is a sheep ---------- */

const hugger: Track = [[0, WAIT], [1.4, 186], [2.9, 186], [3.3, 250], [4.5, 250], [5, 196, 0, { face: 1 }], [11, 196]]
const wool = caught(6.7, 3)
const sheepFinale: Finale = {
  hero: hugger,
  friend: { ...snail([[0, FOLLOW], [1.6, 126], [7.7, 126], [8.4, 246], [8.55, 246], [8.56, 246, 0, { o: 0 }], [11, 246, 0, { o: 0 }]]) },
  ...wool,
  cam: closer(1.4, 5.6, 256),
  back: (t) => {
    const o = 1 - ramp(t, 5.4, 5.8)
    const shy = ramp(t, 7, 7.5) * (1 - ramp(t, 8.9, 9.4))
    const x = 306 + 22 * shy - 24 * ramp(t, 9, 9.5)
    const mood = t < 5.2 ? 'happy' : t < 5.9 ? 'wow' : t < 8.8 ? 'sad' : 'happy'
    return [
      { x, y: G - (t < 1.2 ? Math.abs(Math.sin(t * 7)) * 3 : 0), s: 1.25, flip: true, art: [...(o > 0.6 ? SHTRYK(mood).slice(2) : SHTRYK(mood, t * 3)), ...(o > 0 ? WOOL(o) : [])] },
      ...(t > 5.4 && t < 5.95 ? [{ x: mix(330, 300, ramp(t, 5.4, 5.9)), y: G - 46 - 26 * ramp(t, 5.4, 5.9), s: ramp(t, 5.4, 5.8), art: PIECE(3) }] : []),
      // Тихон is in his house: nothing can prick him
      ...(t > 8.55 ? [{ x: 246, y: G - 15 + (t > 9.4 ? Math.sin(t * 8) * 0.8 : 0), s: 1.2, art: SHELL }] : []),
    ]
  },
  front: t => [
    ...gift(t, 6.7, { x: 300, y: -72 }, hugger, 3),
    ...shout('Ме-е! Я вівця', 304, 98, t, 1, '#fff', 25), ...shout('Овець обіймають…', 292, 96, t, 2.05, '#fff', 21), ...shout('Як м\'яко!', 236, 98, t, 3.35, GOLD, 26), ...shout('Та це хмаринка!', 226, 96, t, 4.6, GOLD, 26),
    ...shout('Знову колючий…', 306, 96, t, 7.1, '#e3d3c4', 23), ...shout('Мене можна!', 238, 116, t, 8.3, BLUE, 26), ...shout('Обійми!', 262, 92, t, 9.6, GOLD, 32), ...hearts(262, G - 60, t, 9.4),
  ],
}

/* ---------- 5. Ліп and Ліпка share a blanket ---------- */

const half = caught(7.9, 4)
const COVER = (w: number): Shape[] => {
  const puffs = `${oval(-w * 0.72, 2, w * 0.36, 8)}${oval(-w * 0.28, -2, w * 0.4, 10)}${oval(w * 0.22, 1, w * 0.4, 9)}${oval(w * 0.7, -1, w * 0.36, 8.5)}`
  return [both(puffs, '#f7f2ff', '#b3c1dd', 3), fill(puffs, '#e6f4df')]
}
const THROATS = ['#ff8f5c', '#ffd76b'] as const
const peacemaker = walks(172)
const blanketFinale: Finale = {
  hero: peacemaker,
  friend: snail(follows(116)),
  ...half,
  cam: closer(1.2, 6.9, 258),
  back: (t) => {
    const torn = t > 3.6
    const tug = t < 3.6 ? Math.sin(t * 5) * 9 : 0
    const fall = pulse(t, 3.6, 4.3)
    const away = ramp(t, 3.6, 3.9) * (1 - ramp(t, 5.5, 6.2))
    const up = ramp(t, 8.6, 9.6)
    const a = t * 2.2
    const bird = (k: 0 | 1): Item => {
      const side = k ? 1 : -1
      const x = 298 + side * (46 + 24 * away) + tug
      const sky = { x: 316 + Math.sin(a) * 70 + (k ? 0 : -30) * Math.sign(Math.cos(a) || 1), y: G - 122 - Math.cos(a * 2) * 12 - k * 7 }
      return { x: mix(x, sky.x, up), y: mix(G - fall * 12, sky.y, up), s: 1.25, r: side * fall * -38, flip: up > 0.5 ? Math.cos(a) < 0 : k === 1, art: SWALLOW(THROATS[k], up > 0 ? (Math.sin(t * 15 + k) + 1) / 2 : t < 3.6 ? Math.max(0, Math.sin(t * 5 + k * 3)) * 0.5 : undefined, t > 6.2 ? 'happy' : t > 3.6 ? 'wow' : 'calm') }
    }
    return [
      bird(0), bird(1),
      ...(torn
        ? t < 7.2 ? [-1, 1].map((side): Item => ({ x: 298 + side * (13 + 34 * away), y: G - 18 * (1 - away) - 6 - fall * 16, r: side * away * 14, art: COVER(17) })) : []
        : [{ x: 298 + tug, y: G - 17, art: COVER(32 + Math.abs(tug) * 0.3) }]),
    ]
  },
  front: t => [
    ...gift(t, 7.9, { x: 298, y: -24, s: 1.1 }, peacemaker, 4),
    ...shout('Моє!', 256, 118, t, 0.8, '#ffb38f', 29), ...shout('Ні, моє!', 336, 112, t, 1.5, '#ffe28a', 29), ...shout('Моє!', 256, 116, t, 2.2, '#ffb38f', 32), ...shout('Ні, моє!', 336, 108, t, 2.85, '#ffe28a', 32),
    ...shout('Р-р-рип…', 298, 92, t, 3.55, '#fff', 28), ...shout('Ой…', 298, 116, t, 4.65, '#fff', 23), ...ding(298, G - 24, t, 6.15), ...shout('Разом — цілий!', 298, 98, t, 6.2, '#ffd3b8', 24), ...shout('Це ж хмаринка!', 200, 104, t, 7.05, GOLD, 25), ...shout('Разом тепліше!', 290, 46, t, 9.5, '#ffd3b8', 28),
  ],
}

/* ---------- 6. Дзень sells sweet wool ---------- */

const candy = caught(7, 5)
const buyer: Track = [[0, WAIT], [1.4, 206], [2.5, 206], [2.8, 244], [3.3, 244], [3.8, 206, 0, { face: 1 }], [11, 206]]
const SLICE: Shape[] = [both('M-17 -6Q0 -2 17 -6Q14 16 0 17Q-14 16 -17 -6Z', '#ff6f7d', '#3f9a53', 4), line('M-15 -6Q0 -2 15 -6', '#ff9aa5', 3), fill(`${oval(-6, 2, 1.6, 2.3)}${oval(5, 1, 1.6, 2.3)}${oval(0, 8, 1.6, 2.3)}`, INK)]
const HOME: Shape[] = [
  { ...both('M-50 6Q-58 -14 -38 -20Q-34 -42 -10 -38Q12 -52 28 -34Q52 -34 48 -10Q58 8 36 14Q18 26 0 18Q-26 26 -34 14Q-48 16 -50 6Z', '#fff', '#c3d2ea', 2.4), o: 0.96 }, both(oval(-26, 34, 6, 4.5), '#fff', '#c3d2ea', 2), both(oval(-36, 45, 3.6, 2.8), '#fff', '#c3d2ea', 2),
  fill(oval(4, 8, 34, 7), '#7ccfe8'), line('M-20 6Q-22 -8 -16 -20', '#a4694a', 3.6), line('M-16 -20Q-28 -26 -34 -14M-16 -20Q-6 -28 2 -16M-16 -20Q-24 -32 -32 -28M-16 -20Q-10 -32 0 -28', '#3f9960', 3.6), fill(`${oval(16, -18, 9, 6)}${oval(26, -18, 8, 5.5)}${oval(21, -23, 8, 6)}`, '#dbe7f7'),
]
const candyFinale: Finale = {
  hero: buyer,
  friend: snail(follows(132)),
  ...candy,
  cam: closer(1.4, 6, 262),
  back: (t) => {
    const x = 306
    const melon = ramp(t, 7.9, 8.3)
    const queue = [[372, 9, JERBOA.slice(3), 0.95], [410, 9.35, MEERKAT(0), 1], [446, 9.7, FENNEC(0), 0.72]] as const
    return [
      { x: x + 4, y: G, art: [line('M-44 2V-104M44 2V-104', '#a4694a', 5), ...[-3, -2, -1, 0, 1, 2].map(i => both(`M${i * 17} -112H${i * 17 + 17}L${i * 18 + 18} -92Q${i * 18 + 9} -84 ${i * 18} -92Z`, i % 2 ? '#fff6e6' : '#e0655f', '#a4594f', 1.4))] },
      { x: x + 4, y: G - (t > 8 ? Math.abs(Math.sin(t * 7)) * 5 : 0), s: 1.15, flip: true, art: [...DZEN, ...(t > 4.8 && t < 6.6 ? [fill(oval(14, -12, 2, 3), '#7fd0ee')] : [])] },
      // the stick, and what is on it
      { x: x - 26, y: G, art: [line('M0 -4V-46', '#e8c48f', 4)] },
      ...(t < 6.25 ? [{ x: x - 26, y: G - 56 + Math.sin(t * 3) * 1.5, s: 1.25, r: Math.sin(t * 2) * 4, art: PIECE(5) }] : []),
      ...(melon > 0 ? [{ x: mix(218, x - 26, melon), y: G + mix(-24, -54, melon) - Math.sin(melon * Math.PI) * 34, r: (1 - melon) * -300, s: 1.1, art: SLICE }] : []),
      ...queue.map(([to, at, art, s]): Item => ({ x: mix(560, to, ramp(t, at - 0.9, at)), y: G - (t < at ? Math.abs(Math.sin(t * 9)) * 6 : Math.abs(Math.sin(t * 4 + to)) * 2), s, flip: true, art: [...art] })),
    ]
  },
  front: (t) => {
    const think = ramp(t, 4.35, 4.7) * (1 - ramp(t, 6.1, 6.4))
    return [
      ...(think > 0 ? [{ x: 214, y: 66, s: think, art: HOME }] : []), ...gift(t, 7, { x: 280, y: -56, s: 1.25 }, buyer, 5),
      ...shout('Солодка вата!', 290, 72, t, 0.8, '#ffc9dd', 27), ...shout('Кусь!', 236, 108, t, 2.85, '#fff', 27), ...shout('М-м… туман', 206, 112, t, 3.55, '#fff', 23), ...shout('Я там народився…', 336, 78, t, 5, '#d9f2ea', 21),
      ...shout('Кавун на паличці!', 268, 66, t, 8.35, GOLD, 27), ...shout('І мені!', 408, 118, t, 9.6, '#fff', 22),
    ]
  },
}

/* ---------- 7. Шурх and the best of treasures ---------- */

const candle = caught(7.8, 6)
const LAMPS = [[196, -128, 3.95], [248, -152, 4.5], [146, -150, 4.8], [330, -140, 5], [292, -170, 5.15], [104, -122, 5.25], [386, -158, 5.35], [214, -178, 5.45], [64, -158, 5.5], [424, -126, 5.55], [358, -186, 5.6], [160, -190, 5.65], [268, -124, 5.7], [404, -88, 5.75], [72, -92, 5.8]] as const
const seeker = walks(190)
const HOARD: Shape[] = [both('M-62 4Q-44 -16 -24 -22Q0 -40 24 -24Q48 -16 62 4Z', '#f0b94a', '#b9822f', 2.4), fill(`${oval(-30, -10, 6, 4)}${oval(-8, -22, 6, 4)}${oval(18, -14, 6, 4)}${oval(38, -4, 6, 4)}${oval(2, -6, 6, 4)}`, '#ffe28a'), both('M34 -14L28 -22L35 -30H47L54 -22L48 -14Z', '#7fb4f0', '#4a6fb8', 2), both(oval(-42, -10, 7), '#e0655f', '#a93a4a', 2)]
const sparksFinale: Finale = {
  hero: seeker,
  friend: snail(follows(132)),
  ...candle,
  cam: closer(1.4, 4.2, 252, 1.25),
  back: (t) => {
    const dark = 0.55 * (1 - ramp(t, 4, 5.8))
    const free = ramp(t, 8.5, 9.1)
    const a = (t - 8.5) * 2.7
    const knock = [3.4, 3.7].reduce((sum, at) => sum + pulse(t, at, at + 0.24), 0)
    return [
      { x: 304, y: G, art: HOARD },
      ...LAMPS.map(([x, y, at], i): Item => ({ x, y: G + y + Math.sin(t * 1.6 + i) * 2, r: Math.sin(t + i * 2) * 14, s: 1 + pulse(t, at, at + 0.4) * 0.6, art: SPARK(t > at ? 0.78 + Math.sin(t * 4 + i) * 0.12 : 0) })),
      ...(dark > 0.01 ? [{ art: [fill(box(-200, -300, 900, 300 + G, 0), '#1c1437', dark)] }] : []),
      // rings on the floor where Тихон knocks
      ...(knock > 0 ? [{ x: 150, y: G + 2, o: knock, art: [line(oval(0, 0, 14 + knock * 12, 4), '#a9d8ff', 2.4)] }] : []),
      { x: mix(304, 322 + Math.sin(a) * 82, free), y: G + mix(-30, -112 + Math.sin(a * 2) * 18, free), s: 1.2, r: free * Math.cos(a) * 12, art: BAT(free > 0 ? 0.5 + Math.sin(t * 13) * 0.5 : t < 7 ? 0.12 : 0.05, t < 4 ? 'calm' : t < 6.6 ? 'wow' : 'happy') },
      // he holds it tight
      ...(t < 7.05 ? [{ x: 304, y: G - 47, s: 0.95, art: PIECE(6) }, { x: 304, y: G - 47, art: [line('M-13 3q-7 -2 -9 -8M13 3q7 -2 9 -8', '#7c69ba', 5)] }] : []),
    ]
  },
  front: t => [
    ...gift(t, 7.8, { x: 304, y: -47 }, seeker, 6),
    ...shout('Це мій скарб', 304, 90, t, 1.1, '#d9ccff', 24), ...shout('З ним не темно', 300, 88, t, 2.15, '#d9ccff', 22), ...shout('Тук-тук!', 140, 120, t, 3.3, BLUE, 24), ...shout('О!', 304, 88, t, 4.1, '#d9ccff', 26), ...shout('О-о-о!', 268, 56, t, 5.2, '#fff', 34),
    ...shout('Це ж хмаринка!', 200, 104, t, 6.4, GOLD, 26), ...shout('Мені вже світло!', 286, 80, t, 7.35, '#d9ccff', 22), ...shout('Ю-ху-у!', 300, 40, t, 9.1, '#d9ccff', 30),
  ],
}

/* ---------- 8. Мережка has a moon of her own ---------- */

const MOON = { x: 318, y: -106 }
const lace = caught(7, 7)
const SPOKES = Array.from({ length: 10 }, (_, i) => (i * Math.PI) / 5 + 0.16)
const LACE: Shape[] = (() => {
  const at = (a: number, r: number) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`
  const rings = [22, 36, 50, 63].map(r => `M${at(SPOKES[0]!, r)}${SPOKES.map((a, i) => `Q${at(a + Math.PI / 10, r * 0.86)} ${at(SPOKES[(i + 1) % 10]!, r)}`).join('')}`).join('')
  const d = `${SPOKES.map((a, i) => `M${at(a, 20)}L${at(a, i % 2 ? 70 : 84)}`).join('')}${rings}`
  return [line(d, '#6f78c0', 4, 0.5), line(d, '#f1f4ff', 1.9)]
})()
/** Two old trees hold the web */
const POSTS: Shape[] = [line(`M${MOON.x - 92} 4Q${MOON.x - 104} -90 ${MOON.x - 70} -196M${MOON.x + 92} 4Q${MOON.x + 106} -96 ${MOON.x + 66} -190`, '#3b4589', 13), line(`M${MOON.x - 94} -70L${MOON.x - 74} -92M${MOON.x + 96} -58L${MOON.x + 74} -74M${MOON.x - 88} -150L${MOON.x - 106} -172M${MOON.x + 84} -146L${MOON.x + 104} -166`, '#3b4589', 6)]
const dreamer = walks(170)
const moonFinale: Finale = {
  hero: dreamer,
  friend: snail(follows(114)),
  ...lace,
  cam: [[1.6, 240], [2.6, 262, -14, { s: 1.12 }], [7.6, 262, -14, { s: 1.12 }], [8.6, 240], [11, 240]],
  back: (t) => {
    const rise = ramp(t, 7.2, 9)
    const reach = ramp(t, 5.3, 5.9) * (1 - ramp(t, 7.2, 7.9))
    const spider = { x: MOON.x + mix(56, 24, reach), y: G + MOON.y + mix(46, 26, reach) + Math.sin(t * 2) * 2 }
    return [
      // the real moon has been behind her all the time
      ...(rise > 0 ? [{ x: MOON.x, y: G + MOON.y + 16 * (1 - rise), o: rise, art: [fill(oval(0, 0, 66), 'glow'), fill(oval(0, 0, 23), '#fff6cf'), fill(`${oval(-7, -5, 4)}${oval(7, 5, 5)}${oval(5, -10, 2.6)}`, '#efdca0', 0.8)] }] : []),
      { y: G, art: POSTS }, { x: MOON.x, y: G + MOON.y, r: Math.sin(t * 1.1) * 1.5, art: LACE },
      ...(t < 6.2 ? [{ x: MOON.x, y: G + MOON.y, s: 1.1, art: [fill(oval(0, 0, 40), 'glow', 0.8), ...PIECE(7)] }] : []),
      { ...spider, s: 1.1, art: SPIDER(t < 4.2 ? 'happy' : t < 5.6 ? 'wow' : 'happy', t * (t > 5 && t < 8 ? 9 : 3)) },
    ]
  },
  front: t => [
    ...gift(t, 7, { x: MOON.x, y: MOON.y, s: 1.1 }, dreamer, 7),
    ...shout('Гарний місяць?', 300, 184, t, 1.3, '#f3d3f5', 23), ...shout('М\'який…', 184, 110, t, 2.5, '#fff', 24), ...shout('Це ж хмаринка!', 204, 104, t, 3.5, GOLD, 26), ...shout('Їй бракує клаптика!', 298, 184, t, 4.55, '#f3d3f5', 22),
    ...shout('Ціла!', 176, 60, t, 8.1, GOLD, 32), ...ding(156, G - 116, t, 8.1), ...shout('А місяць — он де!', 304, 184, t, 9.05, '#f3d3f5', 23), ...(t > 8.8 ? snores(t, 190, G - 126) : []),
  ],
}

export const GIFTS = { mist: mistFinale, slippers: slippersFinale, breakfast: breakfastFinale, sheep: sheepFinale, blanket: blanketFinale, candy: candyFinale, sparks: sparksFinale, moon: moonFinale }
