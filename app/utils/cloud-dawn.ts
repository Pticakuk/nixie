import type { Obstacle, Room } from './run'
import type { Item, Shape, Track } from './stage'
import { GOOSE, PELICAN, STORK, banks, bubble, cumulus, face, mix, puff, pulse, softFloor, under } from './cloud-kit'
import { loop } from './cloud-tale/yarn'
import { GOLD, ding, dunes, heap, placed } from './desert-kit'
import { snail } from './forest-night'
import { FOLLOW, SLOT, WAIT, shout } from './run'
import { STAGE, both, fill, line, oval, poseAt, ramp } from './stage'
import { PLACES } from './cloud-tale/places'

/** The cloud city, lesson 1 (docs/worlds/clouds.md): dawn, the pier of clouds */
const G = STAGE.ground
const END = WAIT + SLOT
const REST = FOLLOW + SLOT
const SKY = '#bfe3ff'
const PINK = '#ffd3d8'
const C = { f: '#fff6f0', edge: '#f2c6bd', shade: '#f0c2b8', deep: '#f7d3cb' }
const below = (a: number, b: number) => under(a, b, C.deep, '#eab9b0')

/* ---------- 1. Steps of mist ---------- */

const STEPS = [[96, -14], [140, -31], [184, -48], [228, -65]] as const
/** When Тихон stands on each of them */
const FIRM = [0.62, 0.9, 1.18, 1.46]
const bank = (x: number) => (x < 246 ? 0 : -64 * (1 - ramp(x, 284, 342)))
const hasty: Track = [[0, WAIT], [0.3, 78], [0.48, 97, 2, { hop: 16 }], [1.18, 97, 2], [1.4, 140, -31, { hop: 12 }], [1.64, 184, -48, { hop: 10 }], [1.88, 228, -65, { hop: 10 }], [2.2, 284, -64, { hop: 18 }], [2.6, 338, 0], [2.95, END]]
const steady: Track = [[0, FOLLOW], [0.36, 62], [0.62, 96, -14], [0.9, 140, -31], [1.18, 184, -48], [1.46, 228, -65], [1.75, 262, -64], [2.15, 284, -64], [2.65, 302, -2], [2.95, REST]]

/* ---------- 2. The ferry ---------- */

/** No wind: he pulls the ferry along the thread, three times */
const PULLS = [0.75, 1.17, 1.59]
const ferry = (t: number) => PULLS.reduce((x, at) => x + 32 * ramp(t, at + 0.06, at + 0.4), 150)
const pulling = (t: number) => PULLS.reduce((k, at) => k + pulse(t, at, at + 0.42), 0)
const aboard: Track = t => (t < 0.45 ? poseAt([[0, WAIT], [0.2, 78], [0.45, 172, -9, { hop: 26 }]], t) : t < 2.05 ? { x: ferry(t) + 22, y: -9 + Math.sin(t * 6), r: -9 * pulling(t), moving: false } : poseAt([[2.05, 268, -9], [2.35, 330, 0, { hop: 22 }], [2.95, END]], t))
const aboard2: Track = t => (t < 0.65 ? poseAt([[0, FOLLOW], [0.4, 74], [0.65, 124, -9, { hop: 20 }]], t) : t < 2.15 ? { x: ferry(t) - 26, y: -9 + Math.sin(t * 6), moving: false } : poseAt([[2.15, 220, -9], [2.5, 298, 0, { hop: 20 }], [2.95, REST]], t))

/* ---------- 3. Bubbles ---------- */

const inBubble: Track = [[0, WAIT], [0.45, 120, -4], [0.6, 126, -10], [1.35, 210, -84], [1.95, 306, -52], [2.2, 334, 0], [2.95, END]]
const inBubble2: Track = [[0, FOLLOW], [0.6, 88, -4], [0.8, 96, -12], [1.6, 180, -62], [2.2, 266, -46], [2.45, 292, 0], [2.95, REST]]

/* ---------- 4. The pelican ---------- */

