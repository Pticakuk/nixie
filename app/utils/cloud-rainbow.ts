import type { Obstacle, Room } from './run'
import type { Item, Shape, Track } from './stage'
import { GOOSE, SPARROW, banks, cumulus, mix, puff, pulse, softFloor, under } from './cloud-kit'
import { GOLD, INK } from './desert-kit'
import { splash } from './forest-kit/draw'
import { snail } from './forest-night'
import { FOLLOW, SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'
import { PLACES } from './cloud-tale/places'

/** The cloud city, lesson 4 (docs/worlds/clouds.md): noon, the rainbow workshop: nothing has its colour while the rainbow is tied up */
const G = STAGE.ground
const END = WAIT + SLOT
const REST = FOLLOW + SLOT
const PINK = '#ffd3d8'
/** Everything here is pale, as if drawn with a pencil */
const PALE = { f: '#f5f5f8', edge: '#c9c9d6', shade: '#cfcfdc', deep: '#e6e6ee', ink: '#a5a5b8' }
const below = (a: number, b: number) => under(a, b, PALE.deep, '#c3c3d2')
const RAINBOW = ['#ff7b7b', '#ffab5c', '#ffd85c', '#6fd18a', '#7cc7f5', '#6f8ff0', '#b48cf0']
/** Somebody green is heard from afar */
const VOICE = '#c8f2d8'

/* ---------- 1. Grey puddles ---------- */

const PUDDLES = [112, 156, 200, 244, 288]
const jumping: Track = [[0, WAIT], [0.35, 90], [0.6, 112, 0, { hop: 22 }], [0.9, 200, 0, { hop: 30 }], [1.2, 288, 0, { hop: 30 }], [1.6, 336, 0, { hop: 22 }], [2.95, END]]
const jumping2: Track = [[0, FOLLOW], [0.7, 70], [1.0, 156, 0, { hop: 28 }], [1.55, 244, 0, { hop: 26 }], [2.3, 290], [2.95, REST]]

/* ---------- 2. The umbrella carousel ---------- */

const HUB = { x: 200, y: G - 104 }
const angle = (t: number) => (t < 0.5 ? Math.PI : Math.PI - Math.PI * (t - 0.5) / 1.5)
const spot = (a: number) => ({ x: HUB.x + Math.cos(a) * 80, y: HUB.y + 26 + Math.sin(a) * 12, s: 0.86 + Math.sin(a) * 0.14 })
const LAG = 0.8
const carried = (lag: number, from: number, to: number, wait: number, on: number, off: number): Track => (t) => {
  if (t < on) return poseAt([[0, from], [wait, 104]], t)
  if (t < off) {
    const p = spot(angle(t) + lag)
    return { x: p.x, y: p.y - G + 48, moving: false }
  }
  const p = spot(angle(off) + lag)
  return poseAt([[off, p.x, p.y - G + 48], [off + 0.3, to - 10, 0, { hop: 10 }], [2.95, to]], t)
}
const round1: Track = carried(0, WAIT, END, 0.45, 0.5, 2)
const round2: Track = carried(LAG, FOLLOW, REST, 0.8, 0.5 + 1.5 * LAG / Math.PI, 2 + 1.5 * LAG / Math.PI)
const PARASOL = (f: string, stripe: boolean): Shape[] => [
  both('M-30 0Q-28 -28 0 -30Q28 -28 30 0Q25 -5 20 0Q15 -5 10 0Q5 -5 0 0Q-5 -5 -10 0Q-15 -5 -20 0Q-25 -5 -30 0Z', f, PALE.ink, 1.8),
  ...(stripe ? [fill('M-20 -1Q-19 -24 -10 -28L-4 -29Q-12 -22 -10 0Q-15 -5 -20 -1ZM0 0Q0 -24 4 -29L12 -27Q8 -18 10 0Q5 -5 0 0Z', '#ffb3c7')] : []), line('M0 0V28', PALE.ink, 2.6), fill(oval(0, 31, 3), PALE.ink),
]

/* ---------- 3. Sun bunnies ---------- */

const STEPS = [[152, -14], [186, -30], [220, -46], [254, -30], [288, -14]] as const
const climbing: Track = [[0, WAIT], [0.6, 110], [0.85, 152, -14, { hop: 14 }], [1.05, 186, -30, { hop: 12 }], [1.25, 220, -46, { hop: 12 }], [1.45, 254, -30, { hop: 12 }], [1.65, 288, -14, { hop: 12 }], [1.95, 330, 0, { hop: 16 }], [2.95, END]]
const climbing2: Track = [[0, FOLLOW], [0.9, 80], [1.2, 152, -14, { hop: 14 }], [1.45, 186, -30, { hop: 12 }], [1.7, 220, -46, { hop: 12 }], [1.95, 254, -30, { hop: 12 }], [2.2, 288, -14, { hop: 12 }], [2.55, 304, 0, { hop: 12 }], [2.95, REST]]
const BUNNY = (f: string): Shape[] => [fill(oval(0, 0, 14), 'glow'), fill(`${oval(-3, -9, 2.6, 6)}${oval(3, -9, 2.6, 6)}`, f, 0.9), fill(oval(0, 0, 8, 6.500), f, 0.95), fill(oval(4, -1, 1.4), INK, 0.7)]
const PRISM: Shape[] = [both('M-16 0L0 -34L16 0Z', '#f4f8ff', '#b9c6e4', 2), line('M-6 -6L0 -24', '#fff', 2.4, 0.8)]

/* ---------- 4. Blue and yellow ---------- */

const painting: Track = [[0, WAIT], [0.35, 100], [1.2, 250], [1.3, 254], [2.0, 254], [2.5, 330], [2.95, END]]
const painting2: Track = [[0, FOLLOW], [0.6, 60], [1.7, 290], [2.95, REST]]

/* ---------- 5. Strings of rain ---------- */

const STRINGS = Array.from({ length: 11 }, (_, i) => 128 + i * 14)
const harp: Track = [[0, WAIT], [0.35, 100], [1.15, 296], [1.25, 318], [2.25, 320], [2.32, 316], [2.55, 316], [2.62, 320], [2.95, END]]
const harp2: Track = [[0, FOLLOW], [0.8, 92], [1.65, 290], [2.3, 290], [2.35, 286], [2.55, 286], [2.6, 290], [2.95, REST]]
/** Every string remembers when somebody passed it */
const plucked = (x: number, t: number) => {
  const at = (track: Track) => {
    for (let s = 0; s <= t; s += 0.05) if (poseAt(track, s).x >= x) return s
    return 99
  }
  return Math.max(pulse(t, at(harp), at(harp) + 0.6), pulse(t, at(harp2), at(harp2) + 0.9))
}

/* ---------- 6. The drop lift ---------- */

const lift = (t: number) => ({ x: mix(140, 196, ramp(t, 0.6, 1.8)), y: -54 * ramp(t, 0.6, 1.8), r: (1 - ramp(t, 1.05, 1.35)) * -9 * ramp(t, 0.6, 0.9) })
const ledge = (x: number) => (x < 170 ? 0 : x < 248 ? -102 : -102 * (1 - ramp(x, 248, 298)))
const riding = (dx: number, from: number, hopAt: number, to: number, shift = 0): Track => (t) => {
  if (t < hopAt) return poseAt([[0, from], [hopAt - 0.3, 104 + dx * 0.4]], t)
  const d = lift(t)
  const near = dx + shift * ramp(t, 1.05, 1.35)
  if (t < hopAt + 0.25) {
    const k = ramp(t, hopAt, hopAt + 0.25)
    return { x: mix(104 + dx * 0.4, d.x + near, k), y: mix(0, d.y - 48, k) - Math.sin(k * Math.PI) * 18, moving: true }
  }
  if (t < 1.95) return { x: d.x + near, y: d.y - 48, r: d.r, moving: false }
  const x = mix(196 + near, to, ramp(t, 1.95, 2.95))
  return { x, y: ledge(x), r: x > 248 && x < 298 ? 30 * pulse(x, 248, 298) : 0, moving: true }
}
const rider = riding(14, WAIT, 0.55, END)
const rider2 = riding(-18, FOLLOW, 0.75, REST, 8)
const DROP = (r: number): Shape[] => [
  both(`M0 ${-r * 2.2}Q${r * 1.15} ${-r * 0.9} ${r} ${-r * 0.4}Q${r * 0.9} 0 0 0Q${-r * 0.9} 0 ${-r} ${-r * 0.4}Q${-r * 1.15} ${-r * 0.9} 0 ${-r * 2.2}Z`, '#cfe9ff', '#fff', 2.5),
  // a little upside-down sky inside
  fill(oval(0, -r * 0.62, r * 0.68, r * 0.5), '#9ccff5', 0.7), fill(`${oval(-r * 0.2, -r * 0.84, r * 0.2, r * 0.1)}${oval(r * 0.12, -r * 0.8, r * 0.26, r * 0.12)}`, '#fff'), line(`M${-r * 0.5} ${-r * 1.4}q4 -8 10 -12`, '#fff', 3),
]

/* ---------- 7. Geese go to be painted ---------- */

const march = (t: number) => [0.3, 0.75, 1.2, 1.65].reduce((sum, at) => sum + 66 * ramp(t, at, at + 0.38), 0)
const inRow: Track = t => (t < 2.1 ? { x: WAIT + march(t), y: 0, moving: march(t + 0.02) > march(t - 0.02) && t > 0.25 } : poseAt([[2.1, WAIT + 264], [2.35, WAIT + 290, 0, { hop: 16 }], [2.95, END]], t))
const inRow2: Track = t => (t < 2.1 ? { x: FOLLOW + march(t), y: 0, moving: march(t + 0.02) > march(t - 0.02) && t > 0.25 } : poseAt([[2.1, FOLLOW + 264], [2.95, REST]], t))
const FALL_X = 196
/** Rainbow dots on whoever came through the waterfall */
const DOTS = (w: number, h: number): Shape[] => Array.from({ length: 7 }, (_, i) => fill(oval(Math.cos(i * 2.4) * w * 0.7, Math.sin(i * 2.4) * h * 0.6, 2.6), RAINBOW[i]!))

/* ---------- 8. Seven steps ---------- */

const STAIRS = [0, 1, 2, 3, 4, 5, 6].map(i => ({ x: 108 + i * 30, h: 14 + (3 - Math.abs(3 - i)) * 13 }))
const scale: Track = [[0, WAIT], [0.3, 86], [0.5, 108, -14, { hop: 12 }], [0.7, 138, -27, { hop: 12 }], [0.9, 168, -40, { hop: 12 }], [1.42, 168, -40], [1.6, 198, -53, { hop: 14 }], [1.77, 228, -40, { hop: 12 }], [1.95, 258, -27, { hop: 10 }], [2.15, 288, -14, { hop: 10 }], [2.45, 330, 0, { hop: 14 }], [2.95, END]]
const scale2: Track = [[0, FOLLOW], [0.5, 60], [0.75, 108, -14, { hop: 12 }], [0.95, 138, -27, { hop: 12 }], [1.15, 168, -40, { hop: 12 }], [1.62, 168, -40], [1.8, 198, -53, { hop: 14 }], [1.95, 228, -40, { hop: 10 }], [2.1, 258, -27, { hop: 10 }], [2.35, 288, -14, { hop: 10 }], [2.7, 304, 0, { hop: 12 }], [2.95, REST]]

/** The green step is missing; somebody lends a lily leaf on a stalk */
const leaf = (t: number) => ramp(t, 1.12, 1.4)
const LILY = (h: number): Shape[] => [line(`M2 0Q-6 ${-h * 0.5} 0 ${-h}`, '#4bbd84', 4), both(`M-19 ${-h}Q-17 ${-h - 5} 0 ${-h - 5}Q17 ${-h - 5} 19 ${-h}Q12 ${-h + 5} 3 ${-h + 4}L0 ${-h}L-4 ${-h + 4}Q-13 ${-h + 5} -19 ${-h}Z`, '#6fd18a', '#3f9e68', 2), line(`M-11 ${-h - 1}h6M5 ${-h - 1}h6`, '#c8f2d8', 1.8)]

export const PAINTS = {
  puddles: {
    seconds: 2.95,
    hero: jumping,
    friend: snail(jumping2),
    back: (t, w) => [
      ...PUDDLES.map((x, i) => {
        const lit = t === 0 ? Math.max(0, Math.sin(w * 0.9 + i * 2.3) - 0.92) * 10 : [0.6, 1.0, 1.55, 0.9, 1.2].map(at => pulse(t, at, at + 0.7))[i]!
        return { x, y: G + 4, art: [both(oval(0, 0, 18, 5), '#dcdce6', PALE.edge, 1.6), ...(lit ? [fill(oval(0, 0, 18, 5), i === 4 ? RAINBOW[Math.floor(t * 9) % 7]! : ['#ff7b7b', '#7cc7f5', '#ffd85c', '#b48cf0'][i]!, lit)] : [])] }
      }),
    ],
    front: t => [
      ...splash(112, G, t, 0.6, 7, '#ff7b7b'), ...splash(156, G, t, 1.0, 7, '#7cc7f5'), ...splash(244, G, t, 1.55, 6, '#ffd85c'), ...splash(200, G, t, 0.9, 7, '#b48cf0'),
      ...[0, 1, 2, 3, 4, 5, 6].flatMap(i => splash(288 + (i - 3) * 3, G, t, 1.2 + i * 0.02, 2, RAINBOW[i])), ...shout('Червоні!', 112, 124, t, 0.6, '#ff9b9b', 22), ...shout('Сині!', 160, 108, t, 1.02, '#9cd6f7', 22), ...shout('Жовті!', 244, 100, t, 1.6, GOLD, 22),
      ...shout('ква…', 330, 70, t, 2.15, VOICE, 16),
    ],
  },
  carousel: {
    seconds: 2.95,
    hole: [128, 272],
    hero: round1,
    still: [0.5, 2],
    look: [[0, WAIT], [0.5, 120], [2, 290], [2.95, END]],
    friend: snail(round2),
    back: (t, w) => [
      below(128, 272),
      { x: HUB.x, y: HUB.y, art: [both('M-40 0Q-36 -26 0 -30Q36 -26 40 0Q20 -6 0 -6Q-20 -6 -40 0Z', '#e8e8f2', PALE.ink, 2), both(oval(0, 0, 84, 13), 'none', PALE.edge, 2), fill(oval(0, -32, 4), PALE.ink)] },
      ...[0, LAG, 2.1, 3.6, 5].filter(a => Math.sin(angle(t) + a + w * 0.05 * (t ? 0 : 1)) < 0).map((a) => {
        const p = spot(angle(t) + a)
        return { x: p.x, y: p.y - 44, s: p.s, art: PARASOL(a === 0 ? '#f0f0f6' : '#e6e6ef', a === LAG && t > 1.2) }
      }),
    ],
    front: (t, w) => [
      ...[0, LAG, 2.1, 3.6, 5].filter(a => Math.sin(angle(t) + a + w * 0.05 * (t ? 0 : 1)) >= 0).map((a) => {
        const p = spot(angle(t) + a)
        return { x: p.x, y: p.y - 44, s: p.s, art: PARASOL(a === 0 ? '#f0f0f6' : '#e6e6ef', a === LAG && t > 1.2) }
      }),
      ...shout('Тримаємось!', 150, 64, t, 0.55, '#fff', 22), ...shout('Пів кола!', 250, 60, t, 1.3, GOLD, 22), ...shout('Відпускай!', 300, 96, t, 1.95, PINK, 22),
    ],
  },
  bunnies: {
    seconds: 2.95,
    hero: climbing,
    friend: snail(climbing2),
    back: (t, w) => {
      const out = ramp(t, 0.2, 0.5)
      return [
        { art: [line(`M40 40L104 ${G - 22}`, '#fff', 6, 0.7)] },
        ...RAINBOW.map((f, i) => ({ art: [line(`M108 ${G - 22}L${130 + i * 6} ${G - 34 - i * 4}`, f, 3, 0.4 + out * 0.6)] })),
        { x: 106, y: G + 2, art: PRISM },
        ...STEPS.map(([x, y], i) => {
          const k = ramp(t, 0.45 + i * 0.12, 0.65 + i * 0.12)
          return { x, y: G + y + 10, art: [...cumulus(32, 16, k ? '#fff' : PALE.f, PALE.edge), ...(k ? [fill(box(-14, -6, 28, 6, 3), RAINBOW[i + 1]!, k)] : [])] }
        }),
        ...RAINBOW.map((f, i) => {
          const s = STEPS[Math.min(4, Math.max(0, i - 1))]!
          const k = ramp(t, 0.2 + i * 0.06, 0.55 + i * 0.1)
          const idle = t === 0 ? Math.sin(w * 2 + i) * 4 : 0
          return { x: mix(116 + i * 6, s[0] + (i % 2) * 8 + (i > 5 ? 22 : 0), k), y: G + mix(-34 - i * 4, s[1] - 16 - (i % 2) * 8, k) - pulse(k, 0, 1) * 30 + idle, s: 0.8, art: BUNNY(f) }
        }),
      ]
    },
    front: t => [...shout('Один, два, три…', 150, 96, t, 0.4, '#fff', 20), ...shout('…п\'ять? Ой!', 196, 80, t, 0.95, GOLD, 20), ...shout('Сходинки!', 232, 66, t, 1.4, PINK, 22)],
  },
  paint: {
    seconds: 2.95,
    hero: painting,
    friend: snail(painting2),
    back: (t, w) => {
      const a = poseAt(painting, t).x
      const b = poseAt(painting2, t).x
      const clap = t > 1.9 ? Math.abs(Math.sin(t * 18)) : 0
      return [
        { art: [fill(`M140 ${G}h28v12h-28Z`, '#7cc7f5'), fill(`M190 ${G}h28v12h-28Z`, '#ffd85c')] },
        // blue feet, then green feet
        ...[172, 182, 222, 234, 246, 262, 278, 294, 310].filter(x => x < a - 6).map((x, i) => ({ x, y: G + 4 + (i % 2) * 4, art: [fill(oval(0, 0, 3.6, 2.2), x < 190 ? '#7cc7f5' : '#6fd18a')] })),
        ...(b > 222 ? [{ art: [line(`M222 ${G + 9}H${Math.min(b - 4, 304)}`, '#6fd18a', 4)] }] : []),
        { x: 290, y: G - 2 - clap * 4, art: [...SPARROW({ apron: '#e8e8f2', mood: t > 1.8 ? 'happy' : 'calm', wing: clap }), line('M14 -12L24 -26', '#b98455', 2.4), fill('M22 -24L28 -34L30 -26Z', t > 1.6 ? '#6fd18a' : '#7cc7f5')] },
        ...(t === 0 ? [{ x: 290, y: G - 32 - ((w * 6) % 10), o: 0.5, art: [{ text: '?', size: 14, f: PALE.ink }] }] : []),
      ]
    },
    front: t => [...shout('Хлюп!', 154, 118, t, 0.55, '#9cd6f7', 22), ...shout('Хлюп!', 204, 118, t, 0.85, GOLD, 22), ...shout('Зелені!', 238, 96, t, 1.1, '#9be0b0', 26), ...shout('Браво!', 290, 112, t, 1.9, PINK, 24), ...shout('А де ж веселка?', 230, 76, t, 2.3, '#fff', 20)],
  },
  strings: {
    seconds: 2.95,
    hero: harp,
    friend: snail(harp2),
    back: (t, w) => [
      { x: 200, y: 66, art: cumulus(190, 40, '#ececf3', PALE.edge) },
      ...STRINGS.map((x, i) => {
        const k = t === 0 ? Math.max(0, Math.sin(w * 1.1 + i) - 0.9) * 6 : plucked(x, t)
        const wave = Math.sin(t * 40 + i) * 4 * k
        return { art: [line(`M${x} 70Q${x + wave} ${(70 + G) / 2} ${x} ${G}`, k > 0.05 ? RAINBOW[i % 7]! : '#cfd8ec', 2 + k, 0.55 + k * 0.45)] }
      }),
    ],
    front: t => [...shout('Дзинь-дзинь-дзинь!', 190, 104, t, 0.45, '#fff', 20), ...shout('Дзи-и-инь!', 216, 92, t, 1.05, GOLD, 22), ...shout('ква-а…', 350, 60, t, 1.85, VOICE, 18), ...shout('Хто тут?', 300, 104, t, 2.3, PINK, 22)],
  },
  drops: {
    seconds: 2.95,
    hero: rider,
    still: [0.8, 1.95],
    friend: snail(rider2),
    back: (t, w) => {
      const d = lift(t)
      return [
        { x: 246, y: G + 4, art: cumulus(124, 108, '#fff', PALE.edge) },
        ...[0, 1, 2].map((i) => {
          const k = ((w * 0.07 + t * 0.12) + i * 0.33) % 1
          return { x: 80 + i * 26, y: G - k * 150, o: Math.sin(k * Math.PI), s: 0.4, art: DROP(18) }
        }),
        { x: d.x, y: G + d.y + 2, r: d.r, art: DROP(22) },
      ]
    },
    front: t => [...shout('Дин!', 140, 120, t, 0.7, '#fff', 22), ...shout('Дин-дин!', 180, 96, t, 1.2, GOLD, 22), ...shout('Посунуся', 120, 84, t, 1.0, '#9cd6f7', 20), ...shout('Порівну!', 200, 62, t, 1.4, PINK, 24), ...puff(300, G, t, 2.55)],
  },
  geese: {
    seconds: 2.95,
    hero: inRow,
    friend: snail(inRow2),
    back: (t, w) => {
      const x = march(t)
      const up = ramp(t, 2.1, 2.95)
      return [
        { x: FALL_X, y: 74, art: cumulus(80, 30, '#fff', PALE.edge) },
        ...RAINBOW.map((f, i) => ({ art: [line(`M${FALL_X - 18 + i * 6} 74V${G}`, f, 6, 0.8)] })),
        ...[0, 1, 2].map(i => ({ x: FALL_X - 12 + i * 12, y: G - ((w * 40 + i * 13) % 30), art: [fill(oval(0, 0, 2.4), RAINBOW[(i * 2) % 7]!)] })),
        ...[0, 1, 2, 3].map((i) => {
          const gx = 92 + i * 38 + x + up * 150
          const little = i === 0
          return { x: gx, y: G - up * (240 + i * 20), s: little ? 0.68 : 0.95, r: -up * 14, art: [...GOOSE(t * 13.9, { flap: up > 0 ? 0.5 + Math.sin(t * 24 + i) * 0.5 : 0, f: gx > FALL_X + 4 && !little ? ['#ffd3d8', '#cde9ff', '#fff1b8'][i - 1] : PALE.f, mood: 'happy' }), ...(little && gx > FALL_X ? DOTS(14, 10).map(s => ({ ...s, d: s.d!.replace(/M(-?[\d.]+) (-?[\d.]+)/, (_, a: string, b: string) => `M${Number(a)} ${Number(b) - 18}`) })) : [])] }
        }),
      ]
    },
    front: t => [...[0, 1, 2, 3].flatMap(i => shout('Га!', 170 + i * 48, 118 - (i % 2) * 12, t, 0.3 + i * 0.45, RAINBOW[i * 2]!, 24)), ...puff(304, G - 20, t, 2.25, 9)],
    wear: (t) => {
      const a = poseAt(inRow, t)
      const b = poseAt(inRow2, t)
      const k = (x: number) => ramp(x, FALL_X - 6, FALL_X + 10) * (1 - ramp(t, 2.2, 2.5))
      return [{ x: a.x - 4, y: G + a.y - 16, o: k(a.x), art: DOTS(18, 12) }, { x: b.x - 4, y: G + b.y - 18, o: k(b.x), art: DOTS(14, 12) }]
    },
  },
  scale: {
    seconds: 2.95,
    hero: scale,
    friend: snail(scale2),
    back: (t, w) => [
      // big eyes behind the last step: somebody green
      { x: 300, y: G - 18 + 10 * (1 - pulse(t === 0 ? (w * 0.2) % 1 : 0.5, 0.3, 0.7)), o: 1 - ramp(t, 2.2, 2.4), art: [fill(`${oval(-8, 0, 7)}${oval(8, 0, 7)}`, '#9fdcb9'), fill(`${oval(-8, -1, 4.5)}${oval(8, -1, 4.5)}`, '#fff'), fill(`${oval(-7, -1, 2.4)}${oval(9, -1, 2.4)}`, INK)] },
      ...STAIRS.map(({ x, h }, i) => i === 3
        ? { x, y: G, art: [line(`M-14 ${-h}h28v${h}`, PALE.edge, 2, 0.8 * (1 - leaf(t))), line(`M-14 ${-h}v${h}`, PALE.edge, 2, 0.8 * (1 - leaf(t)))] }
        : { x, y: G, art: [both(box(-14, -h, 28, h, 3), RAINBOW[i]!, '#fff', 2), line(`M-10 ${-h + 4}h20`, '#fff', 2, 0.5)] }),
      ...(t > 1.12 ? [{ x: 198, y: G, art: LILY(STAIRS[3]!.h * leaf(t)) }] : []),
    ],
    front: t => [...shout('до', 108, 150, t, 0.5, '#ff9b9b', 20), ...shout('ре', 138, 136, t, 0.7, '#ffc28a', 20), ...shout('мі', 168, 122, t, 0.9, GOLD, 20), ...shout('Порожньо!', 196, 96, t, 1.0, '#fff', 22), ...shout('Ква!', 296, 104, t, 1.12, '#9be0b0', 28), ...shout('фа!', 200, 82, t, 1.6, '#9be0b0', 20), ...shout('соль', 228, 122, t, 1.75, '#9cd6f7', 20), ...shout('ля', 258, 136, t, 1.95, '#9cb0f5', 20), ...shout('сі', 288, 150, t, 2.15, '#d0b4f5', 20)],
  },
} satisfies Record<string, Obstacle>

/* ---------- The place ---------- */

export const PAINTS_ROOM: Room = {
  wall: '#eef0f6', sky: ['#c9cfdf', '#e2e5ee', '#f6f6f9'], stripe: '', floor: PALE.f, board: PALE.f, pit: '#d6d8e4',
  far: (c, w): Item[] => [
    { x: 420 - c * 0.02, y: 56, art: [fill(oval(0, 0, 70), 'glow'), both(oval(0, 0, 20), '#fff7d6', PALE.edge, 1.6)] },
    { x: 120 - (c * 0.05) % 80 + Math.sin(w * 0.2) * 6, y: 60, s: 0.55, art: cumulus(130, 44, '#fafafc', PALE.edge) },
    ...banks(c, [[0.2, G - 26, 1, '#e4e5ee', '#fff']]), ...PLACES.paints.far(c, w), ...banks(c, [[0.4, G + 7, 0.7, '#efeff5', '#fff']]),
  ],
  decor: i => [...softFloor(PALE.f, PALE.shade)(i), ...PLACES.paints.ground(i), { x: 30 + (i % 3) * 8, y: G + 1, art: [line('M-6 0q-2 -8 -5 -10M0 0v-11M6 0q2 -8 5 -10', PALE.ink, 2.4)] }],
}
