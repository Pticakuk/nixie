import type { Tale } from '../run'
import type { Item, Shape, Track } from '../stage'
import { GOOSE, PANDA, SHEEP, SPARROW, STORK, cumulus } from '../cloud-kit'
import { KITE } from '../cloud-kites'
import { MOON } from '../cloud-starway'
import { perch } from '../desert-kit'
import { sock } from '../desert-tale/friends'
import { during, thought, word } from '../forest-glade'
import { mix } from '../forest-kit/draw'
import { shout } from '../run'
import { STAGE, both, fill, line, oval, poseAt, ramp } from '../stage'
import { BENCH, NEEDLES, NEST, ROOF, SQUARE, cross, square } from './city'
import { corners } from './near'
import { HAMSTER, HUNGRY, PETELKA, RACCOON } from './friends'
import { HAT, HUG, IN_BASKET, SOCK_ON, STRIP, WIND, basket, big } from './wind'
import { curve, hic, hopping, jolted, resting, strand, tip } from './yarn'

/**
 * How the tale of the clouds ends (docs/worlds/clouds-tale.md), in the same shot as it began: everybody waits to scold the little Wind.
 * He comes out himself, gives the ball back and says sorry; and then they see his bare feet. Петелька knits, and he turns the ball for her.
 */
const G = STAGE.ground
const END = 46
const SCOLD = 4.4
const HIC = 6.4
const OUT = 7.8
const TAKES = 8.9
const PUTS = 10.5
const FEET = 12.6
const TELLS = 16.6
const KNITS = 21
const READY = 28.8
const WARM = 32.6
const COCOA = 33.6
const ROCKS = 35.8
const LAST = 41
const HICS = [HIC, LAST]
const PINK = '#ffd3d8'
const BLUE = '#bfe3ff'
const GOLD = '#ffe08a'

/** Мандрик runs for a cup while she knits */
const heroKeys: Track = [
  [0, 470, 26, { face: -1 }], [3.2, 122, 34, { hop: 7, hops: 8, face: -1 }], [3.4, 122, 34, { face: 1 }], [KNITS + 1.4, 122, 34, { face: 1 }], [KNITS + 1.6, 122, 34, { face: -1 }], [KNITS + 2.8, -70, 30, { hop: 7, hops: 4, face: -1 }], [READY - 1.4, -70, 30, { face: 1 }], [READY + 0.4, 118, 34, { hop: 4, hops: 6, face: 1 }], [COCOA, 118, 34, { face: 1 }],
  [COCOA + 0.9, 270, 54, { hop: 84, face: 1 }], [END, 270, 54, { face: 1 }],
]
const tihonKeys: Track = [[0, 520, 24, { face: -1 }], [3.2, 366, 24, { face: -1 }], [END, 366, 24, { face: -1 }]]
/** Behind the snail at first; then he comes out himself, takes the ball and carries it to the basket */
const HERE = { x: 320, y: 34 }
const his: Track = [[0, 576, 16, { face: -1 }], [3.3, 406, 16, { hop: 5, hops: 7, face: -1 }], [OUT, 406, 16, { face: -1 }], [TAKES - 0.1, 338, 38, { hop: 7, hops: 3, face: -1 }], [TAKES + 0.7, 338, 38, { face: -1 }], [PUTS - 0.1, HERE.x, HERE.y, { hop: 4, hops: 2, face: -1 }], [LAST + 0.8, HERE.x, HERE.y, { face: -1 }], [LAST + 1, HERE.x, HERE.y, { face: 1 }], [LAST + 3.4, HERE.x, HERE.y, { face: 1 }], [LAST + 3.6, HERE.x, HERE.y, { face: -1 }], [END, HERE.x, HERE.y, { face: -1 }]]
const FULL = 8

/** What she knits, one after another: when it is ready, how it grows, and where it goes on him */
const CLOTHES: { at: number, art: (k: number) => Shape[], to: { x: number, y: number } }[] = [
  { at: KNITS + 1.9, art: SOCK_ON, to: { x: 6, y: -14 } }, { at: KNITS + 3.5, art: SOCK_ON, to: { x: -8, y: -14 } }, { at: KNITS + 5.2, art: STRIP, to: { x: 2, y: -16 } }, { at: KNITS + 6.8, art: HAT, to: { x: 3, y: -44 } },
]
const FLIES = 0.7
const CUP: Shape[] = [both('M-10 -14H10L8 0Q0 2.500 -8 0Z', '#fff', '#b9a6d6', 1.8), line('M10 -11q8 0 7 5q-1 4 -8 4', '#b9a6d6', 2), fill('M-8.500 -11.500H8.500L8 -8H-8Z', '#a8714d')]

