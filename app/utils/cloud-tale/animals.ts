import type { Shape } from '../stage'
import { bright } from '../forest-kit/animals'
import { both, box, fill, line, oval } from '../stage'

/**
 * Who lives in the cloud city, drawn as the forest animals are (forest-kit/animals.ts): an outline of their own colour, a light in the eyes,
 * feathers or wool, feet, and a plain smile. The feet, the face, the hands and the size stay where the scenes expect them.
 */
const INK = '#3b2a4f'
const PINK = '#ff8fb1'
const WHITE = '#fff'
const FEATHERS = '#b4bfdb'

export type Look = 'calm' | 'happy' | 'wow' | 'sad' | 'asleep'
const blush = (y: number, dx: number, x = 0, r = 3.6): Shape => fill(`${oval(x - dx, y, r, r * 0.66)}${oval(x + dx, y, r, r * 0.66)}`, PINK, 0.65)
const whiskers = (y: number, dx: number, long: number, c: string, x = 0): Shape => line([-1, 1].map(d => `M${x + d * dx} ${y - 1}l${d * long} -2M${x + d * dx} ${y + 1.5}l${d * long} 1.5`).join(''), c, 1.1)
/** The eye of somebody seen from the side */
const eye = (x: number, y: number, r: number, look: Look | 'afraid' = 'calm'): Shape[] => look === 'happy' || look === 'asleep'
  ? [line(`M${x - r * 1.7} ${y}q${r * 1.7} ${look === 'happy' ? -r * 2 : r * 2} ${r * 3.4} 0`, INK, r * 0.9)]
  : look === 'afraid'
    ? [line(`M${x - r * 1.6} ${y - r}l${r * 2.8} ${r * 1.2}l${-r * 2.8} ${r * 1.2}`, INK, r * 0.95)]
    : [fill(oval(x, y, r * (look === 'wow' ? 1.2 : 1), r * (look === 'wow' ? 1.6 : 1.3)), INK), fill(oval(x + r * 0.35, y - r * 0.5, r * 0.42), WHITE)]
/** Two eyes, or two arcs when somebody is glad or asleep */
const looks = (y: number, dx: number, look: Look, r = 3): Shape[] => look === 'happy' || look === 'asleep'
  ? [line([-dx, dx].map(x => `M${x - r * 1.4} ${y}q${r * 1.4} ${look === 'happy' ? -r * 1.8 : r * 1.7} ${r * 2.8} 0`).join(''), INK, r * 0.8)]
  : bright(y, dx, 0, look === 'wow' ? r * 1.15 : r)

/* ---------- The birds, all looking to the right ---------- */

