import type { Shape } from '../stage'
import { both, fill, line, oval } from '../stage'
import { shut } from './draw'

/**
 * Who lives in the forest. Everybody has an outline of their own colour, a light in the eyes, fur or feathers, paws and a nose of their own.
 * The feet, the face and the size stay where the scenes expect them: many scenes put a branch, a bowl or a rope into these paws.
 */
const INK = '#3b2a4f'
const PINK = '#ff8fb1'

/** Eyes with a light in them, so it is clear that somebody is at home */
export const bright = (y: number, dx = 7, x = 0, r = 3): Shape[] => [
  fill(`${oval(x - dx, y, r, r * 1.25)}${oval(x + dx, y, r, r * 1.25)}`, INK), fill(`${oval(x - dx + r * 0.35, y - r * 0.5, r * 0.4)}${oval(x + dx + r * 0.35, y - r * 0.5, r * 0.4)}`, '#fff'),
]
const blush = (y: number, dx: number, x = 0): Shape => fill(`${oval(x - dx, y, 3.6, 2.4)}${oval(x + dx, y, 3.6, 2.4)}`, PINK, 0.65)
const whiskers = (y: number, dx: number, long: number, c: string, x = 0): Shape => line([-1, 1].map(d => `M${x + d * dx} ${y - 1}l${d * long} -2M${x + d * dx} ${y + 1.5}l${d * long} 1.5`).join(''), c, 1.1)

/* ---------- With fur ---------- */

const EARS_OF_BUNNY = `${oval(-7, -52, 6.5, 18.5)}${oval(8, -52, 6.5, 18.5)}`
const BODY_OF_BUNNY = oval(0, -10, 17, 16)
const HEAD_OF_BUNNY = oval(0, -28, 17.5, 14.5)
const TAIL_OF_BUNNY = oval(16, -3, 5, 4.6)
/** As simple as a sketch, on purpose (the owner's wish): round shapes, a soft thin outline and a smile */
const bunny = (toy: boolean): Shape[] => {
  const [fur, edge] = ['#e9e1f2', '#c8b9da']
  return [
    both(TAIL_OF_BUNNY, '#fff', edge, 1.3), both(EARS_OF_BUNNY, fur, edge, 1.4), fill(`${oval(-7, -51, 3.2, 12.5)}${oval(8, -51, 3.2, 12.5)}`, '#ffc3d2'),
    both(BODY_OF_BUNNY, fur, edge, 1.4), fill(oval(0, -6, 9.5, 9), '#f8f4fc'), both(HEAD_OF_BUNNY, fur, edge, 1.4),
    ...(toy
      // a toy: buttons for eyes and a seam
      ? [both(`${oval(-6.5, -30, 3.4)}${oval(6.5, -30, 3.4)}`, '#6f86c9', '#4a5fa0', 1), fill(`${oval(-7.5, -30, 0.7)}${oval(-5.5, -30, 0.7)}${oval(5.5, -30, 0.7)}${oval(7.5, -30, 0.7)}`, '#fff'), line('M0 -13V2M-2 -9h4M-2 -3h4', edge, 1.3)]
      : bright(-30, 6.3, 0, 3.1)),
    blush(-24, 11.5), fill(oval(0, -25.5, 2.4, 1.8), PINK), line('M-4 -21.500q4 3.500 8 0', INK, 2),
  ]
}
export const BUNNY = bunny(false)
export const TOY_BUNNY = bunny(true)
/** On the wall of the cave */
export const BUNNY_SHADOW = (f: string): Shape[] => [fill(`${EARS_OF_BUNNY}${BODY_OF_BUNNY}${HEAD_OF_BUNNY}${TAIL_OF_BUNNY}`, f)]

