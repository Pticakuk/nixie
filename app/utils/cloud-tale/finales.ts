import type { Finale } from '../run'
import type { Item, Track } from '../stage'
import { PANDA, SHEEP, SPARROW, STORK, cumulus, puff } from '../cloud-kit'
import { SPOON } from '../cloud-kites'
import { GOLD, ding } from '../desert-kit'
import { blend } from '../desert-tale/friends'
import { mix, pulse } from '../forest-kit/draw'
import { snail } from '../forest-night'
import { FOLLOW, WAIT, shout } from '../run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from '../stage'
import { DOOR, HAMSTER, HUNGRY, LUMP, POT, handle } from './friends'
import type { Spot } from './yarn'
import { KNOT, curve, hic, hopping, jolted, loop, strand } from './yarn'

/**
 * The finales of the clouds, lessons 1–5 (docs/worlds/clouds-tale.md): somebody seems naughty, the friends see the thread, wind it up, and then
 * one sees what the matter was. In the last second somebody hiccups far away.
 */
const G = STAGE.ground
const BLUE = '#bfe3ff'
const PINK = '#ffd3d8'
/** When it hiccups at the end */
const HIC = 10
/** Everybody walks in: Мандрик to `x`, Тихон behind him */
export const walks = (x: number, at = 1.4): Track => [[0, WAIT], [at, x], [11, x]]
export const follows = (x: number, at = 1.6): Track => [[0, FOLLOW], [at, x], [11, x]]
/** The camera comes a little closer while they talk */
export const closer = (from: number, to: number, x = 246, s = 1.2): Finale['cam'] => [[from, 240], [from + 0.9, x, 0, { s }], [to, x, 0, { s }], [to + 0.9, 240], [11, 240]]
/** He winds, paw over paw */
export const winding = (track: Track, from: number, to: number): Track => (t) => {
  const p = poseAt(track, t)
  const k = pulse(t, from, to) ** 0.3
  return t > from && t < to ? { ...p, r: -7 * k + Math.sin(t * 11) * 5 * k, moving: false } : p
}
/** How far the stripes have run to the ball */
export const flowing = (t: number, from: number, to: number, way = 230) => way * Math.min(1, Math.max(0, (t - from) / (to - from)))
/** The thread goes on out of the picture from the one who is tied up */
export const onward = (from: Spot, flow = 0): Item => ({ art: strand(curve([from, { x: from.x + 46, y: from.y - 6 }, { x: from.x + 120, y: 92 }, { x: 700, y: 104 }]), flow) })
/** Far to the right: the thread leads on */
const AWAY = { x: 5000, y: 100 }

/* ---------- 1. The young stork cannot land ---------- */

