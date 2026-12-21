import type { FinaleFriend } from './run'
import { FOLLOW, TAIL } from './run'
import type { Item, Shape, Track } from './stage'
import { INK, ROSE, pair, perch } from './desert-kit'
import { along, mix, pulse, shut } from './forest-kit/draw'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/** What the lessons of the cloud city share (docs/worlds/clouds.md): clouds, birds, sheep and the letter without a name */
const G = STAGE.ground

/** At least four bumps of different size and a flat bottom; the middle of the bottom is at 0,0 */
export const cumulus = (w: number, h: number, f = '#fff', edge = '#dfe3f5'): Shape[] => {
  const bumps: [number, number, number][] = [[-0.37, 0.3, 0.26], [-0.17, 0.52, 0.4], [0.07, 0.6, 0.4], [0.27, 0.44, 0.32], [0.41, 0.24, 0.22]]
  const tops = (g: number) => bumps.map(([x, y, r]) => oval(x * w, -y * h, Math.min(r * h, w * 0.2) + g)).join('')
  const base = (g: number) => box(-w / 2 - g, -h * 0.5 - g, w + 2 * g, h * 0.5 + 2 * g, Math.min(h * 0.24, w * 0.2))
  return [fill(tops(2), edge), fill(base(2), edge), fill(tops(0), f), fill(base(0), f)]
}
/** Two eyes, cheeks and a smile in the middle of something soft */
export const face = (y: number, mood: 'calm' | 'happy' | 'asleep' | 'wow' | 'sad' = 'calm', dx = 9, x = 0, s = 1): Shape[] => [
  mood === 'happy' ? shut(y, dx, x) : mood === 'asleep' ? line(`M${x - dx - 4} ${y}q4 5 8 0M${x + dx - 4} ${y}q4 5 8 0`, INK, 2.4) : fill(`${oval(x - dx, y, 2.8 * s, 3.7 * s)}${oval(x + dx, y, 2.8 * s, 3.7 * s)}`, INK),
  fill(`${oval(x - dx - 6, y + 7, 4 * s, 2.7 * s)}${oval(x + dx + 6, y + 7, 4 * s, 2.7 * s)}`, ROSE, 0.6),
  mood === 'wow' ? fill(oval(x, y + 8, 3, 3.8), INK) : line(mood === 'sad' ? `M${x - 4} ${y + 9}q4 -4 8 0` : `M${x - 4} ${y + 6}q4 4 8 0`, INK, 2.2),
]
/** A little puff where somebody lands or a thing changes */
export const puff = (x: number, y: number, t: number, from: number, n = 7, f = '#fff'): Item[] => {
  const k = (t - from) / 0.55
  return k <= 0 || k >= 1 ? [] : Array.from({ length: n }, (_, i) => ({ x: x + (i - (n - 1) / 2) * 11 * (0.4 + k), y: y - Math.sin(k * Math.PI) * (8 + (i * 5) % 14), o: 1 - k, art: [fill(oval(0, 0, 4 + (i % 3) * 1.6), f)] }))
}
/** A clean circle in the air */
export const bubble = (r: number): Shape[] => [fill(oval(0, 0, r), '#cfeaff', 0.32), line(oval(0, 0, r), '#fff', 2.4, 0.95), line(`M${-r * 0.68} ${-r * 0.3}Q${-r * 0.5} ${-r * 0.7} ${-r * 0.12} ${-r * 0.76}`, '#fff', r * 0.1 + 1), line(`M${r * 0.7} ${r * 0.24}Q${r * 0.56} ${r * 0.6} ${r * 0.2} ${r * 0.74}`, '#ffc4dc', r * 0.07 + 1)]
export const PILLOW = (f: string): Shape[] => [both('M-19 -1Q-22 -12 -19 -16Q0 -11 19 -16Q22 -12 19 -1Q0 -5 -19 -1Z', f, '#fff', 2), line('M-9 -9q9 3 18 0', '#fff', 1.8, 0.7)]