export const BEAVER: Shape[] = [
  // the tail is a paddle with a net on it
  both('M10 -6Q22 -19 40 -15Q48 -9 40 -2Q24 4 10 -2Z', '#8a5a3f', '#64402c', 2), line('M20 -12L30 -2M28 -15L39 -4M20 -3L30 -14M29 -2L41 -13', '#64402c', 1.2, 0.8),
  both('M-20 -16Q-19 -36 0 -36Q19 -36 20 -16Q20 1 0 1Q-20 1 -20 -16Z', '#b97b4b', '#8a5636', 2), fill('M-11 -14Q-10 -26 0 -26Q10 -26 11 -14Q11 -2 0 -2Q-11 -2 -11 -14Z', '#ecd0a8'), line('M-4 -20l2 3l2 -3l2 3l2 -3M-3 -11l2 3l2 -3l2 3', '#d1ab7c', 1.4),
  both(`${oval(-10, 0, 9, 3.6)}${oval(10, 0, 9, 3.6)}`, '#8a5a3f', '#64402c', 1.6), line('M-14 -1v2.500M-10 -1v3M14 -1v2.500M10 -1v3', '#64402c', 1.1),
  both(`${oval(-13, -54, 5)}${oval(13, -54, 5)}`, '#a96e42', '#8a5636', 1.6), fill(`${oval(-13, -53.5, 2.4)}${oval(13, -53.5, 2.4)}`, '#ecb9a0'),
  both(oval(0, -42, 18.5, 15.5), '#b97b4b', '#8a5636', 2), line('M-4 -57q1 -4 3 -5M0 -57.500q2 -3 5 -4', '#8a5636', 1.8),
  fill(`${oval(-5, -36, 7, 5.5)}${oval(5, -36, 7, 5.5)}`, '#e6c398'), ...bright(-46, 7.5, 0, 3), blush(-40, 14), whiskers(-37, 10, 9, '#8a5636'),
  both('M-3.800 -34H3.800V-27.500Q0 -26 -3.800 -27.500Z', '#fff', '#c9b9a4', 1), line('M0 -34V-27', '#c9b9a4', 1), fill('M-4.500 -40.500Q0 -43 4.500 -40.500Q3 -36.500 0 -36.500Q-3 -36.500 -4.500 -40.500Z', INK), fill(oval(-1.4, -40, 1.2, 0.8), '#fff', 0.8),
]

/** Everything a squirrel has (tassels, light cheeks, a big round tail), but a plain smile: with the mouth of a real animal she was not sweet */
export const squirrel = (sad = false): Shape[] => {
  const [fur, edge, cream] = ['#ec9a58', '#b3642f', '#fff1df']
  return [
    both('M7 -2Q29 4 38.500 -13Q44.500 -28 39.500 -43Q34.500 -57.500 24 -56.500Q16 -55.500 20 -49Q27 -36 21 -24Q16 -15 7 -12Z', '#e0874a', edge, 1.8), line('M15 -6Q30 -9 32.500 -26Q33.500 -39 29 -48', '#f8c48d', 4.6), line('M38.500 -22q2 -4 1.500 -8M34.500 -11q3 -3 4 -6', edge, 1.4),
    both('M-13 -10Q-11 -24 0 -24Q11 -24 13 -10Q14 2 0 2Q-14 2 -13 -10Z', fur, edge, 1.8), fill('M-7.500 -9Q-7 -18 0 -18Q7 -18 7.500 -9Q7 0 0 0Q-7 0 -7.500 -9Z', cream), both(`${oval(-7, 1, 6.2, 2.9)}${oval(7, 1, 6.2, 2.9)}`, fur, edge, 1.5),
    // the ears with small dark tassels
    fill('M-13 -46Q-15 -53 -11.500 -57Q-7.500 -52 -7 -45ZM13 -46Q15 -53 11.500 -57Q7.500 -52 7 -45Z', '#8f4a24'), both('M-13 -34Q-14.500 -44 -11 -51Q-4 -47 -2 -40ZM13 -34Q14.500 -44 11 -51Q4 -47 2 -40Z', fur, edge, 1.7), fill('M-10.500 -38Q-11 -43 -10 -46Q-6.500 -44 -5.500 -40.500ZM10.500 -38Q11 -43 10 -46Q6.500 -44 5.500 -40.500Z', '#ffc3b4'),
    both('M-15 -29Q-14.500 -42.500 0 -42.500Q14.500 -42.500 15 -29Q13 -17.500 0 -17.500Q-13 -17.500 -15 -29Z', fur, edge, 1.8), line('M-1.500 -42.500q0 -3 2.500 -4M1.500 -42.500q1.500 -2 3.500 -2', edge, 1.6), fill(`${oval(-4.4, -24, 6, 4.8)}${oval(4.4, -24, 6, 4.8)}`, cream),
    ...bright(-31.5, 6.6, 0, 3), ...(sad ? [line('M-10 -37.500l5 -2M10 -37.500l-5 -2', edge, 1.6)] : []), fill(`${oval(-11, -26, 3.4, 2.4)}${oval(11, -26, 3.4, 2.4)}`, PINK, 0.75),
    fill(oval(0, -27, 2.3, 1.7), INK), fill(oval(-0.7, -27.5, 0.7, 0.45), '#fff', 0.8), line(sad ? 'M-3 -21q3 -3.500 6 0' : 'M-3.800 -24q3.800 4.200 7.600 0', INK, 1.8),
  ]
}
export const SQUIRREL = squirrel()

