import type { Finale, Obstacle, Room } from './run'
import type { Item, Shape, Track } from './stage'
import { SPARROW, banks, cumulus, face, flier, mix, passing, puff, pulse, softFloor, under } from './cloud-kit'
import { GOLD, INK, ding, pair, perch } from './desert-kit'
import { FOLLOW, SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/** The cloud city, lesson 3 (docs/worlds/clouds.md): late morning, the sky kitchen. The finale: the thunder was a hungry tummy */
const G = STAGE.ground
const END = WAIT + SLOT
const REST = FOLLOW + SLOT
const SKY = '#bfe3ff'
const PINK = '#ffd3d8'
const C = { f: '#fff3d6', edge: '#efc77e', shade: '#e8bf74', deep: '#ffe2a8' }
const below = (a: number, b: number) => under(a, b, C.deep, '#e4b768')
const CAKE = '#f6c56a'
const CRUST = '#d9963f'

/* ---------- 1. Pancakes ---------- */

const PANS = [130, 200, 270]
const PAN: Shape[] = [line('M24 2L40 -2', '#7a6a8a', 6), both('M-28 -4Q-26 6 0 6Q26 6 28 -4Z', '#8b7ea3', '#5f5478', 2)]
const PANCAKE: Shape[] = [both(oval(0, 0, 22, 6), CAKE, CRUST, 2), fill(`${oval(-8, -1, 3, 1.4)}${oval(7, 1, 2.4, 1.2)}`, CRUST, 0.6)]
const flipping: Track = [[0, WAIT], [0.35, 96], [0.55, 130, -10, { hop: 22 }], [0.7, 130, -10], [0.82, 130, -44], [1.05, 200, -10, { hop: 10 }], [1.35, 270, -10, { hop: 18 }], [1.65, 326, 0, { hop: 20 }], [2.95, END]]
const flipping2: Track = [[0, FOLLOW], [0.7, 72], [0.95, 130, -10, { hop: 20 }], [1.3, 200, -10, { hop: 18 }], [1.65, 270, -10, { hop: 18 }], [1.85, 270, -58, { r: 180 }], [2.1, 270, -10, { r: 360 }], [2.12, 270, -10, { r: 0 }], [2.6, 304, 0, { hop: 16 }], [2.95, REST]]

/* ---------- 2. Umbrellas over the steam ---------- */

const UMBRELLA = (f: string, stripe: string): Shape[] => [
  line('M0 -2V34Q0 42 7 42Q13 42 13 36', '#8a6f86', 3.2), both('M-34 0Q-32 -32 0 -34Q32 -32 34 0Q28 -6 22 0Q17 -6 11 0Q6 -6 0 0Q-6 -6 -11 0Q-17 -6 -22 0Q-28 -6 -34 0Z', f, '#fff', 2),
  fill('M-11 -1Q-10 -30 0 -34Q10 -30 11 -1Q6 -6 0 0Q-6 -6 -11 -1Z', stripe), fill(oval(0, -35, 3.4), '#fff'),
]
const steam: Track = [[0, WAIT], [0.35, 100], [0.5, 112, -6, { hop: 12 }], [1.25, 172, -104], [1.95, 288, -60], [2.25, 322, 0], [2.95, END]]
const steam2: Track = [[0, FOLLOW], [0.55, 58], [0.75, 70, -6, { hop: 10 }], [1.5, 134, -86], [2.25, 254, -48], [2.55, 284, 0], [2.95, REST]]
const TEAPOT = (squint: number): Shape[] => [
  line('M30 -28Q46 -34 50 -54', '#e7a6b8', 9), both('M-42 -18Q-62 -26 -56 -44Q-52 -54 -40 -46', 'none', '#d78aa0', 5), both('M-40 -8Q-44 -50 0 -52Q44 -50 40 -8Q36 0 0 0Q-36 0 -40 -8Z', '#ffc6d4', '#d78aa0', 2.4), both('M-14 -52Q0 -64 14 -52Z', '#ffc6d4', '#d78aa0', 2), fill(oval(0, -62, 5), '#d78aa0'),
  ...(squint > 0.5 ? [line('M-20 -30q5 -5 10 0M8 -30q5 -5 10 0', INK, 2.4)] : [fill(`${oval(-15, -30, 3, 3.8)}${oval(13, -30, 3, 3.8)}`, INK)]), fill(`${oval(-24, -22, 5, 3)}${oval(22, -22, 5, 3)}`, '#ff8fb1', 0.6), line('M-5 -20q5 4 10 0', INK, 2.2),
]

/* ---------- 3. Candy floss ---------- */

const FLOSS = '#ffb6d3'
const sticky: Track = t => (t > 1.15 && t < 1.95 ? { x: 152 + 4 * Math.sin(t * 9), y: 0, face: Math.sin(t * 22) > 0 ? 1 : -1, moving: false } : poseAt([[0, WAIT], [0.6, 150], [1.15, 152], [1.95, 152], [2.3, 220], [2.95, END]], t))
const patient: Track = [[0, FOLLOW], [0.95, 104], [1.95, 106], [2.95, REST]]
const fluff = (x: number, y: number, r: number): string => `${oval(x - r * 0.7, y, r * 0.6)}${oval(x, y - r * 0.4, r * 0.7)}${oval(x + r * 0.7, y, r * 0.6)}${oval(x, y + r * 0.2, r * 0.75)}`
const CONE = (k: number): Shape[] => [both('M-6 0L0 26L6 0Z', '#fff3c4', '#d9b26a', 1.6), fill(fluff(0, -10 * k, 6 + 10 * k), FLOSS)]

/* ---------- 4. Flour ---------- */

/** Raw, two, pause: when the sieve pours */
const pours = (s: number) => {
  const k = ((s % 2.4) + 2.4) % 2.4
  return k < 0.5 || (k > 0.75 && k < 1.25) ? 1 : 0
}
const floury: Track = [[0, WAIT], [0.45, 130], [0.75, 150], [1.35, 236], [1.6, 236], [2.3, 330], [2.95, END]]
const floury2: Track = [[0, FOLLOW], [0.55, 84], [0.85, 112], [1.6, 200], [1.85, 200], [2.95, REST]]
/** Who is white with flour, by how much */
const white = (t: number) => ramp(t, 0.95, 1.25) * (1 - ramp(t, 2.15, 2.5))
const ghost = (x: number, y: number, w: number, h: number, eyes: [number, number][], k: number): Item => ({ x, y, o: k, art: [fill(`${oval(0, 0, w, h)}${oval(-w * 0.5, h * 0.3, w * 0.6, h * 0.7)}`, '#fff'), ...eyes.map(([ex, ey]) => fill(`${oval(ex, ey, 2.2, 3)}${oval(ex + 6, ey, 2.2, 3)}`, INK))] })

/* ---------- 5. The waffle ---------- */

const BITTEN = [3, 6]
const waffled: Track = [[0, WAIT], [0.35, 94], [0.6, 130, 0, { hop: 14 }], [0.92, 196, 0, { hop: 24 }], [1.24, 256, 0, { hop: 24 }], [1.55, 330, 0, { hop: 22 }], [2.95, END]]
const waffled2: Track = [[0, FOLLOW], [0.7, 50], [1.0, 92], [1.3, 130, 0, { hop: 14 }], [1.62, 196, 0, { hop: 20 }], [1.94, 256, 0, { hop: 20 }], [2.4, 304, 0, { hop: 18 }], [2.95, REST]]
const pointing: Track = t => (t < 1.3 ? { x: mix(150, 192, ramp(t, 0.5, 1.2)), y: -90 + Math.sin(t * 8) * 5, face: 1 } : { x: mix(192, 252, ramp(t, 1.3, 1.9)), y: -96 + Math.sin(t * 8) * 5, face: 1 })

/* ---------- 6. Dumplings ---------- */

const wrapped: Track = [[0, WAIT], [0.45, 150], [0.62, 152, 0, { o: 0 }], [1.55, 268, 0, { o: 0, hop: 30, hops: 3 }], [1.6, 268, 8], [2.3, 268, 8], [2.6, 330, 0, { hop: 30 }], [2.95, END]]
const wrapped2: Track = [[0, FOLLOW], [0.55, 112], [0.72, 114, 0, { o: 0 }], [1.65, 232, 0, { o: 0, hop: 26, hops: 3 }], [1.7, 232, 8], [2.35, 232, 8], [2.7, 304, 0, { hop: 24 }], [2.95, REST]]
const DUMPLING = (w: number, wink = 0): Shape[] => [both(`M${-w} 0Q${-w} ${-w * 1.05} 0 ${-w * 1.05}Q${w} ${-w * 1.05} ${w} 0Z`, '#fffaf0', '#e6d6bd', 2), line(`M${-w + 3} -3${Array.from({ length: 6 }, () => `q${w / 6} -5 ${w / 3} 0`).join('')}`, '#e6d6bd', 2), ...(wink ? [line(`M-7 ${-w * 0.5}q3 -3 6 0`, INK, 1.8), fill(oval(5, -w * 0.5, 1.8, 2.2), INK)] : [])]

/* ---------- 7. Tray surfing ---------- */

const tray = (t: number) => mix(94, 300, ramp(t, 0.45, 2.05))
const surfer: Track = (t) => {
  if (t < 0.45) return poseAt([[0, WAIT], [0.32, 82], [0.45, 102, -8, { hop: 12 }]], t)
  if (t < 2.1) {
    const x = tray(t) + 8
    const salt = pulse(x, 222, 270)
    return { x, y: -8 - salt * 30, s: 1 - 0.18 * pulse(x, 140, 200), moving: false }
  }
  return poseAt([[2.1, 308, -8], [2.45, 340, 0, { hop: 22 }], [2.95, END]], t)
}
const surfer2: Track = (t) => {
  if (t < 0.55) return poseAt([[0, FOLLOW], [0.4, 60], [0.55, 76, -8, { hop: 12 }]], t)
  if (t < 2.15) {
    const x = tray(t) - 22
    return { x, y: -8 - pulse(x, 222, 270) * 26, moving: false }
  }
  return poseAt([[2.15, 278, -8], [2.6, 304, 0, { hop: 18 }], [2.95, REST]], t)
}
const CUP = (f: string): Shape[] => [both('M10 -14Q20 -14 18 -7Q16 -2 10 -4', 'none', '#d7b3c0', 2.6), both('M-11 -18H11L9 -3Q8 0 0 0Q-8 0 -9 -3Z', '#fff', '#d7b3c0', 1.8), fill('M-9 -12H9L9 -9H-9Z', f)]
const JUG: Shape[] = [both('M-20 0Q-26 -40 -14 -58L-26 -66L4 -66Q20 -40 18 0Z', '#a9d4f5', '#fff', 2.4), line('M16 -50Q34 -48 26 -22Q22 -14 16 -16', '#a9d4f5', 6), fill(oval(-2, -30, 6, 8), '#fff', 0.5)]
const SALT: Shape[] = [both(box(-9, -24, 18, 24, 5), '#fff', '#c8cde0', 2), both('M-9 -22Q0 -34 9 -22Z', '#d6dbea', '#c8cde0', 1.6), fill(`${oval(-3, -27, 1.2)}${oval(2, -28, 1.2)}`, INK)]

/* ---------- 8. «Гур-р-р!» ---------- */

const PLATES = [118, 180, 242]
const rumble = (t: number) => pulse(t, 0.35, 0.75) + pulse(t, 1.3, 1.75)
const hopping: Track = [[0, WAIT], [0.3, 92], [0.62, 118, -4, { hop: 26 }], [0.95, 180, -4, { hop: 24 }], [1.25, 242, -4, { hop: 24 }], [1.6, 300, 0, { hop: 18, s: 0.86 }], [2.2, 304, 0, { s: 0.86 }], [2.55, 340, 0, { s: 1 }], [2.95, END]]
const hopping2: Track = [[0, FOLLOW], [0.55, 70], [0.9, 118, -4, { hop: 22 }], [1.25, 180, -4, { hop: 20 }], [1.6, 242, -4, { hop: 20 }], [1.95, 284, 0, { hop: 14 }], [2.95, REST]]
const PLATE: Shape[] = [both(oval(0, -3, 24, 6), '#fff', '#d9c8e6', 2), fill(oval(0, -4, 14, 3), '#f3eaf7')]

export const COOKERY = {
  pancakes: {
    seconds: 2.95,
    hole: [104, 296],
    hero: flipping,
    friend: pair(flipping2),
    back: () => [below(104, 296), ...PANS.map(x => ({ x, y: G + 2, art: PAN }))],
    front: (t, w) => {
      const a = poseAt(flipping, t)
      const b = poseAt(flipping2, t)
      return [
        ...PANS.map((x, i) => {
          const idle = Math.max(0, Math.sin(w * 1.6 + i * 2.1))
          const on = [a, b].find(p => Math.abs(p.x - x) < 16 && p.y < -6 && t > 0)
          const y = on ? on.y + 4 : t > 0 && i === 0 && t > 0.55 && t < 1 ? -10 : -6 - (t === 0 || !on ? idle * 26 : 0)
          return { x, y: G + Math.min(-4, y), r: on && on === b && t > 1.65 && t < 2.12 ? b.r : !on ? idle * 180 : 0, art: PANCAKE }
        }),
        ...[0.55, 0.95, 1.3].flatMap((at, i) => shout('Плюх!', PANS[i]!, 132 - i * 8, t, at, i === 1 ? GOLD : '#fff', 22)), ...shout('Перевернувся!', 270, 92, t, 1.86, PINK, 22), ...shout('Га?', 296, 132, t, 2.15, SKY, 22),
      ]
    },
    // a pancake stays on his head like a beret
    wear: (t) => {
      const p = poseAt(flipping, t)
      return t < 0.9 ? [] : [{ x: p.x + 4, y: G + p.y - 37, r: -8, s: ramp(t, 0.9, 1) * (1 - ramp(t, 2.75, 2.94)) + 0.001, art: [both('M-14 2Q-15 -6 0 -7Q15 -6 14 2Q0 5 -14 2Z', CAKE, CRUST, 1.6), fill(oval(0, -7, 2.4), CRUST)] }]
    },
  },
  steam: {
    seconds: 2.95,
    hole: [150, 280],
    hero: steam,
    still: [0.5, 2.2],
    look: [[0, WAIT], [0.6, 140], [2.2, 300], [2.95, END]],
    friend: pair(steam2),
    back: (t, w) => [
      below(150, 280), { x: 114, y: G, art: TEAPOT(t > 0.2 && t < 1.6 ? 1 : 0) },
      ...Array.from({ length: 6 }, (_, i) => {
        const k = ((w + t) * 0.4 + i / 6) % 1
        return { x: 162 + Math.sin(k * 7 + i) * 10 + k * 30, y: G - 56 - k * 110, o: Math.sin(k * Math.PI) * 0.75, s: 0.6 + k * 0.9, art: [fill(fluff(0, 0, 9), '#fff')] }
      }),
    ],
    front: (t, w) => {
      const a = poseAt(steam, t)
      const b = poseAt(steam2, t)
      const ride = (p: { x: number, y: number }, held: boolean, x: number, f: string, s: string): Item => held ? { x: p.x + 6, y: G + p.y - 74, r: Math.sin(t * 5) * 6, art: UMBRELLA(f, s) } : { x, y: 130 + Math.sin(w * 1.1 + x) * 3, art: UMBRELLA(f, s) }
      return [ride(a, t > 0.48 && t < 2.2, 104, '#8fd1f2', '#c9ecff'), ride(b, t > 0.73 && t < 2.5, 62, '#ffb3c7', '#ffe0e9'), ...shout('Фі-і-іть!', 160, 96, t, 0.25, '#fff', 24), ...shout('Летимо!', 196, 70, t, 1.05, GOLD, 25)]
    },
  },
  floss: {
    seconds: 2.95,
    hero: sticky,
    friend: pair(patient),
    back: (t, w) => {
      const gone = ramp(t, 1.15, 1.95)
      return [
        { x: 186, y: G + 2, s: (1 - gone * 0.55) * (1 + Math.sin(w * 1.3) * 0.02), art: [fill(`${fluff(-34, -8, 14)}${fluff(0, -12, 18)}${fluff(34, -8, 14)}`, FLOSS), fill(`${oval(-20, -18, 4)}${oval(14, -24, 3)}`, '#ffe0ec')] },
        { x: 268, y: G + 3, art: [both(box(-22, -22, 44, 22, 5), '#fff', C.edge, 2), line('M-22 -18H22', '#ffb6d3', 3)] },
        ...(t > 1.95 ? [{ x: 266, y: G - 26, r: -70, art: CONE(1) }] : []),
        { x: t > 2.15 ? 280 : 340, y: t > 2.15 ? G - 22 - Math.abs(Math.sin(t * 10)) * 5 * (t < 2.5 ? 1 : 0) : 90, art: t > 1.95 ? SPARROW({ mood: 'happy', wing: t < 2.2 ? Math.sin(t * 30) : 0 }) : [] },
      ]
    },
    front: (t) => {
      const p = poseAt(sticky, t)
      return [
        ...(t > 1.1 && t < 1.95 ? [{ x: p.x + 30, y: G - 22, r: -20, art: CONE(ramp(t, 1.15, 1.9)) }] : []),
        ...shout('Ой, прилип!', 150, 104, t, 0.75, PINK, 24), ...shout('Не смикай', 112, 90, t, 1.1, SKY, 22), ...shout('Цвірінь!', 286, 112, t, 2.2, GOLD, 22),
      ]
    },
    wear: (t) => {
      const p = poseAt(sticky, t)
      const k = ramp(t, 0.55, 0.9) * (1 - ramp(t, 1.2, 1.95))
      return k ? [{ x: p.x - 2, y: G - 20, s: k, art: [fill(fluff(0, 0, 24), FLOSS), fill(`${oval(-12, -8, 4)}${oval(8, 6, 3)}`, '#ffe0ec')] }, { x: p.x + 12, y: G - 24, art: [fill(`${oval(0, 0, 2.4, 3.2)}${oval(7, 0, 2.4, 3.2)}`, INK)] }] : []
    },
  },
  flour: {
    seconds: 2.95,
    hero: floury,
    friend: pair(floury2),
    back: (t, w) => {
      const now = t === 0 ? pours(w) : t > 0.9 && t < 1.4 ? 1 : 0
      const sway = Math.sin((t === 0 ? w : w + t) * 3) * 5
      return [
        // three different trails
        ...(t > 1.3 ? [{ o: 0.8 * (1 - ramp(t, 2.5, 2.95)), art: [fill(Array.from({ length: 6 }, (_, i) => oval(236 + i * 14, G + 6 + (i % 2) * 4, 3.4, 2)).join(''), '#fff'), line(`M200 ${G + 12}H${Math.min(300, poseAt(floury2, t).x)}`, '#fff', 3)] }] : []),
        ...(now
          ? Array.from({ length: 14 }, (_, i) => {
              const k = ((w * 1.4 + t * 1.4) + i / 14) % 1
              return { x: 200 + sway + (i % 5 - 2) * 9, y: G - 98 + k * 98, o: 0.9, art: [fill(oval(0, 0, 2 + (i % 3)), '#fff')] }
            })
          : []),
        { x: 200 + sway, y: G - 112, r: sway, art: [both('M-34 -6H34L26 10H-26Z', '#e6c48c', '#c49a5a', 2), line('M-24 6H24', '#c49a5a', 1.4), fill(`${oval(-14, -9, 6)}${oval(0, -12, 8)}${oval(14, -9, 6)}`, '#fff')] },
      ]
    },
    front: (t) => {
      const a = poseAt(floury, t)
      const b = poseAt(floury2, t)
      const c = poseAt(perch(floury2), t)
      const k = white(t)
      return [
        ...(k ? [ghost(a.x - 2, G + a.y - 15, 19, 12, [[10, -12]], k), ghost(b.x - 4, G + b.y - 16, 17, 14, [[14, -4]], k), ghost(c.x - 2, G + c.y - 8, 10, 8, [[2, -6]], k)] : []),
        ...shout('Пауза!', 196, 128, t, 0.15, '#fff', 22), ...shout('Біжимо!', 156, 108, t, 0.6, GOLD, 24), ...shout('Бу!', 246, 96, t, 1.6, '#fff', 34), ...shout('Хі-хі!', 210, 74, t, 1.85, PINK, 24), ...puff(300, G - 16, t, 2.15, 10), ...shout('Апчхи!', 300, 114, t, 2.25, SKY, 20),
      ]
    },
  },
  waffle: {
    seconds: 2.95,
    hole: [100, 300],
    hero: waffled,
    look: [[0, WAIT], [0.6, 140], [1.6, 300], [2.95, END]],
    friend: flier(waffled2, 0.35, 2.15, pointing),
    back: (t) => {
      const drop = ramp(t, 2.42, 2.85)
      return [
        below(100, 300),
        ...Array.from({ length: 10 }, (_, i) => {
          const x = 100 + i * 20
          if (BITTEN.includes(i)) return { x, y: G, art: [line('M2 4q4 6 8 0t8 0', CAKE, 4), both('M0 0h20v3q-3 5 -5 0q-3 5 -5 0q-3 5 -5 0q-3 5 -5 0Z', CAKE, CRUST, 1.4)] }
          const last = i === 9
          return { x: x + (last ? drop * 6 : 0), y: G + (last ? drop * 60 : 0), r: last ? drop * 30 : 0, o: last ? 1 - ramp(t, 2.7, 2.95) : 1, art: [both(box(0, 0, 20, 13, 2), CAKE, CRUST, 1.6), line('M5 2v9M10 2v9M15 2v9M2 6.500h16', CRUST, 1.2, 0.7)] }
        }),
      ]
    },
    front: t => [...shout('Сюди!', 150, 70, t, 0.5, PINK, 24), ...shout('Тепер сюди!', 232, 64, t, 0.95, PINK, 23), ...shout('Хрум!', 140, 128, t, 0.6, GOLD, 20), ...shout('Хрум!', 200, 128, t, 0.92, GOLD, 20), ...shout('Хрум!', 260, 128, t, 1.24, GOLD, 20), ...shout('Хто кусав?', 236, 104, t, 1.95, '#fff', 22)],
  },
  dumplings: {
    seconds: 2.95,
    hero: wrapped,
    friend: pair(wrapped2),
    back: (t, w) => [
      { x: 196, y: G + 3, art: [both(box(-44, -20, 88, 20, 5), '#fff', C.edge, 2), line('M-44 -16H44', '#ffb3c7', 3)] },
      ...[0, 1, 2].map(i => ({ x: 168 + i * 28, y: G - 20 - (t === 0 ? Math.abs(Math.sin(w * 2 + i)) * 3 : pulse(t, 0.5 + i * 0.08, 0.75 + i * 0.08) * 8), art: SPARROW({ apron: ['#ffb3c7', '#8fd1f2', '#ffd76b'][i], mood: t > 0.4 ? 'happy' : 'calm', wing: t === 0 ? Math.max(0, Math.sin(w * 3 + i)) * 0.6 : 0 }) })),
      { x: 314, y: G - 20, art: DUMPLING(13, (t > 2.1 && t < 2.5) ? 1 : 0) },
    ],
    front: (t) => {
      const a = poseAt(wrapped, t)
      const b = poseAt(wrapped2, t)
      return [
        ...(t > 0.6 && t < 1.6 ? [{ x: a.x, y: G + a.y + 1, art: DUMPLING(24) }] : []), ...(t > 0.7 && t < 1.7 ? [{ x: b.x, y: G + b.y + 1, art: DUMPLING(22) }] : []),
        { x: 252, y: G + 4, art: [fill(`${oval(-40, -16, 14, 10)}${oval(-14, -20, 18, 12)}${oval(14, -20, 18, 12)}${oval(40, -16, 14, 10)}`, '#fffdf6'), both('M-52 -14Q-50 6 0 6Q50 6 52 -14Z', '#a9d4f5', '#fff', 2.4)] },
        ...shout('Хоп-хоп-хоп!', 196, 108, t, 0.5, '#fff', 22), ...puff(268, G - 14, t, 1.55, 9, '#fffdf6'), ...shout('Плюх!', 250, 116, t, 1.55, GOLD, 26), ...shout('Ой, це не начинка!', 230, 80, t, 1.95, PINK, 22),
      ]
    },
  },
  tray: {
    seconds: 2.95,
    hero: surfer,
    still: [0.45, 2.1],
    wind: [0.6, 2],
    friend: pair(surfer2),
    back: (t, w) => {
      const spin = pulse(t, 1.95, 2.9)
      return [
        { art: [fill(`M60 ${G}H340V${G + 12}H60Z`, '#fff'), fill(Array.from({ length: 7 }, (_, i) => `M${68 + i * 40} ${G}h20v12h-20Z`).join(''), '#ffd0dc')] },
        { x: 170, y: G - 52, art: cumulus(70, 22, '#fff', C.edge) }, { x: 168, y: G - 60, art: JUG }, { x: 246, y: G + 1, art: SALT },
        ...[0, 1, 2].map(i => ({ x: 312 + i * 18, y: G + 1, r: i === 2 ? Math.sin(t * 18) * 12 * spin : 0, art: CUP(['#8fd1f2', '#ffd76b', '#ffb3c7'][i]!) })),
        { x: tray(t), y: G - 2, art: [both('M-34 -4H34L30 2H-30Z', '#e0b04a', '#b98632', 1.8)] },
        ...(t === 0 ? [{ x: 168, y: G - 52 + ((w * 30) % 20), o: 0.7, art: [fill(oval(0, 0, 2.4, 3.2), '#a9d4f5')] }] : []),
      ]
    },
    front: t => [...shout('Пригнись!', 150, 112, t, 0.75, '#fff', 24), ...shout('Гоп!', 246, 112, t, 1.35, GOLD, 26), ...shout('Встоїть?..', 326, 112, t, 2.05, SKY, 20), ...shout('Встояла!', 300, 88, t, 2.55, PINK, 24)],
  },
  rumble: {
    seconds: 2.95,
    hero: hopping,
    friend: pair(hopping2),
    back: (t, w) => {
      const r = t === 0 ? Math.max(0, Math.sin(w * 0.9) - 0.85) * 4 : rumble(t)
      return [
        { art: [fill(Array.from({ length: 16 }, (_, i) => oval(86 + i * 13, G + 5 + (i % 3), 1.8, 1.2)).join(''), CRUST, 0.7)] },
        ...PLATES.map((x, i) => ({ x, y: G - r * (10 + i * 3), r: r * (i % 2 ? 6 : -6), art: PLATE })),
        { x: 302, y: G, art: [line('M-34 0V-48M34 0V-48', '#b98455', 5), both('M-46 -48H46L44 -32Q36 -26 30 -32Q22 -26 14 -32Q6 -26 -2 -32Q-10 -26 -18 -32Q-26 -26 -34 -32Q-40 -26 -44 -32Z', '#fff', '#ffb3c7', 2), line('M-44 -40H44', '#ffb3c7', 3)] },
        ...[0, 1].map(i => ({ x: 290 + i * 22, y: G - 48 - r * 10, art: [both('M-6 -10H6L5 -1Q0 1 -5 -1Z', '#fff', '#d7b3c0', 1.4)] })),
      ]
    },
    front: t => [...shout('Гур-р-р!', 210, 70, t, 0.35, '#c9b8e0', 30), ...shout('ГУР-Р-Р!', 220, 62, t, 1.3, '#a99bc9', 34), ...shout('Сюди!', 300, 116, t, 1.6, PINK, 22), ...shout('Щось знайоме…', 258, 108, t, 2.05, SKY, 20)],
  },
} satisfies Record<string, Obstacle>

/* ---------- The finale: a hungry little cloud ---------- */

const X = 340
const coming: Track = [[0, WAIT], [1.2, 150, 0, { s: 0.9 }], [2, 150, 0, { s: 0.9 }], [2.3, 150, 0, { s: 1 }], [4, 160], [5.2, 236], [6, 236], [6.2, 266], [6.5, 236], [6.9, 266], [7.2, 236], [11, 236]]
const giggling: Track = [[0, FOLLOW], [1.4, 96], [4, 100], [5.4, 176], [11, 176]]
/** Dark grey → grey → white → pink, a spoon after a spoon */
const shades = ['#7d7894', '#a9a5bd', '#f4f2fa', '#ffd3e0']
const tint = (t: number) => {
  const k = ramp(t, 6.25, 6.6) + ramp(t, 6.95, 7.3) + ramp(t, 7.75, 8.15)
  const i = Math.min(2, Math.floor(k))
  return { f: shades[k >= 3 ? 3 : i]!, next: shades[Math.min(3, i + 1)]!, k: k >= 3 ? 0 : k - i }
}
const COCOA: Shape[] = [...CUP('#9b6b4f'), fill(`${oval(-4, -22, 3)}${oval(2, -25, 4)}`, '#fff')]
export const cocoaFinale: Finale = {
  hero: coming,
  still: [6.9, 7.3],
  friend: flier(giggling, 7.3, 8.6, [[7.3, 200, -60], [7.8, 300, -70], [8.4, 260, -60]]),
  back: (t) => {
    const big = 1 + 1.5 * (1 - ramp(t, 3.9, 5.6))
    const dark = 1 - ramp(t, 3.9, 5.6)
    const { f, next, k } = tint(t)
    const sad = t < 6.2
    return [
      ...passing(t, 8.6, C.f, C.edge),
      { x: X + dark * 30, y: G + 2 - dark * 30 + Math.sin(t * 2.5) * 2, s: big, art: [...cumulus(110, 66, f, '#5f5a78'), ...(k ? [{ ...cumulus(110, 66, next, '#5f5a78')[2]!, o: k }, { ...cumulus(110, 66, next, '#5f5a78')[3]!, o: k }] : []), ...face(-28, t > 8.4 ? 'happy' : sad ? 'sad' : 'calm', 11, 0), ...(t > 4.6 && t < 6.6 ? [fill(`${oval(-22, -18, 7, 4)}${oval(22, -18, 7, 4)}`, '#ff6f9a', 0.6)] : [])] },
      // what they bring
      ...[[6.2, 'pancake'], [6.9, 'dumpling']].map(([at, what]) => {
        const k2 = ramp(t, at as number, (at as number) + 0.3)
        return t > (at as number) - 0.05 && t < (at as number) + 0.5 ? { x: mix(250, 300, k2), y: G - 20 - 20 * pulse(k2, 0, 1), o: 1 - ramp(t, (at as number) + 0.35, (at as number) + 0.5), art: what === 'pancake' ? PANCAKE : DUMPLING(12) } : { o: 0 }
      }),
      ...(t > 7.3 && t < 8.3 ? [{ x: poseAt([[7.3, 210, G - 76], [7.8, 306, G - 86], [8.3, 300, G - 80]], t).x + 2, y: poseAt([[7.3, 210, G - 76], [7.8, 306, G - 86], [8.3, 300, G - 80]], t).y + 18, o: 1 - ramp(t, 8.05, 8.3), art: COCOA }] : []),
      ...[0, 1, 2].map(i => ({ x: 34 + i * 30, y: G - (t > 8.5 ? Math.abs(Math.sin(t * 8 + i)) * 6 : 0), o: ramp(t, 8.3, 8.7), art: SPARROW({ apron: ['#ffb3c7', '#8fd1f2', '#ffd76b'][i], mood: 'happy', wing: t > 8.5 ? 0.5 + Math.sin(t * 20 + i) * 0.5 : 0 }) })),
    ]
  },
  front: t => [
    ...shout('ГУР-Р-Р!', 300, 54, t, 0.2, '#8e88a8', 40), ...shout('бур-р…', 168, 112, t, 2.15, '#fff', 20), ...shout('Він же голодний!', 150, 86, t, 2.8, SKY, 22),
    ...shout('Я питала, чи можна…', 318, 80, t, 4.6, '#fff', 20), ...shout('…але всі тікали', 318, 80, t, 5.4, '#fff', 20), ...shout('Ням!', 330, 108, t, 6.45, GOLD, 24), ...shout('Ням!', 330, 108, t, 7.15, GOLD, 24), ...shout('Сьорб!', 326, 108, t, 8.05, PINK, 24),
    ...shout('Мрр…', 344, 96, t, 8.9, PINK, 26), ...ding(X, G - 94, t, 8.4), ...ding(X + 30, G - 70, t, 8.6, '#ffb3c7'),
  ],
}

export const COOKERY_ROOM: Room = {
  wall: '#ffe9c6', sky: ['#8cc8f4', '#cfe7fb', '#fff1d6'], stripe: '', floor: C.f, board: C.f, pit: '#f2cf8a',
  far: (c, w): Item[] => [
    { x: 380 - c * 0.02, y: 54, art: [fill(oval(0, 0, 90), 'glow'), fill(oval(0, 0, 22), '#ffe07a')] },
    // far away something rumbles now and then
    { x: 60 - (c * 0.05) % 90, y: 70, s: 0.5, art: [...cumulus(120, 44, '#cfcade', '#b8b2cc'), ...(Math.sin(w * 0.7) > 0.93 ? [line('M-10 -24l-4 6l6 0l-4 8', '#fff', 2.4)] : [])] },
    ...banks(c, [[0.18, G - 28, 1, '#ffe2ae', '#fff'], [0.36, G - 6, 0.9, '#fff0d2', '#fff']]),
  ],
  decor: i => [...softFloor(C.f, C.shade)(i), ...(i % 2 ? [{ x: 22, y: G + 1, art: [both(box(-10, -16, 20, 16, 4), '#fff', C.edge, 1.6), fill(`${oval(-4, -20, 4)}${oval(4, -21, 3.4)}`, '#ffb3c7')] }] : [])],
}