/** The ladybug can fly now: from her seat on the shell to a way of her own and back */
export const flier = (track: Track, from: number, to: number, way: Track, o: { onFoot?: (t: number) => boolean, still?: boolean } = {}): FinaleFriend[] => {
  const sits = perch(track, o.onFoot)
  return pair(track, {
    onFoot: o.onFoot,
    wings: t => !o.still && t > from + 0.05 && t < to - 0.05,
    dot: (t) => {
      const seat = poseAt(sits, t)
      if (t <= from || t >= to) return { ...seat, moving: false }
      const k = ramp(t, from, from + 0.35) * (1 - ramp(t, to - 0.4, to))
      const p = poseAt(way, t)
      return { x: mix(seat.x, p.x, k), y: mix(seat.y, p.y, k), r: mix(seat.r, p.r, k), face: k > 0.6 ? p.face : 1, moving: !o.still }
    },
  })
}

/* ---------- The birds, all looking to the right ---------- */

export const GOOSE = (step: number, o: { flap?: number, mood?: 'calm' | 'happy', f?: string } = {}): Shape[] => {
  const a = Math.sin(step) * 6
  const up = o.flap ?? 0
  return [
    line(`M-3 -10L${-3 + a} -1h6M4 -10L${4 - a} -1h6`, '#ffa94f', 3), both('M-25 -24L-17 -12Q-12 -4 2 -5Q17 -7 17 -18Q16 -28 2 -27Q-12 -26 -25 -24Z', o.f ?? '#fff', '#cbd3ea', 2),
    line('M10 -20Q18 -27 15 -40', '#cbd3ea', 12), line('M10 -20Q18 -27 15 -40', o.f ?? '#fff', 8.5), both(oval(17, -44, 8, 7), o.f ?? '#fff', '#cbd3ea', 2), both('M23 -48L35 -43L23 -40Z', '#ffb24f', '#e58b2c', 1.5),
    o.mood === 'happy' ? line('M15 -45q3 -4 6 0', INK, 2) : fill(oval(18.5, -46, 1.7, 2.3), INK), fill(oval(15, -41, 2.6, 1.8), ROSE, 0.6),
    both(`M-14 -22Q${-12} ${-30 - up * 22} ${6 - up * 18} ${-24 - up * 30}Q10 -14 -4 -12Q-12 -14 -14 -22Z`, '#eef2fc', '#cbd3ea', 1.8),
  ]
}
/** The young stork: `wing` −1…1 down and up, `legs` — where they are; feet at 0,0 */
export const STORK = (o: { wing?: number, legs?: 'stand' | 'back' | 'ahead' | 'one', mood?: 'calm' | 'happy' | 'afraid' | 'wow', step?: number } = {}): Shape[] => {
  const a = Math.sin(o.step ?? 0) * 8
  const sock = (d: string) => [line(d, '#f0616d', 4)]
  const legs = o.legs ?? 'stand'
  const fly = o.wing !== undefined
  return [
    ...(legs === 'stand' ? sock(`M-6 -34L${-6 + a} -2h9M5 -34L${5 - a} -2h9`) : legs === 'one' ? sock('M0 -34V-2h10M6 -34L14 -20L2 -17') : legs === 'ahead' ? sock('M-4 -34L10 -4h10M6 -36L24 -8h10') : sock('M-12 -40L-50 -34l-3 -7M-12 -36L-48 -26l-4 -7')),
    both('M-36 -42L-26 -56L-18 -38Z', '#4a4262', '#fff', 1.6), both('M-30 -48Q-24 -66 0 -64Q22 -62 22 -48Q18 -32 -4 -32Q-24 -32 -30 -48Z', '#fff', '#cbd3ea', 2),
    line('M14 -54Q26 -62 22 -78', '#cbd3ea', 13), line('M14 -54Q26 -62 22 -78', '#fff', 9.5), both(oval(24, -84, 11, 10), '#fff', '#cbd3ea', 2), both('M32 -89L60 -79L32 -77Z', '#f0616d', '#c9434f', 1.6),
    o.mood === 'happy' ? line('M21 -85q4 -5 8 0', INK, 2.4) : o.mood === 'afraid' ? line('M21 -89l7 3l-7 3', INK, 2.4) : fill(oval(26, -86, o.mood === 'wow' ? 3 : 2.3, o.mood === 'wow' ? 3.8 : 3), INK), fill(oval(21, -79, 3.4, 2.3), ROSE, 0.6),
    line('M18 -94q-5 -6 -10 -5M22 -95q-3 -7 -8 -8', '#cbd3ea', 3),
    ...(fly
      ? [both(`M-14 -54Q-26 ${-58 - o.wing! * 44} -44 ${-54 - o.wing! * 60}Q-40 ${-40 - o.wing! * 30} 10 -42Z`, '#fff', '#cbd3ea', 2), fill(`M-30 ${-56 - o.wing! * 52}Q-38 ${-56 - o.wing! * 58} -46 ${-54 - o.wing! * 62}Q-46 ${-46 - o.wing! * 42} -26 ${-46 - o.wing! * 18}Z`, '#4a4262')]
      : [both('M-32 -46Q-18 -60 6 -54Q8 -40 -10 -38Q-24 -38 -32 -46Z', '#f2f5fd', '#cbd3ea', 1.8), fill('M-34 -45Q-26 -50 -18 -49Q-18 -40 -24 -40Z', '#4a4262')]),
  ]
}
/** The pelican taxi sits low, its beak is a boat. The bag itself is drawn over the passengers */
export const PELICAN = (open: number, wing: number, happy = false): { far: Shape[], near: Shape[] } => ({
  far: [
    both('M-34 -24L-48 -34L-26 -42Z', '#fff', '#cbd3ea', 2), both('M-36 -22Q-32 -48 -6 -46Q20 -46 22 -22Q18 -1 -8 -1Q-30 -2 -36 -22Z', '#fff', '#cbd3ea', 2.4), line('M10 -34Q22 -42 18 -58', '#cbd3ea', 19), line('M10 -34Q22 -42 18 -58', '#fff', 15),
    both(`M18 -58L${30 + Math.cos(open) * 96} ${-52 - Math.sin(open) * 96}L24 -40Z`, '#ffc46b', '#ee9c3f', 2.4),
    both(oval(18, -62, 15, 13), '#fff', '#cbd3ea', 2), line('M10 -74q-8 -8 -14 -5M14 -76q-5 -9 -11 -8', '#cbd3ea', 3.4), happy ? line('M16 -64q4 -5 8 0', INK, 2.6) : fill(oval(21, -64, 2.8, 3.6), INK), fill(oval(14, -56, 4, 2.8), ROSE, 0.6),
    both(box(0, -71, 26, 5, 2), '#ffd34d', '#d99a2b', 1.5),
  ],
  near: [
    both('M20 -38Q60 -30 126 -34Q124 -8 92 -5Q44 0 26 -18Z', '#ffc46b', '#ee9c3f', 2.4), line('M40 -24Q70 -18 108 -24', '#ee9c3f', 2, 0.6), fill([0, 1, 2, 3].map(i => `M${60 + i * 11} -17h5.500v5h-5.500Z`).join(''), '#5a4a6b', 0.55),
    both(`M-24 -34Q-30 ${-40 - wing * 52} -52 ${-28 - wing * 62}Q-44 ${-12 - wing * 20} 8 -18Z`, '#eef2fc', '#cbd3ea', 2.2),
  ],
})

