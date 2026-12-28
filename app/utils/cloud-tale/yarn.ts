import type { Item, Shape, Track } from '../stage'
import { mix, pulse } from '../forest-kit/draw'
import { STAGE, both, fill, line, oval, poseAt, ramp } from '../stage'
import { shout } from '../run'

/**
 * The yarn of the clouds' tale (docs/worlds/clouds-tale.md): a striped thread leads on from cloud to cloud, Тихон carries the ball
 * on his shell, and it grows by one friend a lesson. It is the yarn which the little Wind has taken from Grandmother's basket.
 */
const G = STAGE.ground
export const CORAL = '#ff7f6a'
export const CREAM = '#fff3d6'
export const TEAL = '#3fb3aa'
const EDGE = '#a8503f'
const STRIPES = [CORAL, CREAM, TEAL]
export interface Spot { x: number, y: number }

/* ---------- The thread ---------- */

/** One stripe is this long */
const STRIPE = 13
/**
 * A striped line through the points. The stripes stay where they are while an end moves, so one sees that the thread is wound up;
 * `flow` — how far they have run towards the first point
 */
export const strand = (points: Spot[], flow = 0, w = 2.6): Shape[] => {
  const paths = ['', '', '']
  let way = 0
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1]!
    const b = points[i]!
    // measured from the far end, or along x: a thread is eaten from the ball's side
    const colour = Math.floor((b.x + b.y * 0.4 + flow) / STRIPE)
    way += Math.hypot(b.x - a.x, b.y - a.y)
    paths[((colour % 3) + 3) % 3] += `M${a.x.toFixed(1)} ${a.y.toFixed(1)}L${b.x.toFixed(1)} ${b.y.toFixed(1)}`
  }
  if (!way) return []
  const whole = `M${points.map(p => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L')}`
  return [line(whole, EDGE, w + 1.6, 0.75), ...paths.flatMap((d, i) => (d ? [line(d, STRIPES[i]!, w)] : []))]
}
/** A smooth way through a few points; `k` — how much of it is there */
export const curve = (points: Spot[], k = 1, step = 6): Spot[] => {
  const out: Spot[] = []
  const at = (i: number) => points[Math.max(0, Math.min(points.length - 1, i))]!
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    const n = Math.max(2, Math.ceil(Math.hypot(c.x - b.x, c.y - b.y) / step))
    for (let j = i ? 1 : 0; j <= n; j++) {
      const u = j / n
      const f = (p: number, q: number, r: number, s: number) => 0.5 * (2 * q + (r - p) * u + (2 * p - 5 * q + 4 * r - s) * u * u + (3 * q - p - 3 * r + s) * u * u * u)
      out.push({ x: f(a.x, b.x, c.x, d.x), y: f(a.y, b.y, c.y, d.y) })
    }
  }
  return k >= 1 ? out : out.slice(0, Math.max(0, Math.round(out.length * k)))
}
/** How the thread hangs over the road, from one slot to the next without a seam; `sags` — where it hangs at a height of its own */
const hang = (x: number, sags: [number, number, number][]) => sags.reduce((y, [from, end, at]) => mix(y, at, ramp(x, from - 60, from) * (1 - ramp(x, end, end + 90))), G - 106 + 12 * Math.sin(x / 70) + 7 * Math.sin(x / 31 + 1))
/** From the ball ahead to `to`; at `tie` it is fastened to something */
export const ahead = (ball: Spot, to: number, { tie, sags = [], flow = 0 }: { tie?: Spot, sags?: [from: number, to: number, y: number][], flow?: number } = {}): Shape[] => {
  const tied = tie && tie.x < to
  const end = tied ? Math.max(ball.x + 12, tie.x) : to
  const n = Math.max(2, Math.ceil((end - ball.x) / 7))
  return strand(Array.from({ length: n + 1 }, (_, i) => {
    const x = ball.x + ((end - ball.x) * i) / n
    const near = ramp(x, ball.x, ball.x + 90)
    const far = tied ? ramp(x, end - 90, end) : 0
    return { x, y: mix(mix(ball.y, hang(x, sags), near), tie?.y ?? 0, far) }
  }), flow)
}
/** A loop round something: an ellipse of thread, only its near half when `half` */
export const loop = (x: number, y: number, rx: number, ry: number, o: { half?: boolean, tilt?: number, flow?: number, w?: number } = {}): Shape[] => {
  const a = ((o.tilt ?? 0) * Math.PI) / 180
  const n = 26
  return strand(Array.from({ length: n + 1 }, (_, i) => {
    const u = (o.half ? Math.PI : Math.PI * 2) * (i / n)
    const [dx, dy] = [Math.cos(u) * rx, Math.sin(u) * ry]
    return { x: x + dx * Math.cos(a) - dy * Math.sin(a), y: y + dx * Math.sin(a) + dy * Math.cos(a) }
  }), o.flow, o.w)
}
/** A bow: two loops and two ends */
export const KNOT: Shape[] = [
  both('M0 0Q-14 -13 -17 -2Q-15 8 0 0ZM0 0Q14 -13 17 -2Q15 8 0 0Z', CORAL, EDGE, 1.8), line('M-2 1Q-7 9 -12 14M2 1Q6 10 12 13', EDGE, 4.4), line('M-2 1Q-7 9 -12 14', TEAL, 2.6), line('M2 1Q6 10 12 13', CREAM, 2.6), both(oval(0, 0, 4), CREAM, EDGE, 1.6),
]

