import type { Tale } from './run'
import type { Guest } from './forest-guests'
import type { Item, Track } from './stage'
import { BOWL, GLADE, TABLE_Y, brood, during, grandma, table, thought, word } from './forest-glade'
import { NEST_AT, POT_X, SIX, bowlsGlade, flames, guest, potWithSpoon, stirGrip } from './forest-guests'
import { mix, pulse } from './forest-kit/draw'
import { SLOT, WAIT, shout } from './run'
import { STAGE, poseAt, ramp } from './stage'

/**
 * How the tale of the forest begins (docs/worlds/forest-tale.md): grandma cooks porridge for the whole forest, and Мандрик
 * carries six bowls to six friends. Over their heads there are five more, whom nobody has counted.
 */
const G = STAGE.ground
const END = 30
const PACK = 9
const HOP = 13.2
const CLOUD = 17.4
/** Next to grandma, on the other side of the pot */
const TALK = 412
const HER = 476
const heroWay: Track = [
  [0, 90], [1.4, 226, 0, { hop: 8, hops: 4 }], [4.4, 226, 0, { face: 1 }], [4.8, 226, 0, { face: -1 }], [8.4, 226, 0, { face: -1 }], [8.9, 240, 0, { face: -1 }], [HOP - 0.4, 240, 0, { face: -1 }], [HOP, 240, 0, { face: 1 }],
  // over the pot, and the bowls nearly fall
  [14.1, TALK, 0, { hop: 62 }], [14.5, TALK - 7, 0, { r: -10, face: 1 }], [15.1, TALK + 6, 0, { r: 9, face: 1 }], [15.7, TALK - 3, 0, { r: -6, face: 1 }], [16.2, TALK, 0, { face: 1 }],
  [24.6, TALK, 0, { face: 1 }], [25.2, TALK, 0, { hop: 12, face: 1 }], [END - 2, TALK, 0, { face: 1 }], [END, 2 * SLOT + WAIT, 0, { hop: 10, hops: 3 }],
]
/** In the cloud: from the back to the front, everybody a little askew */
const HUDDLE: { who: Guest, dx: number, dy: number, r: number }[] = [
  { who: 'bear', dx: 7, dy: 5, r: 3 }, { who: 'bunny', dx: -15, dy: 6, r: -7 }, { who: 'squirrel', dx: 30, dy: 3, r: 6 }, { who: 'beaver', dx: -31, dy: 13, r: -4 }, { who: 'tihon', dx: 15, dy: 20, r: 0 }, { who: 'hedgehog', dx: -10, dy: 20, r: 5 },
]
const grandmaDay: Track = [[0, POT_X + 58, 0, { face: -1 }], [12.4, POT_X + 58, 0, { face: -1 }], [13.4, HER, 0, { face: 1 }], [13.6, HER, 0, { face: -1 }], [END, HER, 0, { face: -1 }]]

export const FOREST_OPENING: Tale = {
  seconds: END,
  leaves: [END - 2.1, END - 0.3],
  captions: [[0, 'Сьогодні бабуся варить кашу на весь ліс!'], [4.3, 'Один, два, три, чотири, п\'ять, шість!'], [8.8, 'Кожному гостю — своя мисочка.'], [13.2, 'Гоп! Ой-ой! Не впущу!'], [17, '«Поклич усіх. Нікого не забудь!»'], [24.4, 'Шість друзів — шість мисочок. Біжу!']],
  cam: [[0, 246], [3.4, 246], [4.6, 170, 0, { s: 1.6 }], [12.2, 200, 0, { s: 1.5 }], [13.2, 270], [14, 302], [16.4, 302], [17.4, 440, 0, { s: 1.6 }], [END, 440, 0, { s: 1.6 }]],
  happy: t => !(t > 14.1 && t < 16.2),
  hero: heroWay,
  // the bowls travel on his back, one in another
  wear: (t) => {
    const h = poseAt(heroWay, t)
    return GLADE.bowls.flatMap((x, i): Item[] => {
      const at = PACK + i * 0.55
      if (t < at) return []
      const k = ramp(t, at, at + 0.5)
      const lean = Math.sin(t * (h.moving ? 14 : 4)) * (h.moving ? 1.6 : 0.4) + h.r * 0.5
      return [{ x: mix(x, h.x - 5 * h.face + lean * i * 0.8, k), y: mix(G + TABLE_Y, G + h.y - 30 - i * 5.5, k) - Math.sin(k * Math.PI) * 30, r: k * lean * 2, s: mix(1, 0.92, k), art: BOWL(0) }]
    })
  },
  back: (t) => {
    const g = poseAt(grandmaDay, t)
    const stir = Math.min(t, 12.4)
    return [
      ...bowlsGlade(false),
      // five nobody counts
      ...brood(NEST_AT.x, G + NEST_AT.y, i => during(t, 1.2, 3.4, 0.4) * (i % 2) * 0.8 + during(t, 14, 17.4, 0.4), () => 0.4 + 0.5 * Math.abs(Math.sin(t * 6))),
      flames(t), ...potWithSpoon(t, stir, 1),
      grandma({ x: g.x, face: g.face, mood: 'happy', step: g.moving ? t * 13 : undefined, arm: t < 12.4 ? stirGrip(stir, 1) : t > CLOUD && t < 23.6 ? { x: g.x - 22, y: -46 + Math.sin(t * 7) * 3 } : t > 26 && t < END ? { x: g.x - 20, y: -52 + Math.sin(t * 9) * 5 } : undefined }),
    ]
  },
  front: (t) => {
    const cloud = during(t, CLOUD, 24.2, 0.35)
    return [
      table(),
      ...GLADE.bowls.flatMap((x, i): Item[] => (t < PACK + i * 0.55 ? [{ x, y: G + TABLE_Y - Math.abs(Math.sin(during(t, 4.6 + i * 0.55, 5.1 + i * 0.55, 0.25) * 1.57)) * 8, art: BOWL(0) }] : [])),
      ...GLADE.bowls.flatMap((x, i) => word(String(i + 1), x, G - 16, during(t, 4.6 + i * 0.55, 8.6, 0.15), '#ffe08a', 22)),
      // all six, one after another, huddled together as friends are
      ...thought(466, -112, cloud, (x, y) => HUDDLE.flatMap(({ who, dx, dy, r }) => {
        const at = CLOUD + 0.5 + SIX.indexOf(who) * 0.6
        const k = ramp(t, at, at + 0.3)
        return k > 0 ? guest(who, x + dx, y + dy - pulse(t, at, at + 0.6) * 4, k * (who === 'bear' ? 0.33 : 0.38)).map(item => ({ ...item, r })) : []
      })),
      ...shout('Гоп!', 326, 74, t, HOP + 0.2, '#ffe08a', 30), ...shout('Ой-ой!', 420, 78, t, 14.3, '#fff', 30), ...shout('Пі?', 132, 12, t, 14.6, '#fff6cf', 24), ...shout('Пі-пі!', 138, 12, t, 16, '#fff6cf', 24), ...shout('До вечора!', 440, 112, t, 26.2, '#ffe08a', 24),
    ]
  },
}