/** `sun` — in the dark he sees everything, in the sun he squints; without the helmet somebody else's cap goes on */
export const mole = ({ sun = false, helmet = true } = {}): Shape[] => {
  const edge = '#4a4060'
  return [
    both('M-20 0V-22Q-20 -47 0 -47Q20 -47 20 -22V0Q0 4 -20 0Z', '#6f6284', edge, 2), fill('M-11 0Q-12 -13 0 -13Q12 -13 11 0Q0 3 -11 0Z', '#8c7fa3'), line('M-15 -14l2 3M-15 -8l2 3M15 -14l-2 3M15 -8l-2 3', edge, 1.4),
    ...(helmet
      ? [both('M-19 -33Q-18 -53 0 -53Q18 -53 19 -33Z', '#ffd76b', '#d39c35', 2), line('M-8 -50Q-11 -43 -11 -35M8 -50Q11 -43 11 -35', '#e9b94c', 2), both('M-23 -33Q0 -39 23 -33Q0 -29 -23 -33Z', '#f3c14f', '#d39c35', 1.6), both(oval(0, -44, 6.5), '#8a8398', '#5f5872', 1.4), fill(oval(0, -44, 4.4), '#fffbe0')]
      : []),
    ...(sun ? [shut(-26, 8)] : bright(-27, 8, 0, 2.4)),
    both(oval(0, -18, 11.5, 7.5), '#cfc2dc', '#a497b8', 1.2), whiskers(-17, 9, 8, '#a497b8'), both('M-5 -23Q0 -27 5 -23Q5 -18.500 0 -18.500Q-5 -18.500 -5 -23Z', PINK, '#d96a90', 1), fill(oval(-1.6, -22.8, 1.3, 0.9), '#fff', 0.9), line('M-4 -15.500q4 3.500 8 0', INK, 1.6), blush(-19, 15),
    // big paws to dig with
    both('M-29 -8Q-28 -15 -20 -14Q-12 -13 -13 -6Q-15 -2 -21 -3Q-28 -3 -29 -8ZM29 -8Q28 -15 20 -14Q12 -13 13 -6Q15 -2 21 -3Q28 -3 29 -8Z', '#ffc3d2', '#d98fa8', 1.4), line('M-26 -5l-2 4M-22 -4l-1 4M-18 -4l0.500 4M26 -5l2 4M22 -4l1 4M18 -4l-0.500 4', '#fff8f0', 2),
  ]
}