const S = 0.95
const LAND = 312
const stork = (t: number): { x: number, y: number, r: number, face: 1 | -1 } => {
  // round and round over the pier, then he tries, and hops up again
  if (t < 2) {
    const a = t * 2.6 + 0.4
    return { x: 300 + Math.cos(a) * 66, y: -112 + Math.sin(a) * 16, r: 4, face: Math.sin(a) > 0 ? -1 : 1 }
  }
  if (t < 4.2) {
    const p = poseAt([[2, 337, -101], [2.6, LAND, -8], [2.85, LAND + 4, -34, { r: -8 }], [3.15, LAND - 6, -6, { r: 6 }], [3.7, LAND, -92, { r: 0 }], [4.2, LAND, -96]], t)
    return { ...p, face: 1 }
  }
  // the thread is wound up, and he goes round like a top, only slowly
  if (t < 6.6) {
    const a = ((t - 4.2) / 2.4) * Math.PI * 4 + Math.PI / 2
    return { x: LAND + Math.cos(a) * 52, y: -96 - 14 + Math.sin(a) * 14, r: 3, face: Math.sin(a) > 0 ? -1 : 1 }
  }
  const p = poseAt([[6.6, LAND, -96], [7.35, LAND, 0], [11, LAND]], t)
  return { ...p, face: 1 }
}
const FEET = { x: -40, y: -32 }
const storkFeet = (t: number): Spot => {
  const p = stork(t)
  return { x: p.x + FEET.x * S * p.face, y: G + p.y + FEET.y * S }
}
const storkFinale: Finale = {
  hero: jolted(winding(walks(178), 3.9, 6.6), [HIC], 3),
  friend: snail(jolted(follows(118), [HIC], 3)),
  yarn: t => ramp(t, 4.2, 6.6),
  tie: t => (t < 6.5 ? { ...storkFeet(t), flow: flowing(t, 4.2, 6.6) } : { ...AWAY, flow: 230 }),
  cam: closer(7.3, 9.4, 246, 1.15),
  back: (t) => {
    const p = stork(t)
    const free = t > 6.5
    const k = 1 - ramp(t, 4.4, 6.5)
    const lands = t > 7.05
    const legs = STORK({ wing: lands ? undefined : Math.sin(t * (free ? 9 : 14)) * 0.9, legs: free ? 'stand' : 'back', mood: t < 3.6 ? 'afraid' : t > 7.5 ? 'happy' : 'wow', step: t > 6.9 && t < 7.5 ? t * 16 : 0 })
    const tied = free ? [] : [[-26, 0.75], [-33, 0.4], [-40, 0]].flatMap(([x, at], i) => (k > at! ? loop(x!, -36 + i * 1.6, 3.6, 9, { flow: i * 13, tilt: -8 }) : []))
    return hopping([
      ...(free ? [] : [onward(storkFeet(t))]),
      { x: p.x, y: G + p.y, s: S, r: p.r, flip: p.face < 0, art: [...legs, ...tied] },
    ], t, [HIC], 4)
  },
  front: t => [
    ...shout('Не сідається!', 290, 96, t, 0.7, '#fff', 25), ...shout('Ой-ой!', 330, 104, t, 2.65, PINK, 26), ...shout('Та в нього лапки зв\'язані!', 192, 112, t, 3.2, GOLD, 20), ...shout('Я тримаю!', 128, 122, t, 4.3, BLUE, 22), ...shout('Розмотуйся!', 178, 104, t, 5.1, GOLD, 22),
    ...shout('Тук!', 296, 150, t, 7.15, GOLD, 24), ...shout('Тук!', 326, 142, t, 7.4, GOLD, 24), ...puff(LAND, G, t, 7.2, 9), ...shout('Стою!', 306, 74, t, 7.9, '#fff', 32), ...ding(LAND, G - 108, t, 8.1), ...shout('Дякую!', 306, 74, t, 9, PINK, 24),
    ...hic(t, HIC, 1, 366, 100),
  ],
}

/* ---------- 2. A ball as big as a house ---------- */

const LX = 306
const lump = (t: number) => mix(1.5, 0.74, ramp(t, 3.7, 7))
const lambFinale: Finale = {
  hero: jolted(winding(walks(182), 3.2, 7), [HIC], 4),
  friend: snail(jolted(follows(122), [HIC], 4)),
  yarn: t => 1 + ramp(t, 3.6, 7),
  tie: t => (t < 7 ? { x: LX - 36 * lump(t), y: G - 46 * lump(t), flow: flowing(t, 3.4, 7, 420) } : { ...AWAY, flow: 420 }),
  cam: closer(7.1, 9.4, 246, 1.25),
  back: (t) => {
    const s = lump(t)
    const legs = ramp(t, 3.5, 3.8)
    const turn = flowing(t, 3.6, 7, 9)
    const runs = t > 3.8 && t < 7
    return hopping([
      ...(t < 7 ? [onward({ x: LX + 32 * s, y: G - 46 * s })] : []),
      t < 7
        ? { x: LX + Math.sin(t * (runs ? 9 : 2.4)) * (runs ? 3 : 1.5), y: G - (runs ? Math.abs(Math.sin(t * 9)) * 4 : 0), s, r: Math.sin(t * 2.4) * (t < 3.4 ? 2 : 0), art: LUMP({ legs, step: runs ? t * 18 : 0, turn }) }
        // he has gone round so many times that he still sways
        : { x: LX + Math.sin(t * 5) * 7 * (1 - ramp(t, 7.4, 8.6)), y: G - Math.abs(Math.sin(t * 6)) * 8 * ramp(t, 8.8, 9) * (1 - ramp(t, 9.6, 9.8)), s: 1.05, flip: t > 8.4, r: Math.sin(t * 5 + 1) * 9 * (1 - ramp(t, 7.4, 8.6)), art: SHEEP(0.05, t < 8.4 ? 'wow' : 'happy') },
      ...(runs
        ? [0, 1, 2, 3].map((i) => {
            const k = (t * 0.8 + i / 4) % 1
            return { x: LX + (i % 2 ? 1 : -1) * (30 + k * 46), y: G - 60 * s - Math.sin(k * Math.PI) * 30, o: 1 - k, s: 0.5, art: cumulus(30, 16, '#fff', '#b9d0ee') }
          })
        : []),
    ], t, [HIC], 5)
  },
  front: t => [
    ...shout('бе-е…', 308, 88, t, 0.8, '#fff', 17), ...shout('Оце клубок!', 200, 104, t, 1.5, GOLD, 26), ...shout('Завбільшки з хату!', 214, 84, t, 2.35, BLUE, 22), ...shout('Бе-е-е!', 300, 72, t, 3.7, '#fff', 30), ...shout('Він із ніжками!', 176, 104, t, 4.5, PINK, 22), ...shout('Крутись, крутись!', 190, 110, t, 5.7, GOLD, 21),
    ...puff(LX, G - 26, t, 6.95, 15), ...shout('О! Світло!', 304, 112, t, 7.6, '#fff', 28), ...ding(LX, G - 62, t, 7.8), ...shout('Бе!', 300, 118, t, 8.9, PINK, 26), ...hic(t, HIC, 2, 366, 100),
  ],
}