/* ---------- The ball ---------- */

/** `n` — how many friends have been untangled; a ball of 8 is bigger than he who carries it */
export const radius = (n: number) => 6 + 1.35 * n
/** The ball of yarn, its middle at 0,0 */
export const YARN = (n: number): Shape[] => {
  const r = radius(n)
  const at = (k: number) => (k * r).toFixed(1)
  // three bundles of thread that cross each other
  const bundle = (tilt: number, f: string, from: number, to: number) => {
    const c = Math.cos(tilt)
    const s = Math.sin(tilt)
    const rows = r > 11 ? 3 : 2
    return line(Array.from({ length: rows }, (_, i) => {
      const h = from + ((to - from) * i) / (rows - 1)
      const half = Math.sqrt(Math.max(0, 1 - h * h)) * 0.94
      const p = (x: number, y: number) => `${at(x * c - y * s)} ${at(x * s + y * c)}`
      return `M${p(-half, h)}Q${p(0, h - 0.34)} ${p(half, h)}`
    }).join(''), f, Math.max(1.8, r * 0.17))
  }
  return [
    both(oval(0, 0, r), CORAL, EDGE, 1.8), bundle(0.5, TEAL, -0.1, 0.62), bundle(-0.7, CREAM, -0.42, 0.18), bundle(1.9, CORAL, 0.35, 0.8), bundle(1.9, CREAM, 0.7, 0.86), fill(oval(-r * 0.36, -r * 0.42, r * 0.2, r * 0.13), '#fff', 0.75),
  ]
}
/** Where the ball lies on the shell (`seat` is the place of somebody who sits there): its middle, y from the ground */
export const resting = (seat: { x: number, y: number, r: number }, n: number) => {
  const a = (seat.r * Math.PI) / 180
  const up = radius(n) - 1
  return { x: seat.x + up * Math.sin(a), y: seat.y - up * Math.cos(a) }
}
/** Where the thread leaves the ball */
export const tip = (ball: Spot, n: number): Spot => ({ x: ball.x + radius(n) * 0.6, y: ball.y - radius(n) * 0.75 })

/* ---------- «Гик!» ---------- */

/** Everything hops once, softly */
export const jolt = (t: number, at: number, high = 8) => -high * pulse(t, at, at + 0.36)
/** The same for somebody with a way of their own: they hop a moment later the farther they are from the one who hiccups (`from`) */
export const jolted = (track: Track, ats: number[], high = 8, from = 420): Track => (t) => {
  const p = poseAt(track, t)
  return { ...p, y: p.y + ats.reduce((sum, at) => sum + jolt(t, at + Math.max(0, from - p.x) / 1600, high), 0) }
}
/** Things that hop with it; words stay where they are */
export const hopping = (items: Item[], t: number, ats: number[], high = 8, from = 420): Item[] => {
  if (ats.every(at => t < at || t > at + 0.7)) return items
  return items.map(item => (item.words ? item : { ...item, y: (item.y ?? 0) + ats.reduce((sum, at) => sum + jolt(t, at + Math.max(0, from - (item.x ?? 200)) / 1600, high), 0) }))
}
/** It is heard from the right, from lesson to lesson louder: `n` is the lesson */
export const hic = (t: number, at: number, n: number, x = 330, y = 84): Item[] => shout(n > 6 ? 'Гик!' : 'гик!', x, y, t, at, '#d9f0ff', 13 + n * 2.4)
