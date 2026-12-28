import type { Finale } from '../run'
import type { Item, Shape } from '../stage'
import { cumulus, puff } from '../cloud-kit'
import { BOW, KITE } from '../cloud-kites'
import { GOLD, ding } from '../desert-kit'
import { mix, pulse } from '../forest-kit/draw'
import { snail } from '../forest-night'
import { shout } from '../run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from '../stage'
import { flowing, follows, onward, walks, winding } from './finales'
import { HOME, PRINT, RACCOON } from './friends'
import { WIND } from './wind'
import type { Spot } from './yarn'
import { CORAL, CREAM, KNOT, TEAL, hic, hopping, jolted, loop } from './yarn'

/** The finales of the clouds, lessons 6–8 (docs/worlds/clouds-tale.md): the one who hiccups is quite near now */
const G = STAGE.ground
const BLUE = '#bfe3ff'
const PINK = '#ffd3d8'
const AWAY = { x: 5000, y: 100 }

/* ---------- 6. Five kites in one knot, and a sixth ---------- */

const COLOURS = ['#ffc95c', '#ff9fb4', '#8fd1f2', '#a8e0b4', '#d0b4f5']
const RC = 292
/** They pull him up, and Тихон holds */
const held = (t: number) => -34 * ramp(t, 0.6, 1.5) * (1 - ramp(t, 4.9, 5.5)) - Math.sin(t * 5) * 3 * (1 - ramp(t, 4.9, 5.5))
const TANGLED: Spot[] = [{ x: -20, y: -8 }, { x: 14, y: -20 }, { x: 0, y: 8 }, { x: -10, y: -32 }, { x: 24, y: 2 }]
const FREE: Spot[] = [{ x: 196, y: 66 }, { x: 236, y: 34 }, { x: 284, y: 22 }, { x: 330, y: 36 }, { x: 366, y: 70 }]
const goes = (i: number) => 5.3 + i * 0.36
const kiteAt = (i: number, t: number): Spot & { r: number } => {
  const k = ramp(t, goes(i), goes(i) + 0.7)
  const sway = Math.sin(t * 2.4 + i * 1.3)
  return { x: mix(RC + TANGLED[i]!.x, FREE[i]!.x, k) + sway * 4, y: mix(G + held(t) - 124 + TANGLED[i]!.y, FREE[i]!.y, k) + sway * 3, r: mix([-24, 18, 40, -8, 30][i]!, (i - 2) * 9, k) + sway * 5 }
}
const kite = (f: string, look: number): Shape[] => KITE(look).map(s => (s.f === '#ffc95c' ? { ...s, f } : s))
/** The one who is there too: his thread is caught in the kites, and his feet are bare */
const sixth = (t: number): Spot => ({ x: mix(352, 520, ramp(t, 8.75, 9.4)), y: 116 - 46 * ramp(t, 8.75, 9.4) + Math.sin(t * 3) * 4 })
const kitesFinale: Finale = {
  hero: jolted(winding(walks(182), 3.1, 5.4), [8.2], 9, 352),
  friend: snail(jolted(follows(122), [8.2], 7, 352)),
  yarn: t => 5 + ramp(t, 3.2, 5.4),
  tie: t => (t < 5.4 ? { x: RC - 16, y: G + held(t) - 108, flow: flowing(t, 3.1, 5.4) } : { ...AWAY, flow: 230 }),
  back: (t) => {
    const y = G + held(t)
    const hands = { x: RC, y: y - 74 + 46 * ramp(t, 5.4, 6) }
    const loose = ramp(t, 4.6, 5.3)
    const six = sixth(t)
    return hopping([
      ...(t < 5.4 ? [onward({ x: RC + 16, y: y - 108 })] : []),
      ...(t > 6.9 ? [{ x: six.x, y: six.y, s: 0.78, o: ramp(t, 6.9, 7.3), r: Math.sin(t * 3) * 7, art: WIND(t > 8.1 ? 'wow' : 'calm') }] : []),
      ...COLOURS.map((_, i) => {
        const k = kiteAt(i, t)
        return { art: [line(`M${hands.x} ${hands.y}Q${(hands.x + k.x) / 2 + (1 - ramp(t, goes(i), goes(i) + 0.5)) * [18, -16, 22, -20, 12][i]!} ${(hands.y + k.y) / 2 + 12} ${k.x} ${k.y + 24}`, '#fff', 1.8)] }
      }),
      ...COLOURS.flatMap((f, i): Item[] => {
        const k = kiteAt(i, t)
        const free = ramp(t, goes(i), goes(i) + 0.5)
        return [{ ...k, s: 0.66, art: kite(f, free) }, ...(free ? [0, 1].map(j => ({ x: k.x - 5 - j * 6, y: k.y + 28 + j * 11, r: 60 + Math.sin(t * 4 + j) * 14, s: 0.6, o: free, art: BOW(COLOURS[(i + j + 1) % 5]!) })) : [])]
      }),
      ...(loose < 1 ? [{ x: RC, y: y - 108, o: 1 - loose, s: 1.2, art: [...loop(0, -4, 22, 9, { tilt: 12, w: 3.2 }), ...loop(0, 4, 20, 8, { tilt: -16, w: 3.2, flow: 13 }), ...KNOT] }] : []),
      { x: RC, y, art: RACCOON(t < 5.2 ? 'wow' : t > 8.1 && t < 9 ? 'wow' : 'happy', 1 - ramp(t, 5.4, 6), t < 5 ? Math.sin(t * 9) : 0) },
      { x: 414, y: 96, s: 0.9, art: cumulus(120, 46, '#fff1ea', '#e9b29c') },
    ], t, [8.2], 9, 352)
  },
  front: t => [
    ...shout('Лечу-у-у!', 196, 92, t, 0.9, '#fff', 26), ...shout('Я важкий, я тримаю!', 146, 118, t, 1.8, BLUE, 21), ...shout('Зараз розплутаю!', 190, 104, t, 3.0, GOLD, 22),
    ...['Один…', 'два…', 'три…', 'чотири…', 'п\'ять…'].flatMap((n, i) => shout(n, FREE[i]!.x + (i < 2 ? 12 : i > 3 ? -10 : 0), FREE[i]!.y + 62, t, goes(i) + 0.3, COLOURS[i]!, 21)), ...shout('…шість?', 336, 92, t, 7.35, '#fff', 25),
    ...hic(t, 8.2, 6, 366, 60), ...shout('Хто це був?', 214, 112, t, 9.3, GOLD, 24), ...puff(RC, G, t, 5.4, 9),
  ],
}

