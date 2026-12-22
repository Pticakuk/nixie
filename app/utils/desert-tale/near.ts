import type { Item, Shape } from '../stage'
import { STAGE, both, fill, line, oval } from '../stage'

/**
 * Things near to the one who looks (`Room.near`), so that the picture is deep: they go by faster than the road. Low ones only: while the hero
 * waits they stand at the right edge, and when they pass in front of him he is still seen over them.
 */
const G = STAGE.ground
/** Their feet are here, below the road */
const FOOT = G + 56
/** One thing (or none) for every obstacle, again and again */
export const near = (list: ([number, Shape[], number?] | [])[]) => (i: number, w: number): Item[] => {
  const [x, art, s = 1] = list[i % list.length]!
  return x === undefined ? [] : [{ x, y: FOOT, s, r: Math.sin(w * 0.9 + i) * 1.5, art: art! }]
}
const leaf = (x: number, y: number, bend: number, f: string, edge: string): Shape => both(`M-5 2Q${x * 0.3 - 7} ${y * 0.6 + bend} ${x} ${y}Q${x * 0.3 + 9} ${y * 0.6 + bend + 4} 6 2Z`, f, edge, 2.2)
/** Dry grass, a big tuft */
export const NEAR_GRASS: Shape[] = [leaf(-46, -44, -8, '#c9a653', '#96763a'), leaf(46, -40, -8, '#c9a653', '#96763a'), leaf(-24, -66, 0, '#dcbd6a', '#96763a'), leaf(24, -62, 0, '#dcbd6a', '#96763a'), leaf(2, -76, 4, '#e8cd80', '#96763a')]
export const NEAR_STONES: Shape[] = [both('M-52 4Q-54 -38 -20 -42Q12 -42 16 4Z', '#c08a62', '#94643f', 2.4), both('M-2 4Q0 -26 24 -27Q50 -26 50 4Z', '#d3a077', '#94643f', 2.4), line('M-40 -22Q-36 -34 -20 -35M10 -14q6 -7 15 -7', '#ecc7a0', 3.4), line('M-14 -20q6 8 4 18', '#94643f', 2)]
/** Round ones only: nobody is pricked */
export const NEAR_CACTUS: Shape[] = [both(oval(-26, -20, 26, 25), '#5bb574', '#358a50', 2.4), both(oval(14, -30, 32, 34), '#66c17f', '#358a50', 2.4), line('M2 -60Q-10 -30 2 2M26 -60Q38 -30 26 2M-34 -42Q-42 -20 -34 2M-20 -44Q-14 -22 -20 2', '#358a50', 2.2, 0.6), fill(`${oval(6, -64, 7)}${oval(20, -65, 7)}${oval(13, -72, 7)}`, '#ff8fb1'), fill(oval(13, -65, 4.4), '#ffe08a')]
/** Broad leaves of a melon field */
export const NEAR_LEAVES: Shape[] = [both('M-6 4Q-60 -6 -56 -40Q-34 -36 -30 -56Q-6 -46 -6 4Z', '#4fa866', '#2f7d4a', 2.4), both('M4 4Q56 -4 56 -36Q36 -34 30 -52Q4 -42 4 4Z', '#5cb978', '#2f7d4a', 2.4), line('M-8 0Q-22 -24 -40 -36M8 0Q22 -22 40 -33', '#2f7d4a', 2.4, 0.7), both(oval(0, -10, 21, 16), '#5fb35c', '#2f7d4a', 2.4), line('M-12 -22Q-16 -10 -12 3M0 -26V5M12 -22Q16 -10 12 3', '#3a8a48', 3)]
/** Jars of the bazaar */
export const NEAR_JARS: Shape[] = [both('M-44 4Q-60 -28 -34 -44V-54H-14V-44Q10 -28 -4 4Z', '#c96f4a', '#8f4630', 2.4), line('M-50 -22Q-24 -14 2 -22', '#ffd76b', 4), both('M8 4Q0 -20 18 -30V-37H34V-30Q52 -20 44 4Z', '#4fa8b8', '#2f7685', 2.4), line('M6 -12q5 -6 10 0t10 0t10 0t9 0', '#fff3e0', 3)]
/** Crystals in a cave */
export const NEAR_GEMS: Shape[] = [both('M-46 4L-54 -30L-38 -50L-22 -30L-26 4Z', '#6f8fe0', '#3c4f9c', 2.4), fill('M-38 -50L-38 4H-26L-22 -30Z', '#8fb0f5'), both('M-16 4L-20 -46L0 -72L18 -46L14 4Z', '#8a6fd8', '#4a3a94', 2.4), fill('M0 -72V4H14L18 -46Z', '#ab93ee'), both('M20 4L18 -22L32 -38L46 -22L44 4Z', '#5fc0d0', '#2f7d90', 2.4)]
/** Salt that has grown into crystals */
export const NEAR_SALT: Shape[] = [both('M-40 4L-46 -22L-32 -40L-18 -20L-20 4Z', '#f3f7ff', '#a9b9dc', 2.4), both('M-16 4L-18 -36L0 -58L18 -34L14 4Z', '#ffffff', '#a9b9dc', 2.4), fill('M0 -58V4H14L18 -34Z', '#dfe8fa'), both('M18 4L16 -18L30 -32L42 -16L40 4Z', '#eaf1ff', '#a9b9dc', 2.4)]
/** A town far away on the horizon: turquoise domes. They grow from lesson to lesson, until the friends are there */
export const DOMES: Shape[] = [
  fill('M-120 6V-26H-92V-40H-64V-24H-30V-46H26V-28H58V-42H92V-22H124V6Z', '#e7c9a0'),
  fill('M-90 -40Q-92 -60 -78 -66Q-64 -60 -66 -40ZM-26 -46Q-30 -78 -2 -88Q26 -78 22 -46ZM60 -42Q58 -62 75 -69Q92 -62 90 -42Z', '#5fbcc0'), line('M-78 -66V-76M-2 -88V-102M75 -69V-79', '#e0b45a', 3), fill('M-106 -26V-62L-102 -70L-98 -62V-26ZM104 -22V-58L108 -66L112 -58V-22Z', '#efd8b4'),
]
