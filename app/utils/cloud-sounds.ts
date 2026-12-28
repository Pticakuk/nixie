import type { Cue, Soundscape } from './voices'
import {
  A5, C5, C6, D5, D6, E5, E6, G5, G6, bell, boing, chew, creak, drip, gasp, giggle, hop, knock, pop, quiet, rustle,
  say, shimmer, sigh, slide, snore, splash, squeak, squish, steps, tada, thud, times, tune, whoosh,
} from './voices'

/**
 * What is heard in the cloud city (docs/worlds/clouds.md): light and soft, every step is a pillow; nothing plays in the background.
 * The seconds are those of the drawings in the cloud-*.ts files, lesson by lesson.
 */
/** A landing on a cloud */
const soft: Cue[1] = [{ freq: 420, noise: true, length: 0.26, to: 190, volume: 0.5, attack: 0.03 }, { freq: 150, length: 0.2, to: 90, volume: 0.45 }]
/** A goose and a sheep: a round voice with a shake in it */
const honk = (f: number): Cue[1] => [{ freq: f, to: f * 0.86, length: 0.17, type: 'sawtooth', volume: 0.12, attack: 0.02 }, { freq: f * 1.5, to: f * 1.3, length: 0.15, type: 'triangle', volume: 0.3, attack: 0.02 }]
const baa = (f: number, length = 0.4): Cue[1] => [{ freq: f, to: f * 0.92, length, type: 'triangle', volume: 0.45, attack: 0.04, wobble: [15, 0.07] }]
const woof = (f = 210): Cue[1] => [{ freq: f, to: f * 0.6, length: 0.16, type: 'triangle', volume: 0.8 }, { freq: 700, noise: true, length: 0.09, volume: 0.35 }]
/** Two notes that voices.ts has not */
const F5 = 698
const B5 = 988
/** The crane's whistle and the bus horn; the heavy step behind the corner */
const whistle: Cue[1] = [{ freq: 2600, length: 0.18, volume: 0.3, wobble: [30, 0.04] }]
const beep: Cue[1] = [{ freq: 660, length: 0.12, type: 'square', volume: 0.12 }, { freq: 660, length: 0.12, type: 'square', volume: 0.12, at: 0.18 }]
const tup: Cue[1] = [{ freq: 60, to: 45, length: 0.5, type: 'triangle', volume: 1.2, attack: 0.05 }]
/** A cat's purr and a sigh of the Wind */
const purr: Cue[1] = [{ freq: 70, length: 0.9, type: 'triangle', volume: 0.7, attack: 0.1, wobble: [24, 0.25] }]
const windSigh = (k = 1): Cue[1] => [{ freq: 380, noise: true, length: 0.9, to: 900, q: 0.9, volume: 0.7 * k, attack: 0.5 }]
const slam: Cue[1] = [...thud(0.8), ...knock(260)]

/** «Гик!»: a round little hop of the voice; `n` 1–8 — from far away to quite near */
const hic = (n: number, f = 430): Cue[1] => [{ freq: f, to: f * 2.1, length: 0.12, type: 'triangle', volume: 0.12 + n * 0.09, attack: 0.012 }, { freq: f * 1.5, to: f * 1.1, length: 0.1, type: 'triangle', volume: 0.06 + n * 0.04, at: 0.13, attack: 0.01 }, { freq: 170, to: 100, length: 0.25, volume: 0.04 * n, at: 0.16 }]
/** The thread is wound up, paw over paw */
const reel = (n: number, step = 0.2): Cue[1] => times(n, step, i => quiet(0.45, squish(230 + i * 14)))
const click = quiet(0.5, knock(1700))
/** A hungry tummy: low and round, not a thunder */
const tummy = (volume = 0.9): Cue[1] => [{ freq: 92, to: 70, length: 0.8, type: 'triangle', volume, attack: 0.12, wobble: [9, 0.22] }]