/** With a blue kerchief, unless she is a painted one (`f`) */
export const GOOSE = (step: number, o: { flap?: number, mood?: 'calm' | 'happy' | 'asleep', f?: string } = {}): Shape[] => {
  const a = Math.sin(step) * 6
  const up = o.flap ?? 0
  const f = o.f ?? '#ffffff'
  const foot = (x: number) => `M${x - 2} -3L${x + 8} -1.500Q${x + 9} 1 ${x + 6} 1H${x - 3}Z`
  return [
    line(`M-3 -10L${-3 + a} -2M4 -10L${4 - a} -2`, '#e8893a', 3), both(`${foot(-3 + a)}${foot(4 - a)}`, '#ffa94f', '#d97f2b', 1.2),
    both('M-12 -12L-29 -16L-25 -20L-34 -24L-27 -26L-31 -32Q-20 -31 -10 -25Z', f, FEATHERS, 1.6), both('M-25 -24L-17 -12Q-12 -4 2 -5Q17 -7 17 -18Q16 -28 2 -27Q-12 -27 -25 -24Z', f, FEATHERS, 1.8),
    fill('M-17 -12Q-11 -5 2 -5.500Q15 -7 16 -16Q8 -9 -4 -9Q-12 -9 -17 -12Z', '#8fa3d4', 0.2), line('M8 -17q2 2 4 0M11 -12.500q2 2 4 0M4 -12q2 2 4 0', FEATHERS, 1.2),
    line('M10 -20Q18 -27 15 -40', FEATHERS, 11.6), line('M10 -20Q18 -27 15 -40', f, 8.4), line('M13 -50q-2 -4 -5 -3.500M16 -51q0 -4 -2.500 -5.500', FEATHERS, 1.6), both(oval(17, -44, 8.4, 7.4), f, FEATHERS, 1.8), line('M12 -37.500Q16 -34.500 20 -37', f, 3),
    both('M23.500 -48.500Q31 -48 36 -43.500Q31 -39.500 23.500 -40Z', '#ffb24f', '#d97f2b', 1.3), line('M24.500 -43Q30 -41.500 34.500 -43.500', '#d97f2b', 1.1), fill(oval(27, -46, 0.8), '#b5661f'),
    ...eye(18.5, -46, 1.9, o.mood), fill(oval(15, -41, 2.8, 1.9), PINK, 0.65),
    ...(o.f ? [] : [both('M9 -28L0 -31L2 -23Z', '#6fa3e4', '#4877b8', 1.2), both('M7 -29Q14 -23.500 21 -29L20.500 -23.500Q14 -18.500 8 -23.500Z', '#8fbdf2', '#4877b8', 1.3), fill(`${oval(11.5, -24, 1)}${oval(15.5, -23.4, 1)}`, WHITE)]),
    both(`M-14 -22Q-12 ${-30 - up * 22} ${6 - up * 18} ${-24 - up * 30}Q10 -14 -4 -12Q-12 -14 -14 -22Z`, '#eef2fc', FEATHERS, 1.6), line(`M-10 ${-20 - up * 10}q6 3 ${12 - up * 8} ${-up * 9}M-8 ${-16.5 - up * 5}q5 2.500 ${10 - up * 5} ${-up * 4}`, FEATHERS, 1.3),
  ]
}
/** The young stork: `wing` −1…1 down and up, `legs` — where they are; feet at 0,0 */
export const STORK = (o: { wing?: number, legs?: 'stand' | 'back' | 'ahead' | 'one', mood?: 'calm' | 'happy' | 'asleep' | 'afraid' | 'wow', step?: number } = {}): Shape[] => {
  const a = Math.sin(o.step ?? 0) * 8
  const legs = o.legs ?? 'stand'
  const fly = o.wing !== undefined
  const wing = o.wing ?? 0
  const [red, dark, rim] = ['#f0616d', '#4a4262', '#7a709c']
  const knees = legs === 'stand' ? `${oval(-6 + a * 0.5, -18, 3)}${oval(5 - a * 0.5, -18, 3)}` : legs === 'one' ? `${oval(0, -18, 3)}${oval(14, -20, 3)}` : ''
  return [
    line(legs === 'stand' ? `M-6 -34L${-6 + a} -2h9M${-6 + a} -2h-3M5 -34L${5 - a} -2h9M${5 - a} -2h-3` : legs === 'one' ? 'M0 -34V-2h10M0 -2h-4M6 -34L14 -20L2 -17' : legs === 'ahead' ? 'M-4 -34L10 -4h10M6 -36L24 -8h10' : 'M-12 -40L-50 -34l-3 -7M-12 -36L-48 -26l-4 -7', red, 3.8), ...(knees ? [fill(knees, red)] : []),
    both('M-20 -55L-38 -50L-33 -45L-41 -40L-33 -37L-35 -31L-16 -36Z', dark, rim, 1.3), both('M-30 -48Q-24 -66 0 -64Q22 -62 22 -48Q18 -32 -4 -32Q-24 -32 -30 -48Z', WHITE, FEATHERS, 1.9), fill('M-26 -42Q-16 -32 -4 -32Q16 -33 21 -46Q10 -38 -4 -38Q-18 -37 -26 -42Z', '#8fa3d4', 0.2),
    line('M14 -54Q26 -62 22 -78', FEATHERS, 12.8), line('M14 -54Q26 -62 22 -78', WHITE, 9.4),
    // the long feathers of the breast
    both('M10 -56Q22 -56 24 -42L19 -45L17 -37L12 -42L8 -37Q4 -48 10 -56Z', WHITE, FEATHERS, 1.3), line('M10 -57Q17 -60 21 -57', WHITE, 4),
    line('M18 -93q-5 -7 -11 -6M22 -94.500q-3 -8 -9 -9M15 -89q-5 -4 -9 -2', FEATHERS, 2.2), both(oval(24, -84, 11.2, 10.2), WHITE, FEATHERS, 1.9), line('M18 -75Q23 -72 27 -75', WHITE, 3),
    both('M32.500 -89.500Q48 -87 61 -79Q47 -75.500 32.500 -77Z', red, '#c9434f', 1.5), line('M33.500 -81.500Q46 -80 58 -79.500', '#c9434f', 1.2), fill(oval(38, -85, 1), '#a93343'),
    ...eye(26, -86, 2.5, o.mood), fill(oval(21, -79, 3.6, 2.4), PINK, 0.65),
    ...(fly
      ? [
          both(`M-14 -54Q-26 ${-58 - wing * 44} -44 ${-54 - wing * 60}Q-40 ${-40 - wing * 30} 10 -42Z`, WHITE, FEATHERS, 1.9), line(`M-6 -48Q-18 ${-50 - wing * 22} -26 ${-50 - wing * 36}M2 -46Q-12 ${-46 - wing * 14} -22 ${-46 - wing * 24}`, FEATHERS, 1.4),
          both(`M-30 ${-56 - wing * 52}Q-38 ${-57 - wing * 58} -47 ${-55 - wing * 63}Q-50 ${-50 - wing * 54} -45 ${-48 - wing * 47}Q-46 ${-44 - wing * 39} -38 ${-45 - wing * 34}Q-36 ${-41 - wing * 24} -26 ${-46 - wing * 18}Z`, dark, rim, 1.2),
        ]
      : [both('M-32 -46Q-18 -60 6 -54Q8 -40 -10 -38Q-24 -38 -32 -46Z', '#f2f5fd', FEATHERS, 1.7), line('M-13 -52q5 4 11 3M-11 -47q5 3 10 2', FEATHERS, 1.3), both('M-37 -45Q-28 -51 -18 -50Q-12 -46 -12 -38.500Q-17 -35.500 -21 -38.500Q-24 -35 -28 -38.500Q-32 -37 -37 -45Z', dark, rim, 1.2)]),
  ]
}
/** The pelican taxi sits low, its beak is a boat. The bag itself is drawn over the passengers */
export const PELICAN = (open: number, wing: number, happy = false): { far: Shape[], near: Shape[] } => ({
  far: [
    both('M-32 -20L-47 -24L-42 -29L-52 -34L-43 -37L-46 -44L-24 -42Z', WHITE, FEATHERS, 1.8), both('M-36 -22Q-32 -48 -6 -46Q20 -46 22 -22Q18 -1 -8 -1Q-30 -2 -36 -22Z', WHITE, FEATHERS, 2.2), fill('M-32 -14Q-24 -3 -8 -2Q14 -3 20 -18Q8 -8 -8 -8Q-24 -8 -32 -14Z', '#8fa3d4', 0.2),
    line('M10 -34Q22 -42 18 -58', FEATHERS, 18.6), line('M10 -34Q22 -42 18 -58', WHITE, 15), line('M9 -44q3 2.500 6 0M12 -37q3 2.500 6 0', FEATHERS, 1.3),
    both(`M18 -58L${30 + Math.cos(open) * 96} ${-52 - Math.sin(open) * 96}L24 -40Z`, '#ffc46b', '#ee9c3f', 2.2),
    line('M10 -73q-8 -8 -14 -5M14 -75q-5 -9 -11 -8M7 -69q-6 -4 -11 -1', FEATHERS, 2.6), both(oval(18, -62, 15, 13), WHITE, FEATHERS, 2), ...eye(20, -64, 3.1, happy ? 'happy' : 'calm'), fill(oval(14, -56, 4, 2.8), PINK, 0.65),
    // a taxi has a sign
    both(box(6, -82, 25, 8, 2), '#ffd34d', '#d99a2b', 1.5), fill([0, 1, 2, 3].map(i => `M${9 + i * 5.2} ${i % 2 ? -78 : -80.5}h3v2.500h-3Z`).join(''), '#5a4a6b', 0.7),
  ],
  near: [
    both('M20 -38Q60 -30 126 -34Q124 -8 92 -5Q44 0 26 -18Z', '#ffc46b', '#ee9c3f', 2.2), line('M40 -24Q70 -18 108 -24', '#ee9c3f', 2, 0.6), line('M34 -30Q70 -25 118 -29', '#ffe2ae', 3, 0.9), fill([0, 1, 2, 3].map(i => `M${60 + i * 11} -17h5.500v5h-5.500Z`).join(''), '#5a4a6b', 0.55),
    both(`M-24 -34Q-30 ${-40 - wing * 52} -52 ${-28 - wing * 62}Q-44 ${-12 - wing * 20} 8 -18Z`, '#eef2fc', FEATHERS, 2), line(`M-16 ${-29 - wing * 8}Q-26 ${-28 - wing * 30} -38 ${-26 - wing * 44}M-8 ${-25 - wing * 4}Q-22 ${-21 - wing * 18} -36 ${-20 - wing * 30}`, FEATHERS, 1.5),
  ],
})
/** A sparrow looking right, feet at 0,0; `apron` for the cooks and the painter */
export const SPARROW = (o: { wing?: number, apron?: string, mood?: 'calm' | 'happy', hop?: number } = {}): Shape[] => {
  const up = o.wing ?? 0
  return [
    line('M-4 -6V0M4 -6V0M-6 0H-1M2 0H7', '#d98a3e', 2), both('M-9 -17L-25 -22L-22 -17.500L-27 -14L-20 -11.500L-9 -10Z', '#8a6f86', '#8f6750', 1.2), both(oval(0, -15, 14, 12), '#b7896a', '#8f6750', 1.6), fill(oval(4, -10.5, 8.5, 7), '#fff1dc'), line('M1 -8q1.500 1.500 3 0M5 -6.500q1.500 1.500 3 0', '#b7896a', 1.1, 0.7),
    // a cap of darker feathers and a light cheek
    fill('M-10 -23Q-3 -29.500 7 -26Q12.500 -23 13.500 -18.500Q6 -23.500 -2 -21.500Q-7 -20.500 -10 -23Z', '#8f6750'), line('M-1 -27q0 -3 -3 -4M2 -27.500q1.500 -2 0.500 -4', '#8f6750', 1.6), fill(oval(4, -15, 5.4, 4.2), '#fff1dc'),
    ...(o.apron ? [both('M-4 -13H11L12 -4Q3 0 -6 -4Z', o.apron, WHITE, 1.4), line('M-4 -13L-9 -18', WHITE, 1.4), line('M1 -8H7V-5', WHITE, 1.1)] : []),
    both('M12 -19.500Q17 -18.500 21.500 -15.500Q17 -12.500 12 -12.500Z', '#ffb347', '#d98a2b', 1.1), line('M12.500 -15.500H19.500', '#d98a2b', 0.9), ...eye(7.2, -19, 2.1, o.mood), fill(oval(3, -13.5, 2.9, 2), PINK, 0.65),
    both(`M-7 -16Q-12 ${-16 - up * 14} -20 ${-11 - up * 16}Q-10 -4 2 -10Z`, '#9b7660', '#8f6750', 1.4), line(`M-14 ${-11.5 - up * 11}Q-9 ${-9 - up * 5} -3 -10`, '#fff1dc', 1.6),
  ]
}