/* ---------- 3. The cloud that rumbles ---------- */

const POT_X = 250
/** From grumbling grey to pink, a spoon after a spoon */
const SHADES = ['#7d7894', '#a9a5bd', '#f4f2fa', '#ffd3e0']
const EATS = [6.0, 6.8, 7.6]
const fed = (t: number) => EATS.reduce((sum, at) => sum + ramp(t, at + 0.35, at + 0.7), 0)
const hungry = (t: number) => {
  const k = fed(t) / 3
  return { x: mix(318, 334, k), y: G + mix(-46, -8, ramp(t, 5.5, 8.2)) + Math.sin(t * 2.4) * 2, s: mix(2.1, 1.05, k) }
}
const cocoaFinale: Finale = {
  hero: jolted(winding([[0, WAIT], [1.2, 158], [1.5, 150], [2.6, 150], [3.1, 172], [11, 172]], 3.4, 5.2), [HIC], 5),
  friend: snail(jolted([[0, FOLLOW], [1.4, 100], [2.6, 100], [3.2, 114], [11, 114]], [HIC], 5)),
  yarn: t => 2 + ramp(t, 3.5, 5.2),
  tie: t => (t < 5.2 ? { x: POT_X - 34, y: G - 30, flow: flowing(t, 3.5, 5.2) } : { ...AWAY, flow: 230 }),
  back: (t) => {
    const h = hungry(t)
    const k = fed(t)
    const i = Math.min(2, Math.floor(k))
    const f = blend(SHADES[i]!, SHADES[i + 1]!, k - i)
    const shake = Math.sin(t * 34) * 2.4 * (pulse(t, 0.25, 1.2) + pulse(t, 2, 2.6))
    const lid = ramp(t, 5.2, 5.45) - 0.55 * ramp(t, 5.45, 5.7)
    const spoon = EATS.findLast(at => t > at - 0.35 && t < at + 0.7)
    const go = spoon === undefined ? 0 : ramp(t, spoon - 0.05, spoon + 0.35)
    const pulling = t < 2.6 ? Math.sin(t * 13) * 2.5 : 0
    return hopping([
      { x: h.x + shake, y: h.y, s: h.s, art: HUNGRY(cumulus(110, 66, f, k > 2 ? '#e3a3b8' : '#5f5a78'), k > 2.6 ? 'happy' : k > 0.4 ? 'calm' : 'sad') },
      ...(t < 5.2 ? [onward({ x: POT_X + 34, y: G - 30 })] : []),
      { x: POT_X, y: G, s: 0.92, r: pulse(t, 0.2, 2.6) * Math.sin(t * 13) * 1.4, art: POT(lid, 1 - ramp(t, 3.7, 5.2), flowing(t, 3.5, 5.2)) },
      // the cooks have pulled at the lid since morning
      ...[-1, 1].map(side => ({ x: POT_X + mix(side * 16, side > 0 ? 82 : 52, ramp(t, 5.0, 5.4)), y: mix(G - 60 - Math.abs(pulling), G, ramp(t, 5.0, 5.4)), s: 0.72, flip: side > 0, art: SPARROW({ apron: side > 0 ? '#8fd1f2' : '#ffd76b', wing: t < 2.6 ? Math.sin(t * 26 + side) : t > 9 ? 0.4 : 0, mood: t > 5.6 ? 'happy' : 'calm' }) })),
      ...(t > 5.3
        ? [0, 1, 2].map((j) => {
            const u = (t * 0.5 + j / 3) % 1
            return { x: POT_X + Math.sin(u * 6 + j) * 8, y: G - 62 - u * 46, o: Math.sin(u * Math.PI) * 0.7, art: [fill(`${oval(-4, 0, 6)}${oval(4, -3, 7)}`, '#fff')] }
          })
        : []),
      ...(spoon !== undefined ? [{ x: mix(POT_X + 6, h.x - 12 * h.s, go), y: mix(G - 58, h.y - 20 * h.s, go) - 14 * pulse(go, 0, 1), r: mix(10, 62, go), s: 0.8, o: 1 - ramp(t, spoon + 0.5, spoon + 0.7), art: [...SPOON, ...(go < 0.98 ? [fill(oval(0, 1, 9, 5), '#9b6b4f')] : [])] }] : []),
    ], t, [HIC], 6)
  },
  front: t => [
    ...shout('ГУР-Р-Р!', 214, 76, t, 0.25, '#c9b8e0', 34), ...shout('Не відчиняється!', 250, 112, t, 1.2, '#fff', 21), ...shout('гур-р…', 300, 66, t, 2.0, '#c9b8e0', 24), ...shout('Бо зав\'язаний!', 176, 104, t, 2.8, GOLD, 24), ...shout('Дзень!', POT_X, 104, t, 5.2, GOLD, 30),
    ...EATS.flatMap((at, i) => shout('Ням!', [306, 312, 318][i]!, 92 + i * 6, t, at + 0.35, '#fff', 24 + i)), ...shout('Я не сердита…', 306, 100, t, 8.3, PINK, 22), ...shout('Я була голодна', 304, 100, t, 9.1, PINK, 23), ...hic(t, HIC, 3, 366, 84),
  ],
}

