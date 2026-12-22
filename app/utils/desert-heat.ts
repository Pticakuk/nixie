import type { Obstacle, Room } from './run'
import type { Item, Shape, Track } from './stage'
import { ABOVE, FENNEC, GOLD, INK, ROSE, grains, heap } from './desert-kit'
import { MEERKAT } from './desert-dawn'
import { NEAR_SALT, NEAR_STONES, near } from './desert-tale/near'
import { BOARD, NUTS, snail } from './forest-night'
import { mix, pulse, ridge } from './forest-kit/draw'
import { FOLLOW, SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/** Desert, lesson 3 (docs/worlds/desert-tale.md): noon heat over the salt mirror, nothing here is what it seems */
const G = STAGE.ground
const END = WAIT + SLOT
const REST = FOLLOW + SLOT
const BLUE = '#a9d8ff'

const puff = (x: number, y: number, t: number, from: number, r: number): Item[] => {
  const k = (t - from) / 0.8
  return k <= 0 || k >= 1 ? [] : [{ x, y: y - k * 34, s: 0.5 + k * 0.9, o: (1 - k) * 0.95, art: [fill(`${oval(-r * 0.6, 3, r * 0.7, r * 0.6)}${oval(r * 0.6, 4, r * 0.7, r * 0.55)}${oval(0, -r * 0.2, r * 0.8, r * 0.75)}`, '#fff')] }]
}

/* ---------- 2. Hot sand ---------- */

const taxi: Track = [[0, FOLLOW], [0.9, 62], [1.1, 72], [1.45, 150], [2.15, 252], [2.5, 292], [2.95, REST]]
const burnt: Track = [[0, WAIT], [0.28, 94], [0.92, 106, 0, { hop: 15, hops: 4 }], [1.12, 76, ABOVE, { hop: 14, face: 1 }], [1.45, 150, ABOVE], [2.15, 252, ABOVE], [2.5, 326, 0, { hop: 10 }], [2.95, END]]

/* ---------- 3. The doubles ---------- */

/** The ant and the snail as Shapes, for the mirror: feet at 0,0, as big as the real ones */
export const ANT = (phase: number): Shape[] => {
  const leg = (x: number, shift: number) => `M${x * 0.45} -13Q${x * 0.8} -10 ${(x + Math.sin(phase + shift) * 6).toFixed(1)} -1`
  return [
    line([-10, 2, 11].map((x, i) => leg(x, i * 2.1)).join(''), '#a84a28', 3.2), fill(oval(-17, -17, 13, 10), '#ee8452'), fill(oval(1, -16, 7, 7), '#ee8452'),
    line('M13 -38Q11 -48 17 -52M22 -39Q24 -48 31 -50', '#a84a28', 2), fill(`${oval(17, -52, 2.5)}${oval(31, -50, 2.5)}`, '#ff8fb1'), fill(oval(18, -28, 12.5), '#f3986a'),
    fill(`${oval(16.5, -30, 4.5, 5.2)}${oval(25, -30, 3.6, 4.8)}`, '#fff'), fill(`${oval(18, -30, 2.5)}${oval(26, -30, 2.3)}`, INK), line('M18 -22q3 3 6 0', INK, 1.5), fill(box(-11, -30, 12, 14, 4), '#5dbbea'),
    line([-12, 4, 13].map((x, i) => leg(x, i * 2.1 + 1)).join(''), '#c9592f', 3.2),
  ]
}
/** The whole snail on its board */
export function SNAIL(x: number): Shape[] {
  return [
    ...BOARD, ...NUTS(x / 4), line('M14 -19L13.5 -30M20 -19L21.5 -30', '#f0bd4a', 2.5), fill('M-21 -8.5Q-10 -15 4 -13.5Q7 -25 16.5 -25Q25 -24.5 24 -16Q23 -8.5 13 -8.5Z', '#ffd77d'), fill(oval(-4, -22, 13.5), '#5dbbea'),
    line('M-4 -22q2.5 -3 4.5 0.5q1 5.5 -4.5 6q-7.5 -0.5 -7.5 -7.5q1 -8.5 9 -8.5q9.5 1 9.5 10.5', '#fff', 2.3), fill(`${oval(13.5, -32, 4)}${oval(22, -32, 4)}`, '#fff'), fill(`${oval(14.5, -32, 2.1)}${oval(23, -32, 2.1)}`, INK), line('M18 -17.5q2 2.5 4 0', INK, 1.4),
  ]
}
/** Upside down, under the feet */
const mirrored = (x: number, art: Shape[], o = 0.6, left = false): Item => ({ x, y: G + 3, r: 180, s: 0.84, flip: !left, o, art })
const stopper: Track = [[0, WAIT], [0.85, 186], [1.75, 186], [2.9, END]]
const copy: Track = [[0, WAIT], [0.15, WAIT], [1.2, 262], [1.4, 262], [1.8, 192, 0, { face: -1 }], [2, 192, 0, { face: 1 }], [2.6, 278], [2.9, 278]]
const rider: Track = [[0, FOLLOW], [0.9, 128], [1.75, 128], [2.9, REST]]
const slow: Track = [[0, FOLLOW], [0.2, FOLLOW], [1.6, 110], [2.1, 128], [2.8, 222], [2.9, 222]]

/* ---------- 4. The parasol ---------- */

/** `out` 0 — a dome, 1 — the wind has turned it inside out. The hand holds it at 0,0 */
const PARASOL = (out: number): Shape[] => {
  const rim = mix(-44, -76, out)
  const top = mix(-74, -46, out)
  const at = (x: number) => `${x} ${rim}`
  return [
    line(`M0 0V${top - (out > 0.5 ? 0 : 8)}`, '#a4694a', 4), both(`M${at(-52)}Q-44 ${mix(-76, -44, out)} 0 ${top}Q44 ${mix(-76, -44, out)} ${at(52)}Q39 ${rim - 6} 26 ${rim}Q13 ${rim - 6} 0 ${rim}Q-13 ${rim - 6} -26 ${rim}Q-39 ${rim - 6} ${at(-52)}Z`, '#ff8f7a', '#c9543f', 2.4),
    fill(`M${at(-26)}Q-20 ${mix(-66, -52, out)} 0 ${top}Q-6 ${mix(-60, -58, out)} 0 ${rim}Q-13 ${rim - 6} -26 ${rim}ZM${at(26)}Q34 ${mix(-66, -52, out)} 0 ${top}Q26 ${mix(-72, -48, out)} ${at(52)}Q39 ${rim - 6} 26 ${rim}Z`, '#fff3d6'),
  ]
}
/** On Тихон's shell; then the wind turns them round, and they go on backwards */
const gale = (dx: number, dy: number): Track => t => poseAt([[0.5, 62 + dx, dy], [1.35, 176 + dx, dy], [1.5, 196 + dx, dy, { face: -1 }], [2.3, 296 + dx, dy, { face: -1 }]], t)

/* ---------- 5. The cloud runs away with her shade ---------- */

const shade: Track = [[0, WAIT - 14, -92], [0.45, 142, -112], [0.95, 212, -124], [1.15, 214, -122], [1.7, 296, -126], [2.1, 296, -100], [2.95, END - 14, -92]]

const BUG: Shape[] = [line('M-6 -2v3M0 -2v3M6 -2v3', INK, 1.8), fill(oval(0, -5, 10, 7), '#56b6a8'), line('M1 -12Q4 -6 2 1', '#3d8f84', 1.6), fill(oval(10, -5, 4.5), '#3d6f6a'), fill(oval(11, -6, 1.6), '#fff')]

/* ---------- 6. The fan with ears ---------- */

const FAN = 96
const blown: Track = [[0, FOLLOW], [0.6, 150], [1.3, 152], [2.45, 294], [2.9, REST]]
const passenger: Track = [[0, WAIT], [0.6, 198, 0], [0.62, 198, 0, { face: -1 }], [1.05, 198, 0, { face: -1 }], [1.3, 156, ABOVE, { hop: 18, face: 1 }], [2.45, 298, ABOVE], [2.65, 330, 0, { hop: 8 }], [2.9, END]]

/* ---------- 7. The ostrich ---------- */

const OX = 322
/** Where the neck goes into the sand */
const HOLE = 250
/** `up` 0 — the head is in the sand, 1 — it looks to the right; `kick` — the near leg digs */
export const OSTRICH = (up: number, kick: number, mood: 'shy' | 'happy'): Shape[] => {
  // first up, then over the back
  const head = { x: mix(HOLE - OX, 40, up ** 2.5), y: mix(-5, -142, up ** 0.6) }
  const bend = { x: mix(-64, 46, up ** 2.5), y: mix(-96, -84, up) }
  const root = mix(-34, 24, up ** 2.5)
  const scarf = { x: (root + 2 * bend.x + head.x) / 4, y: (-84 + 2 * bend.y + head.y) / 4 }
  return [
    line(`M8 -58L14 -30L8 -2M8 -2h12`, '#d99a55', 7),
    fill(oval(-4, -78, 40, 27), '#4a4468'), fill(`${oval(44, -90, 15, 11)}${oval(48, -76, 14, 10)}${oval(40, -66, 13, 9)}`, '#fff'), fill(`${oval(-10, -80, 24, 15)}`, '#5d5680'), line('M-24 -76q8 10 18 0M-4 -74q8 10 18 0', '#7a72a0', 3),
    line(`M-14 -58L${-18 + kick * 12} -30L${-16 + kick * 22} ${-2 - Math.abs(kick) * 8}h12`, '#ecb268', 7.5),
    line(`M${root} -84Q${bend.x} ${bend.y} ${head.x} ${head.y}`, '#e9c7a2', 12), fill(`${oval(root - 7, -86, 11, 9)}`, '#fff'), fill(`${oval(root + 5, -90, 11, 9)}`, '#fff'),
    both(`M${scarf.x - 2} ${scarf.y + 4}l20 5l-4 15l-9 -4l-6 5Z`, '#5dbbea', '#3793c2', 1.8), both(box(scarf.x - 11, scarf.y - 6, 22, 12, 5), '#5dbbea', '#3793c2', 1.8), line(`M${scarf.x - 4} ${scarf.y - 4}v8M${scarf.x + 4} ${scarf.y - 4}v8`, '#fff', 2.4),
    ...(up > 0.02
      ? [
          fill(oval(head.x, head.y, 17, 14), '#f1d4b4'), both(`M${head.x + 12} ${head.y - 4}L${head.x + 34} ${head.y + 3}L${head.x + 12} ${head.y + 9}Z`, '#ffb43d', '#d98a2b', 1.8), line(`M${head.x - 8} ${head.y - 12}l-5 -9M${head.x - 1} ${head.y - 14}v-10M${head.x + 5} ${head.y - 13}l4 -8`, '#4a4468', 3),
          ...(mood === 'happy' ? [line(`M${head.x - 5} ${head.y - 2}q5 -7 10 0`, INK, 2.8)] : [fill(oval(head.x + 1, head.y - 3, 6, 7), '#fff'), fill(oval(head.x + 3, head.y - 2, 3.2), INK)]), line(`M${head.x - 4} ${head.y - 10}l-5 -3M${head.x} ${head.y - 11}l-2 -5`, INK, 2), fill(oval(head.x - 3, head.y + 7, 4, 3), ROSE, 0.8),
        ]
      : []),
  ]
}
/** The ostrich walks with four big steps, and the friends in his shadow keep in step */
const STRIDE = 0.48
const strides = (t: number) => Math.min(4, Math.floor(t / STRIDE) + ramp((t % STRIDE) / STRIDE, 0.1, 0.9))
const tall = (t: number) => 172 + Math.min(4, t < 0.2 ? 0 : strides(t - 0.2)) * 34

/* ---------- 8. Who sneezes behind the dune? ---------- */

const bank = (x: number) => -46 * Math.max(0, Math.cos(((x - 200) / 200) * Math.PI)) ** 0.8
const ACHOO = [0.5, 1.15, 1.8]
const tossed: Track = [[0, WAIT], [0.45, 96], [0.95, 160, bank(160), { hop: 64, r: 360 }], [1.12, 164, bank(164), { r: 360 }], [1.62, 236, bank(236), { hop: 60, r: 720 }], [1.8, 240, bank(240), { r: 720 }], [2.35, 330, 0, { hop: 74, r: 1080 }], [2.36, 330], [2.9, END]]
const tossed2: Track = [[0, FOLLOW], [0.5, 52], [1.05, 112, bank(112), { hop: 40 }], [1.2, 116, bank(116)], [1.75, 190, bank(190), { hop: 40 }], [1.9, 194, bank(194)], [2.45, 276, 0, { hop: 50 }], [2.9, REST]]

export const HEAT = {
  // the blue lake is always a little farther
  lake: {
    seconds: 2.9,
    hero: [[0, WAIT], [0.3, 92], [0.75, 158, -4, { hop: 44, r: 24 }], [0.8, 158, 4, { r: -24 }], [1.55, 158, 4, { r: -24 }], [1.75, 166, 0, { r: 0 }], [2.9, END]],
    still: [0.75, 1.6],
    friend: snail([[0, FOLLOW], [0.95, 104], [1.6, 104], [2.9, REST]]),
    back: (t, w) => {
      const step = ramp(t, 0.55, 0.85)
      const x = 178 + step * 118
      const o = 1 - ramp(t, 2, 2.6)
      const shiver = Math.sin(w * 9) * 1.4
      return [{ x: x + shiver, y: G + 13, o: o * (0.9 + Math.sin(w * 5) * 0.08), art: [fill(oval(0, 0, 72, 15), '#5fc3e8'), fill(oval(0, -3, 62, 9), '#9be0f5'), line('M-40 -3h26M-4 2h34M18 -6h20', '#fff', 2.6), line('M52 -8V-26M58 -7V-30M64 -6V-22', '#4fa35a', 3), fill(`${oval(52, -28, 3, 6)}${oval(58, -33, 3, 6)}`, '#8a5f3a')] }]
    },
    front: t => [...grains(158, G, t, 0.72, 10), ...shout('Плюх!', 158, 104, t, 0.75, BLUE, 32), ...shout('Сухо…', 184, 112, t, 1.3, '#fff', 22), ...shout('Хі-хі!', 118, 128, t, 1.75, GOLD, 22)],
  },
  hot: {
    seconds: 2.95,
    hero: burnt,
    still: [1.1, 2.48],
    friend: snail(taxi),
    // the cloud has fallen asleep behind them; now she catches up, and her shade with her
    float: { track: [[0, WAIT - 14, -92], [0.9, WAIT - 8, -98], [1.7, 164, -104], [2.4, 296, -96], [2.95, END - 14, -92]], k: t => ramp(t, 0, 0.3) * (1 - ramp(t, 2.5, 2.9)) },
    back: (t, w) => {
      const x = poseAt([[0.9, 30], [1.7, 164], [2.4, 296], [2.95, END - 14]], t).x
      return [
        { art: [fill(`M84 ${G + 3}Q180 ${G - 5} 286 ${G + 3}Q300 ${G + 20} 180 ${G + 22}Q74 ${G + 20} 84 ${G + 3}Z`, '#ffb37a', 0.75), fill(oval(182, G + 11, 74, 6), '#ff8f5c', 0.55)] },
        ...[104, 136, 178, 212, 248].map((v, i) => ({ x: v + Math.sin(w * 2 + i) * 2, y: G - 34 - i % 2 * 18, o: 0.6, art: [line('M0 0q-6 -7 0 -14t0 -14', '#ff9d6b', 3)] })),
        { x, y: G + 9, o: ramp(t, 0.9, 1.4), art: [fill(oval(0, 0, 50, 10), '#8f9fd0', 0.6)] },
      ]
    },
    front: t => [...shout('Ай-ай!', 106, 112, t, 0.35, '#ffd0b0', 28), ...shout('Сідай!', 72, 98, t, 0.95, BLUE, 24), ...shout('О, затінок!', 206, 60, t, 1.75, '#fff', 24)],
  },
  doubles: {
    seconds: 2.9,
    hero: stopper,
    friend: snail(rider),
    back: (t, w) => {
      const a = poseAt(copy, t)
      const b = poseAt(slow, t)
      const wave = t === 0 ? Math.sin(w * 7) * 0.8 : 0
      return [
        { art: [fill(`M-44 ${G + 2}H300Q312 ${G + 34} 290 ${G + 66}Q120 ${G + 78} -40 ${G + 64}Q-56 ${G + 30} -44 ${G + 2}Z`, '#bfe4f2'), line(`M-44 ${G + 2}H300`, '#fff', 4), line(`M10 ${G + 56}h44M206 ${G + 60}h36M120 ${G + 66}h24`, '#fff', 3, 0.8)] },
        mirrored(b.x, SNAIL(b.x), 0.62, b.face < 0), mirrored(a.x, ANT(a.moving ? t * 17 : wave * 2), 0.62, a.face < 0),
        ...(t > 2.55 || (t > 1.85 && t < 2.1) ? [{ x: a.x + 18, y: G + 21, r: Math.sin(t * 22) * 22, o: 0.7, art: [line('M0 0L10 8', '#c9592f', 3.2)] }] : []),
      ]
    },
    front: t => [...shout('Стоп!', 198, 108, t, 0.85, '#fff', 28), ...shout('Ой!', 284, G + 40, t, 1.25, BLUE, 24), ...shout('Хі-хі', 206, 108, t, 1.75, GOLD, 24)],
  },
  parasol: {
    seconds: 2.9,
    hero: (t) => {
      if (t < 0.5) return poseAt([[0, WAIT], [0.15, WAIT], [0.5, 62, ABOVE, { hop: 26 }]], t)
      if (t < 2.3) return { ...poseAt(gale(0, ABOVE), t), moving: false }
      return poseAt([[2.3, 296, ABOVE, { face: -1 }], [2.6, 336, 0, { hop: 16, face: 1 }], [2.9, END]], t)
    },
    still: [0.15, 2.6],
    wind: [0.8, 2.3],
    friend: snail((t) => {
      if (t < 0.5) return poseAt([[0, FOLLOW], [0.45, 62]], t)
      if (t < 2.3) return poseAt(gale(0, 0), t)
      return poseAt([[2.3, 296, 0, { face: -1 }], [2.6, 298, 0, { face: 1 }], [2.9, REST]], t)
    }),
    back: (t, w) => [0, 1, 2, 3].map((i) => {
      const k = (w * 0.7 + t * 0.8 + i / 4) % 1
      return { x: 60 + k * 250, y: G - 96 + i * 26, o: Math.sin(k * Math.PI) * (0.35 + pulse(t, 0.6, 2.4) * 0.5), art: [line('M0 0q12 -7 24 0t24 0', '#8fc4ea', 3.2)] }
    }),
    front: (t, w) => {
      // it waits for them stuck in the salt, and stays behind them the same way
      const p = t < 0.5 ? { x: 84, y: 0 } : t < 2.3 ? poseAt(gale(8, ABOVE - 20), t) : { x: mix(304, 316, ramp(t, 2.3, 2.6)), y: mix(ABOVE - 20, 0, ramp(t, 2.3, 2.6)) }
      const up = ramp(t, 0.35, 0.55)
      return [
        { x: t < 0.55 ? mix(84, 70, up) : p.x, y: G + (t < 0.55 ? mix(0, ABOVE - 20, up) : p.y), r: Math.sin(w * 1.6) * 3 + 10 * pulse(t, 0.5, 1.4) - 14 * pulse(t, 1.35, 2.4), o: 1 - ramp(t, 2.6, 2.9), art: PARASOL(ramp(t, 1.35, 1.5)) },
        ...shout('Вітер!', 132, 40, t, 0.65, BLUE, 26), ...shout('Ой!', 210, 40, t, 1.4, '#fff', 30), ...shout('Їдемо задом!', 262, 58, t, 1.75, GOLD, 24),
      ]
    },
  },
  shade: {
    seconds: 2.95,
    hero: [[0, WAIT], [0.35, 118], [0.45, 118], [0.95, 194], [1.15, 200], [1.68, 280], [2.05, 296], [2.4, 298], [2.95, END]],
    friend: snail([[0, FOLLOW], [0.45, 70], [0.98, 146], [1.15, 150], [1.7, 226], [2.05, 246], [2.4, 250], [2.95, REST]]),
    float: { track: shade, k: t => ramp(t, 0, 0.35) * (1 - ramp(t, 2.4, 2.9)) },
    back: (t, w) => {
      const { x } = poseAt(shade, t)
      return [{ art: [fill(oval(x + 4, G + 8, 58, 11), '#8f9fd0', 0.55 * ramp(t, 0, 0.2) + (t === 0 ? 0.55 : 0))] }, { x: x + Math.sin(w * 1.4) * 3, y: G + 16, art: BUG }]
    },
    front: t => [...shout('Ой, тікає!', 150, 134, t, 0.55, '#fff', 22), ...shout('Стій!', 236, 134, t, 1.2, '#fff', 24), ...shout('Прохолодно!', 270, 124, t, 2.1, BLUE, 24)],
  },
  fan: {
    seconds: 2.9,
    hero: passenger,
    still: [0.62, 2.62],
    wind: [1.3, 2.6],
    friend: snail(blown),
    back: (t, w) => {
      const hard = ramp(t, 0.95, 1.35) * (1 - ramp(t, 2.5, 2.85))
      return [{ x: FAN, y: G - hard * 16 - Math.abs(Math.sin(t * 16)) * hard * 5, r: Math.sin(t * 18) * 3 * hard, art: FENNEC(Math.sin((t > 0 ? t * 34 : 0) + w * 4) * (1 + hard), true) }]
    },
    front: (t, w) => {
      const hard = ramp(t, 0.95, 1.35) * (1 - ramp(t, 2.4, 2.75))
      return [
        ...[0, 1, 2, 3].map((i) => {
          const k = (w * 0.9 + t * (1 + hard * 1.3) + i / 4) % 1
          return { x: FAN + 30 + k * (60 + hard * 150), y: G - 66 + i * 15, o: Math.sin(k * Math.PI) * (0.65 + hard * 0.35), art: [line('M0 0q10 -6 20 0t20 0', '#8fc4ea', 3.2)] }
        }),
        ...shout('Фух-фух!', FAN, 112, t, 0.25, '#ffe1c9', 24), ...shout('Як добре!', 184, 116, t, 0.7, BLUE, 24), ...shout('Поїхали!', 210, 74, t, 1.45, GOLD, 28),
      ]
    },
  },
  // his shadow is as long as he is tall, and there is room in it for two
  shadow: {
    seconds: 2.95,
    hero: t => poseAt([[0, WAIT], [0.2, 84], [2.12, 220], [2.95, END]], t < 0.2 || t > 2.12 ? t : 0.2 + (strides(t - 0.2) / 4) * 1.92),
    friend: snail(t => poseAt([[0, FOLLOW], [0.2, 34], [2.12, 170], [2.95, REST]], t < 0.2 || t > 2.12 ? t : 0.2 + (strides(t - 0.2) / 4) * 1.92)),
    back: (t, w) => {
      const x = tall(t)
      const walks = t > 0.2 && t < 2.12
      return [
        { art: [fill(`M${x + 6} ${G + 6}Q${x - 60} ${G - 2} ${x - 116} ${G + 5}Q${x - 176} ${G + 3} ${x - 178} ${G + 11}Q${x - 170} ${G + 19} ${x - 112} ${G + 15}Q${x - 50} ${G + 20} ${x + 6} ${G + 10}Z`, '#8f9fd0', 0.55)] },
        { x: x + 10, y: G + 2 - (walks ? Math.abs(Math.sin((t - 0.2) / STRIDE * Math.PI)) * 5 : 0), art: OSTRICH(1, walks ? Math.sin((t - 0.2) / STRIDE * Math.PI) : Math.sin(w) * 0.1, t > 2.1 ? 'happy' : 'shy') },
      ]
    },
    front: t => [0, 1, 2, 3].flatMap(i => shout(i === 3 ? 'Топ!' : 'Топ…', tall(0.2 + (i + 1) * STRIDE) - 66, i % 2 ? 96 : 128, t, 0.3 + i * STRIDE, i === 3 ? GOLD : '#fff', 24)),
  },
  // somebody with a very full tummy sits there
  sneeze: {
    seconds: 2.9,
    hero: tossed,
    still: [0.45, 2.36],
    friend: snail(tossed2),
    back: (t, w) => {
      const point = ramp(t, 1.9, 2.1)
      const shake = ACHOO.reduce((sum, at) => sum + pulse(t, at, at + 0.2), 0)
      return [
        { y: -shake * 4, art: heap(bank, 96, 304, '#fbf4f0', '#cfc3d6') },
        ...[{ x: 286, s: 0.8 }, { x: 316, s: 1 }].map(({ x, s }, i): Item => ({ x, y: G + 4 - shake * 7, s, art: [...MEERKAT(point > 0.5 ? 1 : Math.sin(w * 0.9 + i) - (t > 0.4 && t < 1.9 ? 0.6 : 0)), ...(point ? [line(`M7 -27L${7 + point * 20} ${-27 - point * 6}`, '#b98650', 3.5)] : [])] })),
      ]
    },
    front: t => [
      ...ACHOO.flatMap((at, i) => puff([124, 200, 268][i]!, G - 40, t, at, 20)),
      ...shout('Апчхи!', 122, 74, t, 0.5, '#fff', 26), ...shout('Апчхи!', 204, 52, t, 1.15, '#fff', 30), ...shout('АПЧХИ!', 270, 74, t, 1.8, '#fff', 34), ...shout('Туди!', 316, 118, t, 2.1, GOLD, 22),
    ],
  },
} satisfies Record<string, Obstacle>

const CRACKS: Shape[] = [line('M-34 0L-18 -7L2 -5L14 2L34 -1M-18 -7L-24 -13M2 -5L8 -13M14 2L10 10L-10 12L-20 5L-18 -7', '#cfc3d6', 2.2, 0.8)]
const CRYSTAL: Shape[] = [both('M-12 1L-9 -10L-2 1ZM-3 1L4 -17L11 1ZM8 1L14 -8L18 1Z', '#fff', '#c3d3ea', 1.8)]
const FAR_ROCK: Shape[] = [fill('M-64 2L-50 -14L-30 -24H6L20 -14H40L60 2Z', '#d9c3dd'), fill('M-56 4L-44 14L-26 20H6L18 13H36L52 4Z', '#d9c3dd', 0.45)]
export const HEAT_ROOM: Room = {
  wall: '#cfeaf2', sky: ['#6fc0ea', '#c4e8f3', '#fff8e4'], stripe: '', floor: '#f4ecee', board: '#ffffff', pit: '#bfe4f2',
  far: (c, w) => [
    { x: 250 - c * 0.02, y: 24, art: [fill(oval(0, 0, 96), 'glow'), fill(oval(0, 0, 27), '#fff6c4')] },
    ridge(c * 0.12, G - 46, '#dfcfe6', 300, 46),
    { art: [fill(`M-1000 ${G - 40}H1500V${G}H-1000Z`, '#cfeaf4'), line([0, 1, 2, 3, 4, 5, 6, 7].map(i => `M${-120 + ((i * 137 - c * 0.2) % 800 + 800) % 800} ${(G - 33 + (i % 4) * 8 + Math.sin(w * 2 + i)).toFixed(1)}h${50 + (i % 3) * 24}`).join(''), '#fff', 2.6, 0.8)] },
    ...[0, 1, 2].map(i => ({ x: ((i * 370 - c * 0.3) % 1100 + 1100) % 1100 - 260 + Math.sin(w * 4 + i) * 1.2, y: G - 34, art: FAR_ROCK })),
  ],
  near: near([[], [394, NEAR_SALT], [], [], [392, NEAR_STONES]]),
  decor: i => [{ x: 30, y: G + 30, art: CRACKS }, { x: 130 + (i % 3) * 40, y: G + 52, art: CRACKS }, { x: 266 - (i % 2) * 50, y: G + 28, art: i % 2 ? CRYSTAL : CRACKS }, { x: 70 + (i % 2) * 180, y: G + 82, s: 1.3, art: i % 2 ? CRACKS : CRYSTAL }],
}