const bird: Track = [[0, 114], [0.8, 114], [1.25, 190, -62], [1.72, 254, 0], [2.15, 254], [2.95, 330, -380]]
const rider = (dx: number, inAt: number, outAt: number, from: number, to: number): Track => (t) => {
  if (t < inAt) return poseAt([[0, from], [inAt - 0.32, from + 18], [inAt, 114 + dx, -14, { hop: 62 }]], t)
  const p = poseAt(bird, t)
  if (t < outAt) return { x: p.x + dx, y: p.y - 14, moving: false }
  return poseAt([[outAt, 254 + dx, -14], [outAt + 0.3, to - 8, 0, { hop: 30 }], [2.95, to]], t)
}

/* ---------- 5. The feather ---------- */

const feather = (t: number, w = 0) => {
  if (t < 0.5) return { x: 142 + Math.sin(w * 0.9) * 16 * (1 - ramp(t, 0, 0.3)), y: -64 + 34 * ramp(t, 0, 0.5) + Math.cos(w * 1.8) * 3 * (1 - ramp(t, 0, 0.3)), r: Math.cos(w * 0.9) * 9 * (1 - ramp(t, 0, 0.3)) }
  const k = ramp(t, 0.6, 2.35)
  const a = (t - 0.5) * 5.4
  const live = 1 - ramp(t, 1.9, 2.3)
  return { x: mix(142, 288, k) + Math.sin(a) * 22 * live, y: mix(-30, -5, ramp(t, 1.5, 2.3)) - 46 * pulse(t, 0.55, 2.2), r: Math.cos(a) * 13 * live * ramp(t, 0.5, 0.8) }
}
export const FEATHER: Shape[] = [both('M-76 4Q-52 -15 -6 -15Q52 -15 82 -1Q44 12 -8 11Q-50 13 -76 4Z', '#fff', '#cbd3ea', 2), line('M-88 8Q-20 -6 74 -1', '#cbd3ea', 3), line('M-46 -1l-9 -8M-22 -4l-8 -9M4 -5l-7 -8M30 -5l-6 -7M-36 4l-8 5M-10 2l-8 7M18 1l-7 8M44 0l-6 6', '#dbe1f4', 2)]
const glide = (dx: number, from: number, at: number, off: number, to: number): Track => (t) => {
  const p = feather(Math.max(t, 0.5))
  const seat = placed(p, dx, -7)
  if (t < at) return poseAt([[0, from], [at - 0.34, from + 46], [at, placed(feather(0.5), dx, -7).x, placed(feather(0.5), dx, -7).y, { hop: 22 }]], t)
  if (t < off) return seat
  const s = placed(feather(off), dx, -7)
  return poseAt([[off, s.x, s.y], [off + 0.22, to - 18, 0, { hop: 8 }], [2.95, to]], t)
}

/* ---------- 6. Geese in a row ---------- */

/** Everybody makes the same four steps */
const march = (t: number) => [0.35, 0.82, 1.29, 1.76].reduce((sum, at) => sum + 66 * ramp(t, at, at + 0.36), 0)
const beat = (t: number) => march(t) / 8
const inRow: Track = t => (t < 2.2 ? { x: WAIT + march(t), y: 0, moving: march(t + 0.02) > march(t - 0.02) && t > 0.3 } : poseAt([[2.2, WAIT + 264], [2.95, END]], t))
const inRow2: Track = t => (t < 2.2 ? { x: FOLLOW + march(t), y: 0, moving: march(t + 0.02) > march(t - 0.02) && t > 0.3 } : poseAt([[2.2, FOLLOW + 264], [2.95, REST]], t))

/* ---------- 7. A plank of light ---------- */

const beam: Track = [[0, WAIT], [0.35, 104], [0.95, 172, -2], [1.5, 176, -2], [2.2, 300, -2], [2.95, END]]
const beam2: Track = [[0, FOLLOW], [0.45, 60], [1, 122, -2], [1.55, 124, -2], [2.35, 262, -2], [2.95, REST]]
const sleepy = (t: number) => ramp(t, 0.85, 1.05) * (1 - ramp(t, 1.45, 1.6))

