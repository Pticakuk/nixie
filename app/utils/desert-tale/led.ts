import type { Item, Shape, Track } from '../stage'
import { mix, pulse } from '../forest-kit/draw'
import { STAGE, both, fill, line, oval, poseAt, ramp } from '../stage'
import { WOUND, net } from './croc'
import { blend, mriaka } from './friends'

/**
 * The lessons of the desert (docs/worlds/desert-tale.md): Мандрик catches the pieces of the cloud with a light net. Its red string is wound
 * round the stick until he has the first piece; then the cloud floats on it behind him as a balloon, and grows piece by piece.
 */
const G = STAGE.ground
/** The pieces in the order they come, so that the cloud is round at any number: [x, y, rx, ry, colour] */
const PUFFS = [[-15, -13, 21, 14, '#c4f0e6'], [16, -15, 21, 15, '#ffc2d6'], [-24, -31, 20, 17, '#ffe6a3'], [20, -36, 19, 17, '#bfe3fb'], [-3, -45, 19, 14, '#c9eeb8'], [-43, -14, 17, 13, '#ffc2d6'], [40, -24, 17, 14, '#d9c9f8'], [45, -11, 15, 10, '#ffd3b0']] as const
export const COLOURS = PUFFS.map(puff => puff[4])
/** One piece alone, its middle at 0,0; `i` — which of the eight, for its colour */
export const PIECE = (i: number): Shape[] => {
  const f = blend('#f4f7fd', COLOURS[i % 8]!, 0.6)
  return [both(`${oval(-10, 3, 11, 8)}${oval(9, 3, 12, 9)}${oval(-2, -5, 13, 10)}`, f, '#b3c1dd', 3), fill(`${oval(-10, 3, 11, 8)}${oval(9, 3, 12, 9)}${oval(-2, -5, 13, 10)}`, f), line('M-8 -7q5 -5 11 -2', '#fff', 2.4, 0.9)]
}
/** The cloud of `n` pieces, still without eyes; the last one may be on its way (`n` with a fraction). All eight are the cloud herself, asleep */
export function patchwork(n: number): Shape[] {
  if (n <= 0) return []
  if (n >= 8) return mriaka({ life: 0, tint: 1, mood: 'asleep' })
  const here = PUFFS.slice(0, Math.ceil(n)).map(([x, y, rx, ry, c], i) => ({ x, y, rx: rx * Math.min(1, n - i), ry: ry * Math.min(1, n - i), c }))
  const middle = here.reduce((sum, p) => sum + p.x, 0) / here.length
  const at = (p: typeof here[number], k = 1) => oval(p.x - middle, p.y, p.rx * k, p.ry * k)
  // from the fourth on they stand round an empty middle
  const core = here.length > 3 ? oval(0, -25, 18, 14) : ''
  return [both(here.map(p => at(p)).join('') + core, '#eef2fb', '#b3c1dd', 4), fill(core, '#eef2fb'), ...here.map(p => fill(at(p), blend('#f4f7fd', p.c, 0.45))), ...here.map(p => fill(at(p, 0.62), p.c, 0.5)), line(`M${here.at(-1)!.x - middle - 7} ${here.at(-1)!.y - 6}q6 -5 12 -1`, '#fff', 2.4, 0.8)]
}
/** The cloud and the string to the hand that holds it. All the places are those of the stage */
export const balloon = (hand: { x: number, y: number }, cloud: { x: number, y: number }, n: number, w: number, o = 1): Item[] => (n <= 0
  ? []
  : [
      { o, art: [line(`M${hand.x} ${hand.y}Q${mix(hand.x, cloud.x, 0.5) + Math.sin(w * 2) * 5} ${mix(hand.y, cloud.y, 0.4) + 6} ${cloud.x} ${cloud.y - 2}`, '#e0655f', 2)] },
      { x: cloud.x, y: cloud.y, s: 0.8, art: patchwork(n) },
    ])
/** The net over his shoulder, drawn together with the hero (he is twice as big there); `swing` — degrees forward */
export const shouldered = (n: number, w: number, runs: boolean, swing = 0): Item[] => [{ x: 10, y: -42, s: 2, r: -34 + swing + Math.sin(w * (runs ? 9 : 1.5)) * 2, art: [...net(0, Math.sin(w * (runs ? 11 : 1.7)) * 4 + swing * 0.15), ...(n > 0 ? [] : WOUND)] }]

/* ---------- A piece is given ---------- */

/** He catches it at `at`: the net swings, a moment later the piece is on the string */
export const caught = (at: number, before: number) => ({
  swing: (t: number) => 66 * ramp(t, at - 0.25, at) * (1 - ramp(t, at + 0.45, at + 0.85)),
  cloud: (t: number) => before + ramp(t, at + 0.75, at + 1.1),
})
/**
 * The piece on its way: from its owner into the net, and from the net up to the string. Drawn in front of everybody. `cloud` — where she is now
 * (y from the ground), when she does not float behind the hero
 */
export function gift(t: number, at: number, from: { x: number, y: number, s?: number }, hero: Track, i: number, cloud?: { x: number, y: number }): Item[] {
  if (t < at - 0.8 || t > at + 1.1) return []
  const h = poseAt(hero, t)
  const hoop = { x: h.x + 38 * h.face, y: h.y - 72 }
  const string = cloud ?? { x: h.x - 14, y: h.y - 100 }
  const k = ramp(t, at - 0.8, at)
  const up = ramp(t, at + 0.5, at + 1)
  const s = mix(from.s ?? 1, 0.8, k)
  return [{ x: mix(mix(from.x, hoop.x, k), string.x, up), y: G + mix(mix(from.y, hoop.y, k) - Math.sin(k * Math.PI) * 26, string.y, up) - Math.sin(up * Math.PI) * 14, s: s * (1 + pulse(t, at, at + 0.4) * 0.12), r: Math.sin(t * 5) * 6, o: 1 - ramp(t, at + 0.95, at + 1.1), art: PIECE(i) }]
}