/* ---------- Sheep ---------- */

/** `wool` 0–1: from a slim lamb to a ball that sees nothing; looks to the right, feet at 0,0 */
export const SHEEP = (wool = 0.2, mood: 'calm' | 'happy' | 'asleep' | 'sad' | 'wow' = 'calm', step = 0, cap = false): Shape[] => {
  const r = 14 + wool * 24
  const y = -(13 + r * 0.86)
  const a = Math.sin(step) * 5
  const hx = r * 0.72 + 5
  const n = 9
  const bumps = Array.from({ length: n }, (_, i) => oval(Math.cos((i / n) * 6.283) * r, y + Math.sin((i / n) * 6.283) * r * 0.74, 7.5 + wool * 8))
  const grown = Array.from({ length: n }, (_, i) => oval(Math.cos((i / n) * 6.283) * r, y + Math.sin((i / n) * 6.283) * r * 0.74, 9.2 + wool * 8))
  return [
    line(`M-9 -14L${-9 + a} -2M-2 -14L${-2 - a} -2M6 -14L${6 + a} -2M12 -14L${12 - a} -2`, '#6d5f80', 4.6), fill(grown.join(''), '#cdd4ec'), fill(`${bumps.join('')}${oval(0, y, r, r * 0.8)}`, '#fff'), line(`M${-r * 0.5} ${y}q4 -5 8 0M${-r * 0.1} ${y + r * 0.35}q4 -5 8 0`, '#dbe1f4', 2.4),
    fill(`M${hx - 8} ${y - 3}Q${hx - 20} ${y - 6} ${hx - 18} ${y + 4}Q${hx - 12} ${y + 5} ${hx - 7} ${y + 2}Z`, '#b79aa9'), both(oval(hx, y, 10, 11.5), '#f4d9cf', '#d3aaa4', 1.8),
    ...face(y - 1, mood, 4, hx + 1, 0.72), ...(cap ? [both(`M${hx - 9} ${y - 8}Q${hx - 12} ${y - 24} ${hx - 22} ${y - 24}Q${hx + 4} ${y - 28} ${hx + 9} ${y - 8}Z`, '#8fb4ef', '#fff', 1.6)] : [fill(`${oval(hx - 6, y - 10, 5)}${oval(hx, y - 12, 5.5)}${oval(hx + 6, y - 10, 4.5)}`, '#fff')]),
  ]
}