/* ---------- 8. Careful! ---------- */

const ditches: Track = [[0, WAIT], [0.35, 84], [0.7, 136, 0, { hop: 24 }], [0.95, 160], [1.6, 164], [1.95, 222, 0, { hop: 26 }], [2.1, 240], [2.45, 304, 0, { hop: 24 }], [2.95, END]]
const ditches2: Track = [[0, FOLLOW], [0.5, 56], [0.9, 112, 0, { hop: 18 }], [1.65, 114], [2.1, 190, 0, { hop: 18 }], [2.55, 268, 0, { hop: 18 }], [2.95, REST]]
const HEAPS = [108, 192, 272]
const zoom: Track = [[0, -420, -190], [0.75, -260, -150], [1.35, 150, -84], [2, 640, -30]]

export const PIER = {
  mist: {
    seconds: 2.95,
    hero: hasty,
    friend: snail(steady),
    back: (t, w) => {
      const gone = ramp(t, 0.42, 0.52) * (1 - ramp(t, 0.56, 0.64))
      return [
        { x: 290, y: G + 4, art: cumulus(150, 60, '#fff', C.edge) }, { art: heap(bank, 248, 346, C.f, C.edge) }, { x: 260, y: G + 4, art: cumulus(108, 71, C.f, C.edge) },
        ...STEPS.map(([x, y], i) => {
          const firm = ramp(t, FIRM[i]! - 0.2, FIRM[i]!)
          const o = mix(0.38 + Math.sin(w * 1.5 - i * 1.1) * 0.2, 1, firm) * (i ? 1 : 1 - gone * 0.7)
          const wave = i === 3 ? 4 * pulse(t, 2.4, 2.9) : 0
          return { x, y: G + y + 13 + (i ? 0 : gone * 8) - wave, o, art: [...cumulus(54, 20, '#fff', C.edge), ...(firm > 0.9 ? [line('M-16 -4h30', C.deep, 2.4)] : [])] }
        }),
      ]
    },
    front: t => [...puff(97, G, t, 0.46, 9), ...FIRM.flatMap((at, i) => puff(STEPS[i]![0], G + STEPS[i]![1], t, at, 5)), ...shout('Ой!', 104, 108, t, 0.46, '#fff', 26), ...shout('Помалу…', 176, 92, t, 0.85, SKY, 26), ...shout('Виходить!', 226, 66, t, 1.75, GOLD, 24), ...puff(336, G, t, 2.55, 8)],
  },
  ferry: {
    seconds: 2.95,
    hole: [98, 302],
    hero: aboard,
    still: [0.45, 2.05],
    look: [[0, WAIT], [0.45, 160], [2, 262], [2.95, END]],
    sag: [110, 300, G - 34],
    friend: snail(aboard2),
    back: (t, w) => {
      const yawn = t === 0 && Math.sin(w * 0.8) > 0.6
      return [below(98, 302), { x: ferry(t), y: G + 15 + Math.sin(w * 1.4) * 2 * (t ? 0 : 1) + Math.sin(t * 6) * (t > 0.45 ? 1 : 0), art: [...cumulus(112, 34, '#fff', C.edge), ...face(-11, t > 1 ? 'happy' : yawn ? 'wow' : 'asleep', 8, 12)] }]
    },
    front: (t) => {
      const x = ferry(t) - 84
      return [...(t > 1 && t < 2.1 ? [0, 1, 2].map(i => ({ x: x - ((t * 60 + i * 12) % 34), y: G - 4 - i * 6, o: 0.8, art: [line('M0 0h-14', '#fff', 3)] })) : []), ...shout('Нема вітру…', 150, 100, t, 0.15, '#fff', 22), ...shout('Раз — потяг!', 176, 108, t, 0.8, PINK, 24), ...shout('Два — потяг!', 214, 96, t, 1.24, SKY, 24), ...shout('Приїхали!', 262, 92, t, 1.95, GOLD, 24)]
    },
  },
  bubbles: {
    seconds: 2.95,
    hero: inBubble,
    still: [0.5, 2.15],
    friend: snail(inBubble2),
    back: (t, w) => [
      { x: 116, y: G + 3, art: [...cumulus(96, 52, '#fff', C.edge), ...face(-22, t > 0.4 ? 'happy' : Math.sin(w * 0.9) > 0.3 ? 'asleep' : 'calm', 9, 4), fill(`${oval(-26, -40, 8)}${oval(-14, -47, 10)}${oval(1, -49, 8)}${oval(14, -44, 9)}${oval(25, -37, 6)}`, '#e6f5ff'), fill(`${oval(-16, -50, 3)}${oval(4, -52, 2.4)}`, '#fff')] },
      ...[0, 1, 2, 3].map((i) => {
        const k = ((t === 0 ? w * 0.12 : w * 0.12 + t * 0.1) + i * 0.27) % 1
        return { x: 120 + i * 17 + Math.sin(k * 7 + i) * 9, y: G - 46 - k * 92, o: Math.sin(k * Math.PI), art: bubble(5 + i * 2.5) }
      }),
    ],
    front: (t) => {
      const list = [[inBubble, 0.42, 1.98, 34, -19], [inBubble2, 0.62, 2.2, 33, -23]] as const
      return [
        ...list.flatMap(([track, from, to, r, dy]) => {
          const p = poseAt(track, t)
          return t > from && t < to ? [{ x: p.x, y: G + p.y + dy, s: ramp(t, from, from + 0.25) * (1 + Math.sin(t * 9) * 0.02) + 0.01, art: bubble(r) }] : []
        }),
        ...list.flatMap(([track, , to]) => ding(poseAt(track, to).x, G + poseAt(track, to).y - 20, t, to, '#fff')), ...shout('Поп!', 318, 112, t, 1.96, '#fff', 28), ...shout('Поп!', 268, 96, t, 2.18, SKY, 24),
      ]
    },
    // a cap of foam stays on his head
    wear: (t) => {
      if (t < 2.2) return []
      const p = poseAt(inBubble2, t)
      return [{ s: 1 - ramp(t, 2.75, 2.94), x: p.x + 14, y: G + p.y - 33, art: [fill(`${oval(-7, 0, 4.5)}${oval(-1, -4, 5.5)}${oval(6, -1, 4.5)}${oval(0, 1, 5)}`, '#fff'), line('M-9 3q3 2 5 0t5 0t5 0', '#d5e9fa', 1.6)] }]
    },
  },
  pelican: {
    seconds: 2.95,
    hole: [166, 214],
    hero: rider(86, 0.45, 1.8, WAIT, END),
    still: [0.45, 1.8],
    look: [[0, WAIT], [0.5, 150], [1.75, 320], [2.95, END]],
    friend: snail(rider(44, 0.68, 1.95, FOLLOW, REST)),
    back: (t, w) => {
      const p = poseAt(bird, t)
      const open = t === 0 ? 0.62 + Math.sin(w * 1.3) * 0.12 : t < 2.05 ? 0.62 : 0.62 * (1 - ramp(t, 2.1, 2.25)) + 0.06
      return [below(166, 214), { x: p.x, y: G + p.y, art: PELICAN(open, 0, t > 1.75).far }]
    },
    front: (t) => {
      const p = poseAt(bird, t)
      const wing = (t > 0.8 && t < 1.7) || t > 2.15 ? 0.45 + Math.sin(t * 22) * 0.55 : 0
      return [{ x: p.x, y: G + p.y, art: PELICAN(0.6, wing).near }, ...shout('Прошу сідати!', 150, 64, t, 0.05, '#fff', 22), ...shout('Приїхали!', 268, 84, t, 1.7, GOLD, 26)]
    },
  },
  feather: {
    seconds: 2.95,
    hero: glide(26, WAIT, 0.5, 2.36, END),
    still: [0.5, 2.36],
    wind: [1.2, 2.3],
    look: [[0, WAIT], [0.5, 160], [2.3, 300], [2.95, END]],
    friend: snail(glide(-24, FOLLOW, 0.72, 2.46, REST)),
    back: (t, w) => {
      const p = feather(t, w)
      const shade = ramp(t, 0.9, 2.1)
      return [
        // whose feather is it? a long-legged shadow flies by
        ...(shade > 0 && shade < 1 ? [{ x: mix(-60, 460, shade), y: 104, s: 0.8, o: 0.34, art: STORK({ wing: Math.sin(t * 12), legs: 'back' }).map(s => ({ ...s, f: s.f && s.f !== 'none' ? '#8a6f9c' : s.f, stroke: s.stroke && '#8a6f9c' })) }] : []),
        { x: p.x, y: G + p.y, r: p.r, art: FEATHER },
      ]
    },
    front: t => [...shout('Ліворуч!', 150, 84, t, 0.7, SKY, 24), ...shout('Праворуч!', 244, 70, t, 1.3, PINK, 24), ...shout('Ї-і-і!', 290, 108, t, 1.95, GOLD, 28), ...puff(300, G, t, 2.2, 9)],
  },
  geese: {
    seconds: 2.95,
    hole: [104, 296],
    hero: inRow,
    friend: snail(inRow2),
    back: (t, w) => {
      const x = march(t)
      const foot = Math.max(0, Math.sin(t * 13)) * (t > 0.3 && t < 2.2 ? 1 : 0)
      const up = ramp(t, 2.2, 2.95)
      return [
        below(104, 296), { art: [both(`M96 ${G + 1}Q200 ${G + 5 + foot * 5} 304 ${G + 1}Q300 ${G + 12 + foot * 3} 200 ${G + 13 + foot * 5}Q100 ${G + 12 + foot * 3} 96 ${G + 1}Z`, '#fff', C.edge, 2)] },
        ...[0, 1, 2, 3].map((i) => {
          const little = i === 0
          const bob = t === 0 ? Math.max(0, Math.sin(w * 1.6 + i)) * 2 : 0
          return { x: 92 + i * 38 + x + up * 150, y: G - bob - up * (260 + i * 26) - (little ? Math.abs(Math.sin(t * 17)) * 4 * (t > 0.3 && t < 2.2 ? 1 : 0) : 0), s: little ? 0.68 : 0.95, r: -up * 14, art: GOOSE(little ? t * 17 : beat(t), { flap: up > 0 ? 0.5 + Math.sin(t * 24 + i) * 0.5 : 0 }) }
        }),
      ]
    },
    front: t => [0, 1, 2, 3].flatMap(i => shout(i === 3 ? 'ГА!' : 'Га!', 176 + i * 54, 118 - (i % 2) * 14, t, 0.33 + i * 0.47, i % 2 ? GOLD : '#fff', i === 3 ? 30 : 24)),
  },
  beam: {
    seconds: 2.95,
    hole: [108, 292],
    hero: beam,
    look: [[0, WAIT], [0.95, 172], [1.5, 190], [2.2, 300], [2.95, END]],
    friend: snail(beam2),
    back: (t, w) => {
      const shut = t === 0 ? Math.max(0, Math.sin(w * 0.7) - 0.8) * 2 : sleepy(t)
      const thick = mix(9, 3, shut) + 5 * ramp(t, 1.5, 1.7)
      const up = 12 * ramp(t, 1.5, 1.9)
      return [
        below(108, 292), { x: 330, y: G - 42 - up, art: [fill(oval(0, 0, 112), 'glow'), ...Array.from({ length: 10 }, (_, i) => i).filter(i => Math.sin(i * 0.628 + w * 0.1) < 0.35).map(i => line(`M${Math.cos(i * 0.628 + w * 0.1) * 46} ${Math.sin(i * 0.628 + w * 0.1) * 46}L${Math.cos(i * 0.628 + w * 0.1) * 56} ${Math.sin(i * 0.628 + w * 0.1) * 56}`, '#ffc04d', 5)), both(oval(0, 0, 38), '#ffd65c', '#f5ac3a', 2.5), ...face(-6, shut > 0.5 ? 'asleep' : t > 1.5 ? 'happy' : 'calm', 12, -4, 1.2)] },
        { o: 1 - shut * 0.4, art: [line(`M92 ${G + 4}H308`, '#ffe9a0', thick + 8, 0.5), line(`M92 ${G + 4}H308`, '#ffd65c', thick), line(`M98 ${G + 2}H302`, '#fff6cf', thick * 0.35)] },
        { x: 336, y: G + 5, art: cumulus(104, 42, C.f, C.edge) },
      ]
    },
    front: (t) => {
      const p = poseAt(beam, t)
      return [...(t > 2.2 ? [0, 1, 2].map(i => ({ x: 304 + i * 20, y: G - 3, o: p.x > 304 + i * 20 ? 1 - ramp(t, 2.6, 2.95) * 0.6 : 0, s: 0.8, art: [fill(oval(0, 0, 9, 4), '#ffd65c')] })) : []), ...shout('Ой-ой!', 168, 104, t, 0.92, '#fff', 26), ...shout('Не засинай!', 196, 78, t, 1.2, PINK, 26), ...shout('Хі-хі!', 316, 92, t, 1.6, GOLD, 24)]
    },
  },
  careful: {
    seconds: 2.95,
    hero: ditches,
    friend: snail(ditches2),
    back: (t, w) => {
      const p = poseAt(zoom, t)
      return [
        ...HEAPS.flatMap((x, i) => [{ art: [line(`M${x - 46} ${G + 3}H${x - 10}M${x - 40} ${G + 11}H${x - 8}`, C.edge, 5), line(`M${x - 46} ${G + 5}H${x - 10}`, '#fff', 2)] }, { x: x + 4, y: G + 4, s: 1 + Math.sin(w + i) * 0.015, art: cumulus(40, 20 + i * 2, '#fff', C.edge) }]),
        ...(t > 0.4 && t < 2 ? [{ x: p.x, y: G + p.y, s: 0.95, r: 12, art: STORK({ wing: Math.sin(t * 26) * 0.9, legs: 'ahead', mood: 'afraid' }).concat(loop(9, -20, 11, 5, { tilt: 34 }), loop(11, -15, 11, 5, { tilt: 30, flow: 13 })) }] : []),
      ]
    },
    front: t => [...shout('Не сідається-а-а!', 206, 70, t, 0.85, '#fff', 26), ...shout('Ой!', 158, 130, t, 1.3, SKY, 22), ...shout('ПУФ!', 330, 112, t, 2, PINK, 32), ...puff(124, G, t, 0.66), ...puff(218, G, t, 1.92), ...puff(300, G, t, 2.42)],
  },
} satisfies Record<string, Obstacle>

