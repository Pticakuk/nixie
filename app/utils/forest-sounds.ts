import type { RunName } from './runs'
import type { Cue, Soundscape } from './voices'
import {
  A5, C5, C6, D5, D6, E5, E6, G5, G6, bell, boing, bow, buzz, chew, chirp, creak, cricket, drip, frog, gasp, giggle, hoot, hop, knock, later, peck, pop, quiet, rustle,
  say, shimmer, sigh, slide, snore, splash, squeak, squish, steps, tada, thud, times, tune, whoosh,
} from './voices'

/**
 * What is heard in the forest (docs/worlds/forest.md): the quiet life of each of its eight places and one main sound
 * for everything that happens. The seconds are those of the drawings in forest-day.ts … forest-night.ts.
 */
const birds = [chirp(2500), chirp(3000, 2), chirp(2200, 4), quiet(0.8, [...chirp(2700, 2), ...later(0.3, chirp(2300, 2))])]
const tinkle = [bell(E6, 0.8), bell(G6, 0.8), bell(D6, 0.8), bell(A5 * 2, 0.8)].map(s => quiet(0.25, s))

/** When the burrs stick, and when the fireflies light up one by one */
const STUCK_AT = Array.from({ length: 9 }, (_, i) => 0.5 + i * 0.08)
const TRACK_AT = Array.from({ length: 10 }, (_, i) => 0.23 + i * 0.13)