/* ---------- Sheep ---------- */

const curl = (x: number, y: number, s: number) => `M${x} ${y}q${2.4 * s} ${-5 * s} ${6.6 * s} ${-1.6 * s}q${1.8 * s} ${4 * s} ${-2.4 * s} ${4.6 * s}q${-3 * s} ${0.2 * s} ${-2.2 * s} ${-2.6 * s}`
/** `wool` 0–1: from a slim lamb to a ball that sees nothing; looks to the right, feet at 0,0 */
export const SHEEP = (wool = 0.2, mood: Look = 'calm', step = 0, cap = false): Shape[] => {
  const r = 14 + wool * 24
  const y = -(13 + r * 0.86)
  const a = Math.sin(step) * 5
  const hx = r * 0.72 + 5
  const n = 9
  const ring = (g: number) => Array.from({ length: n }, (_, i) => oval(Math.cos((i / n) * 6.283) * r, y + Math.sin((i / n) * 6.283) * r * 0.74, 7.5 + g + wool * 8)).join('')
  const s = 0.7 + wool * 0.6
  const shut = mood === 'happy' || mood === 'asleep'
  return [
    line(`M-9 -14L${-9 + a} -2M-2 -14L${-2 - a} -2M6 -14L${6 + a} -2M12 -14L${12 - a} -2`, '#6d5f80', 4.6), line(`M${-9 + a} -2.500v1M${-2 - a} -2.500v1M${6 + a} -2.500v1M${12 - a} -2.500v1`, '#4f4462', 5),
    fill(ring(1.7), '#c3cbe6'), fill(`${ring(0)}${oval(0, y, r, r * 0.8)}`, WHITE), fill(`M${-r * 0.95} ${y + r * 0.42}Q0 ${y + r * 1.25} ${r * 0.95} ${y + r * 0.42}Q0 ${y + r * 0.85} ${-r * 0.95} ${y + r * 0.42}Z`, '#8fa3d4', 0.16),
    line([[-0.7, -0.1], [-0.28, -0.48], [-0.34, 0.3]].map(([x, d]) => curl(x! * r, y + d! * r, s)).join(''), '#ccd4ec', 1.7),
    // one soft ear, a round face without a nose, as simple as at first
    both(`M${hx - 8} ${y - 3}Q${hx - 20} ${y - 6} ${hx - 18} ${y + 4}Q${hx - 12} ${y + 5} ${hx - 7} ${y + 2}Z`, '#c9aab4', '#a98a99', 1.3), both(oval(hx, y, 10, 11.5), '#f4d9cf', '#d3aaa4', 1.8),
    ...(shut ? [line([-4, 4].map(d => `M${hx + 1 + d - 2.9} ${y - 1}q2.900 ${mood === 'happy' ? -3.8 : 3.8} 5.8 0`).join(''), INK, 1.9)] : bright(y - 1, 4, hx + 1, mood === 'wow' ? 2.6 : 2.2)),
    fill(`${oval(hx - 5.6, y + 3.6, 2.6, 1.8)}${oval(hx + 7.4, y + 3.6, 2.4, 1.8)}`, PINK, 0.6),
    mood === 'wow' ? fill(oval(hx + 1, y + 5.6, 1.8, 2.3), INK) : line(mood === 'sad' ? `M${hx - 1.8} ${y + 6.4}q2.800 -2.800 5.600 0` : `M${hx - 1.8} ${y + 4}q2.800 3 5.600 0`, INK, 1.8),
    ...(cap
      ? [both(`M${hx - 9} ${y - 8}Q${hx - 12} ${y - 24} ${hx - 22} ${y - 24}Q${hx + 4} ${y - 28} ${hx + 9} ${y - 8}Z`, '#8fb4ef', '#5f86c6', 1.5), line(`M${hx - 13} ${y - 22}Q${hx - 5} ${y - 20} ${hx - 3} ${y - 10}M${hx - 5} ${y - 24}Q${hx + 2} ${y - 20} ${hx + 4} ${y - 10}`, '#dbe7fb', 2.2), both(box(hx - 11, y - 11, 22, 5, 2.5), WHITE, '#b9c4e2', 1.2), both(oval(hx - 22, y - 24, 4.4), WHITE, '#b9c4e2', 1.2)]
      : [fill(`${oval(hx - 6, y - 10, 6.3)}${oval(hx, y - 12, 6.8)}${oval(hx + 6, y - 10, 5.8)}`, '#c3cbe6'), fill(`${oval(hx - 6, y - 10, 5)}${oval(hx, y - 12, 5.5)}${oval(hx + 6, y - 10, 4.5)}${oval(hx, y - 9, 7, 3)}`, WHITE), line(curl(hx - 1, y - 11.500, 0.55), '#ccd4ec', 1.4)]),
  ]
}