/* ---------- The thread of the level ---------- */

export const LETTER: Shape[] = [both(box(-13, -9, 26, 18, 2.5), '#fffaf0', '#c9b8a0', 1.8), line('M-12 -7L0 2L12 -7', '#c9b8a0', 1.8), fill(oval(0, 2, 3.4), '#ffc83d')]
/** The letter without a name flies by, and behind a cloud somebody hides: only a curl is seen */
export const passing = (t: number, from: number, f = '#fff', edge = '#dfe3f5'): Item[] => {
  if (t < from) return []
  const k = ramp(t, from, from + 2.2)
  const shy = pulse(t, from + 0.5, from + 2.4)
  return [
    { x: 432 + (1 - shy) * 12, y: 74 - shy * 12, o: ramp(t, from + 0.4, from + 0.8), art: [line('M8 22Q-18 14 -14 -6Q-8 -24 10 -18Q22 -10 12 0Q2 4 0 -5', '#8fb4e8', 8), line('M8 22Q-18 14 -14 -6Q-8 -24 10 -18Q22 -10 12 0Q2 4 0 -5', '#dcebff', 4.5)] },
    { x: 440, y: 104, o: ramp(t, from, from + 0.4), art: cumulus(96, 44, f, edge) },
    { x: mix(60, 400, k), y: 62 + Math.sin(t * 3.4) * 13 - k * 8, r: Math.sin(t * 4) * 16, o: ramp(t, from, from + 0.3) * (1 - ramp(t, from + 1.9, from + 2.3)), art: LETTER },
  ]
}

/* ---------- The ground ---------- */