/* ---------- 4. The rainbow tied up like a sheaf ---------- */

const RAINBOW = ['#ff7b7b', '#ffab5c', '#ffd85c', '#6fd18a', '#7cc7f5', '#6f8ff0', '#b48cf0']
const RX = 292
const TOP = 134
/** The knot sits high */
const KNOT_AT = { x: RX, y: G - 104 }
/** A band: folded up and drawn together in the middle, or a proper arch */
const band = (i: number, k: number, w: number): string => {
  const r = TOP - i * 8.5
  return `M${Array.from({ length: 31 }, (_, j) => {
    const u = j / 30
    const a = Math.PI * (1 - u)
    const side = Math.cos(a)
    const up = Math.sin(a) ** 0.7
    const high = (TOP + 14 - i * 5) * up
    // the narrow waist, and a droop over it
    const waist = 1 - 0.78 * Math.exp(-(((high - 104) / 24) ** 2))
    const fold = { x: RX + side * (15 + (6 - i) * 3.4) * waist + Math.sin(w + i) * 1.4 * up, y: G + 4 - high }
    const arch = { x: RX + side * r, y: G + 8 - Math.sin(a) * r }
    return `${mix(fold.x, arch.x, k).toFixed(1)} ${mix(fold.y, arch.y, k).toFixed(1)}`
  }).join('L')}`
}
const opened = (i: number, t: number) => ramp(t, 6.1 + i * 0.2, 6.75 + i * 0.2)
const kumka: Track = [[0, 470, 0, { face: -1 }], [2.9, 470, 0, { face: -1 }], [3.8, 372, 0, { hop: 30, hops: 2 }], [4.7, 372, 0, { face: -1 }], [5.25, RX + 16, -92, { hop: 44 }], [5.45, RX + 18, -92, { face: -1 }], [5.95, 352, 0, { hop: 14 }], [5.96, 352, 0, { face: -1 }], [8.6, 352, 0, { face: -1 }], [9.4, 352, 0, { hop: 16, hops: 2, face: -1 }], [11, 352, 0, { face: -1 }]]
const rainbowFinale: Finale = {
  hero: jolted(winding([[0, WAIT], [1.3, 206], [1.6, 206], [2.5, 208, 0, { hop: 34, hops: 2 }], [2.9, 208], [3.3, 176], [3.32, 176, 0, { face: 1 }], [11, 176]], 5.4, 6.7), [HIC], 6),
  friend: [...[snail(jolted(follows(118), [HIC], 6))], { who: 'frog', track: jolted(kumka, [HIC], 6) }],
  yarn: t => 3 + ramp(t, 5.5, 6.7),
  tie: t => (t < 5.95 ? { ...KNOT_AT, x: KNOT_AT.x - 12, flow: flowing(t, 5.4, 6.7) } : { ...AWAY, flow: flowing(t, 5.4, 6.7) }),
  back: (t) => {
    const loose = ramp(t, 5.4, 5.9)
    return hopping([
      ...(t < 5.95 ? [onward({ x: KNOT_AT.x + 12, y: KNOT_AT.y })] : []),
      ...RAINBOW.map((f, i) => {
        const k = opened(i, t)
        return { art: [line(band(i, k, t), blend('#d9d9e4', f, 0.16 + 0.84 * k), 8.6)] }
      }),
      ...(loose < 1 ? [{ o: 1 - loose, art: [...loop(KNOT_AT.x, KNOT_AT.y - 3, 13, 5, { w: 3 }), ...loop(KNOT_AT.x, KNOT_AT.y + 3, 13, 5, { w: 3, flow: 13 })] }, { x: KNOT_AT.x, y: KNOT_AT.y + 10 * loose, o: 1 - loose, art: KNOT }] : []),
      ...(ramp(t, 7.4, 7.8) ? [[RX - TOP + 24, 0.9], [RX + TOP - 24, 0.9]].map(([x, s]) => ({ x: x!, y: G + 6, s: s! * ramp(t, 7.4, 7.8), art: cumulus(84, 32, '#fff', '#c9c9d6') })) : []),
    ], t, [HIC], 7)
  },
  front: t => [
    ...shout('Веселка зав\'язана!', 214, 106, t, 0.9, GOLD, 23), ...shout('Не дістаю!', 206, 96, t, 2.1, '#fff', 25), ...shout('Ква! Я дістану!', 330, 108, t, 3.9, '#c8f2d8', 23), ...shout('Гоп!', RX + 10, 70, t, 5.0, '#c8f2d8', 34),
    ...['до', 'ре', 'мі', 'фа', 'соль', 'ля', 'сі'].flatMap((n, i) => shout(n, RX - 84 + i * 28, 58 - Math.sin((i / 6) * Math.PI) * 24, t, 6.3 + i * 0.2, RAINBOW[i]!, 20)), ...shout('Розкрилася!', 244, 116, t, 8.0, GOLD, 26), ...shout('Ква-а!', 340, 126, t, 8.9, '#c8f2d8', 24), ...hic(t, HIC, 4, 366, 96),
  ],
}

