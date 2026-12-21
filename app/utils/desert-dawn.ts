import type { Finale, Obstacle, Room } from './run'
import type { Shape, Track } from './stage'
import { ABOVE, BELL, GOLD, GRASS, INK, RIPPLES, ROSE, SAND, STONES, camel, ding, dunes, grains, heap, mirage, on, rolling } from './desert-kit'
import { snail } from './forest-night'
import { drop, mix, pine, pulse } from './forest-kit/draw'
import { FOLLOW, SLOT, WAIT, shout } from './run'
import { STAGE, both, box, fill, line, oval, poseAt, ramp } from './stage'

/** Desert, lesson 1 (docs/worlds/desert.md): dawn at the edge of the sand. The finale: a hill that is a sleepy little camel */
const G = STAGE.ground
const END = WAIT + SLOT
const REST = FOLLOW + SLOT

/* ---------- 1. The dune and the leaf ---------- */

export const hill = (x: number) => (x < 158 ? -86 * ramp(x, 62, 158) : -86 * (1 - ramp(x, 158, 306)))
export const slideX = (t: number) => mix(158, 306, Math.min(1, Math.max(0, (t - 1.35) / 0.95)) ** 1.5)
export const leaf = (f: string, edge: string): Shape[] => [both('M-46 -3Q-30 -13 4 -10Q34 -9 50 -16Q44 4 10 4Q-28 6 -46 -3Z', f, edge, 2.5), line('M-40 -3Q0 -2 44 -13', edge, 2, 0.7)]
const LEAF = leaf('#7ccb6b', '#459a60')

/* ---------- 2. Tumbleweeds ---------- */

const WEED: Shape[] = [fill(oval(0, 0, 18), '#dfbd82'), line(`${oval(0, 0, 18)}M-16 -6Q0 -19 14 8M-12 12Q-2 -15 17 -4M-5 17Q-17 2 4 -17M9 15Q15 0 -8 -15M-18 2Q0 10 16 -8`, '#a4763f', 2.4), line('M-17 -8l-6 -3M12 -14l4 -6M16 9l6 2M-8 16l-3 6', '#a4763f', 2.2)]
const acrobat: Track = [[0, WAIT], [0.45, 84], [0.85, 130, 0, { hop: 50 }], [1.3, 186, 0, { hop: 50 }], [1.65, 216, -37, { hop: 22 }], [2.3, 258, -37], [2.6, 326, 0, { hop: 20 }], [2.9, END]]
const clew: Track = [[0, FOLLOW], [0.4, 18], [0.8, 50], [1.2, 92, 0, { hop: 46 }], [1.32, 96], [1.75, 132, 0, { hop: 46 }], [2.45, 262], [2.6, 284]]

/* ---------- 3. Jerboas ---------- */

export const JERBOA: Shape[] = [
  line('M-12 -12Q-34 -8 -40 -30', '#c48e5a', 3), line('M-40 -30l-5 -8M-40 -30l3 -9M-40 -30l-9 -3', INK, 2.6),
  line('M-4 -8L-12 2H-2M6 -8L2 2H12', '#c48e5a', 4),
  both(`${oval(-5, -42, 5, 13)}`, '#e6b57c', '#c48e5a', 2), both(`${oval(9, -42, 5, 13)}`, '#e6b57c', '#c48e5a', 2), fill(`${oval(-5, -41, 2.4, 9)}${oval(9, -41, 2.4, 9)}`, '#ffc3d2'),
  both(oval(0, -17, 17, 15), '#e6b57c', '#c48e5a', 2), fill(oval(3, -11, 10, 8), '#fff3e4'),
  fill(`${oval(0, -21, 3, 4.2)}${oval(11, -21, 3, 4.2)}`, INK), fill(oval(7, -15, 2.4, 1.8), ROSE), line('M5 -11q3 3 6 0', INK, 1.8),
]
const jump = [{ x: 122, at: 0.95, h: 92 }, { x: 192, at: 1.36, h: 104 }, { x: 262, at: 1.78, h: 118 }]

/* ---------- 4. Turtles ---------- */

