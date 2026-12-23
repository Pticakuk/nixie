import type { Item, Shape } from '../stage'
import { STAGE, both, fill, line, oval } from '../stage'
import { mix } from './draw'

/** Water and dry hollows of the forest: what is seen in a hole of the road (`Obstacle.hole`), between its banks */
const G = STAGE.ground

export interface Water {
  /** From the farthest layer to the nearest one, which is also the deepest */
  layers: [string, string, string, string]
  crest: string
  /** Light on the water: most of it, and every third one */
  glint: string
  warm: string
  stone: string
  shine: string
  earth: string
  pebble: string
  grass: string
  flower: string
  leaf: string
}
export const RIVER: Water = { layers: ['#4a9fd8', '#6cc3f0', '#52aee4', '#3f97d2'], crest: '#eafaff', glint: '#d3f1fd', warm: '#fff0b8', stone: '#3582b8', shine: '#7cc8ee', earth: '#c9a467', pebble: '#ece5da', grass: '#e3cb92', flower: '#fff3c4', leaf: '#8fd16a' }
export const SUNSET: Water = { layers: ['#6d60a6', '#9a86c8', '#8272b6', '#6a5ca2'], crest: '#e6d6fa', glint: '#cbbcec', warm: '#ffc08f', stone: '#574a8c', shine: '#9d8dce', earth: '#75564e', pebble: '#b8a6b4', grass: '#97a45f', flower: '#ffc3d2', leaf: '#9db36a' }
export const MOONLIT: Water = { layers: ['#25407f', '#3860a8', '#2d5096', '#234184'], crest: '#a9c8f2', glint: '#86acdf', warm: '#fff0b5', stone: '#1c3570', shine: '#5380c4', earth: '#3a4a62', pebble: '#7f93ad', grass: '#48807a', flower: '#d9d0ff', leaf: '#4f9a86' }

/** The top of a layer: two waves of different length, never the same twice */
const waves = (from: number, to: number, y: number, flow: number, high: number): string => {
  const n = Math.ceil((to - from) / 8)
  return Array.from({ length: n + 1 }, (_, i) => {
    const x = mix(from, to, i / n)
    return `${i ? 'L' : 'M'}${x} ${G + y + Math.sin(x * 0.085 - flow) * high + Math.sin(x * 0.21 - flow * 1.7) * high * 0.35}`
  }).join('')
}
const layer = (from: number, to: number, y: number, flow: number, high: number, f: string, o?: number): Shape => fill(`${waves(from, to, y, flow, high)}V900H${from}Z`, f, o)

/** Soft banks: earth, a few pebbles, grass over the edge */
const banks = (from: number, to: number, { earth, pebble, grass }: Pick<Water, 'earth' | 'pebble' | 'grass'>): Shape[] => [
  fill(`M${from - 3} ${G - 2}q8 6 7 18q4 14 -1 28q3 16 -3 60h-3ZM${to + 3} ${G - 2}q-9 6 -7 20q-5 14 1 28q-4 14 3 58h3Z`, earth),
  fill(`${oval(from + 3, G + 32, 4, 3)}${oval(to - 4, G + 26, 4, 3)}${oval(to - 3, G + 42, 3, 2.4)}`, pebble),
  fill(`M${from - 4} ${G - 2}h8q6 2 4 10q-3 -3 -5 4q-3 -6 -7 -2ZM${to + 4} ${G - 2}h-8q-6 2 -4 10q3 -3 5 4q3 -6 7 -2Z`, grass),
]