/* ---------- 5. Two doors and one thread ---------- */

const LEFT = 246
const RIGHT = 332
/** One door opens a little, and the other is pulled shut; then both stand wide open */
const rattle = (t: number, a: number[]) => a.reduce((k, at) => k + 0.26 * pulse(t, at, at + 0.7) ** 0.6, 0)
const openLeft = (t: number) => (t < 5.6 ? rattle(t, [0.6, 2.2]) : ramp(t, 5.7, 6.1))
const openRight = (t: number) => (t < 5.6 ? rattle(t, [1.4, 2.95]) : ramp(t, 5.75, 6.15))
const at = (x: number, open: number): Spot => ({ x: x + handle(open).x, y: G + handle(open).y })
const doorsFinale: Finale = {
  hero: jolted(winding(walks(176), 3.9, 5.6), [HIC], 7),
  friend: snail(jolted(follows(116), [HIC], 7)),
  yarn: t => 4 + ramp(t, 4, 5.6),
  tie: t => (t < 5.6 ? { ...at(LEFT, openLeft(t)), flow: flowing(t, 3.9, 5.6) } : { ...AWAY, flow: 230 }),
  cam: closer(6.2, 9.4, 262, 1.2),
  back: (t) => {
    const l = openLeft(t)
    const r = openRight(t)
    const [a, b] = [at(LEFT, l), at(RIGHT, r)]
    const out = ramp(t, 6.2, 6.9)
    const loose = ramp(t, 4.2, 5.5)
    const tea = ramp(t, 8.1, 8.5)
    return hopping([
      // one long house with two roofs
      ...[[LEFT, '#7fcfc0'], [RIGHT, '#ff8f7a']].map(([x, f]) => ({ x: x as number, y: G, art: [both(box(-42, -104, 84, 104, 3), '#fff6ea', '#e2cdb5', 2), both('M-48 -102L0 -140L48 -102Z', f as string, '#fff', 2.4), both(oval(0, -114, 7), '#cfe9ff', '#fff', 2)] })),
      { x: LEFT, y: G, art: DOOR(l, '#a99be8') }, { x: RIGHT, y: G, art: DOOR(r, '#ffc95c') },
      // who is at home
      ...(l > 0.05 && out < 0.05 ? [{ x: LEFT + 12, y: G - 2, s: 0.56, o: Math.min(1, l * 5), art: PANDA({ mood: 'wow' }) }] : []),
      ...(r > 0.05 && out < 0.05 ? [{ x: RIGHT + 12, y: G - 2, s: 0.8, o: Math.min(1, r * 5), art: HAMSTER('wow') }] : []),
      ...(l < 0.9 && out < 0.05 ? [{ x: LEFT, y: G, art: DOOR(l, '#a99be8').slice(2) }] : []), ...(r < 0.9 && out < 0.05 ? [{ x: RIGHT, y: G, art: DOOR(r, '#ffc95c').slice(2) }] : []),
      // the thread from one handle to the other
      ...(t < 5.6 ? [{ art: [...strand(curve([a, { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 + 3 + loose * 22 }, b]), flowing(t, 3.9, 5.6)), ...loop(a.x, a.y, 4.6, 5.6), ...loop(b.x, b.y, 4.6, 5.6, { flow: 13 })] }, onward(b)] : []),
      ...[[LEFT, l], [RIGHT, r]].map(([x, k]) => ({ ...at(x!, k!), art: [both(oval(0, 0, 3.4), GOLD, '#a8792b', 1.4)] })),
      ...(out > 0.05
        ? [
            { x: mix(LEFT + 12, 264, out), y: G + 2 - Math.abs(Math.sin(t * 9)) * 3 * (out < 1 ? 1 : 0), s: 0.62, art: PANDA({ mood: t < 7.4 ? 'wow' : 'happy' }) },
            { x: mix(RIGHT + 12, 318, out), y: G + 2 - Math.abs(Math.sin(t * 11)) * 3 * (out < 1 ? 1 : 0), s: 0.86, art: HAMSTER(t < 7 ? 'wow' : 'happy', pulse(t, 7.2, 8.2)) },
          ]
        : []),
      ...(tea ? [{ x: 291, y: G - 30, s: tea, art: [both('M-9 -12H9L7 0Q0 2 -7 0Z', '#fff', '#d7b3c0', 1.6), line('M9 -9q7 0 6 4q-1 3 -7 3', '#d7b3c0', 1.8), fill('M-7.500 -9H7.500L7 -6H-7Z', '#c98a5a'), line(`M-3 -16q${Math.sin(t * 4) * 3} -5 0 -9M3 -16q${-Math.sin(t * 4) * 3} -5 0 -9`, '#fff', 1.8)] }] : []),
    ], t, [HIC], 8)
  },
  front: t => [
    ...shout('Грюк!', RIGHT, 92, t, 0.95, '#e0b98a', 20), ...shout('Це ви тримаєте?', 236, 72, t, 1.0, BLUE, 21), ...shout('Грюк!', LEFT, 92, t, 1.75, '#e0b98a', 20), ...shout('Ні, це ви!', 324, 72, t, 1.9, PINK, 22), ...shout('Та це ж нитка!', 186, 110, t, 3.1, GOLD, 24),
    ...shout('Рип!', 290, 84, t, 5.7, GOLD, 26), ...shout('Доброго дня!', 256, 114, t, 6.9, BLUE, 21), ...shout('І вам!', 322, 124, t, 7.6, PINK, 22), ...shout('Може, чаю?', 282, 104, t, 8.5, GOLD, 24), ...hic(t, HIC, 5, 366, 96),
  ],
}

export const FINALES = { stork: storkFinale, lamb: lambFinale, cocoa: cocoaFinale, rainbow: rainbowFinale, doors: doorsFinale }