export const TURTLE = (look: number): Shape[] => [
  fill(oval(27, 2, 10, 9), '#b9e08f'), fill(`${oval(27 + look * 3, -1, 2.2, 2.9)}`, INK), line('M28 6q4 2 6 -1', INK, 1.8),
  both('M-25 10Q-25 -14 0 -14Q25 -14 25 10Z', '#63bd78', '#459a60', 2.5), line('M-10 8L-6 -10M10 8L6 -10M-21 0H21', '#459a60', 2),
]

/* ---------- 5. The wave of sand ---------- */

export const waveX = (t: number) => mix(176, 280, ramp(t, 1.15, 2.15))
/** `k` — how high it stands, 0–1 */
export const wave = (k: number, f = SAND.light, edge = SAND.edge): Shape[] => {
  const y = (v: number) => (v * k * 0.82).toFixed(1)
  return [
    both(`M-120 4Q-50 ${y(-6)} -18 ${y(-52)}Q4 ${y(-84)} 40 ${y(-82)}Q70 ${y(-78)} 70 ${y(-50)}Q58 ${y(-66)} 42 ${y(-58)}Q20 ${y(-40)} 62 4Z`, f, edge, 2.5),
    line(`M-70 ${y(-4)}Q-20 ${y(-18)} 4 ${y(-56)}M-40 ${y(-2)}Q4 ${y(-12)} 16 ${y(-46)}`, edge, 2.4, 0.7),
  ]
}
export const crest = (t: number): { x: number, y: number, r: number } => {
  if (t < 1.15) return poseAt([[0.65, 40], [1.15, 184, -65, { r: -14 }]], t)
  return { x: waveX(t) + 8, y: -65 * (1 - ramp(t, 2.05, 2.5)), r: -14 + 14 * ramp(t, 1.9, 2.4) + Math.sin(t * 9) * 3 * pulse(t, 1.15, 2.1) }
}

/* ---------- 6. The scarab and its ball ---------- */

const knoll = (x: number) => Math.min(0, 0.5 - 46 * Math.exp(-(((x - 214) / 44) ** 2)))
export const SCARAB: Shape[] = [
  line('M-12 -5L-18 4M0 -4L-2 4M11 -5L17 3', INK, 3), both('M-22 -5Q-21 -25 -2 -25Q17 -24 18 -6Q0 0 -22 -5Z', '#4a86d8', '#2f5fa8', 2), line('M-2 -25Q3 -14 0 -3', '#2f5fa8', 2), fill(oval(-9, -18, 6, 3), '#a9cdf7'),
  both(oval(20, -12, 9, 8), '#3b5f9f', '#2f5fa8', 1.5), fill(oval(22, -14, 3.4), '#fff'), fill(oval(23, -14, 1.8), INK), line('M21 -8q3 2 5 0', '#fff', 1.6),
]
export const DUNG: Shape[] = [both(oval(0, 0, 16), '#d9a35c', '#a4713a', 2.5), line('M-10 -6q8 -6 16 0M-8 6q8 5 14 -2', '#a4713a', 2.2)]
/** The ball goes up with two little steps back */
const ballX = (t: number, w: number) => {
  if (t > 1.95) return mix(214, 264, ramp(t, 1.95, 2.45))
  return 156 + Math.max(0, Math.sin(w * 1.4)) * 10 * (1 - ramp(t, 0, 0.5)) + 58 * ramp(t, 0.75, 1.95) - 7 * (pulse(t, 1, 1.25) + pulse(t, 1.45, 1.7))
}
const crew = (t: number, gap: number, from: number, to: number) => {
  const pushed = ballX(Math.min(t, 1.95), 0) - gap
  if (t < 0.75) return { ...on(knoll, mix(from, ballX(0.75, 0) - gap, ramp(t, 0, 0.75))), moving: true }
  if (t < 1.95) return { ...on(knoll, pushed), moving: true }
  const x = mix(pushed, to, ramp(t, 1.95, 2.9))
  return t >= 2.9 ? { x: to, y: 0, r: 0 } : { ...on(knoll, x, 1 - ramp(t, 2.6, 2.85)), moving: true }
}

/* ---------- 7. One, two, three, freeze! ---------- */

