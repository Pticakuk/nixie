import type { Cue, Sound, Soundscape } from './voices'
import { ENDING_CUES, OPENING_CUES } from './desert-tale/sounds'
import {
  A5, C5, C6, D5, D6, E5, E6, G5, bell, boing, chew, creak, drip, gasp, giggle, hop, knock, later, pop, quiet, rustle,
  say, shimmer, sigh, slide, snore, squeak, squish, steps, tada, thud, times, tune, whoosh,
} from './voices'

/**
 * What is heard in the desert (docs/worlds/desert-tale.md): sand whispers, little bells, round voices; nothing plays in the background.
 * The seconds are those of the drawings in desert-dawn.ts, desert-morning.ts, desert-heat.ts, desert-melons.ts, desert-canyon.ts, desert-town.ts, desert-cave.ts, desert-stars.ts
 * and, for the finales, desert-tale/gifts.ts. What the tale itself sounds like is in desert-tale/sounds.ts.
 */
const land = quiet(0.6, thud())
/** Ап-чхи: a breath of air, never a bang */
const sneeze = (k = 1): Sound => quiet(k, [{ freq: 520, length: 0.07, to: 700, type: 'triangle', volume: 0.4 }, { freq: 2600, at: 0.08, noise: true, length: 0.28, to: 900, q: 0.8, volume: 0.7, attack: 0.02 }])
const baa = (f: number): Sound => [{ freq: f, to: f * 0.92, length: 0.5, type: 'triangle', volume: 0.5, attack: 0.05, wobble: [11, 0.06] }]
/** A palm on a small drum */
const drum = (f: number): Sound => [{ freq: f, to: f * 0.8, length: 0.16, type: 'triangle', volume: 0.7 }, { freq: f * 4, noise: true, length: 0.03, volume: 0.25 }]
const pluck = (f: number, length = 0.4): Sound => [{ freq: f, length, type: 'triangle', volume: 0.5 }, { freq: f * 2.01, length: length * 0.5, volume: 0.14 }]
const rip: Sound = [{ freq: 1500, noise: true, length: 0.4, to: 3200, q: 1, volume: 0.5, attack: 0.05, wobble: [32, 0.5] }]
const DRUMS_AT = [0.5, 0.86, 1.22, 1.58]
/** A piece of the cloud: into the net, then up to the others — and as many notes as there are pieces now */
const LADDER = [C5, D5, E5, G5, A5, C6, D6, E6]
const GIFT = (at: number, pieces: number): Cue[] => [[at - 0.25, quiet(0.6, whoosh(0.3, 500, 1200))], [at, quiet(0.7, pop(360))], [at + 0.95, tune(LADDER.slice(0, pieces), 0.09, 0.35)]]

