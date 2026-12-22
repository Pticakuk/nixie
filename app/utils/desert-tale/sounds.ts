import type { Cue, Sound } from '../voices'
import { C5, C6, E5, E6, G5, bell, boing, chew, creak, drip, gasp, giggle, hop, knock, pop, quiet, rustle, say, shimmer, sigh, slide, snore, splash, squeak, steps, tada, thud, times, tune, whoosh } from '../voices'

/** What is heard in the tale of the desert: the seconds are those of opening.ts and ending.ts. Nothing plays in the background, the rain is single drops */

/** A plucked string, and a short eastern tune on it with a little drum: the tale begins and ends with it */
const pluck = (f: number, length = 0.4): Sound => [{ freq: f, length, type: 'triangle', volume: 0.5 }, { freq: f * 2.01, length: length * 0.5, volume: 0.14 }]
const NOTES = [294, 311, 370, 392, 440, 392, 370, 294]
export const motif = (k = 1): Sound => quiet(k, [...times(NOTES.length, 0.17, i => pluck(NOTES[i]!, i === NOTES.length - 1 ? 0.9 : 0.35)), ...times(4, 0.34, i => quiet(0.35, knock(i % 2 ? 260 : 180)))])
/** Warm rain: a few drops, `n` of them */
const rain = (n: number, step: number, k = 0.35): Sound => times(n, step, i => quiet(k, drip(620 + ((i * 210) % 560))))
/** The spider throws her thread, and climbs it pull by pull */
const PULLS = [0, 1, 2, 3, 4, 5, 6].map((i): Cue => [13.2 + i * 0.42, quiet(0.5, squeak(620 + i * 70))])

export const OPENING_CUES: Cue[] = [
  [0.2, motif()], [0.6, rain(9, 0.22)], [1, giggle(700)], [1.8, times(3, 0.14, i => quiet(0.7, slide(180 + i * 40, 300 + i * 40, 0.12)))], [2.6, rain(9, 0.24, 0.28)], [2.9, quiet(0.35, rustle(0.5, 4200))], [4.5, giggle(820)],
  [5.3, slide(360, 720, 0.7)], [6.1, [...say(760, [1.3]), { freq: 1500, noise: true, length: 0.45, to: 600, q: 0.7, volume: 0.6, attack: 0.03 }]], [6.95, [...pop(420), ...quiet(0.7, shimmer(G5))]],
  // the water goes, the leaf hangs down, the web tears
  [8.7, quiet(0.6, slide(520, 230, 1.5))], [9.6, quiet(0.6, rustle(0.4, 5200))], [10, gasp(900)], [10.6, quiet(0.4, rustle(0.6, 4600))], [11.6, times(4, 0.2, i => quiet(0.5, knock(240 + (i % 2) * 40)))], [11.8, say(260, [1, 0.9, 1.15])],
  [12.4, steps(8, 0.13, 260)], [12.7, quiet(0.5, whoosh(0.3, 700, 1500))], [12.9, [...whoosh(0.3, 900, 400), ...rustle(0.4, 2400)]], [13, times(4, 0.17, () => quiet(0.4, whoosh(0.15, 380, 720)))], ...PULLS, [14.4, times(6, 0.35, () => quiet(0.4, rustle(0.16, 1900)))],
  [17.2, sigh(300)], [19, steps(10, 0.2, 330)], [21.2, say(480, [1, 1.3])], ...[0, 1, 2, 3, 4].map((i): Cue => [22.1 + i * 0.22, quiet(0.6, pop(420 + i * 50))]), [23.5, quiet(0.6, whoosh(0.5, 500, 1200))], [24, bell(G5, 0.6)], [24.3, rain(6, 0.2, 0.45)], [25.2, quiet(0.6, shimmer(C6))],
  [25.6, quiet(0.6, rustle(0.4, 2600))], [26.4, whoosh(0.5, 500, 1200)], [27, tada()], [27.3, whoosh(0.4, 700, 1900)], [27.6, [...knock(420), ...quiet(0.5, creak(220, 180, 0.3))]], [28.3, quiet(0.7, slide(360, 200, 0.6))], [29.2, quiet(0.7, snore())], [30.7, hop()], [31.3, steps(12, 0.16, 330)], [32.6, motif(0.8)],
]

export const ENDING_CUES: Cue[] = [
  [0.2, motif(0.6)], [0.5, quiet(0.7, steps(10, 0.32, 320))], [3.5, quiet(0.6, snore())], [5.4, say(480, [1, 1.3])], [6.4, gasp(820)], [6.7, quiet(0.7, shimmer(G5))], [7.7, say(460, [1, 1.35])],
  // the chain, the handle, and the water in her
  [8.4, times(7, 0.055, i => quiet(0.6, knock(900 + (i % 2) * 160)))], [8.8, bell(E6, 0.7)], [9.8, hop()], [10.1, creak(260, 210, 0.3)], [10.55, [...knock(620), ...quiet(0.5, creak(230, 200, 0.25))]], [11.5, [...knock(440), ...bell(E5, 0.5)]],
  [12, times(8, 0.14, i => [{ freq: 170 + ((i * 53) % 90), length: 0.13, to: 300 + ((i * 53) % 90), volume: 0.55 }])],
  [13.2, drip(700)], [13.6, drip(940)], [13.95, drip(620)], [14.2, hop()], [14.4, rain(9, 0.13)],
  [15.4, knock(560)], [15.95, knock(520)], [16.2, knock(600)], [16.95, say(300, [1, 1.25])], [17.6, [...knock(300), ...rustle(0.2, 2400)]], [17.9, say(520, [1.35])], [18.2, giggle(620)],
  // somebody runs under the sand
  [19.4, times(9, 0.2, i => quiet(0.3 + i * 0.05, rustle(0.13, 1500 + i * 60)))], [21.4, pop(520)], [21.6, say(820, [1, 1.3])], [22.4, [...whoosh(0.5, 500, 1900), ...rustle(0.5, 2200)]], [22.7, shimmer(C5)], [23.1, tune([C5, E5, G5, C6], 0.14, 0.4)],
  [23.8, boing(230)], [24.1, slide(520, 1050, 0.6)], [25.5, quiet(0.6, thud())],
  // round and round goes the thread, every round a little higher
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i): Cue => [25.75 + i * 0.28, quiet(0.6, pluck([392, 440, 494, 587, 659, 784, 880, 988][i]!, 0.3))]), [28, say(900, [1, 1.15, 1.3])], [28.2, quiet(0.6, shimmer(C6))],
  [28.8, pop(560)], [29.6, chew(6)], [30.8, quiet(0.6, slide(720, 380, 0.6))], [31.5, quiet(0.7, pop(420))],
  [31.35, times(5, 0.28, () => quiet(0.5, thud(0.7)))], [31.85, say(230, [1, 1.1, 1.3])], [32.9, [...knock(240), ...quiet(0.5, creak(180, 150, 0.3))]], [33.3, hop(240)], [34.4, boing(190)], [35.1, boing(260)], [35.3, slide(320, 860, 0.7)], [36.1, slide(860, 330, 0.75)],
  [36.9, [...splash(1.2), ...times(9, 0.1, i => quiet(0.5, drip(560 + ((i * 190) % 620))))]], [37.9, giggle(900)], [38.5, shimmer(C5)], [38.9, tune([C5, E5, G5, C6, E6], 0.16, 0.6)],
  [40, tada()], [40.9, giggle(700)], [41.2, giggle(1100)], [42.2, say(760, [1, 1.15, 1.3])], [42.7, motif()],
]