export const SOUNDSCAPES: Partial<Record<RunName, Soundscape>> = {
  /** Dawn: almost nothing, a drop, the first sleepy bird */
  dawn: {
    ambience: {
      bed: [{ freq: 420, volume: 0.1, breath: 0.07 }],
      calls: [{ every: [3, 7], sounds: [drip(800), drip(1000), drip(680)].map(s => quiet(0.5, s)) }, { every: [8, 16], sounds: [quiet(0.5, chirp(2100, 2)), quiet(0.4, [...chirp(1900, 1), ...later(0.5, chirp(2300, 1))])] }],
    },
    obstacles: [
      [[0.4, hop()], [0.84, [...drip(520), ...quiet(0.6, splash(0.6))]], [1.06, boing(260)], [1.36, bell(E6, 0.7)], [2.28, quiet(0.6, thud())]],
      [[0.45, bell(C5)], [0.95, bell(E5)], [1.4, bell(G5)], [1.85, bell(C6, 0.9)], [2.35, slide(700, 380, 0.4)]],
      // under a blanket: everything low and soft
      [[0.35, quiet(0.5, whoosh(0.8, 260, 380))], [0.9, quiet(0.35, steps(3, 0.15, 190))], [1.35, quiet(0.35, gasp(340))], [1.6, quiet(0.35, steps(5, 0.13, 190))], [2.6, quiet(0.8, rustle(0.25, 2600))]],
      [[0.42, hop()], [0.55, creak(150, 620, 0.75)], [1.35, creak(600, 380, 0.5)], [2.05, quiet(0.6, thud())], [2.2, quiet(0.7, rustle(0.4))]],
      [[0.5, boing(200)], [1.1, boing(240)], [1.72, boing(290)], [2, shimmer(C6)], [2.6, quiet(0.6, thud())]],
      [[0.6, knock(260)], [0.8, steps(4, 0.11, 280)], [0.82, splash(0.7)], [1.18, gasp(760)], [1.6, splash(0.7)], [2.15, hop()]],
      [[0.1, quiet(0.6, snore())], [0.8, squeak(700)], [1.7, quiet(0.6, rustle(0.2))], [1.95, hop(360)], [2.2, quiet(0.6, snore())]],
      [[0.1, whoosh(1.2, 900, 1500)], [1.35, whoosh(0.4, 1400, 700)], [1.8, slide(380, 1050, 0.8)], [1.85, whoosh(0.8, 500, 1900)], [2.75, quiet(0.6, thud())]],
    ],
    finale: [
      [1.1, gasp(700)], [1.5, hop()], [2.4, whoosh(1.4, 400, 900)], [3.9, [...whoosh(1.9, 600, 1900), ...whoosh(1.5, 350, 800)]], ...[4, 4.22, 4.44, 4.66, 4.88].map((at, i): Cue => [at, pop(500 + i * 80)]),
      [6.15, slide(800, 260, 0.5)], [6.65, thud()], [7.4, sigh(440)], [8.8, hop()], [9.25, bell(E6, 1)], [9.6, tune([C5, E5, G5, C6])],
    ],
  },
  /** Morning: all the birds at once */
  burrows: {
    ambience: {
      bed: [{ freq: 2800, volume: 0.03, breath: 0.1 }],
      calls: [{ every: [1.4, 3.6], sounds: birds.map(s => quiet(0.55, s)) }, { every: [7, 14], sounds: [quiet(0.5, buzz(1.1, 230)), quiet(0.4, buzz(0.8, 260))] }],
    },
    obstacles: [
      [[0.3, pop(520)], [0.48, pop(620)], [0.88, pop(740)], [1.15, giggle(1000)]],
      [[0.5, boing(170)], [0.85, squeak(900)], [1.15, boing(260)], [1.62, quiet(0.6, whoosh(0.22, 2800, 1300))], [2.1, quiet(0.6, thud())]],
      [[0.95, [...knock(300), ...quiet(0.5, bell(C5))]], [1.45, [...knock(330), ...quiet(0.5, bell(E5))]], [1.95, [...knock(360), ...quiet(0.5, bell(G5))]], [2.35, giggle(1200)]],
      [[0.05, say(360, [1, 1.25])], [0.6, quiet(0.7, thud())], [0.75, rustle(1, 900)], [1.9, pop(360)]],
      [0.5, 0.72, 0.94, 1.16, 1.38, 1.6].map((at, i) => [at, bell([C5, D5, E5, G5, A5, C6][i]!, i === 5 ? 1.4 : 0.5)]),
      [[0.42, pop(380)], [0.72, [...pop(520), ...later(0.08, gasp(620))]], [1.32, [...pop(460), ...later(0.08, gasp(760))]], [2.08, pop(680)], [2.15, giggle(900)]],
      [[0.45, hop()], ...[0.6, 0.95, 1.22, 1.44, 1.62, 1.78, 1.92, 2.04].map((at, i): Cue => [at, quiet(0.7, bell([C5, E5, G5, E5][i % 4]! * (i > 3 ? 1.12 : 1), 0.2))]), [2.1, whoosh(0.4)], [2.5, quiet(0.6, thud())]],
      [[0.75, hop()], [0.98, gasp(520)], [1.2, gasp(820)], [1.4, slide(380, 620, 0.5)], [2.2, quiet(0.6, thud())]],
    ],
    finale: [
      [0.1, say(620, [1])], [0.65, say(620, [1.12])], [1.2, say(620, [1.26])], [2.2, say(700, [1, 1.2, 0.95])], [3.2, sigh(460)], [4.1, tune([E5, C6], 0.12, 0.3)], [4.9, shimmer(G5)], [5, rustle(0.3)], [5.45, rustle(0.3)], [5.9, rustle(0.3)], [6.35, rustle(0.3)],
      [7, gasp(420)], [7.5, gasp(520)], [8.1, giggle(760)], [8.7, giggle(840)], [9.15, pop(560)], [9.4, tada()], [10, giggle(1050)],
    ],
  },
  /** Late morning under the old oaks: leaves, a creaking branch, a cuckoo far away */
  oaks: {
    ambience: {
      bed: [{ freq: 2600, q: 0.6, volume: 0.08, breath: 0.12 }, { freq: 500, volume: 0.05, breath: 0.07 }],
      calls: [{ every: [8, 15], sounds: [times(2, 0.85, () => [{ freq: 660, length: 0.2, volume: 0.22, attack: 0.03 }, { freq: 523, at: 0.28, length: 0.3, volume: 0.22, attack: 0.03 }])] }, { every: [7, 13], sounds: [quiet(0.35, creak(140, 190, 0.7)), quiet(0.35, creak(210, 150, 0.8))] }, { every: [5, 10], sounds: birds.map(s => quiet(0.3, s)) }],
    },
    obstacles: [
      [[0.35, rustle(0.4)], ...Array.from({ length: 9 }, (_, i): Cue => [0.7 + i * 0.18, quiet(0.6, knock(380 + (i % 3) * 70))]), [2.4, knock(620)]],
      [[0.42, hop()], [0.55, times(18, 0.085, i => quiet(0.25 + i * 0.015, knock(230 + i * 9)))], [2.12, tada()]],
      [[0.65, times(6, 0.1, i => quiet(0.55, knock(250 + i * 50)))], [1.42, gasp(700)], [2.15, quiet(0.6, thud())]],
      [[0.45, creak(170, 330, 0.5)], [1, boing(300)], [1.26, whoosh(0.22, 800, 1800)], [1.5, whoosh(0.22, 900, 2000)], [1.74, whoosh(0.22, 1000, 2300)], [2.28, rustle(0.3, 2400)]],
      [[0.48, squish(230)], [0.9, squish(270)], [1.3, squish(310)], [1.7, squish(350)], [2.15, rustle(0.6, 2800)], [2.72, squeak(700)]],
      [[0.1, peck(8)], [0.8, creak(300, 130, 0.45)], [0.84, quiet(0.6, whoosh(0.3, 2600, 1400))], [1.25, thud(1.1)], [1.65, steps(6, 0.11, 260)], [2.3, whoosh(0.3, 1500, 2600)]],
      [[0.5, hop()], [0.75, whoosh(0.9, 500, 1100)], [1.55, whoosh(0.9, 1000, 480)], [2.42, rustle(0.2)]],
      [[0.5, quiet(0.6, rustle(0.6, 2200))], [1.28, giggle(1150)], [1.65, whoosh(0.5, 500, 1700)], [2, giggle(1000)], [2.4, quiet(0.6, thud())]],
    ],
    finale: [
      [0.15, rustle(0.75, 1300)], [1.1, rustle(0.75, 1300)], [2.4, sigh(700)], [3, quiet(0.6, sigh(620))], [4.4, gasp(520)], [5.2, slide(320, 620, 0.7)], [5.7, gasp(760)],
      ...[6.2, 6.45, 6.7, 6.9, 7.1, 7.3, 7.5, 7.65].map((at, i): Cue => [at, quiet(0.8, bell([C5, D5, E5, G5, A5, C6, D6, E6][i]!, 0.45))]), [8.4, giggle(1100)], [8.8, hop(420)], [9.3, hop(470)], [9.8, hop(520)], [10.1, tada()],
    ],
  },
  /** Noon at the river: water, frogs somewhere far */
  river: {
    ambience: {
      bed: [{ freq: 900, q: 0.8, volume: 0.1, breath: 0.35 }, { freq: 2400, q: 0.9, volume: 0.04, breath: 0.23 }],
      calls: [{ every: [1.5, 4], sounds: [drip(500), drip(640), drip(420), [...drip(560), ...later(0.12, drip(700))]].map(s => quiet(0.35, s)) }, { every: [7, 14], sounds: [quiet(0.35, frog()), quiet(0.3, [...frog(200), ...later(0.6, frog(250))])] }],
    },
    obstacles: [
      [[0.05, chew(3)], [0.6, hop()], [0.75, times(8, 0.17, i => quiet(0.7, squish(i % 2 ? 220 : 260)))], [2.2, hop()]],
      [[0.5, splash(0.5)], [0.82, [...buzz(1.2, 170), ...quiet(0.8, whoosh(1.2, 700, 1800))]], [1.3, hop()], [1.65, splash(0.8)], [2.1, splash(0.5)]],
      [[0.45, creak(210, 300, 0.25)], [0.72, creak(300, 210, 0.25)], ...[1.36, 1.67, 1.98, 2.28].map((at): Cue => [at, splash(0.6)]), [2.55, knock(300)]],
      [[0.45, gasp(420)], [0.7, [{ freq: 1300, noise: true, length: 1.5, q: 0.5, volume: 1.2, attack: 0.4 }]], [2.2, times(6, 0.06, i => drip(700 + i * 90))], [2.25, buzz(0.35, 130)]],
      [[0.5, hop()], [1.35, slide(980, 380, 0.65)], [2.15, hop()], [2.6, quiet(0.6, splash(0.5))]],
      [[0.5, knock(250)], [0.6, steps(16, 0.1, 280)], [0.65, say(640, [1, 0.9, 1.1])], [1.3, splash(0.6)], [2.25, splash(0.7)], [2.4, hop()]],
      [[0.28, splash(0.5)], [0.36, times(3, 0.1, () => knock(520))], [0.9, hop()], [1.2, quiet(0.6, splash(0.5))], [1.6, quiet(0.6, splash(0.5))], [2.62, knock(760)], [2.7, bell(C6, 0.3)]],
      [[0.5, hop()], [1, thud()], [1.06, boing(280)], [1.3, whoosh(0.6)], [2.06, quiet(0.6, thud())]],
    ],
    finale: [
      [0.3, say(330, [1, 1.2, 1.1])], [1.9, whoosh(0.4)], [2.5, thud(0.8)], [2.6, tada()], [3.45, times(3, 0.16, () => knock(240))], [4.25, say(300, [1.2, 0.9, 1.15])], [5.4, rustle(0.7, 1900)], [6.25, knock(300)], [6.4, chew(6)], [7.45, pop(300)], [8, giggle(420)], [8.1, giggle(800)], [8.6, giggle(460)],
      [9.1, slide(900, 420, 0.7)], [9.85, splash(1.1)], [10.25, splash(0.9)], [10.5, giggle(820)],
    ],
  },
  /** Afternoon: dry leaves and a light wind */
  gully: {
    ambience: {
      bed: [{ freq: 1700, q: 0.6, volume: 0.06, breath: 0.16 }, { freq: 420, volume: 0.06, breath: 0.09 }],
      calls: [{ every: [2.5, 6], sounds: [rustle(0.5, 3000), rustle(0.35, 3800), rustle(0.7, 2500)].map(s => quiet(0.28, s)) }, { every: [8, 15], sounds: [quiet(0.35, buzz(1, 210))] }],
    },
    obstacles: [
      [[0.28, hop()], [0.55, rustle(0.5, 2200)], [0.95, rustle(0.6, 2800)], [1.45, rustle(0.6, 3200)], [2.12, [...rustle(0.4, 2000), ...pop(520)]], [2.5, quiet(0.7, tune([G5, G5, C6], 0.09, 0.2))]],
      [[0.5, buzz(1.7, 200)], [0.65, quiet(0.6, buzz(1.4, 262))], [2.2, quiet(0.6, thud())]],
      [[0.4, times(3, 0.1, () => bell(G6, 0.3))], [0.55, creak(260, 360, 0.2)], [0.8, say(760, [1, 1.25])], ...[1.02, 1.36, 1.7].map((at): Cue => [at, steps(3, 0.1, 520)]), [2, creak(360, 260, 0.15)], [2.1, say(780, [1, 1.2, 1])]],
      [...STUCK_AT.map((at, i): Cue => [at, quiet(0.6, pop(760 + i * 30))]), [1.25, times(8, 0.1, i => quiet(0.3 + i * 0.05, knock(180 + i * 14)))], [2.15, thud(1.1)], [2.2, times(5, 0.05, i => quiet(0.5, pop(900 - i * 70)))]],
      [[0.3, say(520, [1, 1.3])], ...[0.62, 0.86, 1.1].map((at, i): Cue => [at, quiet(0.55 - i * 0.15, say(520, [1, 1.3]))]), ...[1.25, 1.55, 1.85].map((at, i): Cue => [at, hop(330 + i * 40)]), [2.12, say(760, [1, 1.3])]],
      [[0.5, knock(700)], [0.58, knock(520)], [0.72, say(330, [1, 1, 1.1, 1.2, 1])], [1.1, times(7, 0.14, i => quiet(0.5, knock(i % 2 ? 190 : 230)))], [1.5, tune([G5, G5, C6], 0.11, 0.25)], [2.1, creak(330, 240, 0.15)]],
      [[0.35, times(4, 0.14, i => quiet(0.5, knock(280 + i * 40)))], [1, slide(1150, 560, 0.85)], [1, whoosh(0.85, 900, 1800)], [2, quiet(0.6, thud())]],
      [[0.28, gasp(560)], [0.75, hop()], [0.85, times(11, 0.11, i => quiet(0.4, knock(i % 2 ? 620 : 560)))], [2.1, gasp(820)], [2.2, rustle(0.4)], [2.6, times(2, 0.14, () => [{ freq: 1500, noise: true, length: 0.09, q: 3, volume: 0.5, attack: 0.04 }])]],
    ],
    finale: [
      [0.1, times(10, 0.13, i => quiet(0.7, knock(170 + i * 12)))], [0.55, slide(760, 430, 0.8)], [1.3, rustle(0.8, 2400)], [2.3, quiet(0.6, thud())], [3.2, sigh(520)], [4.1, quiet(0.7, gasp(400))], [4.85, tune([E5, C6], 0.12, 0.3)], [5.2, hop()], [5.65, bell(E6, 1)], [6, shimmer(G5)], [6.6, shimmer(C6)], [6.9, tada()],
      // a round dance
      ...[7.8, 8.05, 8.3, 8.55, 8.8, 9.05, 9.3, 9.55, 9.8, 10.05, 10.3, 10.55].map((at, i): Cue => [at, quiet(0.7, bell([C5, E5, G5, E5, D5, G5, A5, G5, C5, E5, D5, C5][i]!, 0.3))]),
    ],
  },
  /** Sunset: crickets begin, somebody is called home, a fiddle far away */
  stumps: {
    ambience: {
      bed: [{ freq: 380, volume: 0.07, breath: 0.07 }],
      calls: [{ every: [1.8, 4], sounds: [cricket(), cricket(3900), [...cricket(4300), ...later(0.4, cricket(4300))]] }, { every: [12, 22], sounds: [quiet(0.22, say(440, [1.25, 1.5, 1])), quiet(0.18, say(560, [1.25, 1.5, 1]))] }, { every: [9, 17], sounds: [quiet(0.3, [...bow(A5 / 2, 0.5), ...later(0.45, bow(C5, 0.4)), ...later(0.85, bow(E5 / 2, 1))]), quiet(0.3, [...bow(E5 / 2, 0.45), ...later(0.45, bow(D5 / 2, 0.45)), ...later(0.9, bow(C5 / 2, 1))])] }],
    },
    obstacles: [
      [[0.3, quiet(0.6, gasp(420))], [0.6, bell(G5, 0.3)], [0.85, quiet(0.6, steps(9, 0.13, 180))], [2.15, quiet(0.6, sigh(520))]],
      // the four notes of the morning, downwards
      [[0.42, hop()], [0.55, bell(C6)], [1, bell(G5)], [1.42, bell(E5)], [1.84, bell(C5, 1.2)], [2.4, quiet(0.6, sigh(420))]],
      [[0.35, hop()], [0.52, bow(A5 * 0.97, 0.35)], [0.95, bow(G5, 0.35)], [1.35, bow(C6, 1)], [2.1, bow(G5, 0.3)], [2.45, quiet(0.6, thud())]],
      [[0.42, hop()], [0.55, times(5, 0.16, i => quiet(0.6, bell([C6, A5, G5, E5, C5][i]!, 0.2)))], [0.5, times(7, 0.13, () => [{ freq: 3000, noise: true, length: 0.03, volume: 0.4 }])], [1.45, times(6, 0.17, i => quiet(0.7, bell([C5, G5, G5, D5, A5, A5][i]!, 0.25)))], [2.5, quiet(0.6, thud())]],
      [[0.3, rustle(0.25, 2400)], [0.55, times(9, 0.08, i => quiet(0.35, knock(700 + (i % 2) * 60)))], [0.95, slide(420, 640, 0.6)], [1.4, splash(0.5)], [1.55, slide(640, 420, 0.5)], [2.2, times(8, 0.06, i => quiet(0.35, knock(760 + (i % 2) * 60)))]],
      [[0.35, hop()], [0.68, hop(360)], [0.95, shimmer(G5)], [1.35, shimmer(C6)], [1.95, quiet(0.6, bell(C5, 1.2))]],
      [[0.02, say(820, [1, 1.15])], [0.26, say(820, [1.12])], [0.48, say(820, [1.26])], [0.95, say(820, [1.5, 1.5])], [1.1, steps(7, 0.12, 300)], [2.15, quiet(0.35, say(560, [0.9, 1.15]))]],
      [[0.45, whoosh(0.7, 1600, 2600)], [1.15, whoosh(0.5, 2400, 1500)], [1.2, slide(560, 900, 0.7)], [1.65, whoosh(0.8, 1500, 2600)], [2.6, quiet(0.6, rustle(0.25))]],
    ],
    finale: [
      [0.1, snore()], [1.7, slide(420, 780, 0.5)], [2.3, [...gasp(900), ...whoosh(0.5, 2600, 700), ...thud(0.8)]], [2.45, rustle(0.8, 2600)], [3.7, say(430, [1, 1.1, 1.3])], [4.5, sigh(420)], [5.6, say(620, [1, 1.1, 1.35])], [5.9, tada()], [6.8, times(5, 0.13, () => quiet(0.6, hop(420)))], [7.1, say(880, [1, 1.2, 1.1])], [7.7, shimmer(G5)], [8.1, sigh(620)],
      [8.5, quiet(0.7, tune([G5, E5, C5], 0.25, 0.6))], [9.9, say(560, [1, 1.1, 1.2, 1])], [10.2, quiet(0.6, tune([C5, E5, G5], 0.22, 0.7))],
    ],
  },
  /** Dusk in the thicket: an owl, little rustles, a lullaby from afar */
  thicket: {
    ambience: {
      bed: [{ freq: 300, volume: 0.11, breath: 0.06 }],
      calls: [{ every: [8, 16], sounds: [quiet(0.35, hoot(390)), quiet(0.3, hoot(430))] }, { every: [4, 9], sounds: [quiet(0.2, rustle(0.4, 2600)), quiet(0.16, rustle(0.6, 3200))] }, { every: [13, 24], sounds: [quiet(0.22, tune([E5, G5, E5, D5, C5], 0.42, 0.8)), quiet(0.22, tune([G5, E5, D5, E5, C5], 0.42, 0.8))] }],
    },
    obstacles: [
      [[0.5, knock(420)], [0.62, times(4, 0.06, i => quiet(0.5, knock(620 + i * 60)))], [1.05, hop()], [1.12, whoosh(1.1, 500, 1900)], [1.2, times(9, 0.1, () => quiet(0.35, knock(210)))], [1.75, say(430, [1, 1.35])], [2.3, hop(360)]],
      [[0.3, steps(3, 0.07, 400)], [0.48, slide(900, 340, 0.3)], ...[0.8, 1, 1.2, 1.55, 1.75].map((at, i): Cue => [at, quiet(0.7, squish(200 + i * 25))]), [1.32, quiet(0.6, bell(E6, 0.7))], [2.05, tune([G5, C6], 0.1, 0.3)], [2.62, quiet(0.6, thud())]],
      // every cone has its own note on the shell
      [...[0.7, 0.85, 0.99, 1.14, 1.28, 1.43, 1.57, 1.72, 1.86].map((at, i): Cue => [at, [...quiet(0.5, knock(520)), ...quiet(0.5, bell([C5, G5, E5, A5, D5, C6, G5, E5, D6][i]!, 0.25))]]), [2.35, quiet(0.5, bell(C5, 0.8))]],
      [[0.2, quiet(0.5, drip(700))], [0.36, quiet(0.25, drip(700))], [0.55, quiet(0.5, gasp(420))], [0.95, shimmer(C5)], [1.25, shimmer(G5)], [1.5, quiet(0.5, drip(820))], [1.66, quiet(0.25, drip(820))], [1.85, quiet(0.7, giggle(900))]],
      [[0.38, pop(340)], [0.75, times(11, 0.11, i => quiet(0.5, knock(170 + (i % 2) * 30)))], [0.9, rustle(0.8, 1900)], [1.95, pop(260)], [1.97, boing(230)], [2.45, knock(330)], [2.5, say(470, [1.3])]],
      // both stop on the same beat
      [[0.58, times(10, 0.11, i => quiet(0.5, knock(300 + i * 18)))], ...[0.7, 0.98, 1.26, 1.54].map((at): Cue => [at, quiet(0.6, squish(200))]), [1.72, tune([G5, E5], 0.18, 0.35)], [2.5, quiet(0.7, thud())]],
      [[0.05, hoot(400)], [0.7, times(6, 0.2, () => quiet(0.55, whoosh(0.18, 300, 600)))], [0.8, gasp(560)], [1.4, slide(430, 620, 0.5)], [2.35, quiet(0.6, thud())]],
      [[0.4, quiet(0.6, splash(0.4))], [0.8, quiet(0.6, splash(0.4))], [1.2, quiet(0.7, thud())], [1.35, [{ freq: 240, noise: true, length: 1, to: 420, q: 2, volume: 1, attack: 0.5 }]], [2.05, [{ freq: 4200, noise: true, length: 0.35, volume: 0.35, attack: 0.08 }]], [2.5, quiet(0.35, steps(3, 0.13, 200))]],
    ],
    finale: [
      [0.5, sigh(330)], [1.2, quiet(0.6, sigh(300))], [1.65, hop()], [2.35, hop(340)], [2.5, quiet(0.7, sigh(560))], ...[3, 3.4, 3.8, 4.2, 4.6, 4.95].map((at, i): Cue => [at, quiet(0.55, squish(190 + i * 18))]), [5.15, tune([G5, C6], 0.12, 0.35)], [5.8, bell(E6, 0.5)], [6.05, whoosh(0.4, 900, 500)], [6.6, say(250, [1, 1.2, 1.35])],
      [7.3, quiet(0.7, thud())], [8, quiet(0.7, snore())], [9, quiet(0.7, rustle(0.6, 2400))], [10.2, quiet(0.6, snore())], [8.6, quiet(0.45, tune([E5, G5, E5, D5, C5], 0.45, 0.9))],
    ],
  },
  /** Night at the lake: crickets, a splash, the little bells of the fireflies */
  lake: {
    ambience: {
      bed: [{ freq: 350, volume: 0.07, breath: 0.06 }, { freq: 900, q: 0.9, volume: 0.03, breath: 0.2 }],
      calls: [{ every: [2, 4.5], sounds: [cricket(4000), cricket(4400), [...cricket(4100), ...later(0.35, cricket(4100))]] }, { every: [2.5, 6], sounds: tinkle }, { every: [7, 14], sounds: [quiet(0.3, splash(0.6)), quiet(0.35, drip(460))] }],
    },
    obstacles: [
      // the mushrooms of the second lesson, now a xylophone
      [[0.45, [...boing(190), ...bell(C5)]], [0.82, bell(E5)], [0.95, [...boing(260), ...bell(G5)]], [1.34, bell(C6, 0.8)], [1.65, whoosh(0.5)], [1.9, quiet(0.6, bell(E5))], [2.2, quiet(0.6, bell(G5))], [2.35, quiet(0.6, thud())]],
      [...[0.55, 0.85, 1.15, 1.45, 1.75, 2.05].map((at, i): Cue => [at, quiet(0.65, squish(i % 2 ? 250 : 210))]), [0.9, gasp(560)], [1.35, quiet(0.6, say(900, [1, 0.9, 1.1]))], [2.42, quiet(0.6, thud())]],
      [[0.5, quiet(0.7, splash(0.5))], [0.95, whoosh(1.3, 400, 700)], [1.2, quiet(0.35, tune([C5, G5, E5, C6], 0.25, 0.8))], [2.25, quiet(0.6, knock(230))], [2.4, hop()]],
      [[0.05, quiet(0.6, rustle(0.35, 4200))], [0.45, pop(600)], [0.55, say(760, [1, 1, 1.3])], [1, hop()], [1.15, times(8, 0.16, () => quiet(0.35, whoosh(0.14, 500, 900)))], [1.5, chew(3)], [2.3, quiet(0.6, thud())]],
      [[0.36, hop()], [0.8, [...thud(), ...boing(280)]], [0.86, tune([C5, G5], 0.1, 0.3)], [1.64, [...thud(), ...boing(330)]], [1.7, tune([E5, C6], 0.1, 0.3)], [2.14, bell(E6, 0.5)]],
      [[0.25, quiet(0.8, say(420, [1, 1.3]))], [0.8, shimmer(E5)], [1.1, say(1300, [1, 1.2])], [1.3, giggle(1300)], [1.65, squeak(1700)], [1.95, giggle(1150)]],
      [[0.35, times(4, 0.12, i => quiet(0.5, knock(280 + i * 40)))], [0.98, slide(1150, 560, 0.85)], [1.1, quiet(0.8, slide(760, 380, 0.85))], [1, whoosh(0.9, 900, 1800)], [1.3, shimmer(G5)], [1.98, rustle(0.4, 3000)]],
      // a bell for every light, always higher
      [...TRACK_AT.map((at, i): Cue => [at, quiet(0.8, bell([C5, D5, E5, G5, A5, C6, D6, E6, G6, 1760][i]!, 0.5))]), [1.75, shimmer(C6)], [2.35, bell(C6 * 2, 0.8)]],
    ],
    finale: [
      [0.9, sigh(420)], [1.6, hop()], [2.1, quiet(0.6, sigh(560))], [2.4, shimmer(C5)], [2.8, shimmer(G5)], [3.15, [...shimmer(C6), ...bell(C5, 1.2)]], [3.8, slide(330, 460, 0.5)], [4.1, hop()], [4.6, whoosh(1.3, 400, 1100)], [5.2, tune([C5, E5, G5, C6], 0.14, 0.5)], [6, whoosh(1.3, 1100, 500)], [6.4, tune([D5, G5, A5, D6], 0.14, 0.5)], [7.2, whoosh(0.9, 500, 900)], [8.1, quiet(0.7, whoosh(0.5))], [8.6, [...shimmer(C6), ...bell(C5, 1.8), ...bell(E5, 1.8), ...bell(G5, 1.8)]],
      [9.2, giggle(1050)], [9.5, giggle(820)], [9.9, shimmer(G6)], [10.1, tune([G5, C6, E6], 0.18, 0.9)],
    ],
  },
}