/* ---------- 7. The Moon in a ball of thread ---------- */

const MX = 306
const MY = G - 134
const R = 50
const lit = (t: number) => ramp(t, 3.6, 7.2)
/** What is still in the dark: the disc without its lit part, from a sickle to the full Moon */
const dark = (k: number) => `M0 ${-R}A${R} ${R} 0 0 1 0 ${R}A${Math.max(0.1, Math.abs(1 - 2 * k) * R)} ${R} 0 0 ${k < 0.5 ? 1 : 0} 0 ${-R}Z`
const STEPS = Array.from({ length: 6 }, (_, i) => ({ x: 210 + i * 34, y: G + 12 + (i % 2) * 17, at: 8.35 + i * 0.17 }))
const moonFinale: Finale = {
  night: t => 0.42 * (1 - ramp(t, 4, 7.4)),
  hero: jolted(winding(walks(178), 3.3, 7.2), [10], 8),
  friend: snail(jolted(follows(118), [10], 8)),
  yarn: t => 6 + ramp(t, 3.5, 7.2),
  tie: t => (t < 7.2 ? { x: MX - R + 2, y: MY + 6, flow: flowing(t, 3.3, 7.2, 420) } : { ...AWAY, flow: 420 }),
  back: (t) => {
    const k = lit(t)
    const giggle = Math.sin(t * 13) * 3 * (pulse(t, 0.6, 1.5) + pulse(t, 2.1, 2.9) + pulse(t, 4.4, 5.2))
    const loops = [[-20, -30, 0.12], [16, 26, 0.3], [-34, 8, 0.48], [34, -8, 0.66], [0, 14, 0.84]] as const
    return hopping([
      { x: MX, y: MY, s: 0.4 + k * 0.8, o: k, art: [fill(oval(0, 0, 130), 'glow')] },
      ...(t < 7.2 ? [onward({ x: MX + R - 2, y: MY + 4 })] : []),
      { x: MX, y: MY, r: giggle, art: [
        both(oval(0, 0, R), '#fff3c4', '#f0d27a', 3), fill(`${oval(-26, 20, 6)}${oval(28, -22, 6)}${oval(14, 33, 4)}`, '#f7e2a2'),
        ...(t > 2.9 && t < 7.4 ? [fill(`${oval(-16, -6, 3.8, 4.8)}${oval(16, -6, 3.8, 4.8)}`, '#3b2a4f')] : [line('M-22 -5q6 -7 12 0M10 -5q6 -7 12 0', '#3b2a4f', 3)]), fill(`${oval(-26, 6, 8, 5)}${oval(26, 6, 8, 5)}`, '#ffb3b3', 0.7), line('M-10 10q10 11 20 0', '#3b2a4f', 3),
        ...(k < 0.995 ? [fill(dark(k), '#57519a', 0.93)] : []),
        // two eyes shine through the thread
        ...(k < 0.4 ? [line('M-22 -5q6 -7 12 0M10 -5q6 -7 12 0', '#fff3c4', 2.6, 0.9)] : []),
        ...loops.flatMap(([tilt, dy, until], i) => (k < until ? loop(0, dy, Math.sqrt(R * R - dy * dy) + 1, 13, { half: true, tilt, flow: flowing(t, 3.3, 7.2, 420) + i * 13, w: 3.6 }) : [])),
      ] },
      // whose steps are these? All of them are bare
      ...STEPS.map(p => ({ x: p.x, y: p.y, r: 8, s: 1.25 * ramp(t, p.at, p.at + 0.2), o: ramp(t, p.at, p.at + 0.2), art: PRINT })),
    ], t, [10], 9)
  },
  front: t => [
    ...shout('Хі-хі!', 304, 146, t, 0.65, '#fff3c4', 26), ...shout('Хто там?', 172, 112, t, 1.4, BLUE, 23), ...shout('Лоскотно!', 304, 146, t, 2.2, '#fff3c4', 25), ...shout('Це ж Місяць!', 196, 112, t, 3.0, GOLD, 25), ...shout('Хі-хі-хі!', 306, 146, t, 4.5, '#fff3c4', 23),
    ...shout('Дякую!', 306, 148, t, 7.4, '#fff3c4', 27), ...ding(MX, MY - R, t, 7.3), ...shout('Сліди!', 196, 112, t, 8.5, GOLD, 27), ...shout('Босі ніжки…', 200, 128, t, 9.25, PINK, 21), ...hic(t, 10, 7, 346, 104),
  ],
}