/** The edge of the cloud floor is soft; nothing of it hangs over the gaps */
export const softFloor = (f: string, shade: string) => (i: number): Item[] => [
  ...Array.from({ length: 10 }, (_, j) => ({ x: 12 + j * 32, y: G + 11, art: [fill(oval(0, -5, 19, 8.5 + ((i + j) % 3)), f)] })),
  ...[[38, 25, 1], [134, 34, 0.8], [214, 22, 0.9], [286, 36, 1.1]].map(([x, y, s]) => ({ x: x! + (i % 3) * 14, y: G + y!, s: s!, art: [line('M-26 0q4 -10 14 -7q6 -9 16 -3q10 -3 14 8', shade, 2.6, 0.75)] })),
  { x: 90 + (i % 2) * 120, y: G + 70, s: 1.4, art: [line('M-26 0q4 -10 14 -7q6 -9 16 -3q10 -3 14 8', shade, 2.6, 0.6)] },
]
/** Under every gap there is one more soft cloud */
export const under = (from: number, to: number, f: string, edge: string): Item => ({ x: (from + to) / 2, y: G + 62, art: cumulus(to - from + 40, 40, f, edge) })
/** Rows of clouds far away */
export const banks = (c: number, rows: [speed: number, y: number, s: number, f: string, edge: string][]): Item[] => rows.flatMap(([speed, y, s, f, edge], i) => [
  { art: [fill(`M-460 ${y - 4}H980V${G + 40}H-460Z`, f)] }, ...along(c * speed + i * 70, 118 * s, s, [cumulus(150, 54, f, edge), cumulus(120, 40, f, edge), cumulus(170, 66, f, edge)], y + 4).map(item => ({ ...item, art: item.art!.slice(2) })),
])
export { mix, pulse }

/* ---------- Little ones of the city ---------- */

/** A sparrow looking right, feet at 0,0; `apron` for the cooks and the painter */
export const SPARROW = (o: { wing?: number, apron?: string, mood?: 'calm' | 'happy', hop?: number } = {}): Shape[] => {
  const up = o.wing ?? 0
  return [
    line('M-4 -6V0M4 -6V0', '#e0954a', 2.4), fill('M-12 -14L-24 -20L-21 -10Z', '#8a6f86'), both(oval(0, -15, 14, 12), '#b7896a', '#8f6750', 1.6), fill(oval(4, -11, 8, 6.5), '#fff1dc'),
    ...(o.apron ? [both('M-4 -18H10L12 -4Q3 0 -6 -4Z', o.apron, '#fff', 1.4), line('M-4 -18Q3 -24 10 -18', '#fff', 1.4)] : []),
    fill('M12 -18L21 -15L12 -12Z', '#ffb347'), o.mood === 'happy' ? line('M5 -20q2.5 -3 5 0', INK, 1.8) : fill(oval(7, -19, 2, 2.5), INK), fill(oval(3, -13, 3, 2), ROSE, 0.6),
    both(`M-7 -16Q-12 ${-16 - up * 14} -20 ${-11 - up * 16}Q-10 -4 2 -10Z`, '#9b7660', '#8f6750', 1.4),
  ]
}
/** Кумка as the friends' drawing has her, at the same size (feet at 0,0, looking right) */
export const FROG = (o: { body?: string, paws?: boolean, eyes?: 'open' | 'happy' } = {}): Shape[] => {
  const f = o.body ?? '#5fd197'
  return [
    line('M-30 -4H-6M14 -4H34', '#4bbd84', 6), both('M-34 -16C-36 -44 -10 -62 14 -62C40 -62 44 -40 38 -24C33 -8 18 -5 0 -5C-20 -5 -33 -5 -34 -16Z', f, '#4bbd84', 2), fill('M4 -6Q8 -30 30 -27Q40 -24 34 -14Q28 -5 4 -6Z', '#e6f9d8'),
    fill(oval(-18, -18, 16, 13), '#4bbd84', 0.7), fill(`${oval(10, -62, 13)}${oval(33, -60, 12)}`, f),
    ...(o.eyes === 'happy' ? [line('M4 -61q6 -9 12 0M28 -59q5 -8 10 0', INK, 3)] : [fill(`${oval(11, -63, 8.5)}${oval(34, -61, 7.5)}`, '#fff'), fill(`${oval(14, -63, 4.4)}${oval(36.5, -61, 4)}`, INK)]),
    fill(oval(4, -41, 5), ROSE, 0.7), ...(o.paws ? [fill(`${oval(18, -40, 8, 6)}${oval(32, -40, 7, 6)}`, f), line('M14 -42h8M28 -42h7', '#4bbd84', 1.6)] : [line('M14 -41q11 9 23 -1', INK, 3)]),
  ]
}