export const CLOUDS_ENDING: Tale = {
  seconds: END,
  room: SQUARE,
  captions: [[0, 'Друзі знайшли його й прийшли разом.'], [SCOLD - 0.4, 'Усі хотіли на нього насваритися…'], [OUT, '…а він вийшов і сам повернув клубочок.'], [FEET, 'І тут усі побачили босі ніжки.'], [TELLS, 'Він змерз і хотів собі шкарпетки!'], [KNITS, 'Бабуся плете, а він крутить клубочок.'], [READY, 'Тихо. Чекаємо… Гикне чи ні?'], [WARM, 'Не гикається! Йому тепло!'], [ROCKS, 'Тепер він тихенько гойдає все місто.'], [LAST - 0.2, 'Гик! Ой… А це хто?']],
  cam: [
    [0, 236, 0, { s: 0.98 }], [OUT - 0.2, 236, 0, { s: 0.98 }], [TAKES, 306, 8, { s: 1.35 }], [PUTS - 0.4, 300, 10, { s: 1.45 }], [FEET - 0.4, 300, 10, { s: 1.45 }], [FEET + 0.8, 320, 56, { s: 3.5 }], [TELLS - 1.2, 320, 56, { s: 3.5 }], [TELLS, 276, 0, { s: 1.25 }], [KNITS - 0.1, 276, 0, { s: 1.25 }], [KNITS + 0.9, 268, 8, { s: 1.45 }], [READY, 268, 8, { s: 1.45 }], [READY + 1.2, 308, 6, { s: 1.8 }], [WARM - 0.1, 312, 8, { s: 1.95 }], [WARM + 0.8, 236, 0, { s: 0.98 }],
    [LAST + 0.7, 236, 0, { s: 0.98 }], [LAST + 1.4, 318, 0, { s: 1.5 }], [LAST + 2.6, 318, 0, { s: 1.5 }], [LAST + 3.5, 236, 0, { s: 0.98 }],
  ],
  happy: t => t < 3.4 || t > WARM,
  hero: t => hoppy(jolted(heroKeys, HICS, 10, 390), t, 0),
  friend: { who: 'snail', track: t => hoppy(jolted(tihonKeys, HICS, 10, 350), t, 1) },
  back: (t) => {
    const sways = Math.sin(t * 1.5) * ramp(t, ROCKS, ROCKS + 1) * 0.8
    return hopping([
      // the Moon has come out too, and the cloud who was hungry
      { x: 92, y: 34, s: 0.5, o: 1, art: [fill(oval(0, 0, 84), 'glow'), ...MOON('happy')] },
      { x: 214 + Math.sin(t * 0.5) * 6 + sways * 8, y: 52 + Math.sin(t * 1.2) * 2, s: 0.62, art: HUNGRY(cumulus(104, 60, '#ffd3e0', '#d99ab8'), t < SCOLD || t > WARM ? 'happy' : 'calm') },
      ...square(t, { dark: 1, blow: sways + Math.sin(t * 1.2) * 0.1 }),
      // the basket is empty now, and Мандрик comes to stand before it
      ...(t > WARM ? basket(G) : []),
    ], t, HICS, 9, 390)
  },
  front: (t) => {
    // they stop being cross while he carries the ball back
    const angry = during(t, 0.4, PUTS + 0.9, 0.5)
    const glad = t > WARM
    const hush = t > READY + 0.6 && t < WARM
    const dance = glad && t < ROCKS + 0.6
    const jumps = (i: number) => (dance ? Math.abs(Math.sin(t * 6 + i)) * 9 * (1 - ramp(t, ROCKS - 0.4, ROCKS + 0.4)) : 0)
    const sways = Math.sin(t * 1.5) * ramp(t, ROCKS, ROCKS + 1) * 3
    const me = hoppy(jolted(his, HICS, 12, 390), t, 2)
    // the ball: on the shell, in his arms, in the basket; there it turns and gets smaller
    const k = ramp(t, KNITS + 0.4, KNITS + 6.6)
    const n = mix(FULL, 0, k)
    const seat = resting(poseAt(perch(tihonKeys), t), FULL)
    const shell = { x: seat.x, y: G + seat.y + hoppy(jolted(tihonKeys, HICS, 10, 350), t, 1).y - poseAt(tihonKeys, t).y }
    const arms = { x: me.x - HUG.x, y: G + me.y + HUG.y }
    const [up, down] = [ramp(t, TAKES, TAKES + 0.5), ramp(t, PUTS, PUTS + 0.5)]
    const ball = { x: mix(mix(shell.x, arms.x, up), IN_BASKET.x, down), y: mix(mix(shell.y, arms.y, up), G + IN_BASKET.y + 8 * k, down) - Math.sin(down * Math.PI) * 14 }
    const turning = t > KNITS + 0.4 && t < KNITS + 6.8
    const wound = big(ball.x, ball.y, n, k * -2400 + (t < TAKES ? poseAt(tihonKeys, t).x * 4 : 0))
    const on = (i: number) => t > CLOTHES[i]!.at + FLIES
    const wear = { socks: on(1) ? 2 : on(0) ? 1 : 0, scarf: on(2), hat: on(3) }
    const curl = wear.socks > 1 ? 0 : t > FEET + 1 ? Math.sin(t * 7) * 1.4 : Math.sin(t * 7) * 0.7
    const mood = t > HIC - 0.1 && t < HIC + 0.6 ? 'wow' as const : wear.hat ? (hush ? 'calm' as const : 'happy' as const) : t < TELLS + 3 ? 'sad' as const : wear.socks ? 'happy' as const : 'calm' as const
    const look = (seen: 'happy' | 'calm') => (glad || t < 0.4 ? 'happy' as const : (t > HIC && t < HIC + 0.7) || hush || (t > FEET - 0.3 && t < TELLS) || (t > LAST && t < LAST + 1.4) ? 'wow' as const : seen)
    const eyes = (h: boolean): 'happy' | 'calm' => (h ? 'happy' : 'calm')
    const kind = t > KNITS
    const cup = ramp(t, COCOA + 0.5, COCOA + 0.95)
    const hero = hoppy(jolted(heroKeys, HICS, 10, 390), t, 0)
    const mug = { x: mix(hero.x + 13, me.x - 17, cup), y: G + mix(hero.y - 44, me.y - 10, cup) }
    const kite = { x: 56 + Math.sin(t * 1.2) * 5 + sways * 2, y: 92 + Math.cos(t * 1.5) * 4 }
    const crowd: Item[] = [
      // the storks in their nest: the big one and the little one
      { x: ROOF.x - 12, y: G + ROOF.y + 4 - jumps(1), s: 0.62, flip: true, r: sways, art: STORK({ mood: look('calm'), wing: dance ? Math.sin(t * 10) * 0.6 : undefined }) },
      { x: ROOF.x + 13, y: G + ROOF.y + 4 - jumps(3), s: 0.42, flip: true, r: sways, art: STORK({ mood: look('calm') }) },
      { x: ROOF.x, y: G + ROOF.y + 4, art: [both('M-28 -8Q-26 6 0 6Q26 6 28 -8Q0 -1 -28 -8Z', '#8d6f86', '#5a4570', 2), line('M-20 -4L-4 3M-8 -3L10 4M8 -2L22 -4', '#5a4570', 1.6, 0.7)] },
      { x: BENCH.x - 14, y: G + BENCH.y - 10 - jumps(2), s: 0.56, r: sways, art: PANDA({ mood: look('calm'), sit: true, arms: dance ? 1 : 0 }) },
      { x: BENCH.x + 16, y: G + BENCH.y - 12 - jumps(4), s: 0.72, r: sways, art: HAMSTER(look('calm'), dance ? 0.5 + 0.5 * Math.sin(t * 9) : 0) },
      // the raccoon with one of his kites
      { art: [line(`M58 ${G - 24 - jumps(5)}Q48 ${G - 70} ${kite.x} ${kite.y + 14}`, '#fff', 1.6)] }, { x: kite.x, y: kite.y, s: 0.55, r: sways * 3 + Math.sin(t * 1.3) * 7, art: KITE(1) },
      { x: 72, y: G + 2 - jumps(5), s: 0.72, r: sways, art: RACCOON(look('calm')) },
      { x: 352, y: G + 2 - jumps(6), s: 0.86, flip: true, r: sways, art: GOOSE(0, { mood: eyes(glad), flap: dance ? Math.abs(Math.sin(t * 9)) : 0 }) },
      ...[0, 1].map((i): Item => ({ x: 186 + i * 13, y: G - 92 - i * 1.5 - jumps(i) * 0.4, s: 0.5, flip: false, art: SPARROW({ wing: jumps(i) / 9, mood: eyes(glad) }) })),
      { x: 128, y: G + 2 - jumps(7), s: 0.94, r: sways, art: SHEEP(0.4, glad ? 'happy' : hush ? 'wow' : angry > 0.2 ? 'sad' : 'calm', 0, true) },
      { x: 74, y: G + 38 - jumps(8), s: 0.86, r: sways, art: SHEEP(0.05, glad ? 'happy' : hush ? 'wow' : 'calm') },
      { x: NEST.x, y: G + NEST.y - jumps(0) * 0.4, flip: true, r: sways * 0.6, art: PETELKA(look(eyes(kind)), turning ? t * 15 : 0) },
    ]
    return [
      ...hopping(crowd, t, HICS, 10, 390),
      ...cross(ROOF.x - 14, G + ROOF.y - 66, angry, t), ...cross(BENCH.x - 14, G - 62, angry, t + 1), ...cross(72, G - 64, angry, t + 2), ...cross(338, G - 56, angry, t + 3),
      // who hides behind the snail?
      { x: me.x, y: G + me.y + Math.sin(t * 22) * 0.6 * (wear.socks > 1 ? 0 : 1), r: sways, flip: me.face < 0, art: WIND(mood, wear, curl) },
      // the bare feet shiver
      ...(during(t, FEET + 0.3, TELLS - 1) > 0 ? [{ x: me.x, y: G + me.y, o: during(t, FEET + 0.3, TELLS - 1), art: [line(`M-28 ${-6 + curl}q-4 -1 -5 -4M-30 ${-1 - curl}q-5 0 -7 -1M18 ${-5 + curl}q4 -1 5 -4M20 ${-curl}q5 0 7 -1`, '#fff', 1.4)] }] : []),
      ...(t > WARM ? [] : hopping(basket(G, t > PUTS ? [wound] : []), t, HICS, 9, 390)), ...(t > PUTS ? [] : [wound]),
      // from the basket to the needles: he blows, and the ball turns
      ...(turning ? [{ art: strand(curve([NEEDLES, { x: 250, y: G + 14 }, tip(ball, n)]), -k * 1300) }] : []),
      ...(turning
        ? [0, 1].map((i): Item => {
            const u = (t * 1.1 + i / 2) % 1
            return { x: me.x - 20 - u * 22, y: G + me.y - 20 + i * 5 - u * 2, o: Math.sin(u * Math.PI) * 0.9, art: [line('M-7 0q3.500 -3 7 0t7 0', '#dcefff', 2)] }
          })
        : []),
      ...CLOTHES.flatMap(({ at, art, to }, i): Item[] => {
        const from = (CLOTHES[i - 1]?.at ?? KNITS - 0.2) + 0.5
        const u = ramp(t, at, at + FLIES)
        if (t < from || u >= 1) return []
        return [{ x: mix(NEEDLES.x, me.x - to.x, u), y: mix(NEEDLES.y + (i === 3 ? 20 : 1), G + me.y + to.y - 12, u) - Math.sin(u * Math.PI) * 34, s: mix(1.1, 0.85, u), r: u * 360 + (u ? 0 : Math.sin(t * 15) * 3), art: art(ramp(t, from, at - 0.1)) }]
      }),
      // a cup of warm cocoa: on the head of the ant, then in his hands
      ...(t > READY - 1.4 ? [{ ...mug, s: 0.95, art: CUP }, ...[0, 1].map((i): Item => ({ x: mug.x - 3 + i * 6, y: mug.y - 18 - ((t * 12 + i * 7) % 14), o: 0.8 - ((t * 12 + i * 7) % 14) / 18, art: [line('M0 0q3 -3 0 -6q-3 -3 0 -6', '#fff', 1.8)] }))] : []),
      // breath with which he rocks the city
      ...(t > ROCKS && t < LAST - 0.4
        ? [0, 1, 2].map((i): Item => {
            const u = (t * 0.42 + i / 3) % 1
            return { x: me.x - 26 - u * 190, y: G - 40 - i * 22 - u * 40, o: Math.sin(u * Math.PI) * 0.8, art: [line('M-26 0q13 -9 26 0t26 0', '#dcefff', 2.6)] }
          })
        : []),
      // why he took it: a pair of socks
      ...thought(me.x + 6, -112, during(t, TELLS + 0.4, KNITS - 0.3, 0.35) * 1.35, (x, y) => {
        const [one, two] = [ramp(t, TELLS + 0.9, TELLS + 1.3), ramp(t, TELLS + 1.3, TELLS + 1.7)]
        const beat = 1 + Math.sin(t * 5) * 0.04
        return [{ x: x - 20, y: G + y - 14, s: 1.25 * one * beat, r: -6, art: sock() }, { x: x + 9, y: G + y - 14, s: 1.25 * two * beat, r: 6, art: sock() }, ...word('?', x + 38, G + y + 8, ramp(t, TELLS + 1.9, TELLS + 2.2), GOLD, 24)]
      }),
      ...corners(t, true),
      ...shout('Ми з тобою', 256, 128, t, 1.4, '#fff', 22), ...shout('А хто це там?', 250, 122, t, 3.4, GOLD, 24), ...shout('Це ти?!', 226, 112, t, SCOLD + 0.5, GOLD, 32), ...hic(t, HIC, 7, 366, 112),
      ...shout('Ось клубочок', 300, 132, t, TAKES + 0.5, '#fff', 19), ...shout('Пробачте…', 304, 134, t, PUTS + 0.6, BLUE, 23),
      ...shout('Ой…', 346, 212, t, FEET + 0.9, '#fff', 10), ...shout('Холодно…', 318, 262, t, FEET + 1.9, BLUE, 10),
      ...shout('Чого ж не попросив?', 222, 128, t, TELLS + 2.5, GOLD, 19), ...shout('Попроси — і сплету!', 238, 124, t, KNITS + 0.2, GOLD, 18),
      ...[1.2, 2.8, 4.5, 6].flatMap((d, i) => shout('цок-цок', NEST.x + 8 + (i % 2) * 10, 142 - (i % 2) * 6, t, KNITS + d, '#fff3d6', 15)), ...shout('фу-у-у', 324, 150, t, KNITS + 2.1, '#e4f6ff', 16), ...shout('Крутиться!', 318, 146, t, KNITS + 4.2, '#e4f6ff', 16), ...shout('Готово!', 238, 128, t, READY - 0.7, GOLD, 22),
      ...shout('Ш-ш-ш…', 280, 116, t, READY + 0.9, '#fff', 16), ...shout('Ги…', 322, 116, t, READY + 2, '#d9f0ff', 18), ...shout('…і все!', 322, 116, t, READY + 3, '#d9f0ff', 18),
      ...shout('Ура-а!', 236, 96, t, WARM + 0.5, GOLD, 42), ...shout('Це какао!', 236, 118, t, COCOA + 0.9, PINK, 23), ...shout('Наступного разу', 262, 96, t, ROCKS + 0.2, BLUE, 21), ...shout('попрошу!', 262, 118, t, ROCKS + 0.5, BLUE, 21), ...shout('фу-у-у…', 214, 128, t, ROCKS + 2.8, '#e4f6ff', 24),
      ...shout('Гик!', 356, 124, t, LAST, '#d9f0a8', 34), ...shout('Ой… це я', 350, 130, t, LAST + 1.5, '#d9f0a8', 20), ...shout('Ха-ха-ха!', 226, 96, t, LAST + 3.4, GOLD, 38),
    ]
  },
}
/** They dance for joy when it does not hiccup any more, and sway when he rocks the city */
function hoppy(track: Track, t: number, i: number) {
  const p = poseAt(track, t)
  const joy = ramp(t, WARM, WARM + 0.2) * (1 - ramp(t, i === 0 ? COCOA - 0.1 : ROCKS - 0.4, i === 0 ? COCOA : ROCKS + 0.4))
  return { ...p, y: p.y - Math.abs(Math.sin(t * 6 + i)) * 8 * joy }
}