export const DESERT_SOUNDS = {
  /** Dawn: soft sand and the bells of the caravan */
  edge: {
    opening: OPENING_CUES,
    obstacles: [
      [[0.45, steps(6, 0.11, 240)], [1.12, hop()], [1.38, whoosh(0.95, 420, 1900)], [1.5, say(700, [1, 1.25, 1.5])], [2.3, rustle(0.35, 2400)]],
      [[0.1, rustle(0.5, 3000)], [0.48, hop()], [0.85, quiet(0.7, rustle(0.35, 2600))], [0.92, hop(340)], [1.35, hop(380)], [1.68, times(7, 0.09, i => quiet(0.5, knock(300 + (i % 2) * 60)))], [2.6, land]],
      [[0.45, boing(200)], [0.86, boing(260)], [1.28, boing(330)], [1.6, quiet(0.7, whoosh(0.45, 900, 2200))], [2.3, squeak(1200)]],
      [[0.15, quiet(0.6, rustle(0.4, 1500))], [0.9, squish(210)], [1.2, squish(250)], [1.5, squish(290)], [1.85, land], [2.3, quiet(0.7, say(420, [1, 1.2]))]],
      // down, up, back and out
      [[0.1, say(380, [1, 1.35])], [0.45, whoosh(0.5, 420, 1300)], [0.98, whoosh(0.4, 1200, 500)], [1.4, whoosh(0.6, 500, 1900)], [1.55, say(700, [1, 1.25, 1.5])], [2.35, land], [2.4, quiet(0.6, rustle(0.3, 2400))]],
      [[0.8, creak(150, 190, 0.35)], [1.02, sigh(300)], [1.3, creak(170, 230, 0.4)], [1.48, sigh(340)], [1.95, tune([C5, G5], 0.1, 0.3)], [2, times(6, 0.08, i => quiet(0.5, knock(260 + i * 25)))], [2.5, giggle(900)]],
      // steps, silence, steps, silence
      [[0.1, quiet(0.6, steps(4, 0.11, 300))], [0.6, gasp(700)], [1.08, quiet(0.6, steps(4, 0.1, 300))], [1.56, gasp(880)], [2.02, quiet(0.6, steps(6, 0.1, 320))], [2.2, squeak(1100)]],
      [[0.4, bell(C5, 0.8)], [0.75, bell(E5, 0.8)], [1.05, bell(C6 * 1.5, 0.5)], [1.38, quiet(0.5, pop(420))], [1.5, sigh(300)]],
    ],
    finale: [
      [0.9, say(300, [1, 1.15, 0.95, 1.1])], [1.95, say(300, [1, 1.1, 1.3, 1.1])], [2.42, hop()], [2.68, hop(360)], [3, knock(300)], [3.1, say(500, [1, 0.8])], [4, say(310, [1, 1.1, 1.2, 1.3, 1.1])],
      [4.72, hop(340)], [4.97, hop(400)], [5.35, [...gasp(620), ...say(560, [1, 1.15, 1.3, 1.1])]], [5.7, quiet(0.7, boing(200))], ...GIFT(7.1, 1),
      [8, say(400, [1, 1.2, 1.35])], [8.25, times(4, 0.13, i => quiet(0.5, rustle(0.1, 1500 + i * 120)))], [9.05, quiet(0.7, boing(180))], [9.45, squish(190)], [9.6, say(300, [1, 1.35])], [10.1, tune([C5, G5], 0.15, 0.5)],
    ],
  },
  /** Morning: round and bright, every flower has a bell */
  cactuses: {
    obstacles: [
      [[0.5, quiet(0.6, sigh(520))], [0.85, creak(180, 320, 0.4)], [1, bell(C5)], [1.12, bell(E5)], [1.24, bell(G5)], [1.45, quiet(0.6, say(460, [1, 1.2, 1]))]],
      [[0.42, pop(360)], [0.55, say(520, [1, 1.3])], [0.72, times(5, 0.09, i => quiet(0.4 + i * 0.08, knock(200 + i * 20)))], [1.12, [...thud(1.2), ...times(6, 0.05, i => knock(260 + ((i * 130) % 300)))]], [1.35, tada()], [1.95, pop(520)], [2.3, quiet(0.8, knock(220))]],
      [[0.05, times(9, 0.045, () => [{ freq: 5200, noise: true, length: 0.03, volume: 0.5 }])], [0.3, hop()], [0.85, slide(300, 620, 0.25)], [1.12, slide(620, 300, 0.22)], [1.35, slide(320, 700, 0.22)], [1.58, slide(700, 320, 0.22)], [1.82, slide(340, 820, 0.3)], [2.12, whoosh(0.4)], [2.5, land]],
      [[0.4, pop(420)], [0.45, pop(520)], [1, gasp(520)], [1.06, gasp(700)], [1.28, giggle(950)], [1.5, hop()], [1.55, times(8, 0.1, i => quiet(0.45, knock(i % 2 ? 250 : 320)))], [2.5, pop(620)]],
      // one, two, three, four: every pad has its own note
      [[0.3, hop()], [0.58, bell(C5, 0.6)], [1.03, bell(E5, 0.6)], [1.48, bell(G5, 0.6)], [1.93, [...bell(C6, 0.8), ...quiet(0.5, bell(E6, 0.6))]], [2.2, hop(420)], [2.5, land]],
      [[0.1, say(300, [1, 1.15])], [0.42, hop()], [0.92, bell(E6, 0.8)], [1.05, say(420, [1, 1.4, 1.25, 1.3])], [1.6, pop(440)], [2.02, quiet(0.7, pop(600))]],
      [[0.42, hop()], [0.65, whoosh(1, 500, 900)], [0.95, slide(520, 330, 0.35)], [1.1, gasp(620)], [1.4, slide(330, 640, 0.45)], [1.85, tune([G5, C6], 0.13, 0.4)], [2.42, land]],
      // two steps on, one back
      [...[0.3, 0.55].map((at, i): Cue => [at, bell([C5, E5][i]!, 0.35)]), [1.05, bell(D5, 0.35)], [1.1, quiet(0.7, whoosh(0.2, 700, 400))], ...[1.45, 1.7].map((at, i): Cue => [at, bell([E5, G5][i]!, 0.35)]), [2.15, say(520, [1, 1.1, 0.95, 1.3])], [2.5, quiet(0.6, bell(C6, 0.6))]],
    ],
    finale: [
      [1.3, say(360, [1, 1.15, 1.35])], [2.35, say(520, [1, 0.95, 1.05, 0.9])], [3.3, [...gasp(620), ...say(560, [1, 1.15, 1.3, 1.1])]],
      [4.2, [...pop(420), ...quiet(0.7, whoosh(0.35, 600, 1500))]], [4.35, say(420, [1.5])], [4.6, times(3, 0.1, i => quiet(0.5, hop(380 + i * 40)))], [4.85, [...pop(480), ...quiet(0.7, whoosh(0.35, 600, 1500))]], [5, say(440, [1.4, 1.6])], [5.3, times(5, 0.1, i => quiet(0.5, hop(400 + (i % 2) * 60)))],
      // the shade comes to him
      [5.6, quiet(0.7, whoosh(0.6, 900, 400))], [6.1, quiet(0.7, shimmer(G5))], [6.3, say(360, [1, 0.9, 1.2])], ...GIFT(7.5, 2),
      [8.9, say(370, [1, 1.1, 1.2, 1.3])], ...[9.2, 9.45, 9.7, 9.95, 10.2].map((at, i): Cue => [at, [...quiet(0.5, knock(320)), ...bell([C5, E5, G5, E5, C6][i]!, 0.35)]]),
    ],
  },
  /** Heat: dry and light, the air trembles */
  salt: {
    obstacles: [
      // he dives in… and it is only salt
      [[0.1, steps(3, 0.1, 340)], [0.42, whoosh(0.35, 500, 1100)], [0.74, [...knock(260), ...rustle(0.3, 2600)]], [0.95, quiet(0.7, shimmer(C5))], [1.3, sigh(420)], [1.75, giggle(800)], [2.1, steps(5, 0.12, 320)]],
      [[0.3, times(6, 0.1, i => quiet(0.7, knock(i % 2 ? 520 : 420)))], [0.35, gasp(760)], [0.95, say(380, [1, 1.2, 1])], [1.2, hop(420)], [1.45, whoosh(0.8, 450, 1300)], [2.15, squeak(1050)], [2.35, times(5, 0.1, i => quiet(0.5, knock(i % 2 ? 560 : 460)))]],
      // the same steps, a little late and far away
      [[0.1, steps(6, 0.12, 320)], [0.25, quiet(0.35, steps(9, 0.11, 640))], [0.85, say(520, [1.2])], [1.28, quiet(0.6, gasp(1000))], [1.75, giggle(1000)], [1.9, steps(7, 0.12, 320)], [2.1, quiet(0.35, steps(6, 0.12, 640))]],
      // the wind turns the parasol inside out, and they go backwards
      [[0.45, pop(320)], [0.6, whoosh(0.8, 350, 1300)], [0.7, say(420, [1, 1.3])], [1.36, [...pop(560), ...rustle(0.15, 2400)]], [1.42, gasp(640)], [1.5, whoosh(0.8, 1300, 450)], [1.8, giggle(820)], [2.5, land]],
      [[0.1, steps(3, 0.11, 300)], [0.5, steps(5, 0.08, 340)], [0.6, gasp(560)], [1.2, steps(5, 0.08, 360)], [1.25, say(520, [1.2])], [1.75, steps(3, 0.12, 300)], [2.1, [...sigh(330), ...quiet(0.6, shimmer(G5))]], [2.45, steps(4, 0.1, 320)]],
      [[0.15, times(3, 0.24, () => quiet(0.5, whoosh(0.2, 500, 900)))], [0.75, sigh(560)], [1.1, hop()], [1.1, times(7, 0.18, i => quiet(0.6 + i * 0.05, whoosh(0.17, 500, 1100 + i * 80)))], [1.45, say(560, [1, 1.2, 1.35])], [2.62, land]],
      // four big steps, and small ones under them
      [...[0, 1, 2, 3].map((i): Cue => [0.34 + i * 0.48, [...knock([200, 220, 240, 270][i]!), ...quiet(0.35, steps(2, 0.1, 420))]]), [2.2, tune([G5, C6], 0.12, 0.4)]],
      [[0.25, gasp(420)], [0.52, sneeze()], [0.95, gasp(480)], [1.17, sneeze(1.15)], [1.55, gasp(560)], [1.82, sneeze(1.3)], [2.12, say(340, [1, 1.4])], [2.55, land]],
    ],
    finale: [
      [1.2, say(230, [1, 1.1, 0.95, 1.05])], [2.15, say(230, [1, 0.9, 1.1])], [3, gasp(300)], [3.8, gasp(380)], [4.4, gasp(470)],
      [4.78, sneeze(1.4)], [4.9, whoosh(0.5, 700, 2200)], [5.35, quiet(0.7, boing(260))], [5.7, say(560, [1, 1.15, 1.3, 1.1])], ...GIFT(6.9, 3),
      // so light that he can fly again
      [7.2, say(260, [1, 1.15, 1.3])], [7.8, hop(260)], [8.25, times(9, 0.13, i => quiet(0.45, whoosh(0.11, 320 + i * 12, 560 + i * 20)))], [8.9, slide(320, 640, 0.9)], [9.8, tune([E5, G5, C6], 0.14, 0.5)], [10.3, giggle(620)],
    ],
  },
  /** Noon in the melon field: juicy, round, a little silly */
  melons: {
    obstacles: [
      [[0.2, steps(3, 0.11, 320)], [0.6, quiet(0.7, whoosh(0.25, 800, 400))], [0.86, [...knock(340), ...say(520, [1.3])]], [1.1, whoosh(0.2, 800, 400)], [1.28, knock(420)], [1.4, say(380, [1, 1.1, 0.95, 1.2])], [2.1, pop(420)], [2.22, pop(520)], [2.35, say(560, [1, 1.2, 1.3])]],
      [[0.4, chew(3)], [1, chew(5)], ...[0, 1, 2, 3, 4, 5].map((i): Cue => [1.17 + i * 0.11, quiet(0.6, pop(620 + i * 60))]), [1.95, say(420, [1, 1.3])], [2.3, quiet(0.6, chew(2))]],
      // one down, the other up
      [[0.45, hop()], [0.98, [...knock(300), ...creak(180, 260, 0.25)]], [1.05, slide(420, 1000, 0.45)], [1.35, say(420, [1, 1.3, 1.5])], [1.6, slide(900, 420, 0.3)], [1.62, hop(340)], [1.88, land], [2.1, giggle(900)]],
      [[0.3, times(4, 0.1, i => quiet(0.6, knock(360 + i * 40)))], [0.75, whoosh(1.2, 420, 1700)], [0.95, slide(420, 900, 0.4)], [1.35, slide(900, 520, 0.3)], [1.62, slide(520, 980, 0.35)], [2.1, tune([G5, C6], 0.1, 0.35)], [2.35, land]],
      // knock, knock, knock over their heads
      [[0.4, steps(4, 0.11, 320)], ...[0, 1, 2, 3, 4, 5].map((i): Cue => [0.75 + i * 0.2, quiet(0.7, knock(560 + i * 70))]), [0.95, giggle(760)], [2.02, tune([E5, G5, C6], 0.1, 0.4)]],
      [[0.05, quiet(0.5, snore())], [0.35, [{ freq: 5200, noise: true, length: 0.45, volume: 0.3, attack: 0.05 }]], [0.95, gasp(520)], [1.2, sneeze()], [1.5, hop()], [1.55, times(9, 0.1, i => quiet(0.5, knock(190 + (i % 3) * 25)))], [1.7, say(520, [1, 1.3, 1.1])], [2.55, land]],
      [[0.15, say(420, [1, 1.1, 1.25])], [0.62, creak(200, 260, 0.2)], [0.8, times(12, 0.13, i => quiet(0.5, knock(200 + ((i * 70) % 160))))], [0.88, say(620, [1.3, 1.1, 1.3])], [1.62, say(520, [1, 1.35])], [2.35, hop()], [2.65, land]],
      // who says it back?
      [[0.3, baa(330)], [0.65, quiet(0.6, rustle(0.3, 3000))], [1.05, baa(460)], [1.35, quiet(0.6, rustle(0.3, 3200))], [1.75, [...baa(300), ...quiet(0.6, later(0.1, baa(470)))]], [2.35, giggle(820)]],
    ],
    finale: [
      [1, baa(330)], [1.35, say(330, [1, 1.2])], [2.05, say(330, [1, 1.1, 0.95, 0.8])], [2.95, steps(3, 0.12, 320)], [3.32, [...squish(210), ...say(560, [1, 1.25])]], [4.6, [...gasp(620), ...say(560, [1, 1.15, 1.3, 1.1])]],
      // the wool comes off, tuft by tuft
      [5.4, times(5, 0.09, i => quiet(0.7, pop(420 + i * 60)))], [5.85, times(5, 0.06, i => quiet(0.4, knock(700 + i * 60)))], ...GIFT(6.7, 4),
      [7.1, sigh(320)], [7.3, say(320, [1, 0.9, 0.8])], [8.05, quiet(0.7, steps(3, 0.12, 380))], [8.3, say(400, [1, 1.2, 1.35])], [8.65, quiet(0.7, pop(360))], [9.45, [...knock(520), ...quiet(0.8, shimmer(C5))]], [9.6, say(330, [1, 1.3, 1.4])], [10.1, tune([C5, E5, G5, C6], 0.14, 0.5)],
    ],
  },
  /** The canyon: an echo, stone, and two quarrelsome voices */
  gorge: {
    obstacles: [
      [[0.05, say(900, [1])], [0.2, creak(120, 170, 0.45)], [0.35, say(980, [1])], [0.65, say(1050, [1, 1.35])], ...[0, 1, 2, 3].map((i): Cue => [0.98 + i * 0.3, quiet(0.7, knock(260 + i * 45))]), [2.2, land], [2.5, quiet(0.5, knock(240))]],
      // up, silence, down, round
      [[0.4, hop()], [0.62, times(6, 0.08, i => quiet(0.6, knock(500 + i * 40)))], [0.8, quiet(0.7, say(560, [1, 0.9, 0.8]))], [1.15, whoosh(0.9, 500, 2200)], [1.3, slide(500, 1000, 0.35)], [1.65, slide(1000, 560, 0.35)], [2.05, quiet(0.7, rustle(0.3, 2200))], [2.15, say(520, [1.45])]],
      // who knocks there, inside?
      [[0.4, hop()], [0.62, gasp(620)], [0.7, creak(150, 110, 0.35)], [1.05, times(2, 0.16, () => quiet(0.7, knock(760)))], [1.35, creak(110, 160, 0.35)], [1.7, say(520, [1, 1.15, 1.35])], [1.85, times(2, 0.14, () => quiet(0.6, knock(820)))], [2.25, [{ freq: 5200, noise: true, length: 0.4, volume: 0.3, attack: 0.05 }]], [2.6, land]],
      [[0.1, say(420, [1, 1.3, 1.1])], [0.3, creak(220, 420, 0.4)], [0.65, boing(330)], [1.15, giggle(820)], [1.4, times(6, 0.13, i => quiet(0.5, knock(i % 2 ? 340 : 400)))], [1.95, giggle(950)], [2.6, land]],
      [[0.1, say(330, [1, 1.1, 0.95])], [0.35, hop()], ...[1.03, 1.43, 1.83].map((at, i): Cue => [at, [...knock(620 + i * 90), ...quiet(0.35, knock(620 + i * 90)).map(v => ({ ...v, at: (v.at ?? 0) + 0.16 }))]]), [1.98, whoosh(0.4, 1500, 600)], [2.35, thud()], [2.7, land]],
      [[0.45, whoosh(1.6, 350, 1300)], [0.8, say(520, [1, 1.35])], [1.35, say(560, [1, 1.2, 1.35])], [1.6, times(4, 0.06, () => quiet(0.6, rustle(0.05, 3600)))], [1.9, quiet(0.7, whoosh(0.7, 1200, 450))], [2.45, land]],
      [[0.1, say(360, [1, 1.2, 1])], [0.72, [...pop(300), ...quiet(0.6, rustle(0.2, 1400))]], [0.95, times(9, 0.13, i => quiet(0.6, knock(i % 3 ? 200 : 260)))], [2.2, pop(520)], [2.42, land], [2.5, quiet(0.6, rustle(0.25, 2000))]],
      // two quarrel, and the canyon says everything after them
      [[0.4, say(980, [1.2])], [0.5, hop()], [0.85, say(860, [1, 1.3])], [1, hop(330)], [1.02, quiet(0.35, say(980, [1.2]))], [1.3, say(1000, [1.25])], [1.48, quiet(0.35, say(860, [1, 1.3]))], [1.75, say(880, [1, 1.35])], [2.05, say(420, [1, 1.35])], [2.2, quiet(0.35, say(1000, [1.25]))], [2.6, land]],
    ],
    finale: [
      [0.8, say(980, [1, 1.25])], [1.5, say(840, [1, 1.1, 1.35])], [2.2, say(1040, [1, 1.3])], [2.85, say(880, [1, 1.15, 1.4])], [3.5, rip],
      [3.75, times(3, 0.1, i => quiet(0.5, whoosh(0.1, 500, 800 + i * 90)))], [4.65, say(860, [1, 0.8])], [5.05, quiet(0.7, say(960, [1, 0.8]))], [5.5, quiet(0.6, steps(4, 0.12, 460))], [6.15, [...bell(E5, 0.6), ...quiet(0.8, bell(C6, 0.6))]], [6.35, say(900, [1, 1.2, 1.1, 1.3])], [7.05, say(560, [1, 1.15, 1.3, 1.1])], ...GIFT(7.9, 5),
      [8.65, times(7, 0.12, i => quiet(0.5, whoosh(0.1, 480 + i * 20, 820 + i * 30)))], [9.5, [...say(980, [1, 1.15, 1.3]), ...quiet(0.7, say(784, [1, 1.15, 1.3]))]], [10, tune([E5, G5, C6], 0.14, 0.5)],
    ],
  },
  /** Sunset in the old town: cloth, clay, little bells */
  bazaar: {
    obstacles: [
      // from awning to awning, and right into the red pepper
      [[0.42, hop()], [0.7, boing(220)], [1.1, boing(280)], [1.25, quiet(0.6, boing(250))], [1.5, boing(350)], [1.65, quiet(0.6, boing(310))], [2.05, [...knock(260), ...rustle(0.3, 2200)]], [2.22, sneeze()], [2.5, quiet(0.8, say(380, [1, 1.1, 1.25]))]],
      [[0.12, quiet(0.7, rustle(0.4, 1800))], [0.15, say(620, [1, 1.3])], [0.5, hop()], [1, whoosh(1.1, 450, 1700)], [1.3, say(560, [1, 1.25, 1.35])], [1.9, whoosh(0.4, 1300, 500)], [2.5, land], [2.7, quiet(0.6, rustle(0.15, 2400))]],
      [[0.1, times(5, 0.13, i => quiet(0.6, knock(380 + i * 90)))], [0.38, hop()], [0.95, hop(380)], [1.05, times(6, 0.1, i => quiet(0.5, knock(700 + (i % 2) * 120)))], [1.12, squeak(1250)], [1.45, hop(420)], [1.92, pop(520)], [2.35, squeak(1400)]],
      [[0.5, whoosh(0.2, 900, 500)], [0.72, [...knock(210), ...quiet(0.5, knock(320))]], [0.85, quiet(0.6, steps(4, 0.1, 320))], [1.25, say(260, [1, 1.4])], [1.65, quiet(0.6, steps(5, 0.09, 320))], [2.2, whoosh(0.22, 500, 900)], [2.4, say(250, [1, 0.8])]],
      [[0.42, hop()], [0.82, knock(900)], [1.1, knock(1150)], [1.22, bell(E6, 0.5)], [1.42, creak(160, 280, 0.65)], [2, quiet(0.7, say(480, [1, 0.9]))], [2.2, hop()], [2.6, land]],
      // backwards on a donkey
      [[0.12, say(520, [1, 1.1, 1.3])], [0.35, hop()], [0.55, hop(360)], ...[0.9, 1.15, 1.4, 1.65, 1.9].map((at, i): Cue => [at, quiet(0.6, knock(i % 2 ? 300 : 360))]), [1.02, say(560, [1, 1.1, 1.2, 1.35])], [1.75, [{ freq: 420, to: 760, length: 0.24, type: 'sawtooth', volume: 0.14, attack: 0.03 }, { freq: 700, to: 330, length: 0.32, at: 0.26, type: 'sawtooth', volume: 0.14 }]], [2.15, hop()], [2.7, land]],
      [[0.3, steps(5, 0.13, 300)], [0.95, quiet(0.5, thud())], [1, [{ freq: 500, noise: true, length: 0.6, to: 1300, q: 0.7, volume: 0.6, attack: 0.05 }]], [1.45, slide(820, 300, 0.6)], [1.75, say(600, [1, 1.3, 1.2])], [2.1, land], [2.4, quiet(0.7, rustle(0.2, 2000))]],
      [[0.15, say(700, [1, 0.9, 1.1, 1.3])], [0.42, hop()], ...[0, 1, 2, 3].map((i): Cue => [0.68 + i * 0.36, [...quiet(0.7, pop(480 + i * 90)), ...quiet(0.6, bell([C5, E5, G5, C6][i]!, 0.35))]]), [1.3, quiet(0.8, say(700, [1, 0.9, 1.1, 1, 1.3]))], [2.2, say(400, [1, 1.4])], [2.4, chew(2)]],
    ],
    finale: [
      [0.8, say(700, [1, 0.9, 1.1, 1.3])], [2.55, steps(2, 0.12, 330)], [2.85, chew(3)], [3.55, say(480, [1, 0.95, 1.1, 0.9])],
      // where the piece was born: he hears his oasis
      [4.35, quiet(0.7, shimmer(G5))], [5, say(520, [1, 0.95, 0.9, 1, 0.85])], [5.7, times(3, 0.2, i => quiet(0.4, drip(620 + i * 160)))], ...GIFT(7, 6),
      [7.85, whoosh(0.35, 500, 1300)], [8.25, [...pop(420), ...squish(280)]], [8.4, say(720, [1, 1.1, 1.2, 1.35])], [8.7, steps(8, 0.11, 420)], [9.6, say(980, [1, 1.3])], [9.9, giggle(1100)], [10.2, tune([C5, E5, G5], 0.13, 0.5)],
    ],
  },
  /** The cave of treasures: stone, glass, light and somebody shy */
  cave: {
    obstacles: [
      // two silly words, a sneeze, and the magic one
      [[0.3, say(420, [1, 1.1])], [0.55, quiet(0.6, say(170, [1, 0.85]))], [0.72, say(460, [1, 1.2])], [0.98, quiet(0.6, say(170, [1, 0.85]))], [1.16, sneeze(0.8)], [1.5, say(480, [1, 1.1, 1.25])], [1.88, tune([E5, C6], 0.1, 0.4)], [1.95, creak(130, 90, 0.4)], [2.05, say(190, [1, 1.3])], [2.4, land]],
      [[0.3, hop()], [0.75, rustle(0.9, 3200)], [0.95, slide(620, 260, 0.6)], [1.4, squeak(700)], [1.65, pop(420)], [1.95, creak(160, 110, 0.3)], [2.15, [...thud(), ...quiet(0.4, bell(E6, 0.5))]], [2.65, land]],
      [[0.25, hop(260)], [0.45, hop(290)], [0.68, hop(320)], [0.92, knock(520)], [1, times(5, 0.06, i => quiet(0.6, knock(360 - i * 35)))], [1.35, whoosh(0.7, 1500, 420)], [1.45, say(620, [1, 1.25, 1.4])], [2.15, land], [2.42, times(4, 0.12, i => quiet(0.4, knock(220 + i * 35)))]],
      // a small hand drum: step, step, stop
      [...[0.5, 0.95, 1.4, 1.95, 2.3].map((at, i): Cue => [at, i === 2 ? pop(620) : quiet(0.8, drum(i % 2 ? 220 : 170))]), [1.4, giggle(880)]],
      [[0.5, creak(240, 340, 0.25)], [0.92, bell(E5, 0.5)], [1.1, bell(G5, 0.5)], [1.16, say(420, [1, 1.1, 1.3, 1.2])], [1.36, bell(C6, 0.8)], [1.5, creak(110, 170, 0.5)], [1.9, shimmer(G5)]],
      [[0.36, hop()], [0.58, bell(C5, 0.35)], [0.8, hop(320)], [0.98, bell(E5, 0.35)], [1.36, bell(G5, 0.35)], [1.3, quiet(0.6, whoosh(0.3, 900, 400))], [1.95, boing(210)], [2, giggle(900)], [2.75, land]],
      [[0.2, say(820, [1, 1.2, 1.1])], [0.72, hop(420)], [1.05, squeak(1200)], [1.12, quiet(0.6, steps(6, 0.12, 360))], [2.15, hop(460)], [2.25, say(860, [1, 1.2, 1.35])], [2.45, quiet(0.6, whoosh(0.3, 700, 1600))]],
      // every spark rings
      [...[0.4, 0.75, 1.15, 1.6, 2].map((at, i): Cue => [at, quiet(0.6, bell([E5, G5, C6, D6, E6][i]!, 0.5))]), [0.98, say(760, [1, 1.25])], [1.88, say(740, [1, 1.1, 1.3])], [2.4, quiet(0.5, shimmer(C6))]],
    ],
    finale: [
      [1.1, quiet(0.8, say(760, [1, 0.95, 1.1, 0.9]))], [2.15, quiet(0.8, say(740, [1, 0.9, 1, 0.8]))], [3.4, knock(520)], [3.7, knock(560)], [4.1, gasp(820)],
      // one spark, two, three… and all of them
      ...[3.95, 4.5, 4.8, 5, 5.15, 5.25, 5.35, 5.45, 5.55, 5.65, 5.75].map((at, i): Cue => [at, quiet(0.5, bell([C5, E5, G5, C6, D5, E5, G5, A5, C6, D6, E6][i]!, 0.45))]), [5.2, say(780, [1, 1.2, 1.4])], [6.4, say(560, [1, 1.15, 1.3, 1.1])],
      [7.35, say(780, [1, 1.1, 1.25])], ...GIFT(7.8, 7),
      [8.55, times(5, 0.12, i => quiet(0.5, whoosh(0.1, 420 + i * 20, 760 + i * 30)))], [9.1, slide(700, 1300, 0.5)], [9.65, giggle(1000)], [10.1, tune([G5, C6, E6], 0.13, 0.5)],
    ],
  },
  /** Starry night: the sounds of the first lesson, but softer */
  dunesky: {
    ending: ENDING_CUES,
    obstacles: [
      [[0.4, quiet(0.6, steps(6, 0.11, 260))], [1.12, quiet(0.7, hop())], [1.4, quiet(0.6, whoosh(0.95, 400, 1500))], [1.5, times(7, 0.12, i => quiet(0.35, bell([C6, D6, E6, G5 * 2][i % 4]!, 0.3)))], [2.35, quiet(0.6, rustle(0.35, 2400))]],
      [...[0.5, 0.74, 0.98, 1.22].map((at, i): Cue => [at, bell([C5, E5, G5, C6][i]!, 0.5)]), [0.8, quiet(0.5, rustle(0.4, 4200))], [1.42, boing(280)], [1.6, say(620, [1, 1.3])], [2.05, shimmer(C6)], [2.35, land]],
      [[0.08, say(430, [1, 1.3])], [0.38, quiet(0.7, rustle(0.25, 3000))], [0.65, say(440, [1, 1.1, 1.2, 1])], [1.02, pop(260)], [1.2, hop(340)], [1.4, times(9, 0.1, i => quiet(0.45, knock(240 + (i % 3) * 30)))], [2.45, land], [2.5, quiet(0.6, rustle(0.2, 2600))]],
      [[0.08, quiet(0.7, say(700, [1, 1, 1.2, 1.3]))], [0.32, quiet(0.7, rustle(0.3, 1700))], [0.9, giggle(950)], [1.15, quiet(0.5, rustle(0.5, 1500))], [1.4, giggle(1080)], [1.82, pop(420)], [2.16, pop(360)], [2.3, squeak(1300)]],
      // the dune sounds like a hand drum, and somebody answers
      [...DRUMS_AT.flatMap((at, i): Cue[] => [[at, quiet(0.9, drum(i % 2 ? 220 : 170))], [at + 0.2, quiet(0.4, drum(i % 2 ? 330 : 260))]]), [2.2, quiet(0.8, say(760, [1, 1.3]))]],
      [[0.1, say(520, [1, 1.35])], [0.4, hop()], [0.6, hop(360)], [0.85, whoosh(1.5, 380, 1300)], [1.3, say(560, [1, 1.1, 1.3])], [1.5, times(5, 0.14, i => quiet(0.35, bell([C6, E6, D6, G5, C6][i]!, 0.35)))], [2.65, quiet(0.7, thud())]],
      // the wind pulls, and two hold
      [[0.2, whoosh(1.2, 400, 1200)], [0.4, gasp(620)], [1, say(520, [1, 1.3])], [1.15, creak(200, 260, 0.25)], [1.4, say(390, [1, 1.35])], [1.6, quiet(0.7, whoosh(0.8, 1100, 450))], [1.95, say(500, [1, 1.1, 1.2])], [2.4, bell(G5, 0.6)]],
      // the thread sings under their feet
      [[0.25, quiet(0.6, pluck(392))], [0.4, quiet(0.6, say(500, [1, 0.9, 0.95]))], ...[0.75, 1.05, 1.35, 1.65, 1.95].map((at, i): Cue => [at, quiet(0.5, pluck([440, 494, 523, 587, 659][i]!))]), [1.2, say(540, [1, 1.1, 1.3])], [1.98, say(390, [1, 1.35])], [2.5, quiet(0.7, shimmer(C6))]],
    ],
    finale: [
      [1.3, say(900, [1, 1.1, 1.3])], [2.5, quiet(0.8, say(500, [1, 0.85]))], [3.5, [...gasp(620), ...say(560, [1, 1.15, 1.3, 1.1])]], [4.55, say(880, [1, 1.1, 0.95, 0.85, 1])],
      // she takes it off her web: the threads ring
      [5.4, times(4, 0.13, i => quiet(0.6, pluck([392, 494, 587, 784][i]!, 0.3)))], [6, whoosh(0.4, 500, 1000)], ...GIFT(7, 8), [8.6, shimmer(C6)],
      // and everything goes to sleep
      [9.05, say(880, [1, 1.15, 1.3])], [9.5, quiet(0.45, snore())], [9.8, quiet(0.7, tune([G5, E5, C5], 0.24, 0.6))],
    ],
  },
} satisfies Record<string, Soundscape>
