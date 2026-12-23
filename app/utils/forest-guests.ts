import type { Item, Shape } from './stage'
import { BEAVER, BUNNY, SQUIRREL } from './forest-kit/animals'
import { cheeks, smile } from './forest'
import { NEEDLES, QUILLS } from './forest-dusk'
import { BOWL, GLADE, MOSS, NEST, POT, TALL_PINE, steam } from './forest-glade'
import { shut } from './forest-kit/draw'
import { BEAR_UP, HEAD, SHELL } from './forest-night'
import { STAGE, both, fill, line, oval } from './stage'

/**
 * The forest tale «Мисочка для кожного» (docs/worlds/forest-tale.md): grandma's glade and the six guests, the same in the opening
 * (forest-opening.ts) and in the ending (forest-ending.ts).
 * From left to right: the pine with the nest, the table with a hillock behind it, a free place for grandma, the pot on the fire,
 * and close to it the rest of the guests, so a phone shows them all at once.
 * Nobody ever stands on the fire: grandma keeps at least 52 away from the middle of the pot.
 */
const G = STAGE.ground
const INK = '#3b2a4f'
export const NEST_AT = { x: GLADE.pine + NEST.x, y: NEST.y }
export const POT_X = 318
const HOUSE_X = 552

/** Behind the table: whoever stands on it is seen over the table and over the chicks */
export const HILL = -30
const HILLOCK = (night: boolean): Shape[] => [
  fill('M-88 0Q-76 -32 -34 -33H38Q78 -32 90 0Z', night ? '#3f7a6c' : '#7dbb74'), fill(`${oval(-34, -27, 22, 4)}${oval(30, -28, 28, 4)}`, night ? '#569483' : '#9bd08c'),
]

export const bowlsGlade = (night: boolean): Item[] => [
  { house: 'ant', x: HOUSE_X, y: G, s: 0.72 }, { x: 486, y: G + 2, art: MOSS }, { x: 158, y: G + 3, art: HILLOCK(night) }, { x: GLADE.pine, y: G, art: TALL_PINE(night) },
]
const FLAMES = (t: number): Shape[] => [
  fill(oval(0, -12, 46 + Math.sin(t * 9) * 3, 30), 'glow'), line('M-22 1L15 -6M22 1L-15 -6', '#7a4f35', 6.5),
  ...[-12, 0, 12].map((x, i) => fill(`M${x - 6.5} -2Q${x - 8} -10 ${x + Math.sin(t * 7 + i) * 2} ${-18 - Math.sin(t * 11 + i * 2) * 4}Q${x + 8} -10 ${x + 6.5} -2Z`, i === 1 ? '#ffc94d' : '#ff9440')),
]
export const flames = (t: number): Item => ({ x: POT_X, y: G, art: FLAMES(t) })

/* ---------- The spoon in the pot ---------- */

/** Only the handle is seen, the rest is in the porridge; the end that dips is at 0,0 */
const HANDLE: Shape[] = [
  both('M-50 -4Q-55 0 -50 4L0 2.800V-2.800Z', '#e9b673', '#9c6440', 1.8), fill([0, 1, 2, 3, 4].map(i => oval(-39 + Math.cos(i * 1.257) * 3.2, Math.sin(i * 1.257) * 3.2, 2.6)).join(''), '#e5484d'), fill(oval(-39, 0, 1.9), '#ffe08a'),
  fill(oval(-24, 0, 2.8), '#e5484d'), fill('M-32 0q3 -4 5 0q-3 3 -5 0ZM-20 0q3 -4 6 0q-3 3 -6 0Z', '#3f9a5c'),
]
/** `side` — where grandma stands: 1 to the right of the pot, -1 to the left */
const dip = (t: number, side: 1 | -1) => ({ x: POT_X + side * 3 + Math.sin(t * 3.6) * 9, y: -38 + Math.cos(t * 3.6) * 1.6, r: 90 + side * (34 + Math.sin(t * 3.6) * 6) })
export const stirGrip = (t: number, side: 1 | -1) => {
  const p = dip(t, side)
  const a = (p.r * Math.PI) / 180
  return { x: p.x - Math.cos(a) * 21, y: p.y - Math.sin(a) * 21 }
}
/** The pot on the fire with the spoon dipped into the porridge */
export function potWithSpoon(t: number, stir: number, side: 1 | -1, { level = 1, spoon = true } = {}): Item[] {
  const p = dip(stir, side)
  return [
    { x: POT_X, y: G, art: POT(level) },
    ...(spoon
      ? [
          { x: p.x, y: G + p.y, r: p.r, s: 0.76, art: HANDLE },
          // porridge closes over it, with a ring around
          { x: p.x, y: G + p.y + 1, art: [fill(oval(0, 0.6, 5.5, 2.3), '#ffdc8c'), line('M-7 0.500Q0 4.500 7 0.500', '#f0bd62', 1.2)] },
        ]
      : []),
    ...steam(t, POT_X, -46, level),
  ]
}

