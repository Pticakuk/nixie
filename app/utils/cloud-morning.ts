import type { Obstacle, Room } from './run'
import type { Item, Key, Shape, Track } from './stage'
import { SHEEP, banks, cumulus, face, mix, puff, pulse, softFloor, under } from './cloud-kit'
import { LUMP } from './cloud-tale/friends'
import { hic, jolt } from './cloud-tale/yarn'
import { GOLD, INK, heap, on } from './desert-kit'
import { scarf } from './desert-stars'
import { snores } from './forest-kit/draw'
import { snail } from './forest-night'
import { FOLLOW, SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'
import { PLACES } from './cloud-tale/places'

/** The cloud city, lesson 2 (docs/worlds/clouds.md): morning, the fluffy pasture */
const G = STAGE.ground
const END = WAIT + SLOT
const REST = FOLLOW + SLOT
const SKY = '#bfe3ff'
const PINK = '#ffd3d8'
const C = { f: '#f3f8ff', edge: '#b9d0ee', shade: '#bcd2ee', deep: '#d6e6fa' }
const below = (a: number, b: number) => under(a, b, C.deep, '#a9c6ec')

/* ---------- 1. One after another ---------- */

const FENCE: Shape[] = [line('M-16 -19H16M-16 -8H16', '#e0a66a', 5), both('M-20 2V-21L-16 -27L-12 -21V2Z', '#f0bd82', '#c98a4e', 1.8), both('M12 2V-21L16 -27L20 -21V2Z', '#f0bd82', '#c98a4e', 1.8)]
const first: Track = [[0, 148], [0.2, 152], [0.6, 230, 0, { hop: 34 }], [1.6, 470]]
const second: Track = [[0, 96], [0.45, 150], [0.95, 230, 0, { hop: 34 }], [1.9, 480]]
const jumper: Track = [[0, WAIT], [0.85, 148], [1.3, 230, 0, { hop: 40 }], [2, 312], [2.95, END]]
const jumper2: Track = [[0, FOLLOW], [1.2, 148], [1.65, 232, 0, { hop: 36 }], [2.5, 292], [2.95, REST]]
const last: Track = [[0, -62], [1.55, 140], [1.8, 168, -26], [2, 190, -38], [2.95, 190, -38]]

/* ---------- 2. The sheepdog ---------- */

/** A mop with a nose; nobody has ever seen its eyes */
const DOG = (step: number, bark = 0): Shape[] => {
  const a = Math.sin(step) * 7
  return [
    line(`M-20 -14L${-20 + a} -2M-10 -14L${-10 - a} -2M14 -14L${14 + a} -2M22 -14L${22 - a} -2`, '#b9c3dc', 8), line(`M-32 -30q-13 -6 ${-9 + a * 0.6} -17`, '#e8edf8', 9),
    both('M-36 -10L-33 -32Q-26 -46 0 -44Q20 -44 28 -32L32 -10L24 -14L17 -7L9 -13L1 -6L-8 -13L-17 -7L-25 -13Z', '#f7f9ff', '#b3bfdb', 2), line('M-20 -34q-2 10 2 18M-4 -36q-2 10 1 19M12 -35q0 9 3 17', '#cfd8ea', 2.4),
    both(oval(30, -44, 17, 16), '#f7f9ff', '#b3bfdb', 2), both('M17 -52Q4 -50 8 -30Q18 -30 22 -46Z', '#8d9cc4', '#6f7eaa', 1.8), fill('M18 -56L23 -40L27 -47L31 -38L35 -47L41 -42L41 -56Q30 -66 18 -56Z', '#dfe6f4'), fill(oval(46, -42, 4.5, 3.8), INK), fill(oval(44.6, -43.4, 1.3, 0.9), '#fff', 0.85), fill(oval(37, -38, 3.6, 2.4), '#ff8fb1', 0.6), line('M20 -58q-1 -5 -6 -6M25 -60q0 -5 -3 -8M31 -60q2 -4 0 -7', '#b3bfdb', 2),
    bark > 0.1 ? both(`M36 -36Q44 ${-34 + bark * 8} 46 -37Z`, '#c9586b', INK, 1.6) : line('M38 -35q4 3 7 -1', INK, 2), both(box(16, -33, 22, 5, 2), '#ff8f9c', '#d9637a', 1.4), both(oval(29, -27, 3.6), GOLD, '#d99a2b', 1.3),
  ]
}
/** Runs a circle: past them, round behind them, and drives everybody through the gate */
const herding: Track = [[0, 112, 0, { face: -1 }], [0.3, 112, 0, { face: -1 }], [0.75, -70], [0.85, -70, 0, { face: 1 }], [1.9, 178], [2.95, 178]]
const herded: Track = [[0, WAIT], [0.35, 46], [0.75, 74, 0, { hop: 12 }], [1.75, 250], [2.3, 322], [2.95, END]]
const herded2: Track = [[0, FOLLOW], [0.5, -6], [0.8, 14, 0, { hop: 8 }], [1.95, 196], [2.6, 290], [2.95, REST]]
const FLOCK: Track[] = [[[0, 176], [0.7, 186], [1.35, 262], [2.4, 480]], [[0, 226], [0.6, 230], [1.2, 300], [2.2, 500]]]

/* ---------- 3. Wool in the air ---------- */

const woolly: Track = [[0, WAIT], [0.6, 120], [0.85, 138], [1.3, 168], [1.95, 176], [2.1, 180, 0, { hop: 10 }], [2.95, END]]
const woolly2: Track = [[0, FOLLOW], [0.7, 58], [1.4, 108], [1.95, 112], [2.15, 118, 0, { hop: 8 }], [2.95, REST]]
const WOOL = (w: number, h: number): Shape[] => {
  const ring = (g: number) => Array.from({ length: 8 }, (_, i) => oval(Math.cos(i * 0.785) * w, Math.sin(i * 0.785) * h, h * 0.6 + g, h * 0.56 + g)).join('')
  return [fill(ring(1.6), '#b9c6e4'), fill(`${ring(0)}${oval(0, 0, w, h)}`, '#fff'), line(`M${-w * 0.6} 0q3 -4 6 0M${w * 0.1} ${h * 0.5}q3 -4 6 0`, '#d5def2', 1.8)]
}

/* ---------- 4. The rink ---------- */

const ROPE_AT = 1.2
const firm: Track = [[0, FOLLOW], [0.95, 118], [1.25, 160], [2.2, 278], [2.95, REST]]
const slippery: Track = (t) => {
  if (t < 0.45) return poseAt([[0, WAIT], [0.45, 124]], t)
  if (t < ROPE_AT) return { x: 124 + 62 * ramp(t, 0.45, 0.75) - 78 * ramp(t, 0.75, ROPE_AT), y: 0, r: Math.sin(t * 13) * 13 * pulse(t, 0.42, ROPE_AT + 0.02), face: 1, moving: true }
  if (t < 2.2) return { x: poseAt(firm, t).x - 46, y: 0, r: -10 * ramp(t, ROPE_AT, 1.5) * (1 - ramp(t, 2, 2.2)), face: 1, moving: false }
  return poseAt([[2.2, 226], [2.6, 326, 0, { hop: 40 }], [2.95, END]], t)
}

/* ---------- 5. The magic word ---------- */

const bridge = (x: number) => (x < 118 || x > 292 ? 0 : -24 * Math.sin(((x - 118) / 174) * Math.PI))
const over = (track: Track): Track => (t) => {
  const p = poseAt(track, t)
  return { ...p, y: p.y + bridge(p.x), r: p.x > 124 && p.x < 286 ? on(bridge, p.x).r * 0.8 : 0 }
}
const polite: Track = over([[0, WAIT], [0.35, 92], [1.55, 94], [2.4, 296], [2.95, END]])
const polite2: Track = over([[0, FOLLOW], [0.45, 32], [1.7, 34], [2.7, 276], [2.95, REST]])
const BOW = (x: number, y: number) => both(`M${x} ${y}L${x - 8} ${y - 5}V${y + 5}ZM${x} ${y}L${x + 8} ${y - 5}V${y + 5}Z`, '#ff9fb4', '#d9638a', 1.4)
const WHITE = { f: '#fff', edge: '#a9c2e6' }
/** What the naughty cloud can turn into */
const SHAPES: Record<'fish' | 'teapot' | 'boat' | 'hat' | 'bridge', Shape[]> = {
  fish: [both('M-30 0L-58 -22Q-50 0 -58 22Z', WHITE.f, WHITE.edge, 2.5), both('M-40 0Q-20 -32 14 -28Q44 -24 50 0Q44 24 14 28Q-20 32 -40 0Z', WHITE.f, WHITE.edge, 2.5), both('M-8 -27Q4 -48 22 -27Z', WHITE.f, WHITE.edge, 2.5), line('M-14 -8q7 8 0 16M-2 -8q7 8 0 16', '#cfdff4', 3), ...face(-6, 'happy', 8, 30)],
  teapot: [line('M38 -14Q62 -20 60 2Q56 18 38 16', WHITE.edge, 11), line('M38 -14Q62 -20 60 2Q56 18 38 16', WHITE.f, 7), both('M-34 14Q-52 8 -56 -16L-66 -20L-48 -24Q-40 -10 -30 -6Z', WHITE.f, WHITE.edge, 2.5), both('M-38 4Q-38 -24 0 -26Q40 -24 40 4Q38 28 18 30H-18Q-36 28 -38 4Z', WHITE.f, WHITE.edge, 2.5), line('M-28 -19Q0 -28 30 -19', WHITE.edge, 3), both('M-7 -27L0 -38L7 -27Z', WHITE.f, WHITE.edge, 2.5), ...face(0, 'happy', 10, 2)],
  boat: [both('M2 -6V-46Q32 -36 36 -10Z', '#eaf2ff', WHITE.edge, 2.5), both('M-4 -8V-38Q-24 -28 -28 -10Z', WHITE.f, WHITE.edge, 2.5), both('M-52 -4H54Q48 26 26 28H-26Q-46 26 -52 -4Z', WHITE.f, WHITE.edge, 2.5), ...face(9, 'happy', 10, 2)],
  hat: [both('M-66 18Q-58 8 -34 12H34Q58 8 66 18Q40 30 0 28Q-40 30 -66 18Z', WHITE.f, WHITE.edge, 2.5), both('M-36 16L-28 -30Q-20 -44 -4 -34Q14 -46 26 -30L36 16Q0 22 -36 16Z', WHITE.f, WHITE.edge, 2.5), both('M-36 16L-34 4Q0 10 34 4L36 16Q0 22 -36 16Z', '#9cc8f2', WHITE.edge, 1.5), line('M30 8Q42 -16 48 -30Q32 -20 28 4', '#ff9fb4', 4), ...face(-14, 'happy', 10)],
  bridge: [],
}

/* ---------- 6. The basket ---------- */

/** With the ant alone it flies up too high; the snail is heavy, and it comes down and goes evenly */
const basket = (t: number) => ({ x: mix(112, 284, ramp(t, 1.42, 2.3)), y: -4 - 58 * (ramp(t, 0.5, 0.92) - ramp(t, 1.0, 1.34)) - 24 * pulse(t, 1.4, 2.36), r: Math.sin(t * 5) * 3 * pulse(t, 0.6, 2.3) })
const inside = (dx: number, inAt: number, outAt: number, path: Key[], to: number): Track => (t) => {
  if (t < inAt) return poseAt([...path, [inAt, basket(inAt).x + dx, basket(inAt).y - 10, { hop: 26 }]], t)
  if (t < outAt) return { x: basket(t).x + dx, y: basket(t).y - 10, moving: false }
  return poseAt([[outAt, basket(outAt).x + dx, basket(outAt).y - 10], [outAt + 0.28, to - 12, 0, { hop: 24 }], [2.95, to]], t)
}
const lifted = inside(22, 0.42, 2.34, [[0, WAIT], [0.14, 62]], END)
const heavy = inside(-20, 1.4, 2.42, [[0, FOLLOW], [0.8, 52], [1.12, 50, 0, { r: -9 }], [1.16, 50]], REST)

/* ---------- 7. The slide that goes up ---------- */

const slope = (x: number) => (x < 104 ? 0 : x < 218 ? -84 * ((x - 104) / 114) ** 1.3 : x < 242 ? -84 : -84 + 84 * ramp(x, 242, 298))
const riding = (from: number, start: number, at: number, seat: -1 | 1): Track => (t) => {
  if (t < start) return poseAt([[0, from], [start, 106]], t)
  const x = t < at ? mix(106, 226, ramp(t, start, at)) : mix(226, seat === 1 ? END : REST, ramp(t, at + 0.12, 2.95))
  return { ...on(slope, x, t < at ? 0.85 : ramp(t, at + 0.12, at + 0.5) * (1 - ramp(t, 2.55, 2.9)) * 0.7), face: t < at - 0.02 ? seat : 1, moving: t > at + 0.1 }
}

/* ---------- 8. Who hiccups? ---------- */

const blown: Track = [[0, WAIT], [0.45, 92], [0.95, 98], [1.1, 92], [1.75, 226, -66, { r: 10 }], [2.3, 322, 0, { r: 0 }], [2.95, END]]
const blown2: Track = [[0, FOLLOW], [0.55, 38], [1.05, 40], [1.8, 168, -50, { r: 10 }], [2.4, 274, 0, { r: 0 }], [2.95, REST]]
const runaway: Track = [[0, 178], [1.05, 178], [1.5, 262, 0, { hop: 24 }], [2.65, 730, 0, { hop: 48, hops: 4 }]]

export const PASTURE = {
  queue: {
    seconds: 2.95,
    hero: jumper,
    friend: snail(jumper2),
    back: (t, w) => [
      { x: 190, y: G - 3, art: FENCE },
      ...([first, second, last] as Track[]).map((track, i) => {
        const p = poseAt(track, t)
        const sleeps = i === 2 && t > 1.75
        return { x: p.x, y: G + p.y + (sleeps ? Math.sin(w * 1.6) * 2 : t === 0 ? -Math.abs(Math.sin(w * 2 + i)) * 2 : 0), r: p.y < -2 && i < 2 ? -8 : 0, art: SHEEP(0.25, sleeps ? 'asleep' : i ? 'calm' : 'happy', sleeps ? 0 : p.x * 0.2) }
      }),
    ],
    front: (t, w) => [...shout('Раз!', 192, 108, t, 0.25, '#fff', 24), ...shout('Два!', 200, 100, t, 0.65, SKY, 25), ...shout('Три!', 208, 90, t, 1.05, GOLD, 27), ...shout('Чотири!', 214, 80, t, 1.45, PINK, 26), ...(t > 1.9 ? snores(206, G - 84, w) : [])],
  },
  sheepdog: {
    seconds: 2.95,
    hero: herded,
    friend: snail(herded2),
    back: (t, w) => {
      const p = poseAt(herding, t)
      const runs = (t > 0.3 && t < 0.75) || (t > 0.85 && t < 1.9)
      return [
        { x: 262, y: G, art: [both('M-30 2V-70H-22V2Z', '#f0bd82', '#c98a4e', 2), both('M22 2V-70H30V2Z', '#f0bd82', '#c98a4e', 2), both('M-38 -72Q0 -92 38 -72L36 -60Q0 -78 -36 -60Z', '#ff9fb4', '#d9638a', 2), line('M-58 -8H-34M-58 -20H-34M34 -8H58M34 -20H58', '#e0a66a', 5)] },
        ...FLOCK.map((track, i) => {
          const s = poseAt(track, t)
          return { x: s.x, y: G + s.y - (t === 0 ? Math.abs(Math.sin(w * 1.4 + i)) * 2 : 0), art: SHEEP(0.25, i ? 'calm' : 'happy', s.x * 0.2) }
        }),
        { x: p.x, y: G - 2 - (runs ? Math.abs(Math.sin(t * 15)) * 7 : 0), flip: p.face < 0, art: DOG(runs ? t * 24 : 0, pulse(t, 0.02, 0.3) + pulse(t, 0.95, 1.2) + pulse(t, 2.25, 2.5)) },
      ]
    },
    front: t => [...shout('Гав!', 112, 112, t, 0.02, '#fff', 26), ...shout('Двоє загубилися!', 176, 76, t, 0.35, GOLD, 23), ...shout('Гав-гав!', 70, 104, t, 1, '#fff', 22), ...shout('Бе-е!', 296, 108, t, 1.2, SKY, 22), ...shout('Чотири! Усі є!', 220, 74, t, 2.05, GOLD, 25)],
  },
  wool: {
    seconds: 2.95,
    hero: woolly,
    friend: snail(woolly2),
    back: (t, w) => [
      { x: 252, y: G, art: SHEEP(0.35, t > 1.25 && t < 2 ? 'wow' : t >= 2 ? 'happy' : 'calm'), flip: true },
      ...Array.from({ length: 9 }, (_, i) => {
        const k = (w * 0.1 + t * 0.35 + i * 0.111) % 1
        return { x: 330 - k * 330, y: G - 26 - ((i * 37) % 92) + Math.sin(k * 9 + i) * 8, s: 0.55 + (i % 3) * 0.14, o: Math.min(1, k * 6, (1 - k) * 6), art: WOOL(9, 7) }
      }),
    ],
    front: t => [...shout('Ап…', 112, 112, t, 0.5, '#fff', 20), ...shout('Бе?', 248, 100, t, 1.22, '#fff', 25), ...shout('Бе!', 160, 100, t, 1.5, GOLD, 27), ...puff(184, G - 10, t, 2.02, 11), ...puff(120, G - 12, t, 2.05, 11), ...shout('Хі-хі!', 214, 80, t, 2.1, PINK, 25)],
    wear: (t) => {
      const a = poseAt(woolly, t)
      const b = poseAt(woolly2, t)
      const grow = (from: number, to: number) => ramp(t, from, from + 0.3) * (1 - ramp(t, to, to + 0.08))
      return [
        { x: a.x - 7, y: G + a.y - 13, s: grow(0.62, 2.04) + 0.001, art: WOOL(17, 10) }, { x: b.x - 5, y: G + b.y - 19, s: grow(0.75, 2.07) + 0.001, art: WOOL(14, 12) },
        // a beard stays for a while
        { x: b.x + 15, y: G + b.y - 15, s: ramp(t, 1, 1.2) * (1 - ramp(t, 2.75, 2.94)) + 0.001, art: [both('M-6 -3Q-8 5 -3 7Q0 12 3 7Q8 5 6 -3Q0 2 -6 -3Z', '#fff', '#b9c6e4', 1.4)] },
      ]
    },
  },
  rink: {
    seconds: 2.95,
    hero: slippery,
    still: [1.25, 2.3],
    look: [[0, WAIT], [0.6, 120], [1.2, 150], [2.2, 262], [2.95, END]],
    friend: snail(firm),
    back: (t, w) => [
      { art: [both(`M88 ${G + 7}Q94 ${G - 3} 140 ${G - 2}H274Q318 ${G - 3} 322 ${G + 7}Q318 ${G + 20} 270 ${G + 20}H140Q92 ${G + 20} 88 ${G + 7}Z`, '#a9dcf7', '#fff', 3), line(`M122 ${G + 6}h34M224 ${G + 12}h46M172 ${G + 14}h18`, '#e6f7ff', 3)] },
      { x: 252, y: G + 6, o: 0.6 + Math.sin(w * 1.5) * 0.4, art: [line('M0 -7V7M-7 0H7', '#fff', 2.4)] },
    ],
    front: t => [...shout('Овва!', 180, 104, t, 0.5, '#fff', 26), ...shout('Тримайся!', 176, 84, t, 1.12, PINK, 26), ...shout('А я не ковзаю!', 226, 66, t, 1.62, GOLD, 21), ...puff(326, G, t, 2.58)],
    wear: (t, w) => (t > ROPE_AT - 0.1 && t < 2.28 ? scarf(poseAt(slippery, t), undefined, poseAt(firm, t), w + t, 0.2).map(i => ({ ...i, o: ramp(t, ROPE_AT - 0.1, ROPE_AT) * (1 - ramp(t, 2.18, 2.28)) })) : []),
  },
  word: {
    seconds: 2.95,
    hole: [116, 294],
    hero: polite,
    look: [[0, WAIT], [0.4, 130], [1.5, 150], [2.4, 300], [2.95, END]],
    friend: snail(polite2),
    back: (t, w) => {
      const idle = (['fish', 'teapot', 'boat'] as const)[Math.floor(w * 0.42) % 3]!
      const now = t < 0.62 ? idle : t < 1.5 ? 'hat' : 'bridge'
      const k = now === 'bridge' ? ramp(t, 1.5, 1.68) : 1
      const arch = (dy: number) => `M${Array.from({ length: 21 }, (_, i) => 112 + i * 9.3).map(x => `${x.toFixed(1)} ${(G + bridge(x) * k + dy).toFixed(1)}`).join('L')}`
      return [
        below(116, 294),
        ...(now === 'bridge'
          ? [{ o: k, art: [line(arch(-17), WHITE.edge, 6), line(arch(-17), '#fff', 3.5), ...[134, 164, 194, 224, 254, 278].map(x => line(`M${x} ${G + bridge(x) * k + 4}v-20`, WHITE.edge, 4)), line(arch(9), WHITE.edge, 20), line(arch(9), '#fff', 16)] }, { x: 205, y: G - 17, art: t > 1.7 ? face(0, 'happy', 8, 0, 0.8) : [] }]
          : [{ x: 206, y: G - 42 + Math.sin(w * 1.4) * 4, s: now === 'hat' ? 0.9 + 0.1 * ramp(t, 0.62, 0.8) : 1, art: SHAPES[now] }]),
        ...(t > 2.2 ? [{ x: 205, y: G - 41, s: ramp(t, 2.2, 2.4), art: [line('M0 2V-34', '#b98455', 3), both(`M1 -33Q12 ${-38 + Math.sin(t * 9) * 3} 26 -30Q14 ${-24 + Math.sin(t * 9) * 3} 1 -17Z`, '#ff9fb4', '#d9638a', 1.6)] }] : []),
      ]
    },
    front: t => [...shout('Місток!', 106, 112, t, 0.3, '#fff', 25), ...puff(206, G - 40, t, 0.56, 12), ...shout('Капелюх?', 214, 92, t, 0.72, SKY, 20), ...shout('Можна місток, будь ласка?', 168, 70, t, 0.98, GOLD, 21), ...puff(206, G - 20, t, 1.44, 15), ...shout('Дякуємо!', 272, 84, t, 2.15, PINK, 26)],
  },
  basket: {
    seconds: 2.95,
    hole: [166, 230],
    hero: lifted,
    still: [0.42, 2.34],
    look: [[0, WAIT], [0.5, 130], [1.4, 134], [2.3, 312], [2.95, END]],
    friend: snail(heavy),
    back: (t, w) => {
      const p = basket(t)
      const y = G + p.y + (t === 0 ? Math.sin(w * 1.2) * 2 : 0)
      return [
        below(166, 230),
        { x: p.x, y, r: p.r, art: [
          line('M-36 -24L-26 -74M36 -24L26 -74', '#b98455', 2.4), both('M-50 -108Q-52 -146 0 -148Q52 -146 50 -108Q46 -84 20 -72H-20Q-46 -84 -50 -108Z', '#ffb3c7', '#fff', 2.5), fill('M-18 -147Q-34 -110 -10 -72H10Q34 -110 18 -147Q0 -149 -18 -147Z', '#fff6e4'), fill('M-50 -108Q-50 -120 -45 -129Q-42 -98 -30 -77Q-46 -88 -50 -108ZM50 -108Q50 -120 45 -129Q42 -98 30 -77Q46 -88 50 -108Z', '#8fd1f2'), BOW(0, -71),
        ] },
        { x: p.x - 8, y: y - 20, r: p.r, art: SHEEP(0.08, t > 0.6 && t < 1.3 ? 'wow' : 'asleep') },
      ]
    },
    front: (t, w) => {
      const p = basket(t)
      const y = G + p.y + (t === 0 ? Math.sin(w * 1.2) * 2 : 0)
      const end = poseAt(heavy, t)
      return [
        // the rope that Тихон holds
        ...(t < 1.36 ? [{ o: 1 - ramp(t, 1.28, 1.36), art: [line(t > 0.72 ? `M${p.x - 40} ${y - 8}Q${(p.x + end.x) / 2 - 20} ${(y + G) / 2} ${end.x + 14} ${G - 13}` : `M${p.x - 40} ${y - 8}Q${p.x - 58} ${G - 18} ${72} ${G + 1}h-8`, '#b98455', 2.6)] }] : []),
        { x: p.x, y, r: p.r, art: [both('M-46 -27H46L38 3Q0 8 -38 3Z', '#f0bd82', '#c98a4e', 2.2), line('M-43 -17H43M-41 -7H41M-24 -26L-20 4M0 -26V5M24 -26L20 4', '#d79c5c', 2), both(box(-49, -31, 98, 7, 3), '#e0a66a', '#c98a4e', 1.8)] },
        ...(t === 0 ? snores(p.x + 10, y - 44, w) : []), ...shout('Ой, високо!', 170, 60, t, 0.6, PINK, 24), ...shout('Я важкий!', 84, 116, t, 1.0, SKY, 22), ...shout('Тепер рівно', 200, 80, t, 1.5, GOLD, 22), ...puff(284, G, t, 2.28), ...shout('хр-р…', 290, 94, t, 2.15, SKY, 19),
      ]
    },
  },
  slide: {
    seconds: 2.95,
    hero: riding(WAIT, 0.5, 1.5, 1),
    still: [0.5, 1.6],
    wind: [0.6, 1.5],
    friend: snail(riding(FOLLOW, 0.85, 1.85, -1)),
    back: (t, w) => {
      // the sheep tries to go down, and the slide takes it up again
      const x = t < 0.3 ? 208 - Math.abs(Math.sin(w * 0.9)) * 38 : mix(208 - Math.abs(Math.sin(w * 0.9)) * 38, 236, ramp(t, 0.3, 0.6))
      return [
        { art: heap(slope, 100, 302, '#cfe6fb', '#8db8e8') },
        { art: [line(`M${Array.from({ length: 12 }, (_, i) => 108 + i * 10).map(q => `${q} ${(G + slope(q) + 1).toFixed(1)}`).join('L')}`, '#7fb8ee', 5)] },
        ...[0, 1, 2, 3].map((i) => {
          const q = 122 + ((i * 24 + w * 22) % 96)
          return { x: q, y: G + slope(q) + 13, r: on(slope, q).r, o: Math.min(1, (q - 120) / 14, (218 - q) / 14), art: [line('M-5 -5L2 0L-5 5', '#fff', 3.4)] }
        }),
        { x, y: G + slope(x) - 1, r: on(slope, x).r * 0.6, flip: t < 0.4, art: SHEEP(0.2, t > 1.4 ? 'happy' : 'sad') },
      ]
    },
    front: t => [...shout('Не з\'їжджається!', 214, 74, t, 0.08, '#fff', 21), ...shout('Угору!', 150, 92, t, 0.72, GOLD, 27), ...shout('Задом наперед!', 176, 66, t, 1.2, PINK, 22), ...shout('Бе-е!', 262, 62, t, 1.65, SKY, 23), ...puff(300, G, t, 2.4)],
  },
  sneeze: {
    seconds: 2.95,
    hero: blown,
    still: [1.12, 2.3],
    wind: [1.1, 2.2],
    friend: snail(blown2),
    back: (t, w) => {
      const p = poseAt(runaway, t)
      // it only looks like a ball of wool: now and then it shifts its feet
      const feet = t > 0 ? ramp(t, 1.0, 1.2) : Math.max(0, Math.sin(w * 0.9) - 0.7) * 1.6
      return [{ x: p.x, y: G + p.y + jolt(t, 1.02, 16), o: t > 2.64 ? 0 : 1, r: p.y < -4 ? 8 : Math.sin(w * 1.1) * 1.5, art: LUMP({ legs: feet, step: t > 1.2 ? t * 20 : 0 }) }]
    },
    front: t => [
      ...shout('Який клубок!', 140, 100, t, 0.2, GOLD, 23), ...hic(t, 1, 5, 214, 74),
      // the wave of fluff that carries them
      ...(t > 1.05 && t < 2.6
        ? Array.from({ length: 15 }, (_, i) => {
            const k = ramp(t, 1.05 + (i % 4) * 0.05, 2.5)
            return { x: mix(70 + (i % 5) * 26, 236 + (i % 5) * 28, k), y: G - 4 - (i % 3) * 13 - 52 * pulse(k, 0, 1) * (1 - (i % 3) * 0.1), s: 0.7 + (i % 3) * 0.2, o: Math.min(1, (t - 1.05) * 6) * (1 - ramp(t, 2.25, 2.6)), art: WOOL(11, 8) }
          })
        : []),
      ...shout('Бе-е?', 290, 78, t, 1.6, PINK, 26),
    ],
  },
} satisfies Record<string, Obstacle>

/* ---------- The place ---------- */

export const PASTURE_ROOM: Room = {
  wall: '#bfe4ff', sky: ['#6fb6f0', '#a5d6fa', '#dff3ff'], stripe: '', floor: C.f, board: C.f, pit: '#8cc6f2',
  far: (c, w): Item[] => [
    { x: 396 - c * 0.02, y: 62, art: [fill(oval(0, 0, 90), 'glow'), fill(oval(0, 0, 24), '#ffe07a')] },
    { x: 100 - (c * 0.06) % 80 + Math.sin(w * 0.2) * 8, y: 64, s: 0.6, o: 0.9, art: cumulus(140, 48, '#fff', '#e3f2ff') }, { x: 300 - (c * 0.06) % 80 + Math.sin(w * 0.17 + 2) * 8, y: 40, s: 0.45, o: 0.9, art: cumulus(130, 44, '#fff', '#e3f2ff') },
    ...banks(c, [[0.16, G - 30, 1.1, '#b5dafa', '#fff'], [0.3, G - 14, 0.8, '#cbe5fc', '#fff']]), ...PLACES.pasture.far(c, w), ...banks(c, [[0.48, G + 8, 0.7, '#e0f0ff', '#fff']]),
  ],
  decor: i => [...softFloor(C.f, C.shade)(i), ...PLACES.pasture.ground(i), { x: 20, y: G + 1, art: [line('M-7 0q-1 -8 -6 -10M0 0v-12M7 0q1 -8 6 -10', '#a5d9c0', 3)] }],
}