/** A mouse standing on two legs; the scenes give it arms where they need them */
export const JUMPER: Shape[] = [
  line('M8 -3q17 3 16 -11q-1 -7 -6 -5', '#c79aae', 2.4),
  both('M-12 -13Q-10 -27 0 -27Q10 -27 12 -13Q12 1 0 1Q-12 1 -12 -13Z', '#b9b3c9', '#8a819f', 1.7), fill('M-8 -12Q-7 -21 -1 -21Q6 -21 6 -12Q5 -2 -1 -2Q-8 -2 -8 -12Z', '#ece7f4'),
  both(`${oval(-6, 1, 5.5, 2.6)}${oval(6, 1, 5.5, 2.6)}`, '#ffc3d2', '#d393a8', 1.2),
  both(`${oval(-10, -44, 8)}${oval(10, -44, 8)}`, '#b9b3c9', '#8a819f', 1.7), fill(`${oval(-10, -43.5, 4.8)}${oval(10, -43.5, 4.8)}`, '#ffc3d2'),
  both('M-12.500 -35Q-11 -46 0 -46Q11 -46 12.500 -35Q9 -25 -1 -23.500Q-10 -25 -12.500 -35Z', '#b9b3c9', '#8a819f', 1.7), line('M-1 -46q1 -4 4 -4M1.500 -46q3 -2 5 -1', '#8a819f', 1.5),
  fill(oval(-1, -28.5, 5.5, 4), '#ece7f4'), ...bright(-36, 5, -1, 2.4), blush(-31, 8.5, -1), whiskers(-29.5, 5, 9, '#8a819f', -1), fill(oval(-1, -31, 2.4, 1.8), '#ff7fa6'), fill('M-2.400 -26.500H0.400V-24H-2.400Z', '#fff'), line('M-3.500 -28q2.500 2 5 0', INK, 1.3),
]

/** Asleep on his side, with a dark mask as dormice have */
export const DORMOUSE: Shape[] = [
  both('M-20 -12Q-16 -36 6 -36Q32 -34 32 -14Q31 2 6 2Q-18 2 -20 -12Z', '#d9a274', '#a87146', 1.8), fill('M-14 -8Q-10 -20 2 -20Q15 -19 15 -8Q14 -1 0 -1Q-13 -1 -14 -8Z', '#f8e4ca'), line('M14 -29q4 1 5 4M20 -24q4 1 5 4M12 -22q4 1 5 4', '#a87146', 1.5),
  both(`${oval(-31, -38, 7)}${oval(-13, -42, 7)}`, '#d9a274', '#a87146', 1.7), fill(`${oval(-31, -37.5, 4)}${oval(-13, -41.5, 4)}`, '#ffc3d2'),
  both('M-38 -26Q-37 -40 -21 -40Q-6 -39 -5 -26Q-6 -12 -21 -12Q-36 -12 -38 -26Z', '#d9a274', '#a87146', 1.8), fill(`${oval(-28.5, -28, 6, 4.6)}${oval(-15, -28, 6, 4.6)}`, '#a87850', 0.75), fill(oval(-23, -19, 8, 5.5), '#f8e4ca'),
  line('M-32 -28q3.500 4 7 0M-18.500 -28q3.500 4 7 0M-31 -26.500l-1.500 2M-12.500 -26.500l1.500 2', INK, 1.8), blush(-20, 11.5, -22), whiskers(-20, 7, 9, '#a87146', -23), fill('M-26 -23.500Q-23.500 -25 -21 -23.500Q-22 -20.800 -23.500 -20.800Q-25 -20.800 -26 -23.500Z', INK),
  // paws under the cheek
  both(`${oval(-14, -9, 6, 3.8)}${oval(-8, -6.5, 6, 3.6)}`, '#e8b78c', '#a87146', 1.3), both(oval(20, 0, 8, 3.6), '#e8b78c', '#a87146', 1.3),
]

/* ---------- With feathers ---------- */