/* ---------- The six guests ---------- */

export const SIX = ['bunny', 'squirrel', 'beaver', 'hedgehog', 'tihon', 'bear'] as const
export type Guest = (typeof SIX)[number]
const SIZE = { bunny: 0.92, squirrel: 0.95, beaver: 0.8, hedgehog: 0.52, bear: 0.56, tihon: 1.1 }
/** Smaller than in his own finale and without the tree on his back */
const HEDGEHOG = (): Shape[] => [both(NEEDLES(0), '#8a5f48', '#6b4636', 3), line(QUILLS(0), '#b98a68', 2.4), both(`${oval(-19, -14, 6)}${oval(19, -14, 6)}`, '#e2bd90', '#a87f58', 1.8), both(oval(0, 10, 25, 28), '#f0d3ac', '#a87f58', 1.8), fill(oval(0, 28, 15, 9), '#fae8cd'), shut(3, 9), fill(oval(0, 12, 5, 4), INK), fill(oval(-1.6, 10.6, 1.4, 1), '#fff', 0.8), cheeks(14, 17), smile(20)]
/** Both arms on the belly, so he can hold a bowl */
const BEAR = (t: number): Shape[] => [...BEAR_UP(t, true).slice(0, -1), line('M-40 -62Q-50 -40 -20 -32M40 -62Q50 -40 20 -32', '#a06a45', 14)]
export function guest(who: Guest, x: number, y: number, s = 1, t = 0, flip = false): Item[] {
  const k = SIZE[who] * s
  if (who === 'tihon') {
    return [{ x, y: G + y, s: k, art: [fill('M-20 0Q-15 -7 6 -7H16Q21 -4 19 0Z', '#ffd77d')] }, { x: x + 7 * k, y: G + y - 5 * k, s: k, art: HEAD() }, { x: x - 4 * k, y: G + y - 16 * k, s: k, art: SHELL }]
  }
  return [{ x, y: G + y - (who === 'hedgehog' ? 25 * s : 0), s: k, flip, art: who === 'bunny' ? BUNNY : who === 'squirrel' ? SQUIRREL : who === 'beaver' ? BEAVER : who === 'hedgehog' ? HEDGEHOG() : BEAR(t) }]
}
const PAWS = { bunny: '#d5cae2', squirrel: '#d98645', beaver: '#a56a3e', hedgehog: '#d9b48a', bear: '#a06a45' }
const HOLD = { bunny: 0, squirrel: 0, beaver: -2, hedgehog: 3, bear: -11 }
/** The bowl of porridge in the paws; `eat` 0–1 lifts it to the mouth */
export function bowlInPaws(who: Exclude<Guest, 'tihon'>, x: number, y: number, eat: number, full = 1): Item[] {
  const at = G + y + HOLD[who] - eat * 5
  return [{ x, y: at, s: 0.9, art: [...BOWL(full), fill(`${oval(-9, -4.5, 4, 3.4)}${oval(9, -4.5, 4, 3.4)}`, PAWS[who])] }]
}