/** `look` from −1 (at the heroes) to 1, `wink` closes one eye */
export const MEERKAT = (look: number, wink = false): Shape[] => [
  line('M-10 -4Q-26 -2 -28 -14', '#b98650', 4), both('M-12 0Q-14 -40 0 -42Q14 -40 12 0Q0 4 -12 0Z', '#dcae74', '#b98650', 2), fill(oval(look * 2, -16, 8, 13), '#f8e3c0'),
  fill(`${oval(-11, -52, 4)}${oval(11, -52, 4)}`, '#8a5f3a'), both(oval(0, -48, 14, 12), '#dcae74', '#b98650', 2), fill(`${oval(look * 5 - 5, -49, 5, 4.4)}${oval(look * 5 + 5, -49, 5, 4.4)}`, '#8a5f3a'),
  fill(oval(look * 5 + 5, -49, 2.6), '#fff'), ...(wink ? [line(`M${look * 5 - 8} -49h6`, '#fff', 2.2)] : [fill(oval(look * 5 - 5, -49, 2.6), '#fff')]), fill(`${oval(look * 6 + 5, -49, 1.5)}${wink ? '' : oval(look * 6 - 5, -49, 1.5)}`, INK),
  fill(oval(look * 8, -43, 3, 2.2), INK), line(`M-6 -26Q${look * 4} -20 8 -26`, '#b98650', 3.5),
]
const watching = (t: number) => Math.min(1, ramp(t, 0.55, 0.65) * (1 - ramp(t, 0.98, 1.1)) + ramp(t, 1.5, 1.6) * (1 - ramp(t, 1.92, 2.04)))
const bank = (x: number) => -34 * Math.max(0, Math.cos(((x - 200) / 190) * Math.PI)) ** 0.7

/* ---------- 8. The caravan ---------- */

// heads at x + 90: both camels whole in the picture while the child thinks (docs/worlds/desert.md, урок 1)
const caravan = [{ x: 76, rug: true }, { x: 186, rug: true }]