export const OWL = (flap: number): Shape[] => {
  const edge = '#7c5a3e'
  const [top, tip] = [-34 - flap, -12 - flap * 1.6]
  return [
    ...[-1, 1].flatMap(d => [
      both(`M${d * 15} -32Q${d * 50} ${top} ${d * 55} ${tip}Q${d * 49} ${tip + 9} ${d * 45} ${tip + 4 + flap * 0.2}Q${d * 40} ${tip + 12 + flap * 0.3} ${d * 34} ${-7 - flap * 0.5}Q${d * 28} ${-3 - flap * 0.3} ${d * 15} -10Z`, '#9c7654', edge, 1.8),
      line(`M${d * 20} -22Q${d * 36} ${-22 - flap * 0.6} ${d * 46} ${tip - 1}M${d * 19} -15Q${d * 29} ${-14 - flap * 0.4} ${d * 36} ${-12 - flap * 0.7}`, '#c49c74', 2.2),
    ]),
    both('M-14 -4L-9 5L-4 -2L0 6L4 -2L9 5L14 -4Z', '#9c7654', edge, 1.4),
    both('M-22 -26Q-22 -44 -19 -48L-18 -60L-7 -52Q0 -54 7 -52L18 -60L19 -48Q22 -44 22 -26Q21 0 0 0Q-21 0 -22 -26Z', '#b58c66', edge, 2), fill('M-16 -54L-16 -49L-11 -51ZM16 -54L16 -49L11 -51Z', '#e9c9a0'),
    fill('M-14 -17Q-13 -28 0 -28Q13 -28 14 -17Q13 -2 0 -2Q-13 -2 -14 -17Z', '#f3e2c4'), line('M-8 -19q2 3 4 0M-2 -19q2 3 4 0M4 -19q2 3 4 0M-5 -13q2 3 4 0M1 -13q2 3 4 0M-2 -7q2 3 4 0', '#c49c74', 1.6),
    both(`${oval(-9, -37, 10.5)}${oval(9, -37, 10.5)}`, '#f3e2c4', '#d3b48c', 1.4), fill(`${oval(-9, -37, 7.6)}${oval(9, -37, 7.6)}`, '#ffc64d'), fill(`${oval(-8.4, -37, 4.8)}${oval(8.4, -37, 4.8)}`, INK), fill(`${oval(-6.8, -39, 1.7)}${oval(10, -39, 1.7)}`, '#fff'),
    line('M-19 -45Q-14 -51 -6 -49M19 -45Q14 -51 6 -49', edge, 2), both('M-4 -34Q0 -36 4 -34Q3 -28 0 -25Q-3 -28 -4 -34Z', '#ffb43d', '#d0822a', 1.3), line('M-9 0v4M-6 0v5M-3 0v4M3 0v4M6 0v5M9 0v4', '#f0a035', 2.4),
  ]
}
/** Looks to the left; the tip of the beak is at -24, -12 */
export const WOODPECKER: Shape[] = [
  both('M7 22L4 40L11 33L16 38L15 20Z', '#3d3d5c', INK, 1.5),
  both('M-7 -8Q14 -16 18 6Q18 24 6 31Q-8 18 -7 -8Z', '#45456a', INK, 1.8), fill('M-7 -5Q1 -4 1 10Q2 22 6 30Q-8 18 -7 -5Z', '#fff'), fill('M-2 19Q3 19 6 30Q0 27 -2 19Z', '#ff6f7d'),
  // the wing with white bars
  both('M4 -3Q17 -3 17 10Q16 22 11 27Q3 16 4 -3Z', '#32324f', INK, 1.3), line('M7 3q5 1 8 0M7 9q5 1 9 0M8.500 15q4 1 7 0M10.500 21q2 0.500 4 0', '#fff', 2),
  both('M-11 -13Q-11 -25 1 -25Q12 -24 12 -13Q11 -4 0 -4Q-10 -4 -11 -13Z', '#45456a', INK, 1.6), both('M-8 -20Q-4 -30 6 -28L16 -27Q13 -23 13 -17Q4 -23 -8 -20Z', '#f4586a', '#b93a4e', 1.3), fill('M-10 -12Q-4 -13 3 -9Q0 -4 -4 -4.500Q-9 -6 -10 -12Z', '#fff'),
  both('M-9.500 -16L-24 -12L-9.500 -8.500Z', '#ffb43d', '#c9802a', 1.2), line('M-10 -12H-19', '#c9802a', 1), fill(oval(-3.5, -15.5, 3.4), '#fff'), fill(oval(-4.2, -15.3, 2.1), INK), fill(oval(-3.6, -16.2, 0.7), '#fff'),
  line('M-5 19l-7 1M-3 23l-7 2', '#b98a5a', 2),
]

/* ---------- Small ones ---------- */