export const CLOUD_SOUNDS = {
  /** Dawn: a yawn, a bubble, somebody who cannot land yet */
  pier: {
    obstacles: [
      [[0.46, quiet(0.8, soft)], [0.52, gasp(560)], [0.62, bell(C5, 0.4)], [0.9, bell(E5, 0.4)], [1.18, bell(G5, 0.4)], [1.46, bell(C6, 0.6)], [1.8, say(260, [1, 1.1, 1.25])], [2.15, whoosh(0.4, 800, 400)], [2.55, soft]],
      [[0.15, sigh(340)], [0.42, quiet(0.7, squish(190))], [0.62, quiet(0.6, squish(170))], [0.8, [...creak(180, 240, 0.3), ...say(420, [1, 1.3])]], [0.95, quiet(0.6, whoosh(0.6, 300, 700))], [1.24, [...creak(200, 270, 0.3), ...say(470, [1, 1.3])]], [1.95, [...bell(E5, 0.25), ...quiet(0.9, bell(G5, 0.4))]], [2.35, soft], [2.5, quiet(0.7, soft)]],
      [[0.1, times(4, 0.09, i => quiet(0.6, drip(700 + (i * 230) % 500)))], [0.45, slide(320, 620, 0.35)], [0.75, slide(420, 820, 0.35)], [1.1, shimmer(G5)], [1.96, [...pop(620), ...quiet(0.6, drip(1200))]], [2.18, [...pop(820), ...quiet(0.6, drip(1400))]], [2.45, giggle(900)]],
      [[0.05, say(300, [1, 1.1, 1, 1.2])], [0.45, [...knock(260), ...quiet(0.5, boing(200))]], [0.68, knock(230)], [0.85, whoosh(0.7, 350, 1000)], [1.25, quiet(0.7, whoosh(0.4, 600, 1100))], [1.7, [...soft, ...say(310, [1, 1.2, 1.35]).map(v => ({ ...v, at: (v.at ?? 0) + 0.1 }))]], [2.2, quiet(0.8, whoosh(0.6, 500, 1500))]],
      [[0.5, quiet(0.7, soft)], [0.72, quiet(0.6, rustle(0.2, 2200))], [0.85, slide(520, 700, 0.5)], [1.35, slide(700, 480, 0.5)], [1.15, quiet(0.6, whoosh(0.8, 300, 700))], [1.95, say(820, [1, 1.1, 1.25])], [2.2, quiet(0.8, whoosh(0.4, 900, 400))]],
      // everybody together: step, honk, step, honk
      [...[0.35, 0.82, 1.29, 1.76].map((at, i): Cue => [at, [...honk([392, 440, 494, 587][i]!), ...quiet(0.6, thud())]]), [2.1, quiet(0.8, honk(700))], [2.3, quiet(0.6, whoosh(0.5, 500, 1300))]],
      [[0.35, quiet(0.5, shimmer(E5))], [0.85, slide(700, 420, 0.4)], [0.95, gasp(620)], [1.2, say(420, [1, 1, 1.25, 1.1])], [1.5, slide(420, 840, 0.3)], [1.65, giggle(520)], [2.2, times(3, 0.14, i => quiet(0.6, bell([G5, A5, C6][i]!, 0.3)))]],
      [[0.66, quiet(0.7, soft)], [0.85, say(640, [1, 1.1, 1.25, 1.2, 1.1, 1])], [1, whoosh(1, 500, 1900)], [1.35, gasp(480)], [1.94, [...soft, ...quiet(0.5, thud())]], [2.1, quiet(0.8, squish(150))], [2.42, quiet(0.7, soft)]],
    ],
    finale: [
      [0.2, quiet(0.6, whoosh(0.8, 500, 900))], [0.7, say(620, [1.2, 1, 1.1, 0.95])], [1.5, quiet(0.6, whoosh(0.8, 500, 900))], [2.6, soft], [2.65, gasp(640)], [3.2, say(480, [1, 1.1, 1, 1.25])], [3.3, quiet(0.7, whoosh(0.7, 400, 1100))], [4.2, reel(11)], [4.3, say(235, [1, 1.1, 1.2])], [4.4, quiet(0.6, slide(320, 860, 2))], [5.1, say(500, [1, 1.1, 1.3])],
      [7.15, [...quiet(0.8, knock(420)), ...bell(E5, 0.4)]], [7.4, [...quiet(0.8, knock(530)), ...bell(G5, 0.5)]], [7.9, say(620, [1, 1.4])], [8.05, [...bell(C6, 0.9), ...shimmer(C6)]], [9, say(640, [1, 1.2, 1.3])], [10, hic(1)],
    ],
    opening: [
      // she knits slower and slower, and sleeps; he creeps up on tiptoe, plucked string by plucked string
      [0.4, click], [0.6, click], [0.85, click], [1.2, click], [1.6, click], [2.1, click], [2.7, quiet(0.6, snore())], [3.15, quiet(0.35, tune([C5, G5, E5, G5], 0.2, 0.14))], [4.05, quiet(0.4, slide(420, 700, 0.25))], [5.1, quiet(0.4, slide(700, 380, 0.18))], [5.3, quiet(0.35, tune([C5, G5, E5, G5], 0.17, 0.14))],
      [6.2, quiet(0.4, slide(420, 700, 0.3))], [6.85, snore()], [6.95, quiet(0.45, slide(760, 340, 0.12))], [7.8, quiet(0.35, slide(380, 640, 0.45))], [8.35, quiet(0.35, creak(200, 250, 0.6))], [9.05, quiet(0.6, say(700, [1, 1.1, 0.95]))], [9.6, quiet(0.35, tune([C5, G5, E5, G5, C5, G5], 0.2, 0.14))],
      [11.2, quiet(0.35, tune([D5, A5, E5, A5, D5], 0.2, 0.14))], [12.4, quiet(0.4, slide(420, 700, 0.3))], [12.6, quiet(0.4, snore())], [13.3, hic(5)], [13.45, soft], [13.55, gasp(520)], [13.7, quiet(0.45, slide(760, 340, 0.15))], [14.05, say(380, [1.1, 1, 1.15, 1.3])], [14.8, quiet(0.4, whoosh(0.9, 500, 1800))],
      // who was it? They look round, and he is heard far away
      [16.2, say(380, [1, 1.1, 1.4])], [16.45, quiet(0.6, honk(520))], [16.8, quiet(0.7, baa(480, 0.3))], [17.5, hic(3)], [17.65, quiet(0.7, soft)], [18.4, quiet(0.8, steps(9, 0.17, 320))], [19.7, say(520, [1, 1.1, 1.3])],
      // the riddle: long ears, sharp ears, and nobody knows
      [21.4, quiet(0.7, shimmer(G5))], [21.5, say(350, [1, 1.05, 1.1, 1, 1.1, 0.95])], [21.9, quiet(0.6, reel(5, 0.24))], [23.2, pop(520)], [23.35, say(520, [1, 1.35])], [24.25, pop(620)], [24.4, say(240, [1, 1.35])], [25.3, [...pop(420), ...quiet(0.7, shimmer(C6))]], [25.55, say(520, [1, 1.1, 1.35])],
      [27.2, reel(8)], [28.6, say(380, [1, 1.35])], [28.7, slide(420, 900, 0.45)], [29.6, [...pop(480), ...quiet(0.6, soft)]], [29.75, say(240, [1.3])], [30, quiet(0.6, whoosh(0.6, 500, 1200))], [30.6, tada()], [31, say(520, [1, 1.35])], [31.4, steps(12, 0.15, 320)],
    ],
  },
  /** Morning: the flock, wool, and a ball that bleats */
  pasture: {
    obstacles: [
      [[0.28, hop(260)], [0.6, quiet(0.8, baa(430, 0.25))], [0.68, hop(290)], [0.98, quiet(0.8, baa(480, 0.25))], [1.02, hop(330)], [1.32, soft], [1.42, hop(300)], [1.68, quiet(0.8, soft)], [1.78, hop(240)], [2.05, snore()]],
      [[0.05, woof()], [0.35, woof(240)], [0.45, steps(5, 0.08, 300)], [1, woof(230)], [1.15, woof(260)], [1.2, baa(440)], [1.4, quiet(0.7, baa(520, 0.3))], [1.5, steps(4, 0.12, 320)], [2.15, tune([C5, E5, G5], 0.11, 0.4)], [2.3, quiet(0.8, woof(280))]],
      [[0.3, quiet(0.5, whoosh(0.8, 500, 800))], [0.55, gasp(560)], [0.65, squish(230)], [0.8, squish(260)], [0.9, squish(330)], [1.22, baa(430)], [1.55, baa(660, 0.3)], [2.04, [...pop(380), ...quiet(0.6, rustle(0.3, 2600))]], [2.2, giggle(880)]],
      [[0.45, slide(900, 420, 0.35)], [0.55, say(480, [1, 1.35])], [0.8, slide(420, 780, 0.35)], [1.12, say(240, [1, 1.1, 1.15])], [1.25, creak(150, 190, 0.35)], [1.5, shimmer(C6)], [1.7, quiet(0.6, slide(1100, 1500, 0.5))], [2.22, hop()], [2.58, soft]],
      [[0.3, say(460, [1, 1.15])], [0.58, [...pop(300), ...quiet(0.5, rustle(0.2, 2000))]], [0.75, say(420, [0.9, 1, 1.3])], [1, say(230, [1, 1.1, 1, 1.05, 1.2])], [1.48, [...pop(360), ...shimmer(G5)]], [1.8, steps(4, 0.14, 260)], [2.2, [...bell(E5, 0.3), ...quiet(0.8, say(330, [1, 1.15, 1.3]))]], [2.5, giggle(500)]],
      [[0.2, hop()], [0.45, creak(200, 160, 0.2)], [0.6, say(620, [1, 1.2])], [0.68, creak(180, 140, 0.2)], [1.0, say(230, [1, 1.1, 1.2])], [1.05, quiet(0.7, whoosh(0.9, 300, 600))], [1.5, bell(G5, 0.5)], [2.14, quiet(0.7, snore())], [2.28, [...soft, ...creak(150, 190, 0.2)]]],
      // everything goes up: so do the notes
      [[0.08, quiet(0.8, baa(400))], [0.5, slide(320, 1000, 0.95)], [0.75, say(440, [1, 1.35])], [0.9, quiet(0.6, slide(240, 760, 0.95))], [1.3, say(250, [1, 1, 1.15, 1.2])], [1.65, baa(500, 0.35)], [1.9, whoosh(0.5, 1200, 450)], [2.4, soft], [2.6, quiet(0.7, soft)]],
      [[0.2, say(480, [1, 1.1, 1.25])], [0.45, steps(4, 0.14, 300)], [1, hic(5)], [1.12, quiet(0.7, soft)], [1.25, quiet(0.5, rustle(0.4, 2000))], [1.6, baa(560, 0.35)], [1.9, giggle(520)], [2.3, soft], [2.45, quiet(0.7, soft)]],
    ],
    finale: [
      [0.8, quiet(0.35, baa(430, 0.3))], [1.5, say(520, [1, 1.1, 1.3])], [2.35, say(230, [1, 1.1, 1.05, 1.2])], [3.6, reel(9, 0.2)], [3.7, baa(470)], [4.5, say(540, [1, 1.1, 1, 1.25])], [5.4, reel(8, 0.2)], [5.7, say(500, [1, 1.2, 1, 1.3])], [6.95, [...pop(420), ...soft]],
      [7.6, baa(640, 0.3)], [7.8, [...shimmer(C6), ...bell(G5, 0.6)]], [8.9, baa(560, 0.3)], [9.2, giggle(620)], [10, hic(2)],
    ],
  },
  /** The kitchen: sizzling, porcelain, and a hungry tummy */
  cookery: {
    obstacles: [
      [[0.3, quiet(0.4, rustle(1.2, 5200))], [0.55, [...quiet(0.7, squish(220)), ...quiet(0.4, thud())]], [0.95, quiet(0.7, squish(250))], [1.3, quiet(0.7, squish(280))], [1.86, whoosh(0.4, 600, 1200)], [2.12, [...quiet(0.7, squish(200)), ...say(380, [1.2])]]],
      [[0.2, slide(900, 1400, 0.4)], [0.62, tune([G5, A5, C6, E6], 0.14, 0.4)], [1.05, say(420, [1, 1.1, 1.25])], [1.3, quiet(0.6, whoosh(0.8, 500, 900))], [2.2, soft], [2.5, quiet(0.7, soft)]],
      [[0.6, quiet(0.6, rustle(0.4, 2600))], [0.75, say(480, [1, 1.2, 0.9])], [1.1, quiet(0.8, say(230, [1, 1.05, 1]))], [1.2, times(6, 0.12, () => quiet(0.4, rustle(0.08, 3400)))], [1.95, knock(500)], [2.2, [...squeak(1500), ...quiet(0.8, squeak(1800)).map(v => ({ ...v, at: 0.12 }))]]],
      [[0.15, quiet(0.6, say(300, [1, 1]))], [0.6, say(420, [1, 1.2])], [0.9, quiet(0.6, rustle(0.5, 3000))], [1.6, say(500, [1.4])], [1.85, giggle(880)], [2.15, quiet(0.6, rustle(0.3, 2400))], [2.25, gasp(760)]],
      [[0.5, say(560, [1, 1.25])], [0.6, quiet(0.7, knock(900))], [0.92, quiet(0.7, knock(950))], [0.95, say(560, [1, 1.1, 1.3])], [1.24, quiet(0.7, knock(1000))], [1.55, soft], [2.42, creak(220, 150, 0.3)], [2.55, quiet(0.6, soft)]],
      [[0.5, times(3, 0.12, i => quiet(0.7, pop(500 + i * 80)))], [0.8, steps(4, 0.18, 320)], [1.55, [...splash(0.6), ...soft]], [1.95, say(500, [1, 1.1, 1.2, 1.3])], [2.15, quiet(0.7, squeak(1300))], [2.6, soft]],
      [[0.45, slide(500, 700, 1.4)], [0.75, say(400, [1, 1.2])], [1.35, [...hop(), ...say(480, [1.3])]], [1.95, times(6, 0.1, i => quiet(0.5, bell([E6, D6, C6][i % 3]!, 0.25)))], [2.55, bell(G6, 0.5)], [2.6, say(520, [1, 1.2, 1.35])]],
      [[0.35, [{ freq: 70, to: 55, length: 0.6, type: 'triangle', volume: 1, attack: 0.08, wobble: [9, 0.2] }]], [0.4, times(4, 0.08, () => quiet(0.4, knock(1100)))], [0.62, hop()], [0.95, hop(320)], [1.25, hop(340)], [1.3, [{ freq: 64, to: 50, length: 0.75, type: 'triangle', volume: 1.2, attack: 0.08, wobble: [9, 0.25] }]], [1.6, quiet(0.6, soft)], [2.05, quiet(0.7, say(240, [1, 1.1]))]],
    ],
    finale: [
      [0.25, tummy()], [0.6, times(3, 0.2, i => quiet(0.6, squeak(1400 + i * 120)))], [1.2, quiet(0.8, squeak(1700))], [2.0, tummy(0.6)], [2.8, say(500, [1, 1.1, 1.3])], [3.5, reel(8)], [5.2, [...bell(C6, 0.9), ...quiet(0.7, knock(1100))]], [5.6, giggle(700)],
      [6.35, chew(2)], [7.15, chew(2)], [7.95, chew(2)], [8.3, quiet(0.8, say(330, [1, 1.05, 0.95]))], [8.5, shimmer(E5)], [9.1, say(350, [1, 1.1, 1.05, 1.2])], [10, hic(3)],
    ],
  },
  /** The rainbow workshop: notes from puddles, strings and steps, and a voice from nowhere */
  paints: {
    obstacles: [
      [[0.6, [...quiet(0.5, splash(0.5)), ...bell(C5, 0.4)]], [0.9, [...quiet(0.5, splash(0.5)), ...bell(E5, 0.4)]], [1.0, [...quiet(0.5, splash(0.5)), ...bell(G5, 0.4)]], [1.2, tune([C5, E5, G5, C6], 0.06, 0.4)], [1.55, bell(A5, 0.4)], [2.15, quiet(0.35, bell(A5, 1.2))]],
      [[0.5, tune([G5, E5, C5, E5, G5, C6, G5, E5], 0.18, 0.3)], [0.6, say(440, [1, 1.1, 1.2, 1.1])], [1.3, say(560, [1, 1.2])], [1.95, say(500, [1, 1.1, 1.3])], [2.3, soft]],
      [[0.2, shimmer(G5)], [0.45, times(7, 0.12, i => bell([C5, D5, E5, F5, G5, A5, B5][i]!, 0.3))], [0.85, hop()], [1.25, hop(340)], [1.65, hop(380)], [0.4, quiet(0.8, say(420, [1, 1.1, 1.2]))], [0.95, say(520, [1.2, 1])]],
      [[0.55, [...quiet(0.6, splash(0.5)), ...bell(C5, 0.5)]], [0.85, [...quiet(0.6, splash(0.5)), ...bell(E5, 0.5)]], [1.1, [...bell(C5, 0.9), ...bell(E5, 0.9), ...bell(G5, 0.9)]], [1.9, times(5, 0.1, () => quiet(0.6, knock(700)))], [2.35, quiet(0.8, say(560, [1, 0.95, 0.9, 1, 0.85]))]],
      [[0.45, times(11, 0.07, i => bell([C5, D5, E5, G5, A5, C6, D6, E6, G6, E6, C6][i]!, 0.35))], [1.2, slide(500, 1500, 0.8)], [1.9, quiet(0.4, slide(880, 870, 1.1))], [2.3, say(440, [1, 1.2])]],
      [[0.55, hop()], [0.75, hop(280)], [0.7, bell(C5, 0.4)], [1, say(300, [1, 1.1])], [1.1, bell(E5, 0.4)], [1.4, [...bell(G5, 0.4), ...say(500, [1, 1.2, 1.3])]], [1.7, bell(C6, 0.6)], [2.2, quiet(0.8, slide(500, 300, 0.4))], [2.55, soft]],
      [[0.2, quiet(0.5, rustle(2, 2800))], ...[0.3, 0.75, 1.2, 1.65].map((at, i): Cue => [at, [...honk([392, 440, 494, 587][i]!), ...bell([C5, E5, G5, C6][i]!, 0.4)]]), [2.25, quiet(0.6, rustle(0.3, 2400))], [2.3, quiet(0.6, whoosh(0.6, 500, 1300))]],
      [[0.5, bell(C5, 0.4)], [0.7, bell(D5, 0.4)], [0.9, bell(E5, 0.4)], [1.0, say(500, [1, 1.1, 1.2])], [1.3, quiet(0.45, slide(698, 690, 0.8))], [1.5, say(600, [1, 1.1, 1.3])], [1.75, bell(G5, 0.4)], [1.95, bell(A5, 0.4)], [2.15, bell(B5, 0.6)]],
    ],
    finale: [
      [0.9, say(500, [1, 1.1, 1, 0.9])], [1.65, hop()], [2.05, hop(330)], [2.1, say(520, [1.1, 1, 0.9])], [3.1, hop(240)], [3.5, hop(260)], [3.9, say(300, [1, 1.1, 1.2, 1.35])], [4.75, boing(300)], [5.0, say(320, [1.5])], [5.5, reel(6)], [5.95, soft],
      ...[C5, D5, E5, F5, G5, A5, B5].map((f, i): Cue => [6.3 + i * 0.2, bell(f, 0.6)]), [7.75, [...bell(C6, 1), ...shimmer(C6)]], [8.0, say(520, [1, 1.1, 1.3, 1.2])], [8.65, hop(280)], [8.9, say(310, [1, 1.4])], [9.05, hop(300)], [10, hic(4)],
    ],
  },
  /** Afternoon in the streets: hops on the roofs, the post, a whistle, and neighbours who pull at one thread */
  streets: {
    obstacles: [
      [[0.32, hop(420)], [0.54, hop(460)], [0.76, hop(500)], [0.62, quiet(0.6, hop(300))], [0.84, quiet(0.6, hop(320))], [1.06, quiet(0.6, hop(340))], [1.0, times(3, 0.14, i => quiet(0.5, squeak(1400 + i * 200)))], [1.5, say(560, [1, 1.2, 1.35])], [2.0, soft], [2.7, quiet(0.7, soft)]],
      [[0.45, quiet(0.6, rustle(0.5, 1800))], [0.8, quiet(0.6, rustle(0.4, 2000))], [1.15, say(520, [1, 1.3])], [1.5, [...knock(1600), ...bell(E6, 0.3)]], [1.8, giggle(700)], [2.2, quiet(0.5, rustle(0.6, 1500))]],
      [[0.6, soft], [0.88, [...thud(), ...knock(220)]], [1.0, whoosh(0.8, 400, 1200)], [1.5, gasp(700)], [2.0, say(600, [1, 1.1, 1.3, 1.2])], [2.3, quiet(0.6, sigh(500))], [2.4, soft]],
      [[0.08, whistle], [0.35, say(420, [1, 0.9])], [0.6, quiet(0.5, steps(2, 0.1, 300))], [1.05, [...whistle, ...whistle.map(v => ({ ...v, at: 0.22 }))]], [1.4, quiet(0.7, say(700, [1.2]))], [1.5, steps(6, 0.12, 320)]],
      [[0.25, say(450, [1, 1.1, 1, 1.2, 1.3])], [0.58, [...pop(500), ...quiet(0.6, shimmer(G5))]], [1.0, beep], [1.2, quiet(0.5, whoosh(0.7, 300, 600))], [2.05, say(520, [1, 1.2, 1.35])], [2.3, times(4, 0.08, i => quiet(0.6, bell([C6, D6, E6, G6][i]!, 0.2)))]],
      [[0.55, soft], [0.7, knock(900)], [1.05, knock(800)], [1.4, knock(900)], [1.5, tune([G5, E5], 0.28, 0.5)], [1.85, quiet(0.6, slide(500, 300, 0.3))], [2.0, say(600, [1, 1.2, 1.4])], [2.55, soft]],
      [[0.45, slide(320, 620, 0.3)], [0.6, quiet(0.8, slide(360, 680, 0.3))], [0.75, quiet(0.8, slide(400, 740, 0.3))], [1.0, tune([E5, G5, A5], 0.2, 0.5)], [1.7, quiet(0.6, say(700, [1, 0.9]))], [1.75, pop(620)], [1.95, pop(760)], [2.15, pop(900)], [2.35, pop(540)]],
      [[0.7, tup], [0.8, slide(500, 300, 0.3)], [1.0, say(480, [1.2, 1])], [1.15, quiet(0.5, say(260, [1, 0.9]))], [1.65, tup], [1.8, slide(300, 500, 0.3)], [2.1, quiet(0.5, say(260, [1, 0.9]))], [2.2, say(500, [1, 1.1, 1.25])]],
    ],
    finale: [
      [0.95, [...quiet(0.8, thud()), ...knock(260)]], [1.0, say(380, [1, 1.05, 1.2])], [1.75, [...quiet(0.8, thud()), ...knock(300)]], [1.9, say(680, [1, 1.1, 1.25])], [2.55, quiet(0.7, knock(260))], [3.1, say(500, [1, 1.1, 1, 1.3])], [3.3, quiet(0.7, knock(300))], [4, reel(8)],
      [5.7, creak(170, 230, 0.4)], [5.8, creak(210, 280, 0.4)], [6.9, say(380, [1, 1.1, 1.2])], [7.6, say(700, [1, 1.25])], [8.1, bell(E6, 0.5)], [8.5, say(390, [1, 1.1, 1.35])], [9.2, giggle(680)], [10, hic(5)],
    ],
  },
  /** Sunset on the hill: wind in the kites and chimes */
  kites: {
    obstacles: [
      [[0.3, say(520, [1, 1.1, 1.2, 1.35])], [0.6, whoosh(1.4, 300, 800)], [0.8, quiet(0.5, rustle(1.2, 1600))], [1.0, say(600, [1.3])], [1.4, say(500, [1, 1.1, 1.3])], [2.05, soft], [2.3, quiet(0.7, soft)]],
      [[0.45, times(6, 0.06, () => quiet(0.35, rustle(0.04, 5000)))], [0.95, say(520, [1, 1.3])], [1.2, times(5, 0.08, () => quiet(0.3, rustle(0.05, 4500)))], [1.72, knock(700)], [1.8, quiet(0.6, slide(900, 400, 0.4))], [2.15, giggle(1000)]],
      [[0.4, say(700, [1, 1.2])], [0.5, quiet(0.6, soft)], [0.95, bell(E5, 0.4)], [1.2, quiet(0.6, whoosh(0.8, 300, 700))], [1.45, bell(G5, 0.4)], [1.95, bell(E5, 0.4)], [2.3, soft], [2.45, say(620, [1, 1.1, 1.3])]],
      [[0.5, [{ freq: 110, to: 90, length: 0.6, type: 'triangle', volume: 0.6, attack: 0.1, wobble: [6, 0.1] }]], [0.75, gasp(700)], [1.1, giggle(600)], [1.4, quiet(0.6, whoosh(0.4, 600, 900))], [1.75, shimmer(G5)], [1.88, quiet(0.7, say(500, [1, 1.2]))]],
      [[0.2, say(560, [1, 1.2])], [0.65, soft], [0.9, times(4, 0.3, () => quiet(0.5, whoosh(0.2, 400, 700)))], [1.2, [{ freq: 120, to: 100, length: 0.4, type: 'triangle', volume: 0.6, wobble: [12, 0.2] }]], [1.55, say(240, [1, 1.1, 1])], [1.9, giggle(800)], [2.3, soft]],
      [[0.3, quiet(0.5, rustle(1.5, 2200))], [0.5, bell(C6, 0.5)], [0.75, bell(A5, 0.5)], [1.0, bell(G5, 0.5)], [1.25, bell(A5, 0.5)], [1.5, bell(C6, 0.5)], [2.2, bell(E6, 0.8)], [2.3, quiet(0.8, say(240, [1, 1.3]))]],
      [[0.5, hop(420)], [0.6, say(600, [1, 1.25])], [0.9, quiet(0.7, drip(900))], [1.25, times(3, 0.08, i => drip(1000 + i * 200))], [1.55, soft], [1.6, say(620, [1, 1.1, 1.2])], [1.7, quiet(0.6, drip(1100))], [2.0, quiet(0.6, soft)]],
      [[0.35, say(520, [1, 1.1, 1.3])], [0.5, quiet(0.6, rustle(0.5, 1800))], [0.95, quiet(0.6, rustle(0.5, 2100))], [1.4, quiet(0.8, say(640, [1.2, 1.1, 1, 0.95]))], [1.7, quiet(0.6, whoosh(0.6, 400, 900))], [2.0, say(500, [1, 1.3])], [2.1, steps(5, 0.12, 320)]],
    ],
    finale: [
      [0.6, whoosh(1, 400, 1200)], [0.9, say(560, [1, 1.3, 1.4])], [1.8, say(230, [1, 1.1, 1, 1.15])], [3.0, say(500, [1, 1.1, 1.2])], [3.2, reel(11)], [5.4, soft],
      ...[C5, D5, E5, G5, A5].map((f, i): Cue => [5.6 + i * 0.36, [...bell(f, 0.5), ...quiet(0.5, whoosh(0.3, 500, 1300))]]), [7.35, say(520, [1, 1.1, 1.5])], [8.2, hic(6)], [8.75, quiet(0.7, whoosh(0.7, 600, 1600))], [9.3, say(480, [1, 1.05, 1.35])], [10.2, quiet(0.6, shimmer(G5))],
    ],
  },
  /** Evening on the starry street: a «дзинь» for every star, a purr, counting sheep, and the Moon who giggles */
  starway: {
    obstacles: [
      [[0.3, say(620, [1, 1.1, 1.3])], [0.6, hop(380)], [0.75, quiet(0.7, hop(340))], [0.8, quiet(0.7, hop(420))], [0.9, quiet(0.6, whoosh(1.2, 300, 700))], [0.95, bell(C6, 0.4)], [1.2, bell(D6, 0.4)], [1.45, bell(E6, 0.4)], [1.65, bell(F5, 0.5)], [1.9, bell(G6, 0.4)], [2.1, bell(C6, 0.6)], [2.0, quiet(0.7, giggle(700))], [2.6, soft]],
      [[0.35, tune([C5, D5, E5, G5, A5, C6, E6], 0.1, 0.4)], [1.1, shimmer(C6)], [1.15, say(560, [1.2, 1])], [1.3, creak(320, 360, 1.0)], [1.65, quiet(0.5, creak(300, 340, 0.6))], [2.5, soft], [2.6, quiet(0.7, soft)]],
      [[0.25, purr], [0.6, hop(360)], [0.7, quiet(0.7, hop(400))], [0.8, quiet(0.6, rustle(1.4, 1200))], [1.1, say(560, [1, 1.2, 1.3])], [1.4, purr], [2.25, quiet(0.6, purr)], [2.4, quiet(0.6, rustle(0.5, 1800))], [2.5, soft]],
      [[0.4, rustle(0.4, 2600)], [0.62, hop(360)], [0.9, rustle(0.4, 2600)], [1.12, hop(380)], [1.4, rustle(0.4, 2600)], [1.62, hop(400)], [2.0, shimmer(G5)], [2.1, whoosh(0.5, 500, 1600)], [2.6, soft], [2.7, quiet(0.6, shimmer(C6))]],
      [[0.6, say(300, [1, 0.95])], [0.7, hop(360)], [1.05, say(310, [1, 0.95])], [1.1, quiet(0.6, hop(500))], [1.35, say(300, [1, 0.95])], [1.45, hop(300)], [1.8, say(290, [1, 0.95, 0.9])], [1.95, hop(420)], [2.2, snore()], [2.5, quiet(0.6, snore())]],
      [[0.4, hop(380)], [0.55, steps(6, 0.09, 320)], [0.6, [{ freq: 110, length: 1.6, type: 'triangle', volume: 0.5, attack: 0.3, wobble: [3, 0.05] }]], [1.18, say(260, [1, 0.9])], [1.6, bell(G5, 1.0)], [2.4, soft], [2.6, quiet(0.6, soft)]],
      [[0.15, quiet(0.7, say(480, [1, 0.95, 0.9]))], [0.75, say(240, [1, 1.1, 1.2])], ...[C5, E5, G5, C6].map((f, i): Cue => [0.72 + i * 0.26, bell(f, 0.6)]), [1.75, say(520, [1, 1.35])], [2.05, steps(5, 0.12, 300)]],
      [[0.35, quiet(0.7, say(460, [1, 1.2]))], [0.85, giggle(720)], [1.15, quiet(0.7, giggle(640))], [1.5, say(230, [1, 1.1, 1])], [1.55, steps(4, 0.25, 260)], [2.6, quiet(0.6, soft)]],
    ],
    finale: [
      [0.65, giggle(640)], [1.4, say(480, [1, 1.25])], [2.2, giggle(620)], [2.45, quiet(0.7, say(420, [1.2, 1, 1.1]))], [3.0, say(520, [1, 1.1, 1.3])], [3.5, reel(9)], [4.5, giggle(660)], [5.4, reel(9)], [5.6, quiet(0.6, shimmer(C5))], [7.2, [...bell(C6, 1), ...shimmer(G5)]], [7.4, quiet(0.8, say(420, [1, 1.1, 1.2]))],
      ...[0, 1, 2, 3, 4, 5].map((i): Cue => [8.35 + i * 0.17, quiet(0.6, i % 2 ? drip(700) : knock(420))]), [8.5, say(520, [1, 1.35])], [9.25, quiet(0.8, say(480, [1, 1, 0.9]))], [10, hic(7)],
    ],
  },
  /** Night in the house with the weathervanes: slamming doors, breathing, and quite near — «гик!» */
  windhome: {
    obstacles: [
      [[0.32, quiet(0.7, say(600, [1, 0.95]))], [0.34, hop(360)], [0.5, hop(380)], [0.8, creak(240, 170, 0.3)], [0.84, say(230, [1, 1.1, 1.25])], [1.1, times(4, 0.07, i => knock(1400 + i * 100))], [1.2, quiet(0.6, say(500, [1, 0.9]))], [1.6, knock(1300)], [1.8, creak(160, 120, 0.6)], [2.4, steps(4, 0.12, 320)]],
      [[0.05, quiet(0.6, creak(200, 240, 0.7))], [0.3, quiet(0.6, say(560, [1, 1.1, 0.9]))], [0.85, say(230, [1, 1.05, 1.15])], [1.0, quiet(0.7, thud())], [1.2, steps(3, 0.1, 320)], [1.55, hop(440)], [1.6, say(520, [1.35])], [1.95, soft], [2.4, quiet(0.6, soft)]],
      [[0.4, quiet(0.5, rustle(1.4, 2000))], [1.3, say(560, [1, 1.2, 1.35])], [1.4, shimmer(G5)], [2.0, quiet(0.6, say(600, [1, 1.1]))], [2.3, quiet(0.5, soft)]],
      [[0.0, slam], [0.3, slam], [0.6, slam], [0.35, quiet(0.6, say(520, [1]))], [0.65, quiet(0.6, say(560, [1]))], [0.9, slam], [0.95, quiet(0.6, say(600, [1]))], [1.2, slam], [1.5, slam], [1.8, slam], [2.1, slam], [2.45, say(560, [1, 1.1])], [2.7, quiet(0.5, knock(1500))]],
      [[0.3, say(580, [1, 1.25])], [0.38, bell(E5, 0.3)], [0.56, bell(G5, 0.3)], [0.74, bell(C6, 0.3)], [1.02, gasp(650)], [1.06, creak(260, 180, 0.3)], [1.5, [...quiet(0.7, thud()), ...say(235, [1, 1.1, 1.25])]], [1.72, slide(320, 620, 0.35)], [2.1, soft], [2.25, quiet(0.7, tune([C5, E5, G5], 0.13, 0.5))]],
      [[0.3, [{ freq: 140, to: 110, length: 1.0, type: 'triangle', volume: 0.6, attack: 0.15, wobble: [5, 0.12] }]], [0.9, say(520, [1, 1.1, 1.2])], [1.12, hop(380)], [1.26, hop(400)], [2.05, hic(8)], [2.3, quiet(0.7, steps(7, 0.08, 520))]],
      [[0.2, windSigh()], [0.7, gasp(600)], [0.65, quiet(0.7, whoosh(0.7, 900, 300))], [1.0, say(300, [1, 1.1, 1.05])], [1.35, windSigh(0.7)], [1.85, quiet(0.7, whoosh(0.8, 900, 300))], [2.3, quiet(0.6, soft)]],
      [[0.35, hop()], [0.6, [...hop(380), ...creak(260, 200, 0.25)]], [0.68, say(560, [1.2, 1, 0.95])], [1.0, hop(320)], [1.25, quiet(0.8, say(500, [1, 1.1, 1.05]))], [1.45, bell(E6, 0.4)], [1.9, quiet(0.5, whoosh(0.7, 300, 500))], [2.05, say(480, [1, 1.05, 1.3])], [2.7, quiet(0.6, soft)]],
    ],
    finale: [
      [1.6, hic(8)], [1.75, soft], [2.3, say(500, [1, 1.1, 1.4])], [3.0, reel(8)], [3.1, quiet(0.8, say(700, [1, 0.95, 0.9]))], [4.1, hop(420)], [5, quiet(0.8, say(430, [1, 1, 1.1, 1.05, 1.3]))], [6.6, quiet(0.8, say(700, [1, 1.05, 0.95, 0.9]))],
      [7.5, quiet(0.7, say(680, [1, 0.95, 0.88]))], [8.5, say(240, [1, 1.1, 1.25])], [8.9, quiet(0.6, shimmer(G5))], [9.9, hic(6)], [10.3, quiet(0.6, giggle(760))],
    ],
    ending: [
      [0.1, steps(12, 0.25, 300)], [1.4, say(240, [1, 1.1, 1.2])], [3.4, say(430, [1, 1, 1.1, 1.3])], [4.9, say(400, [1, 1.35])], [6.4, hic(8)], [6.55, soft], [7.9, quiet(0.6, steps(4, 0.24, 460))], [8.95, [...squish(260), ...pop(420)]], [9.4, quiet(0.8, say(700, [1, 1.1, 1]))], [10.5, [...soft, ...quiet(0.6, creak(200, 170, 0.2))]],
      [11.1, quiet(0.8, say(680, [1, 0.95, 0.88]))], [13.5, quiet(0.5, sigh(480))], [14.5, quiet(0.7, say(660, [1, 0.95, 0.9]))], [14.9, times(8, 0.08, () => quiet(0.2, knock(1900)))], [17.5, quiet(0.6, bell(E5, 0.5))], [17.9, quiet(0.6, bell(G5, 0.6))], [19.1, say(380, [1, 1.05, 1, 1.1, 1.3])], [21.2, say(370, [1, 1.2, 1, 1.15, 1.35])],
      // she knits, he blows: a sock, a sock, a scarf, a hat
      ...Array.from({ length: 13 }, (_, i): Cue => [21.6 + i * 0.44, [...click, ...click.map(v => ({ ...v, at: (v.at ?? 0) + 0.14 }))]]), [22.6, quiet(0.6, steps(7, 0.17, 320))], [23.1, quiet(0.5, whoosh(1.2, 300, 700))], [25.2, quiet(0.8, giggle(760))], [26.4, quiet(0.5, whoosh(1, 300, 700))],
      ...[C5, E5, G5, C6].map((f, i): Cue => [22.9 + [0, 1.6, 3.3, 4.9][i]!, quiet(0.7, bell(f, 0.6))]), ...[23.6, 25.2, 26.9, 28.5].map((at, i): Cue => [at, quiet(0.8, pop(420 + i * 70))]), [27.7, quiet(0.7, steps(9, 0.19, 320))], [28.1, say(370, [1, 1.2, 1.35])],
      [29.7, quiet(0.6, [{ freq: 5200, noise: true, length: 0.8, volume: 0.3, attack: 0.1 }])], [30.8, quiet(0.5, hic(3))], [31.9, quiet(0.8, giggle(760))], [32.65, tada()], [33.1, times(6, 0.26, i => quiet(0.7, hop(300 + i * 30)))], [33.65, boing(260)], [34.5, say(520, [1, 1.1, 1.25])], [36, quiet(0.8, say(680, [1, 1.05, 1, 1.1, 1.2, 1.3]))],
      [37, quiet(0.6, whoosh(1.4, 300, 600))], [37.6, quiet(0.6, tune([G5, E5, C5], 0.4, 0.6))], [39, quiet(0.6, whoosh(1.4, 320, 640))], [39.5, quiet(0.6, tune([A5, G5, E5, C5], 0.3, 0.5))], [41, hic(8, 250)], [41.15, soft], [42.5, say(235, [1, 0.95, 0.9])], [44.4, giggle(620)], [44.6, giggle(820)], [44.75, giggle(480)], [45.1, quiet(0.7, tune([C5, E5, G5, C6], 0.14, 0.5))],
    ],
  },
} satisfies Record<string, Soundscape>