export const DAWN = {
  slide: {
    seconds: 2.9,
    hero: (t) => {
      if (t < 0.45) return { x: WAIT, y: 0, moving: false }
      if (t < 1.1) return on(hill, mix(WAIT, 122, ramp(t, 0.45, 1.1)), 0.7)
      if (t < 1.35) return poseAt([[1.1, 122, hill(122), { r: -38 }], [1.35, 180, -90, { hop: 34 }]], t)
      if (t < 2.3) return { x: slideX(t) + 22 * (1 - ramp(t, 2, 2.3)), y: hill(slideX(t) + 16) - 8, r: on(hill, slideX(t) + 8).r, moving: false }
      return poseAt([[2.3, 306, -8], [2.9, END]], t)
    },
    still: [1.3, 2.35],
    wind: [1.4, 2.4],
    friend: snail((t) => {
      if (t < 0.45) return poseAt([[0, FOLLOW], [0.45, 76]], t)
      if (t < 1.1) return on(hill, mix(76, 156, ramp(t, 0.45, 1.1)), 0.8)
      if (t < 2.3) return { x: slideX(t) - 20 * ramp(t, 1.1, 1.35), y: hill(slideX(t) - 12) - 6, r: on(hill, slideX(t) - 4).r }
      return poseAt([[2.3, 286, -6], [2.9, REST]], t)
    }),
    back: (t, w) => {
      const x = slideX(t)
      const at = t < 1.35 ? { ...on(hill, 158), r: Math.sin(w * 1.3) * 3 } : { ...on(hill, x, 1), y: hill(x) }
      return [
        { x: -74, y: G, s: 1.1, art: pine('#4f9b6a', '#7dbb86', '#8a5a3a') }, { x: -140, y: G, s: 1.3, art: pine('#4f9b6a', '#7dbb86', '#8a5a3a') },
        { art: heap(hill, 56, 312) }, { art: [line(`M84 ${G - 6}q22 -8 44 0M176 ${G - 10}q26 -8 52 0M112 ${G - 28}q18 -7 34 0`, SAND.edge, 2.3, 0.6)] },
        ...(t > 1.5 ? [{ o: 0.9, art: [line(`M172 ${G + hill(172) + 5}${[190, 208, 226, 244, 262, 280].filter(v => v < x).map(v => `L${v} ${(G + hill(v) + 5).toFixed(1)}`).join('')}`, SAND.edge, 5)] }] : []),
        { x: at.x, y: G + at.y, r: at.r, o: 1 - ramp(t, 2.55, 2.85), art: LEAF },
      ]
    },
    front: t => [...grains(300, G, t, 2.1, 11), ...shout('Ї-ха-а!', 236, 84, t, 1.5, GOLD, 30)],
  },
  weeds: {
    seconds: 2.9,
    hero: acrobat,
    friend: snail([[0, FOLLOW], [0.4, 18], [0.41, 18, 0, { o: 0 }], [2.6, 284, 0, { o: 0 }], [2.61, 284], [2.9, REST]]),
    back: (t, w) => {
      const sway = (i: number) => Math.sin(w * 1.7 + i * 1.4) * 5
      const x = [170 + sway(0) * (1 - ramp(t, 0, 0.2)) - 118 * Math.max(0, t - 0.1), 226 + sway(1) * (1 - ramp(t, 0, 0.3)) - 118 * Math.max(0, t - 0.5), t < 1.65 ? 216 + 62 * (1 - ramp(t, 0.5, 1.3)) + sway(2) * (1 - ramp(t, 0, 0.4)) : poseAt(acrobat, Math.min(t, 2.3)).x]
      const spin = t > 2.3 ? (t - 2.3) * 500 * (1 - ramp(t, 2.3, 2.9) * 0.5) : 0
      return x.map((v, i) => ({ x: v, y: G - 18 - Math.abs(Math.sin(v / 26)) * (i < 2 && t > 0.1 ? 7 : 0), r: (v / 18) * 57.3 + (i === 2 ? spin : 0), art: WEED }))
    },
    front: t => [...(t > 0.4 && t < 2.61 ? [rolling(clew, t)] : []), ...shout('Гоп-ля!', 236, 96, t, 1.7, GOLD, 30)],
  },
  jerboas: {
    seconds: 2.8,
    hero: [[0, WAIT], [2.8, END]],
    friend: snail([[0, FOLLOW], [2.8, REST]]),
    back: (t, w) => jump.flatMap(({ x, at, h }, i) => {
      const idle = Math.abs(Math.sin(w * 1.5 + i * 1.05)) * 34 * (1 - ramp(t, 0, 0.35))
      const k = pulse(t, at - 0.5, at + 0.85) ** 0.5
      const up = Math.max(idle, h * k)
      return [{ x, y: G + 1, art: [both(oval(0, 0, 24, 6), '#b98046', SAND.edge, 2.5)] }, { x, y: G - up, r: i === 2 ? 360 * ramp(t, at - 0.35, at + 0.65) : Math.sin(t * 8) * 6 * k, art: JERBOA }]
    }),
    front: t => jump.flatMap(({ x, at }) => grains(x, G, t, at - 0.5, 6, 8)),
  },
  turtles: {
    seconds: 2.7,
    hole: [110, 290],
    hero: [[0, WAIT], [0.55, 96], [0.9, 152, -9, { hop: 24 }], [1.2, 200, -9, { hop: 26 }], [1.5, 248, -9, { hop: 26 }], [1.85, 308, 0, { hop: 24 }], [2.7, END]],
    friend: snail([[0, FOLLOW], [0.95, 92], [1.2, 132, -10], [2, 268, -10], [2.25, 296], [2.7, REST]]),
    back: (t, w) => {
      const drift = Math.sin(w * 1.1) * 5
      return [
        { art: [fill(box(108, G, 184, 900), '#efc985'), fill(`M106 ${G - 2}H294Q288 ${G + 78} 200 ${G + 80}Q112 ${G + 78} 106 ${G - 2}Z`, '#e2b66f'), ...[0, 1, 2].map(i => line(`M${126 + i * 12 + drift} ${G + 30 + i * 14}q${30 - i * 4} -9 ${60 - i * 8} 0t${60 - i * 8} 0`, SAND.dark, 2.4, 0.6))] },
        ...[248, 200, 152].map((x, n) => {
          const i = 2 - n
          const up = ramp(t, 0.15 + i * 0.08, 0.5 + i * 0.08)
          const press = pulse(t, 0.85 + i * 0.3, 1.1 + i * 0.3) + pulse(t, 1.3 + i * 0.25, 1.65 + i * 0.25) * 0.6
          return { x, y: G + 22 - up * 17 + press * 4 + Math.sin(w * 1.2 + i * 2) * 1.6 * (1 - up), art: TURTLE(i === 2 && t > 2 ? 1 : Math.sin(w + i) * 0.5) }
        }),
        { art: [fill(`M110 ${G + 19}q22 -7 45 0t45 0t45 0t45 0L284 ${G + 36}H116Z`, '#e2b66f'), line(`M112 ${G + 19}q22 -7 44 0t44 0t44 0t44 0`, SAND.dark, 2, 0.5)] },
      ]
    },
  },
  wave: {
    seconds: 2.95,
    hero: (t) => {
      if (t < 0.65) return poseAt([[0, WAIT], [0.15, WAIT], [0.5, WAIT, ABOVE, { hop: 26 }]], t)
      if (t < 2.4) {
        const p = crest(t)
        const a = (p.r * Math.PI) / 180
        return { x: p.x - Math.sin(a) * ABOVE, y: p.y + Math.cos(a) * ABOVE, r: p.r, moving: false }
      }
      return poseAt([[2.4, waveX(2.4) + 8, crest(2.4).y + ABOVE], [2.7, 334, 0, { hop: 12 }], [2.95, END]], t)
    },
    still: [0.15, 2.45],
    wind: [1, 2.3],
    friend: snail((t) => {
      if (t < 0.65) return poseAt([[0, FOLLOW], [0.5, 40]], t)
      if (t < 2.5) return crest(t)
      return poseAt([[2.5, waveX(2.5) + 8], [2.95, REST]], t)
    }),
    back: (t, w) => [{ x: waveX(t), y: G, art: wave((1 + Math.sin(w * 1.4) * 0.03 * (1 - ramp(t, 0, 0.5))) * (1 - ramp(t, 2.05, 2.5)) + 0.001) }],
    front: t => [...(t > 1.1 && t < 2.3
      ? Array.from({ length: 7 }, (_, i) => {
          const k = (t * 2.2 + i / 7) % 1
          return { x: waveX(t) + 66 - k * 30, y: G - 46 + k * 44, o: 1 - k, art: [fill(oval(0, 0, 3.5), SAND.dark)] }
        })
      : []), ...shout('Стрибай!', 70, 108, t, 0.1, '#a9d8ff', 24), ...shout('Ш-ш-шух!', 118, 112, t, 1.35, '#fff3c9', 28), ...grains(300, G, t, 2.1, 12)],
  },
  scarab: {
    seconds: 2.9,
    hero: t => crew(t, 56, WAIT, END),
    friend: snail(t => crew(t, 104, FOLLOW, REST)),
    back: (t, w) => {
      const x = ballX(t, w)
      const beetle = t < 1.95 ? x - 34 : mix(180, 232, ramp(t, 2.2, 2.7))
      const p = on(knoll, beetle)
      const hat = pulse(t, 2.35, 2.9)
      return [
        { art: heap(knoll, 100, 328) }, { art: [line(`M150 ${G - 5}q16 -7 32 0M228 ${G - 12}q16 -7 32 0`, SAND.edge, 2.3, 0.6)] },
        { x, y: G + knoll(x) - 16, r: (x / 16) * 57.3, art: DUNG }, { x: p.x, y: G + p.y, r: p.r - hat * 10, art: SCARAB },
        ...(t === 0 && Math.sin(w * 1.4) < -0.3 ? [{ x: beetle + 20, y: G + p.y - 34, art: [drop(0, 0, 4, '#bfe6ff')] }] : []),
      ]
    },
    front: t => [...shout('Ще…', 150, 106, t, 0.95, '#fff', 24), ...shout('трохи…', 176, 92, t, 1.4, '#fff', 24), ...shout('Є!', 236, 92, t, 2, GOLD, 34)],
  },
  freeze: {
    seconds: 2.85,
    hero: [[0, WAIT], [0.6, 112, 0], [0.68, 114, 0, { r: -9 }], [1.04, 114, 0, { r: -9 }], [1.54, 212], [1.62, 214, 0, { r: 10 }], [1.98, 214, 0, { r: 10 }], [2.85, END]],
    friend: snail([[0, FOLLOW], [0.6, 56], [1.04, 56], [1.54, 150], [1.98, 150], [2.85, REST]]),
    back: (t, w) => {
      const look = 0.8 - 1.8 * watching(t)
      return [{ art: heap(bank, 104, 296, '#eec582') }, ...[158, 242, 202].map((x, i) => ({ x, y: G + 1 + bank(x) + (i === 2 ? 4 : 0), s: i === 2 ? 0.8 : 1.08, art: MEERKAT(i === 2 && t > 1.7 ? -1 : look + Math.sin(w * 0.9 + i) * 0.15, i === 2 && t > 1.98 && t < 2.6) }))]
    },
    // over the hero, never by the left edge
    front: t => [...shout('Замри!', 150, 100, t, 0.62, '#fff', 28), ...shout('Замри!', 246, 66, t, 1.56, '#fff', 28)],
  },
  caravan: {
    seconds: 2.85,
    hero: [[0, WAIT], [0.85, 144], [1.05, 160, 0, { hop: 20 }], [1.35, 164], [2.85, END]],
    friend: snail([[0, FOLLOW], [0.9, 88], [1.35, 100], [2.85, REST]]),
    back: (t, w) => [
      ...caravan.map(({ x, rug }, i) => ({ x, y: G - 2, art: camel(62, 0, { rug, eyes: t > 1.2 && i ? 'happy' : 'open', ears: [pulse(t, 0.4, 0.8), pulse(t, 0.6, 1)] }).far })),
      ...caravan.map(({ x }, i) => ({ x: x + 70, y: G - 98, r: Math.sin(w * 1.5 + i) * 5 + Math.sin(t * 16) * 16 * pulse(t, 0.4 + i * 0.7, 1.2 + i * 0.7), art: BELL })),
      { x: caravan[1]!.x + 92, y: G - 128 + Math.abs(Math.sin(w * 2)) * 2, art: [line('M0 0q5 3 9 -1', INK, 2)] },
    ],
    front: (t) => {
      const k = ramp(t, 1.1, 1.4)
      const p = poseAt([[0, 174], [1.05, 174], [1.35, 152]], t)
      return [
        ...caravan.map(({ x }) => ({ x, y: G + 3, art: camel(62, 0).near })),
        ...(t < 1.4 ? [{ x: p.x, y: G - 7 - k * 30 - pulse(t, 1.05, 1.4) * 26, s: 0.8 * (1 - k * 0.5), r: t < 1 ? 24 : 0, art: BELL }] : []),
        ...shout('А де ж малий?', 250, 54, t, 1.5, '#ffe1c9', 22),
      ]
    },
  },
} satisfies Record<string, Obstacle>

