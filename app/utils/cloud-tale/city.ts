import type { Item, Shape } from '../stage'
import { banks, cumulus } from '../cloud-kit'
import { blend, cloudHouse, sock } from '../desert-tale/friends'
import { mix } from '../forest-kit/draw'
import { NIGHT_STARS } from '../forest-night'
import type { Room } from '../run'
import { STAGE, both, box, fill, line, ramp } from '../stage'

/** The square of the city in the clouds: the tale begins and ends here, in the same shot (docs/worlds/clouds-tale.md) */
const G = STAGE.ground

/** Where everybody lives: Петелька in the middle, the others behind her and at the sides */
export const NEST = { x: 208, y: 26 }
const POST = { x: 62, y: 6 }
/** Where the thread comes off her needles */
export const NEEDLES = { x: NEST.x + 10, y: G + NEST.y - 27 }
export const BENCH = { x: 284, y: 0 }
export const SHEEP_AT = { x: 352, y: 24 }
/** The nest of the storks on the roof */
export const ROOF = { x: 304, y: -132 }
const ROPE = [{ x: 98, y: -96 }, { x: 206, y: -92 }] as const
const PAIRS = [['#8fb4ef', '#fff'], ['#ffd35c', '#fff'], ['#c79be8', '#fff']] as const

/** From day to night: 0 — morning, 1 — evening */
const tone = (day: string, dark: number) => blend(day, '#4b4599', dark * 0.62)
const rope = (x: number) => {
  const u = (x - ROPE[0].x) / (ROPE[1].x - ROPE[0].x)
  return mix(ROPE[0].y, ROPE[1].y, u) + Math.sin(u * Math.PI) * 9
}
const POST_ART = (dark: number): Shape[] => [both(box(-5, -52, 10, 54, 3), tone('#e0a66a', dark), tone('#a86f3c', dark), 2), both('M-9 -50L0 -60L9 -50Z', tone('#ff8f7a', dark), tone('#c9543f', dark), 1.8)]
const BENCH_ART = (dark: number): Shape[] => [line('M-26 -12V2M26 -12V2', tone('#a86f3c', dark), 5), both(box(-34, -17, 68, 7, 3), tone('#e0a66a', dark), tone('#a86f3c', dark), 1.8), both(box(-34, -34, 68, 7, 3), tone('#eab980', dark), tone('#a86f3c', dark), 1.8), line('M-26 -28V-16M26 -28V-16', tone('#a86f3c', dark), 3.6)]
const TWIGS = (dark: number): Shape[] => [both('M-26 -8Q-24 6 0 6Q24 6 26 -8Q0 0 -26 -8Z', tone('#c99a5f', dark), tone('#8a6238', dark), 2), line('M-22 -5L-6 3M-10 -4L10 4M6 -3L22 -4M-2 4L16 -4', tone('#8a6238', dark), 1.6, 0.7)]

/** A low cloud at the end of the square: one can hide behind it */
export const bush = (dark = 0): Item => ({ x: 430, y: G + 26, art: cumulus(66, 36, tone('#ffffff', dark), tone('#cfd8ee', dark)) })