/** All the water of a hole, for what floats on it or stands before it. `flow` moves it on */
export const water = (from: number, to: number, flow: number, look: Water): Item => {
  const wide = to - from
  const many = Math.min(24, Math.round(wide / 20))
  const at = (k: number) => from + wide * k
  return { art: [
    layer(from, to, 4, flow * 0.7 + 1, 1.6, look.layers[0]), layer(from, to, 12, flow, 2.4, look.layers[1]), layer(from, to, 24, flow * 0.8 + 2, 2.4, look.layers[2]), layer(from, to, 37, flow * 0.6 + 4, 2.2, look.layers[3]),
    line(waves(from, to, 12, flow, 2.4), look.crest, 2.2, 0.9),
    // stones on the bottom
    fill(`${oval(at(0.14), G + 47, 12, 6)}${oval(at(0.24), G + 51, 9, 5)}${oval(at(0.72), G + 48, 13, 6)}${oval(at(0.83), G + 52, 9, 5)}`, look.stone, 0.7), fill(`${oval(at(0.12), G + 45, 5, 2)}${oval(at(0.7), G + 46, 5, 2)}`, look.shine, 0.7),
    // light, carried along; it comes and goes by itself
    ...Array.from({ length: many }, (_, i) => {
      const k = (((i * 0.37 + flow * (0.05 - (i % 3) * 0.01)) % 1) + 1) % 1
      const long = 9 + (i % 3) * 5
      return line(`M${from + 6 + k * (wide - 12 - long)} ${G + 19 + (i % 5) * 7}q${long / 2} ${i % 2 ? 2.4 : -2.4} ${long} 0`, i % 3 ? look.glint : look.warm, 2, Math.sin(k * Math.PI) * 0.95)
    }),
    ...banks(from, to, look),
  ] }
}

/** The same water over the feet of those who stand in it; the banks stay dry */
export const overWater = (from: number, to: number, flow: number, look: Water): Item => ({ art: [
  layer(from + 5, to - 6, 12, flow, 2.4, look.layers[1], 0.5), line(waves(from + 6, to - 7, 12, flow, 2.4), look.crest, 2.2, 0.9),
] })

/** A water lily with its leaf, rocking. It is nearer than all who swim */
export const lily = (x: number, flow: number, look: Water): Item => ({ x, y: G + 44 + Math.sin(flow) * 0.8, art: [
  both('M0 1L12 -2.5A14 5 0 1 0 14 2.5Z', look.leaf, '#3f8f5f', 1.6), both('M-4 0q-9 -2 -8 -9q5 1 6 3q0 -5 3 -8q3 3 3 8q2 -2 6 -3q1 7 -10 9Z', look.flower, '#b98fb0', 1.2),
] })

export interface Earth extends Pick<Water, 'earth' | 'pebble' | 'grass'> {
  /** A layer of earth farther away, and the bushes at the bottom */
  back: string
  bush: string
}
/** A dry hollow: its far wall with roots and stones, bushes at the bottom, soft edges */
export const hollow = (look: Earth) => (from: number, to: number): Item[] => {
  const wide = to - from
  const at = (k: number) => from + wide * k
  return [{ art: [
    fill(`M${from} ${G + 14}q${wide * 0.12} 7 ${wide * 0.25} 1t${wide * 0.25} 0t${wide * 0.25} 1t${wide * 0.25} -1V900H${from}Z`, look.back),
    fill(`${oval(at(0.22), G + 27, 7, 4)}${oval(at(0.31), G + 31, 4, 2.6)}${oval(at(0.63), G + 25, 6, 3.6)}${oval(at(0.86), G + 34, 5, 3)}`, look.earth, 0.75),
    // roots come out of the wall
    line(`M${at(0.4)} ${G + 15}q5 8 1 15t2 12M${at(0.44)} ${G + 15}q-3 6 0 12M${at(0.77)} ${G + 15}q-5 8 -1 18M${at(0.8)} ${G + 15}q4 5 1 10`, look.earth, 2.2, 0.8),
    fill(`${oval(at(0.12), G + 60, 20, 13)}${oval(at(0.26), G + 64, 18, 13)}${oval(at(0.55), G + 65, 20, 12)}${oval(at(0.7), G + 61, 18, 14)}${oval(at(0.9), G + 63, 20, 14)}`, look.bush),
    ...banks(from, to, look),
  ] }]
}