/* ---------- The neighbours, all facing us ---------- */

/** Пандочка: round and soft. Her patches are light and her eyes are big with a light in them: black patches with white dots looked frightening */
export const PANDA = (o: { mood?: 'calm' | 'happy' | 'sad' | 'wow', arms?: number, sit?: boolean } = {}): Shape[] => {
  const up = o.arms ?? 0
  const mood = o.mood ?? 'calm'
  const [dark, rim, white, edge] = ['#6b6186', '#4e4668', '#fcf9f7', '#b9aec8']
  const hand = (d: number) => ({ x: d * 28, y: -24 - up * 44 })
  const arms = `M-21 -42Q-35 ${-36 - up * 22} ${hand(-1).x} ${hand(-1).y}M21 -42Q35 ${-36 - up * 22} ${hand(1).x} ${hand(1).y}`
  return [
    ...(o.sit ? [both(`${oval(-16, -7, 12, 9)}${oval(16, -7, 12, 9)}`, dark, rim, 1.6), fill(`${oval(-16, -5.5, 5, 3.6)}${oval(16, -5.5, 5, 3.6)}${[-1, 1].flatMap(d => [-4.6, 0, 4.6].map(x => oval(d * 16 + x, -11.6, 1.6))).join('')}`, '#a598b5')] : [both(`${oval(-13, -7, 12, 8.5)}${oval(13, -7, 12, 8.5)}`, dark, rim, 1.6), line('M-17 -2v2.500M-13 -1.500v3M-9 -2v2.500M17 -2v2.500M13 -1.500v3M9 -2v2.500', rim, 1.3)]),
    both(oval(0, -31, 27, 26), white, edge, 1.9), fill('M-24 -20Q0 6 24 -20Q0 -8 -24 -20Z', '#8f83b0', 0.16), line('M-7 -24l3 3.500l3 -3.500M2 -18l3 3.500l3 -3.500M-10 -14l3 3l3 -3', edge, 1.5), both('M-26 -38Q-22 -50 0 -52Q22 -50 26 -38Q22 -31 0 -35Q-22 -31 -26 -38Z', dark, rim, 1.2),
    line(arms, rim, 14), line(arms, dark, 11.2), line([-1, 1].map(d => `M${hand(d).x - 3} ${hand(d).y + (up > 0.5 ? -4.5 : 4)}v${up > 0.5 ? -2 : 2}M${hand(d).x + 1.5} ${hand(d).y + (up > 0.5 ? -5 : 4.500)}v${up > 0.5 ? -2 : 2}`).join(''), rim, 1.3),
    both(`${oval(-20, -80, 8.2)}${oval(20, -80, 8.2)}`, dark, rim, 1.6), fill(`${oval(-19.5, -79.5, 4)}${oval(19.5, -79.5, 4)}`, '#8377a0'),
    // a broad head with fur on the cheeks
    both('M0 -86Q23 -86 27.500 -68Q28.500 -63 28 -60L30 -57L26.500 -55.500Q22 -45 0 -45Q-22 -45 -26.500 -55.500L-30 -57L-28 -60Q-28.500 -63 -27.500 -68Q-23 -86 0 -86Z', white, edge, 1.9), line('M-4 -85.500l-1 -3.500M0 -86l1 -4M4 -85.500l3 -2.500', edge, 1.6),
    fill('M-15 -73.500Q-8 -74.500 -6.500 -68Q-6 -61 -12 -57.500Q-19 -54.500 -21.500 -60Q-22 -69 -15 -73.500ZM15 -73.500Q8 -74.500 6.500 -68Q6 -61 12 -57.500Q19 -54.500 21.500 -60Q22 -69 15 -73.500Z', '#8a7fa6'),
    ...(mood === 'happy'
      ? [line('M-17.500 -64q4.200 -5 8.400 0M9 -64q4.200 -5 8.400 0', WHITE, 2.3)]
      : [fill(`${oval(-12.8, -65, 3.7, mood === 'wow' ? 5.1 : 4.4)}${oval(12.8, -65, 3.7, mood === 'wow' ? 5.1 : 4.4)}`, '#2c2140'), fill(`${oval(-11.5, -67, 1.5)}${oval(14.1, -67, 1.5)}`, WHITE)]),
    ...(mood === 'sad' ? [line('M-17 -76l7 -2.500M17 -76l-7 -2.500', edge, 1.8)] : []), fill(oval(0, -54.5, 9.500, 6.500), '#efe8f2'), both('M-4.600 -59.500Q0 -62 4.600 -59.500Q3.500 -55 0 -55Q-3.500 -55 -4.600 -59.500Z', '#4c4262', '#2c2140', 0.8), fill(oval(-1.4, -59.2, 1.3, 0.8), WHITE, 0.8), ...(mood === 'wow' ? [] : [line('M0 -55v2', INK, 1.5)]),
    mood === 'wow' ? fill(oval(0, -50.3, 2.2, 2.6), INK) : line(mood === 'sad' ? 'M-4 -49.500q4 -3.500 8 0' : 'M-5 -53Q0 -48 5 -53', INK, 1.9),
  ]
}
/** A hamster in an apron: small, with full cheeks */
export const HAMSTER = (look: Look = 'calm', wave = 0): Shape[] => {
  const [fur, edge, cream] = ['#efb673', '#a86f3c', '#fff3df']
  const hand = { x: 22 + wave * 8, y: -10 - wave * 30 }
  return [
    both(`${oval(-9, -2.5, 7.5, 3.8)}${oval(9, -2.5, 7.5, 3.8)}`, '#ffc3b0', '#c98468', 1.4), line('M-12 -3v2.500M-8 -2.500v2.500M12 -3v2.500M8 -2.500v2.500', '#c98468', 1), both(`${oval(-14, -47, 7)}${oval(14, -47, 7)}`, '#e8a865', edge, 1.7), fill(`${oval(-14, -46.5, 3.9)}${oval(14, -46.5, 3.9)}`, '#ffc3b0'),
    both('M-21 -16Q-25 -50 0 -51Q25 -50 21 -16Q19 -2 0 -2Q-19 -2 -21 -16Z', fur, edge, 1.9), fill('M-15 -18Q-17 -34 0 -36Q17 -34 15 -18Q13 -3 0 -3Q-13 -3 -15 -18Z', cream), fill('M-5 -50.500Q0 -40 5 -50.500Z', '#c98a55'), line('M-2 -51q0 -3.500 2.500 -4.500M1.500 -51q1.500 -2.500 4 -2.500M-18 -30l3 1M18 -30l-3 1M-19 -25l3 0.500M19 -25l-3 0.500', edge, 1.5),
    // the apron with a pocket
    both('M-13 -17H13Q15 -5 0 -4Q-15 -5 -13 -17Z', '#8fd1f2', '#5598bf', 1.4), line('M-13 -17L-19 -22M13 -17L19 -22', '#5598bf', 1.8), both('M-5 -13H5V-9.500Q0 -6.500 -5 -9.500Z', '#c5e9fb', '#5598bf', 1.1),
    line('M-19 -21Q-27 -17 -22 -10', edge, 7.4), line('M-19 -21Q-27 -17 -22 -10', '#e8a865', 5), line(`M19 -21Q${27 + wave * 3} ${-17 - wave * 14} ${hand.x} ${hand.y}`, edge, 7.4), line(`M19 -21Q${27 + wave * 3} ${-17 - wave * 14} ${hand.x} ${hand.y}`, '#e8a865', 5), both(`${oval(-22, -9.5, 3.6)}${oval(hand.x, hand.y, 3.6)}`, '#ffc3b0', '#c98468', 1.2),
    fill(`${oval(-8, -27, 9.5, 6.6)}${oval(8, -27, 9.5, 6.6)}`, '#fff9ee'), ...looks(-35, 7.6, look, 3.1), blush(-27.5, 14, 0, 4.4), whiskers(-27, 9, 11, '#c9a27a'),
    both('M-2.800 -31.500Q0 -33.500 2.800 -31.500Q2 -28.500 0 -28.500Q-2 -28.500 -2.800 -31.500Z', '#e0798e', '#a84f66', 0.9), look === 'wow' ? both(oval(0, -23.5, 2.2, 2.7), '#d9647e', INK, 1.1) : line(look === 'sad' ? 'M-4 -22q4 -3 8 0' : 'M-4.400 -26.500q2.200 3.200 4.400 0q2.200 3.200 4.400 0', INK, 1.7),
    ...(look === 'wow' || look === 'sad' ? [] : [fill('M-1.700 -25H1.700V-22.300Q0 -21.500 -1.700 -22.300Z', WHITE)]),
  ]
}
/** A raccoon with a mask, a scarf and a ringed tail; `up` 0–1 — the arms are pulled up */
export const RACCOON = (look: Look = 'calm', up = 0, kick = 0): Shape[] => {
  const [fur, edge, dark] = ['#b9b2cc', '#7a7093', '#6a6084']
  const arms = `M-15 -30Q${-24 + up * 6} ${-22 - up * 22} ${-19 + up * 12} ${-13 - up * 62}M15 -30Q${24 - up * 6} ${-22 - up * 22} ${19 - up * 12} ${-13 - up * 62}`
  return [
    line('M14 -10Q38 -8 41 -28Q42 -39 34 -44', edge, 15.4), line('M14 -10Q38 -8 41 -28Q42 -39 34 -44', fur, 12.4), line('M24 -14.500l3 10M33 -19l8.500 7M35.500 -29l11.500 1M32 -40l10 -6', dark, 5), fill(oval(34, -44, 5.6), dark),
    line(`M-7 -8L${-8 - kick * 4} -2M7 -8L${8 + kick * 4} -2`, dark, 8), both(`${oval(-10 - kick * 4, -1.5, 6.4, 3.2)}${oval(10 + kick * 4, -1.5, 6.4, 3.2)}`, dark, '#4d4465', 1.3),
    both('M-17 -12Q-20 -38 0 -38Q20 -38 17 -12Q14 -3 0 -3Q-14 -3 -17 -12Z', fur, edge, 1.9), fill('M-10 -14Q-10 -28 0 -28Q10 -28 10 -14Q9 -5 0 -5Q-9 -5 -10 -14Z', '#f1edf7'), line('M-4 -20q2 2 4 0q2 2 4 0M-3 -13q1.500 2 3 0q1.500 2 3 0', '#c9c1da', 1.3),
    line(arms, edge, 8), line(arms, fur, 5.6), both(`${oval(-19 + up * 12, -13 - up * 62, 4)}${oval(19 - up * 12, -13 - up * 62, 4)}`, dark, '#4d4465', 1.2),
    both('M-21 -58Q-25 -76 -18 -79Q-9 -76 -5 -69ZM21 -58Q25 -76 18 -79Q9 -76 5 -69Z', fur, edge, 1.8), fill('M-18 -64Q-20 -73 -17 -75Q-12 -73 -9 -69ZM18 -64Q20 -73 17 -75Q12 -73 9 -69Z', '#ffc3d2'),
    // a scarf against the wind of the hill
    both('M-13 -39Q0 -32 13 -39L14 -33Q0 -26 -14 -33Z', '#8fd1f2', '#4f97bd', 1.4), both('M7 -34L15 -22L8 -20L3 -32Z', '#8fd1f2', '#4f97bd', 1.3), line('M9 -26l4 -1.500', WHITE, 1.6),
    both('M-24 -54Q-23 -73 0 -73Q23 -73 24 -54Q20 -36 0 -36Q-20 -36 -24 -54Z', fur, edge, 1.9), line('M-3 -72.500q0 -3.500 3 -4.500M1 -72.500q2 -2.500 4.500 -2.500', edge, 1.6), fill('M-20 -62Q-12 -68 -4 -62Q-2 -68 0 -70Q2 -68 4 -62Q12 -68 20 -62Q12 -64 3 -57H-3Q-12 -64 -20 -62Z', '#f1edf7'),
    fill('M-23 -55Q-15 -63 -4 -56Q-3 -47 -12 -45Q-21 -46 -23 -55ZM23 -55Q15 -63 4 -56Q3 -47 12 -45Q21 -46 23 -55Z', '#8b80a6'), fill(oval(0, -45, 10, 7.5), '#fbf8ff'),
    ...looks(-53.5, 10.6, look, 3.7), blush(-45, 17.5, 0, 4), whiskers(-44, 9, 11, edge), both('M-3.600 -49.500Q0 -52 3.600 -49.500Q2.700 -46 0 -46Q-2.700 -46 -3.600 -49.500Z', '#4a4060', INK, 0.8), fill(oval(-1.1, -49.2, 1, 0.6), WHITE, 0.85),
    look === 'wow' ? both(oval(0, -41, 2.2, 2.7), '#d9647e', INK, 1.1) : line(look === 'sad' ? 'M-4 -40.500q4 -3.500 8 0' : 'M-4.400 -44q2.200 3.200 4.400 0q2.200 3.200 4.400 0', INK, 1.7),
  ]
}