/** Everything that stands there. `dark` 0–1; `blow` −1…1: how the washing swings */
export function square(t: number, { dark = 0, blow = 0 }: { dark?: number, blow?: number } = {}): Item[] {
  const house = (x: number, w: number, h: number, roof: string, s = 1, o = 1, dy = 0): Item => ({ x, y: G + dy, s, o, art: cloudHouse(w, h, tone(roof, dark), 0, tone('#fff6ea', dark * 1.1), tone('#dcc4a8', dark)) })
  const kite = (x: number, y: number, f: string, i: number): Item => ({ x: x + Math.sin(t * 1.3 + i) * 5 + blow * 8, y: y + Math.cos(t * 1.6 + i) * 4, s: 0.8, r: Math.sin(t * 1.1 + i) * 9 + blow * 12, art: [line('M0 16Q-9 30 2 42Q10 52 0 64', '#fff', 1.8), both('M0 -18L13 0L0 18L-13 0Z', tone(f, dark * 0.6), '#fff', 2), line('M0 -18V18M-13 0H13', '#fff', 1.3)] })
  return [
    kite(150, 34, '#ffc95c', 0), kite(388, 40, '#9fd8b8', 2),
    house(34, 34, 60, '#a99be8', 0.86, 0.8, -8), house(166, 34, 74, '#ffc95c', 0.86, 0.8, -8), house(262, 32, 62, '#7fcfc0', 0.86, 0.8, -8), house(350, 34, 82, '#ff8f7a', 0.86, 0.8, -8), house(430, 34, 60, '#a99be8', 0.86, 0.8, -8),
    house(76, 44, 100, '#7fcfc0'), house(228, 42, 84, '#a99be8'), house(ROOF.x, 54, 84, '#ff8f7a'), house(392, 44, 66, '#ffc95c'),
    { x: ROOF.x, y: G + ROOF.y + 4, art: TWIGS(dark) },
    // the washing: every sock has its pair
    { art: [line(`M${ROPE[0].x} ${G + ROPE[0].y}Q${(ROPE[0].x + ROPE[1].x) / 2} ${G + (ROPE[0].y + ROPE[1].y) / 2 + 18} ${ROPE[1].x} ${G + ROPE[1].y}`, tone('#c9a98a', dark), 2)] },
    ...PAIRS.map(([f, c]) => sock(tone(f, dark * 0.5), c, tone(f, dark * 0.5), '#fff')).flatMap((art, i) => [0, 1].map((j): Item => {
      const x = 118 + i * 30 + j * 13
      return { x, y: G + rope(x) - 1, s: 0.82, r: Math.sin(t * 2.6 + i + j * 0.4) * 5 + blow * 22, art: [...art, fill(box(-1.6, -4, 3.2, 7, 1), '#e0b04a')] }
    })),
    { x: 366, y: G + 14, art: [line('M-14 0q-2 -8 -6 -10M-9 0q1 -9 0 -13M-3 0q3 -7 6 -9M8 0q-1 -6 -4 -9M14 0q3 -6 7 -7', tone('#9fd8a8', dark), 3)] },
    bush(dark),
    { x: BENCH.x, y: G + BENCH.y, art: BENCH_ART(dark) },
    { x: POST.x, y: G + POST.y, art: POST_ART(dark) },
  ]
}

const EVENING = { f: '#cfc6ee', far: ['#5a4fa8', '#7a6dc4'] }
/** The square in the evening: stars, a warm strip at the edge of the sky */
export const SQUARE: Room = {
  wall: '#4b4599', sky: ['#1f2059', '#4a43a0', '#c78fc4'], stripe: '', floor: EVENING.f, board: EVENING.f, pit: '#4b4599',
  far: (c, w) => [...NIGHT_STARS(c, w, 22), ...banks(c, [[0.22, G - 22, 0.8, EVENING.far[0]!, '#6f63bd'], [0.42, G + 2, 1, EVENING.far[1]!, '#9084d6']])],
  decor: () => [{ x: 40, y: G + 50, art: [line('M0 0q8 -7 16 0q8 -7 16 0', '#a99be0', 2.4)] }, { x: 300, y: G + 58, art: [line('M0 0q8 -7 16 0q8 -7 16 0', '#a99be0', 2.4)] }],
}

/** Someone is cross: a small scribble over the head */
export const cross = (x: number, y: number, k: number, t: number): Item[] => (k > 0.02 ? [{ x, y: y - 3 * k, s: k * 0.9, r: Math.sin(t * 9) * 7, art: [line('M-10 3Q-13 -8 -2 -9Q10 -9 8 0Q6 8 -4 5Q-10 0 -2 -4Q6 -4 3 2', '#3b2a4f', 5), line('M-10 3Q-13 -8 -2 -9Q10 -9 8 0Q6 8 -4 5Q-10 0 -2 -4Q6 -4 3 2', '#c9b8e0', 2.4)] }] : [])

/** Soft little clouds behind him */
export const trail = (x: number, y: number, t: number, at: number): Item[] => Array.from({ length: 7 }, (_, i) => {
  const k = (t - at - i * 0.07) / 0.9
  return { x: x + i * 62, y: y + (i % 2) * 14 - k * 12, s: 0.35 + k * 0.3, o: k > 0 && k < 1 ? 1 - ramp(k, 0.4, 1) : 0, art: cumulus(40, 20, '#fff', '#dfe8f8') }
}).filter(i => i.o > 0)