/* ---------- Four in a line ---------- */

/** Кумка hops the way Тихон went, a moment later and a little behind */
export const behind = (track: Track, lag = 0.25): Track => (t) => {
  const p = poseAt(track, Math.max(0, t - lag))
  return { ...p, x: p.x + TAIL - FOLLOW }
}
/** Тихон with Крапка on the shell, and Кумка */
export const trio = (snail: FinaleFriend[], frog: Track = behind(snail[0]!.track)): FinaleFriend[] => [...snail, { who: 'frog', track: frog }]

/* ---------- The panda of the city ---------- */

const PANDA_INK = '#3d3550'
/** Big, round and soft, facing us; feet at 0,0. `arms` 0 down … 1 up, `sit` — on something */
export const PANDA = (o: { mood?: 'calm' | 'happy' | 'sad' | 'wow', arms?: number, sit?: boolean } = {}): Shape[] => {
  const up = o.arms ?? 0
  const mood = o.mood ?? 'calm'
  return [
    fill(o.sit ? `${oval(-16, -7, 13, 9)}${oval(16, -7, 13, 9)}` : `${oval(-13, -8, 10, 10)}${oval(13, -8, 10, 10)}`, PANDA_INK),
    both(oval(0, -34, 27, 28), '#fff', '#d5d2e4', 2), fill('M-25 -44Q0 -60 25 -44Q22 -36 0 -40Q-22 -36 -25 -44Z', PANDA_INK),
    line(`M-21 -44Q-34 ${-36 - up * 24} -27 ${-24 - up * 46}`, PANDA_INK, 12), line(`M21 -44Q34 ${-36 - up * 24} 27 ${-24 - up * 46}`, PANDA_INK, 12),
    fill(`${oval(-15, -86, 8.5)}${oval(15, -86, 8.5)}`, PANDA_INK), both(oval(0, -68, 24, 20), '#fff', '#d5d2e4', 2),
    fill(`M-15 -76Q-4 -78 -4 -68Q-6 -60 -14 -62Q-20 -66 -15 -76ZM15 -76Q4 -78 4 -68Q6 -60 14 -62Q20 -66 15 -76Z`, PANDA_INK),
    ...(mood === 'happy' ? [line('M-13 -69q3 -4 6 0M7 -69q3 -4 6 0', '#fff', 2)] : [fill(`${oval(-10, mood === 'sad' ? -67 : -69, 2.3, mood === 'wow' ? 3.2 : 2.6)}${oval(10, mood === 'sad' ? -67 : -69, 2.3, mood === 'wow' ? 3.2 : 2.6)}`, '#fff')]),
    ...(mood === 'sad' ? [line('M-15 -79l8 2M15 -79l-8 2', PANDA_INK, 2)] : []),
    fill(oval(0, -59, 3.6, 2.6), PANDA_INK), fill(`${oval(-17, -56, 4.5, 3)}${oval(17, -56, 4.5, 3)}`, ROSE, 0.6),
    mood === 'wow' ? fill(oval(0, -52, 2.6, 3.2), PANDA_INK) : line(mood === 'sad' ? 'M-4 -51q4 -4 8 0' : 'M-4 -54q4 4 8 0', PANDA_INK, 2.2),
  ]
}
/** Five points; the middle at 0,0 */
export const starPath = (r: number) => `M${Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2 - Math.PI / 2
  const k = i % 2 ? r * 0.45 : r
  return `${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`
}).join('L')}Z`
/** A little card with three golden stars on a stick: the sparrows' marks */
export const MARKS: Shape[] = [line('M0 0V-14', '#b98455', 2.4), both(box(-17, -27, 34, 14, 3), '#fff', '#d9c8e6', 1.4), fill(['-10', '0', '10'].map(x => starPath(4.6).replace(/(-?\d+\.\d) (-?\d+\.\d)/g, (_, a, b) => `${(+a + +x).toFixed(1)} ${(+b - 20).toFixed(1)}`)).join(''), '#ffc83d')]