/** Grandmother Петелька: a hen with glasses who sits on her nest and knits. `click` — the needles go, `up` 0–1 — she lifts a wing */
export const PETELKA = (look: Look = 'calm', click = 0, up = 0): Shape[] => {
  const a = Math.sin(click) * 7
  const [f, edge, wing] = ['#ff9a72', '#a8503f', '#ff8f66']
  return [
    // three round feathers of the tail
    both('M20 -22Q34 -50 44 -40Q48 -32 36 -26Q52 -30 50 -20Q46 -12 34 -16Q42 -10 36 -6Q28 -4 18 -12Z', '#e9785c', edge, 1.8), line('M30 -30Q36 -37 41 -36M33 -22Q41 -25 46 -21M30 -14Q34 -12 36 -9', edge, 1.4, 0.7),
    both('M-30 -14Q-34 -42 -10 -44Q-12 -66 4 -70Q24 -70 24 -50Q36 -40 34 -14Q30 -4 2 -4Q-26 -4 -30 -14Z', f, edge, 2), fill('M-22 -14Q-24 -32 -8 -36Q8 -34 12 -16Q8 -6 -4 -6Q-18 -6 -22 -14Z', '#ffd9b8'), line('M-17 -20q2.500 3 5 0q2.500 3 5 0q2.500 3 5 0M-14 -13q2.500 3 5 0q2.500 3 5 0', '#eeb08a', 1.4),
    both('M-4 -67Q-10 -80 -1 -79Q0 -88 7 -82Q14 -86 14 -77Q19 -76 15 -66Z', '#ff6b6b', '#c4434e', 1.5), line('M0 -73q0 -5 1.500 -7M7 -73q0 -5 0.500 -7', '#ffa3a3', 1.6),
    // a crocheted shawl with a fringe and a button
    both('M-14 -45Q4 -36 25 -46Q35 -38 36 -27Q24 -29 15 -27Q6 -25 -2 -29Q-14 -27 -25 -30Q-24 -41 -14 -45Z', '#cbb0f0', '#8a6bb8', 1.6), line('M-21 -35Q-10 -32 -2 -34Q8 -31 18 -33Q26 -35 33 -33', '#f0e6ff', 1.8), line('M-22 -30v3.500M-16 -29v3.500M-9 -28.500v3.500M20 -28v3.500M27 -28.500v3.500M33 -28v3.500', '#8a6bb8', 1.4), both(oval(-3, -39, 2.7), '#ffe08a', '#c98a2b', 1.1),
    both('M-9 -59Q-16 -57 -21 -53Q-15 -49 -9 -49Z', '#ffc94f', '#c98a2b', 1.4), line('M-18.500 -53.500H-10', '#c98a2b', 1), both(oval(-9.5, -44.5, 3.8, 5), '#ff6b6b', '#c4434e', 1.2),
    ...looks(-58, 8, look, 2.8).map(s => ({ ...s, d: s.d!.replace(/M(-?[\d.]+)/g, (_, x) => `M${(Number(x) + 3).toFixed(2)}`) })), { ...fill(`${oval(-5, -58, 7)}${oval(11, -58, 7)}`, '#dff0ff'), o: 0.28 }, line(`${oval(-5, -58, 7.4)}${oval(11, -58, 7.4)}M2 -59q1 -2 2 0M18 -60L25 -62`, '#5b8fd9', 2), line('M-9 -61.500l3 -2.500M7 -61.500l3 -2.500', WHITE, 1.3), fill(`${oval(17.5, -49.5, 4, 2.8)}${oval(-5, -48.5, 3, 2)}`, PINK, 0.6),
    // the nest
    both('M-44 -12Q-46 8 -24 8H26Q48 8 46 -12Q30 -4 0 -4Q-30 -4 -44 -12Z', '#d9a65f', '#96683a', 2.2), line('M-40 -5L-20 2M-30 -8L-4 4M-6 -5L18 4M10 -4L34 2M26 -7L42 -2M-26 5L-8 -4M14 5L30 -5', '#96683a', 1.8, 0.7), line('M-38 1L-22 6M-14 1L4 6M22 0L38 5M-44 -11l-6 -5M46 -11l6 -4M-36 7l-7 4M34 7l8 4', '#f0c88a', 1.8),
    // the wings and the needles
    ...(up > 0.05
      ? [both(`M17 -36Q${24 + up * 6} ${-46 - up * 22} ${38 + up * 6} ${-44 - up * 32}Q${50 + up * 6} ${-44 - up * 34} ${50 + up * 5} ${-33 - up * 26}Q${56 + up * 3} ${-26 - up * 22} ${47 + up * 5} ${-22 - up * 16}Q40 -14 21 -19Z`, wing, edge, 1.9), line(`M27 -31Q${34 + up * 4} ${-35 - up * 16} ${43 + up * 6} ${-36 - up * 26}M28 -25Q${36 + up * 4} ${-28 - up * 10} ${44 + up * 6} ${-28 - up * 18}`, edge, 1.3, 0.7)]
      : [line(`M-24 -${22 + a * 0.4}L4 ${-30 - a}M16 -${22 - a * 0.4}L-12 ${-30 + a}`, '#8f7a5a', 2.6), fill(`${oval(5, -31 - a, 2.2)}${oval(-13, -31 + a, 2.2)}`, '#ffd76b'), both('M20 -34Q30 -26 16 -18Q4 -18 6 -24Q14 -32 20 -34Z', wing, edge, 1.8), line('M19 -28Q18 -23 12 -21', edge, 1.2, 0.7)]),
  ]
}