/* ---------- 8. Behind the armchair ---------- */

const CHAIR_X = 330
/** A big armchair, seen from the front; only a curl looks out over it */
const ARMCHAIR: Shape[] = [
  both('M-38 -30V-84Q-38 -104 -16 -104H16Q38 -104 38 -84V-30Z', '#a77bd0', '#6b4a96', 2.4), line('M-20 -92V-44M0 -96V-44M20 -92V-44', '#8f63bb', 2.4), both('M-34 -42H34V-22H-34Z', '#c39ae2', '#6b4a96', 2.2),
  both('M-52 -46Q-52 -60 -41 -60Q-30 -60 -30 -46V-6H-52ZM52 -46Q52 -60 41 -60Q30 -60 30 -46V-6H52Z', '#b389d8', '#6b4a96', 2.2), both('M-32 -24H32V-8H-32Z', '#a77bd0', '#6b4a96', 2), line('M-44 -5V2M44 -5V2', '#6b4a96', 5),
]
/** He has tried to knit himself: two twigs and something crooked with holes */
const CROOKED: Shape[] = [
  both('M-9 -4Q-3 -8 1 -4Q8 -9 10 -3Q13 4 7 9Q11 17 3 18Q-1 22 -6 16Q-13 15 -9 8Q-14 2 -9 -4Z', CORAL, '#c9543f', 1.6), line('M-9 1Q0 -3 10 1', CREAM, 2.6), line('M-8 11Q0 7 7 11', TEAL, 2.6), fill(`${oval(-6, 4.5, 2, 1.7)}${oval(4, 6.5, 2.6, 1.9)}${oval(4.5, 15, 1.6)}`, '#5a54a8'),
  line('M-18 -3L17 -6M-14 -11L13 0', '#5f4436', 4.4), line('M-18 -3L17 -6M-14 -11L13 0', '#b98a5f', 2.4),
]
const HICS = [1.6, 9.9]
/** He comes out from behind the chair on his own thread */
const shy = (t: number): Spot => {
  const p = poseAt([[0, CHAIR_X + 4, -44], [3.8, CHAIR_X + 4, -44], [4.1, CHAIR_X - 40, -14, { hop: 14 }], [4.7, 270, 0], [11, 270]], t)
  return { x: p.x, y: p.y }
}
const windFinale: Finale = {
  night: t => 0.12 * (1 - ramp(t, 7, 9)),
  hero: jolted(winding(walks(190), 2.9, 4.5), HICS, 10, CHAIR_X),
  friend: snail(jolted(follows(128), HICS, 9, CHAIR_X)),
  yarn: t => 7 + ramp(t, 3, 4.6),
  tie: (t) => {
    const p = shy(t)
    return t < 4.6 ? { x: t < 3.8 ? CHAIR_X - 38 : p.x - 12, y: t < 3.8 ? G - 60 : G + p.y - 6, flow: flowing(t, 2.9, 4.6) } : null
  },
  cam: [[2.2, 240], [3, 262, 0, { s: 1.15 }], [4.6, 262, 0, { s: 1.15 }], [5.3, 256, 0, { s: 1.75 }], [6.6, 256, 0, { s: 1.75 }], [7.4, 232, 0, { s: 1.15 }], [11, 232, 0, { s: 1.15 }]],
  back: (t) => {
    const p = shy(t)
    const out = t > 3.9
    const hides = { x: CHAIR_X + 6, y: G - 44 + Math.sin(t * 5) * 1.4 }
    const shows = { x: p.x - 14, y: G + p.y - 13 + 2 * ramp(t, 6.4, 6.9) }
    const me: Item[] = [
      { x: p.x, y: G + p.y + Math.sin(t * 22) * 0.6, flip: true, art: WIND(t > 9.85 ? 'wow' : t > 8.7 ? 'happy' : t > 4.4 && t < 6.2 ? 'calm' : 'sad', {}, Math.sin(t * 8) * 1.2) },
      { ...shows, s: 1.1, r: Math.sin(t * 3) * 4, art: CROOKED },
    ]
    return hopping([
      // a window with stars, a rug, a little lamp of the moon
      { x: 318, y: G, art: HOME(276) }, { x: 236, y: G - 118, art: [both(box(-26, -26, 52, 46, 5), '#2b3380', '#fff', 2.6), fill(`${oval(-10, -10, 2)}${oval(12, 4, 1.8)}${oval(6, -16, 1.4)}`, '#fff6d6'), line('M0 -26V20M-26 -3H26', '#fff', 1.8)] },
      { x: 270, y: G + 14, art: [both(oval(0, 0, 104, 13), '#8d86cf', '#6d66b3', 2), line(oval(0, 0, 84, 9), '#c9c4f2', 2, 0.7)] },
      ...(out ? [] : [{ ...hides, art: WIND('sad') }]),
      { x: CHAIR_X, y: G, art: ARMCHAIR },
      ...(out ? me : []),
    ], t, HICS, 13, CHAIR_X)
  },
  front: t => [
    ...hic(t, 1.6, 8, 322, 84), ...shout('Ось ти де!', 206, 66, t, 2.3, GOLD, 27), ...shout('Не виходить…', 312, 80, t, 3.1, '#dcebff', 21), ...shout('Ти хотів щось сплести?', 214, 118, t, 5.0, BLUE, 14),
    ...shout('Треба повернути…', 256, 90, t, 6.6, '#dcebff', 20), ...shout('А я боюся…', 270, 114, t, 7.5, '#dcebff', 20), ...shout('Ми з тобою!', 190, 72, t, 8.5, GOLD, 26), ...hic(t, 9.9, 6, 280, 104),
  ],
}

export const EVENING = { kites: kitesFinale, moon: moonFinale, wind: windFinale }