/* ---------- The finale: the hill wakes up ---------- */

const BABY = 306
const legsAt = (t: number) => 46 * ramp(t, 7.2, 8.3)
/** The top of the hump */
const hump = (t: number) => -(legsAt(t) + 78)
const covered = (t: number) => 1 - ramp(t, 7.1, 7.8)
/** She walks in from the left and stops whole in the picture, her tail clear of the edge */
const mother: Track = [[7.6, -150], [9.6, 116]]
export const wakeFinale: Finale = {
  hero: (t) => {
    if (t < 2) return poseAt([[0, WAIT], [1.5, 222], [2, BABY, -82, { hop: 26 }]], t)
    if (t < 7.2) return { x: BABY, y: -82, face: t > 3.4 ? -1 : 1, moving: false }
    return { x: BABY, y: hump(t) - 2, face: t > 9 ? 1 : -1, moving: false }
  },
  still: [2, 11],
  friend: snail((t) => {
    if (t < 6.7) return poseAt([[0, FOLLOW], [1.8, 148], [6.7, 148]], t)
    if (t < 7.2) return poseAt([[6.7, 148], [7.2, BABY + 44, -50, { hop: 70, face: -1 }]], t)
    return { x: BABY + 44, y: hump(t) + 34, r: 12, face: t > 9 ? 1 : -1, moving: false }
  }),
  back: (t) => {
    const eyes = t < 2.5 ? 'asleep' : t < 3.4 ? 'open' : t < 6.9 ? 'asleep' : t > 8.4 ? 'happy' : 'open'
    const ears: [number, number] = [ramp(t, 4.8, 5), ramp(t, 5.6, 5.8)]
    const body = camel(legsAt(t), 0, { small: true, eyes, ears })
    const k = covered(t)
    const m = poseAt(mother, t)
    const grown = camel(62, t < 9.6 ? t * 7 : 0, { rug: true, eyes: t > 9.4 ? 'happy' : 'open' })
    return [
      ...mirage(428, 96, t, 8.8),
      ...(t > 7.6 ? [{ x: m.x, y: G - 2, art: [...grown.far, ...grown.near] }, { x: m.x + 70, y: G - 98, r: Math.sin(t * 8) * 10, art: BELL }] : []),
      { x: BABY, y: G - 2 + (1 - ramp(t, 7.1, 7.5)) * 4, flip: true, art: [...body.far, ...body.near] },
      ...(k > 0.02 ? [{ art: [both(`M${BABY - 66} ${G + 5}Q${BABY - 52} ${G - 18 * k} ${BABY - 40} ${G - 46 * k}Q${BABY - 24} ${G - 84 * k} ${BABY} ${G - 85 * k}Q${BABY + 28} ${G - 84 * k} ${BABY + 48} ${G - 46 * k}Q${BABY + 66} ${G - 12 * k} ${BABY + 104} ${G + 5}Z`, SAND.light, SAND.edge, 2.5), line(`M${BABY - 24} ${G - 30 * k}q16 -8 32 0t32 0M${BABY - 10} ${G - 56 * k}q10 -6 20 0`, SAND.edge, 2.3, 0.6)] }] : []),
    ]
  },
  front: (t) => {
    const ring = pulse(t, 2.1, 2.9)
    const y = t > 8.4 ? { x: BABY - 46, y: G - legsAt(t) - 22 } : { x: BABY - 22, y: G - 130 }
    const nose = { x: BABY - 88, y: G - 56 }
    return [
      ...(t > 1.9 && t < 4 ? [{ ...y, r: Math.sin(t * 26) * 24 * ring, s: 0.9 * ramp(t, 1.9, 2.1) * (1 - ramp(t, 3.7, 4)), art: BELL }] : []),
      ...(t > 8.4 ? [{ ...y, s: 0.9 * ramp(t, 8.4, 8.7), r: Math.sin(t * 8) * 9, art: BELL }] : []),
      ...shout('Дзень!', BABY - 60, 62, t, 2.2, GOLD, 26), ...shout('Ще п\'ять хвилинок…', 210, 112, t, 2.75, '#fff', 20),
      ...shout('А ми поволі', 146, 134, t, 3.9, '#a9d8ff', 24),
      ...ding(nose.x + 30, nose.y - 22, t, 4.8), ...ding(nose.x + 18, nose.y - 24, t, 5.6), ...ding(nose.x - 12, nose.y + 10, t, 6.35),
      ...[0, 0.12, 0.24].flatMap((d, i) => grains(BABY - 40 + i * 40, G - 30, t, 7.15 + d, 11, 10)),
      ...shout('Доброго ранку!', 250, 46, t, 8.3, GOLD, 26),
    ]
  },
}

export const DAWN_ROOM: Room = {
  wall: '#f6c9c6', sky: ['#8aa6df', '#f2b9cb', '#ffe0a3'], stripe: '', floor: '#efc985', board: '#fbe6b8', pit: '#d9a862',
  far: (c, w) => [
    { x: 356 - c * 0.02, y: 118 - Math.sin(w * 0.1) * 2, art: [fill(oval(0, 0, 92), 'glow'), fill(oval(0, 0, 26), '#fff0bd')] },
    ...dunes(c, '#e3aeb4', '#eab795', '#efc38a'),
  ],
  decor: i => [{ x: 20, y: G + 26, art: RIPPLES }, { x: 120 + (i % 3) * 40, y: G + 44, art: RIPPLES }, { x: 250 - (i % 2) * 60, y: G + 24, art: i % 2 ? STONES : GRASS }, { x: 60 + (i % 2) * 180, y: G + 78, s: 1.2, art: i % 2 ? GRASS : STONES }],
}