/* ---------- The place ---------- */

const SUNRISE: Shape[] = [fill(oval(0, 0, 150), 'glow')]
export const PIER_ROOM: Room = {
  wall: '#ffd9c7', sky: ['#9db5ec', '#f5bfd0', '#ffe2bd'], stripe: '', floor: C.f, board: C.f, pit: '#b9c6f0',
  far: (c, w): Item[] => [
    { x: 250 - c * 0.02, y: 128, art: SUNRISE },
    // the desert is still seen far below
    ...dunes(c * 0.6, '#b3a8dd', '#a59bd6', '#978fce').map(i => ({ ...i, y: -4 })),
    ...banks(c, [[0.22, G - 22, 0.8, '#fbd3cd', '#fff']]), ...PLACES.pier.far(c, w), ...banks(c, [[0.42, G + 8, 0.7, '#ffe5dc', '#fff']]),
    { x: 80 + Math.sin(w * 0.2) * 8 - (c * 0.05) % 60, y: 70, s: 0.6, o: 0.85, art: cumulus(130, 40, '#fff1ec', '#fbd9d2') }, { x: 400 + Math.sin(w * 0.16 + 2) * 10 - (c * 0.05) % 60, y: 48, s: 0.5, o: 0.8, art: cumulus(150, 44, '#fff1ec', '#fbd9d2') },
  ],
  decor: i => [...softFloor(C.f, C.shade)(i), ...PLACES.pier.ground(i)],
}