export const BEE = (t: number): Shape[] => {
  const beat = Math.sin(t * 60) * 2
  return [
    { ...both(`M-1 -6Q-10 ${-14 - beat} -5 ${-19 - beat}Q3 ${-17 - beat} 1 -6ZM2 -6Q3 ${-18 + beat} 9 ${-18 + beat}Q12 ${-12 + beat} 4 -6Z`, '#eef8ff', '#a9c4da', 1), o: 0.92 },
    fill('M-11 -2L-16 0L-11 2Z', INK), both(oval(0, 0, 12, 8.5), '#ffd24d', '#8a5a2a', 1.5), line('M-7 -6.500Q-5 0 -7 6.500M-1 -8Q1 0 -1 8', '#5a3c2c', 3), fill(oval(-3, -5, 6, 1.6), '#fff', 0.45),
    line('M6 -7Q7 -13 11 -13M9 -5.500Q12 -10 15 -9', '#5a3c2c', 1.4), fill(`${oval(11.4, -13, 1.5)}${oval(15.2, -9, 1.5)}`, '#5a3c2c'),
    fill(oval(6.8, -1.6, 2.5, 3), '#fff'), fill(oval(7.4, -1.4, 1.6, 2), INK), fill(oval(7.9, -2.1, 0.6), '#fff'), line('M7 4q2 1.200 3.500 -0.800', INK, 1.2), fill(oval(4.6, 3.2, 1.8, 1.2), PINK, 0.8),
  ]
}
const darker: Record<string, string> = { '#ff9f6b': '#d8703c', '#ffd05c': '#d99a2c', '#ff8fb1': '#d1648a' }
/** Looks to the left, 40 long; `wave` moves the fin */
export const FISH = (f: string, wave = 0): Shape[] => {
  const edge = darker[f] ?? '#b06a4a'
  return [
    both('M11 0Q17 -9 25 -9Q21 0 25 9Q17 9 11 0Z', f, edge, 1.4), line('M16 -2l5 -3M16 2l5 3', edge, 1.1), both('M-5 -8Q2 -16 9 -11L8 -5Z', f, edge, 1.3),
    both('M-17 0Q-2 -13 14 0Q-2 13 -17 0Z', f, edge, 1.5), fill('M-14 2Q-2 10 11 1Q-2 6 -14 2Z', '#fff', 0.45), line('M-2 -5q3 2.500 0 5M3 -5q3 2.500 0 5M3 1q3 2 0 4M8 -2.500q2 2 0 4', edge, 1.1, 0.8),
    both(`M0 3Q6 ${6 + wave} 3 ${10 + wave}Q-2 ${8 + wave} -2 3Z`, f, edge, 1.2), fill(oval(-9, -2, 3.4), '#fff'), fill(oval(-9.8, -1.8, 2), INK), fill(oval(-9.2, -2.6, 0.7), '#fff'), line('M-16 2.500q2 1.500 4 0.500', INK, 1.2),
  ]
}
/** Its feet at 0,0, looks to the left */
export const BEETLE = (awake: number): Shape[] => [
  line('M-9 -2l-5 4M0 -1v4M9 -2l5 4', INK, 2), line('M-17 -10Q-19 -18 -24 -18M-12 -11Q-12 -19 -8 -21', '#3f4a94', 1.5), fill(`${oval(-24, -18, 1.7)}${oval(-8, -21, 1.7)}`, '#3f4a94'),
  both('M-13 0Q-13 -16 1 -16Q15 -16 15 0Z', '#6f7fd0', '#3f4a94', 1.6), line('M1 -16V0', '#3f4a94', 1.5), fill(`${oval(-6, -9, 2)}${oval(-5, -3.5, 1.6)}${oval(7, -10, 2)}${oval(9, -4, 1.8)}`, '#a9b6f2'), line('M-8 -13Q-4 -15 -2 -14.500M5 -14.500Q9 -13.500 11 -10.500', '#c9d2fb', 1.6),
  both(oval(-14, -5, 7), '#4f5ba8', '#3f4a94', 1.4),
  ...(awake > 0.5 ? [fill(`${oval(-17, -6, 2.5, 2.9)}${oval(-11.5, -6, 2.5, 2.9)}`, '#fff'), fill(`${oval(-17.4, -5.8, 1.4)}${oval(-11.9, -5.8, 1.4)}`, INK), line('M-16 -1.500q1.800 1.400 3.600 0', '#fff', 1.2)] : [line('M-19.500 -5q2 2 4 0M-13.500 -5q2 2 4 0', '#fff', 1.4)]),
]
/** Hangs by the feet at 0,0 with the head down */
export const BAT = (open: boolean, sway: number): Shape[] => {
  const edge = '#4d3f78'
  return [
    line('M-3 0V6M3 0V6M-5 1h3M2 1h3', INK, 1.8), both(oval(0, 19, 7, 14), '#9a89c8', edge, 1.4),
    // wrapped in the wings
    both(`M-1 5Q-14 8 -12 29Q-9 36 -5 32Q-3 36 ${sway * 0.6} 33Q${-3 + sway} 20 -1 5ZM1 5Q14 8 12 29Q9 36 5 32Q3 36 ${sway * 0.6} 33Q${3 + sway} 20 1 5Z`, '#6a5a96', edge, 1.6), line('M-3 9Q-10 16 -8 30M3 9Q10 16 8 30', '#8f7fbe', 1.3),
    both('M-7 42L-10.500 53L-2 46.500ZM7 42L10.500 53L2 46.500Z', '#8574b5', edge, 1.4), fill('M-6.500 45L-8.500 50L-4 46.500ZM6.500 45L8.500 50L4 46.500Z', '#e2b6d6'), both(oval(0, 39, 8.5, 7.5), '#8574b5', edge, 1.6),
    ...(open ? [fill(oval(-3.2, 39.5, 2.8), '#fff'), fill(oval(-3, 39, 1.6), INK)] : [line('M-5.500 39q2.200 -2.200 4.400 0', INK, 1.5)]), line('M1.200 39q2.200 -2.200 4.400 0', INK, 1.5),
    fill(`${oval(-6, 36, 1.6, 1.1)}${oval(6, 36, 1.6, 1.1)}`, PINK, 0.7), fill(oval(0, 36.5, 1.5, 1.1), INK), fill('M-2.400 34L-1.600 32L-0.800 34ZM0.800 34L1.600 32L2.400 34Z', '#fff'),
  ]
}
/** The little worm who lives in the apple, in a nightcap */
export const WORM: Shape[] = [
  both('M-7.500 0Q-9 -25 0 -26Q9 -25 7.500 0Z', '#a8dc6a', '#5f9a3f', 1.5), line('M-7 -3.500q7 3 14 0M-7.300 -8.500q7.300 3 14.600 0', '#7cb84c', 1.5), ...bright(-19, 3.6, 0, 2), blush(-14.5, 5.4), line('M-2.500 -14.500q2.500 2.500 5 0', INK, 1.4),
  both('M-9 -23Q-4 -37 14 -31Q8 -28 9 -22Q0 -27 -9 -23Z', '#7f9be8', '#5670bc', 1.4), line('M-3 -31.500Q-1 -28 -1 -25M5 -33Q5 -28 5 -24.500', '#c9d6fb', 1.6), both(oval(15, -30, 3.2), '#fff', '#c3cde6', 1),
]
export const DRAGONFLY = (w: number): Shape[] => {
  const beat = Math.sin(w * 30) * 2
  return [
    { ...both(`M1 -3Q-10 ${-20 - beat} -5 ${-22 - beat}Q4 ${-20 - beat} 4 -3ZM5 -3Q4 ${-21 + beat} 11 ${-21 + beat}Q14 ${-14 + beat} 7 -3Z`, '#f2fbff', '#8fc4de', 1), o: 0.85 },
    line('M-20 3L3 -1', '#2f78a8', 4.4), line('M-20 3L3 -1', '#58b4e4', 2.6), line('M-15 0.500v3.200M-10.500 -0.500v3.200M-6 -1.300v3.200', '#2f78a8', 1.2), both(oval(6, -2, 6, 4.4), '#4aa3d6', '#2f78a8', 1.2), line('M4 2l-1 4M8 2v4', '#2f78a8', 1.2),
    both(oval(14, -3, 4.8), '#4aa3d6', '#2f78a8', 1.2), fill(oval(15.4, -4.2, 2.6), '#fff'), fill(oval(16, -4, 1.5), INK),
  ]
}
