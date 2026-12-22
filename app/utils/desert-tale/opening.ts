import type { Tale } from '../run'
import type { Item, Track } from '../stage'
import { during, thought } from '../forest-glade'
import { mix, pulse } from '../forest-kit/draw'
import { snail } from '../forest-night'
import { FOLLOW, SLOT, WAIT, shout } from '../run'
import { STAGE, both, fill, oval, poseAt, ramp } from '../stage'
import { CROC, CROC_LOW, MOUND, SIGN, WOUND, net, spray } from './croc'
import { BAT, BEETLE, BULK, BUTTERFLY, DZEN, GOTSA, HAT_AT, HOUSE, POVOLI, SHTRYK, SKY_HIGH, SPIDER, STRAW_HAT, SWALLOW, TUFT_OF, mriaka, rope, snores, web } from './friends'
import { DAY_SKY, HOT_SKY, PALM_H, PALM_X, POND, TUMBLEWEED, UNDER_LEAF, corners, haze, hills, lake, leafShift, meadow, near, nearPalm, palm, plants, rain, reeds, skyOver, thicket, wading } from './oasis'

/**
 * How the tale of the desert begins (docs/worlds/desert-tale.md): a green oasis under a cloud. A butterfly tickles the cloud, she sneezes
 * and flies apart into tufts, everything dries up and everybody runs away. The old turtle gives Мандрик his task and sleeps until the rain.
 */
const G = STAGE.ground
const END = 34.4
const SNEEZE = 6.1
const POP = 6.5
/** The butterfly is on her nose */
const TICKLE = 4.5
/** The leaf dries up and hangs down, and the web of the spider tears */
const TEAR = 9.6
/** The friends leave, everyone their own way */
const LEAVE = 12.4
const DAWN = 19
const TASK = 22
const GIVES = 26.2
const HIDES = 28
const RUNS_OFF = 30.6
const CLOUD = { x: 232, y: 82 }
/** Where she sits: in the pond, and then on its dry bottom */
export const HER = { x: 250, y: 28 }
/** The lizard on her warm stone */
export const STONE = { x: 142, y: 36 }
const WAYS = [[-170, -60], [-120, -130], [-60, -170], [20, -190], [90, -170], [170, -140], [230, -90], [270, -20]] as const
const heroWay: Track = [[DAWN - 0.2, -90, 12], [DAWN + 2.4, 150, 18, { hop: 7, hops: 6 }], [GIVES + 1, 150, 18, { face: 1 }], [GIVES + 1.5, 150, 18, { hop: 14, face: 1 }], [RUNS_OFF, 150, 18, { face: 1 }], [RUNS_OFF + 1.4, 330, 0, { hop: 84 }], [END, 2 * SLOT + WAIT, 0, { hop: 8, hops: 3 }]]
const tihonWay: Track = [[DAWN + 0.2, -150, 16], [DAWN + 3, 96, 22], [RUNS_OFF, 96, 22, { face: 1 }], [RUNS_OFF + 1.7, 268, 45], [END, 2 * SLOT + FOLLOW]]

export const DESERT_OPENING: Tale = {
  seconds: END,
  leaves: [END - 2.1, END - 0.3],
  captions: [[0, 'Над оазою жила хмаринка Мряка.'], [2.7, 'Від її дощику все цвіло.'], [SNEEZE - 0.7, 'Та раптом — апчхи! — і пух!'], [9.8, 'Без дощу все засохло.'], [LEAVE + 0.3, 'І друзі розбіглися хто куди.'], [16, 'Лишилася черепаха Поволі.'], [TASK, '«Зберіть хмаринку — і вернеться вода!»'], [HIDES - 0.9, '«А я посплю до дощу».'], [RUNS_OFF, 'Клаптик до клаптика — буде дощик!']],
  cam: [[0, 244, 0, { s: 0.96 }], [15.4, 244, 0, { s: 0.96 }], [16.8, 236, -2, { s: 1.7 }], [DAWN + 0.3, 236, -2, { s: 1.7 }], [DAWN + 1.8, 204, 0, { s: 1.24 }], [GIVES + 0.8, 204, 0, { s: 1.24 }], [HIDES - 0.3, 214, -2, { s: 1.6 }], [RUNS_OFF - 0.6, 214, -2, { s: 1.6 }], [RUNS_OFF + 0.6, 220, 0, { s: 1.04 }], [END, 220, 0, { s: 1.04 }]],
  happy: t => t > GIVES + 0.8,
  hero: heroWay,
  friend: snail(tihonWay),
  back: (t) => {
    const green = 1 - ramp(t, 8.4, 13)
    const water = 1 - ramp(t, 8.8, 12.2)
    const alive = 1 - ramp(t, 9, 13)
    const hot = ramp(t, 8.2, 11.6) * (1 - ramp(t, DAWN - 1.4, DAWN + 0.4))
    const day = 1 - ramp(t, 8.6, 11.6)
    const blow = pulse(t, SNEEZE, SNEEZE + 2.2)
    const sun = ramp(t, 8.2, 11.6)
    const sway = blow * 26 + Math.sin(t * 1.3) * 2
    const laugh = Math.sin(t * 13) * (t < POP ? 1.4 : 0)
    const roll = (t - 13.4) / 5
    return [
      ...skyOver(HOT_SKY, Math.min(1, hot * 1.02)), ...skyOver(DAY_SKY, day),
      ...(hot > 0.01 || day > 0.01 ? [{ x: 336, y: mix(28, 34, sun), s: mix(0.85, 1.7, sun), o: Math.max(hot, day), art: [fill(oval(0, 0, 60), 'glow'), fill(oval(0, 0, 21), '#fff3b8')] }] : []),
      ...hills(Math.max(day, hot), day), ...haze(t, hot),
      ...thicket(green), ...meadow(green), ...plants(green),
      { x: 560, y: G - 2, art: palm(120, alive, sway) }, { x: -70, y: G - 2, art: palm(104, alive, sway) },
      { x: PALM_X, y: G, art: palm(PALM_H, alive, sway, 1, 'bananas') },
      ...lake(water, t), ...reeds(green, sway * 0.5),
      ...(roll > 0 && roll < 1 ? [{ x: -40 + roll * 620, y: G + 8 - Math.abs(Math.sin(roll * 16)) * 16, r: roll * 1500, art: TUMBLEWEED }] : []),
      // the cloud laughs, and then there are only tufts
      ...(t < POP ? [{ x: CLOUD.x + laugh + ramp(t, SNEEZE + 0.3, POP) * 16, y: CLOUD.y + Math.sin(t * 2) * 2, s: 1.06 + ramp(t, SNEEZE - 0.8, SNEEZE - 0.05) * 0.16 - pulse(t, SNEEZE - 0.05, POP) * 0.2, r: blow * 5, art: mriaka({ mood: t > SNEEZE - 0.8 && t < SNEEZE - 0.1 ? 'wow' : 'happy', wave: t < 4 ? 0.5 + Math.sin(t * 6) / 2 : 0 }) }] : []),
    ]
  },
  front: (t) => {
    const green = 1 - ramp(t, 8.4, 13)
    const blow = pulse(t, SNEEZE, SNEEZE + 2.2)
    const wet = 1 - ramp(t, 9, 11.4)
    const still = t > POP
    /** Startled, then sad; before that they lie in the shade and are happy */
    const mood = still ? (t < 9.8 ? 'wow' as const : 'sad' as const) : 'happy' as const
    const breath = (i: number) => (still ? 0 : Math.sin(t * 2.4 + i) * 1.2)
    const here = t < LEAVE + 4
    // everyone goes away on their own path
    const away = (x: number, y: number, at: number, to: number) => {
      const k = ramp(t, at, at + 2.8)
      const moving = k > 0 && k < 1
      return { x: mix(x, to, k), y: y - (moving ? Math.abs(Math.sin(t * 9)) * 6 : 0), moving }
    }
    const shtryk = away(78, 16, LEAVE + 0.3, -110)
    const dzen = away(114, 4, LEAVE + 0.1, -110)
    const bulk = away(398, -2, LEAVE + 0.2, 590)
    const beetle = away(424, 16, LEAVE, 600)
    const flies = LEAVE + 0.3
    // Мережка lives in her web; when it has torn she holds on to the trunk, then throws a thread up, climbs it pull by pull and winds it up
    const leafSway = -blow * 14 + Math.sin(t * 1.1) * 1.6
    const home = web(1, { shift: leafShift(leafSway), torn: Math.min(1, Math.max(0, (t - TEAR) / 2.2)) })
    const clings = ramp(t, TEAR + 0.4, TEAR + 0.85)
    const throws = ramp(t, LEAVE - 0.3, LEAVE + 0.15)
    const swings = ramp(t, LEAVE + 0.2, LEAVE + 0.75)
    const pulls = Math.min(7, Math.max(0, (t - LEAVE - 0.75) / 0.42))
    const climb = (Math.floor(pulls) + ramp(pulls % 1, 0, 0.75)) / 7
    const spider = {
      x: mix(mix(HOUSE.x + home.at.x, 432, clings), UNDER_LEAF.x, swings) + (clings === 1 && swings === 0 ? Math.sin(t * 26) * 0.7 : 0),
      y: mix(mix(HOUSE.y + home.at.y - (still ? 0 : Math.abs(Math.sin(t * 2.2)) * 2), -64, clings) - Math.sin(clings * Math.PI) * 14, UNDER_LEAF.y, swings) + Math.sin(swings * Math.PI) * 12 - climb * 354,
    }
    const bat = t < flies ? { x: 112, y: -98, r: 180, open: 0 } : { x: mix(112, -60, ramp(t, flies, flies + 2)), y: mix(-60, -250, ramp(t, flies, flies + 2)), r: 0, open: 0.6 + 0.4 * Math.sin(t * 16) }
    const swallow = (i: number): Item => {
      const a = t * 1.5 + i * 2.6
      const k = ramp(t, LEAVE - 0.4 + i * 0.4, LEAVE + 2.4 + i * 0.4)
      return { x: mix(346 + Math.cos(a) * 24, i ? 580 : 540, k), y: G + mix(-166 + Math.sin(a) * 18, i ? -200 : -260, k), s: 0.85, flip: k < 0.05 && Math.sin(a) > 0, art: SWALLOW(i ? '#ffb35c' : '#ff7f6a', 0.5 + 0.5 * Math.sin(t * 17 + i * 2), 'happy') }
    }
    // Бовть swims beside her, only his eyes and back are seen; then he rows on the dry bottom, and goes to look for water
    const dry = 11.5
    const stands = LEAVE + 0.5
    const croc = poseAt([[stands, 326, 36], [stands + 0.9, 326, 36], [stands + 3.6, 620, 34, { hop: 5, hops: 7 }]], t)
    const swims = { x: 312 + Math.sin(t * 0.8) * 6, y: mix(POND.y - 1, POND.y + 1, wet) + Math.sin(t * 2.4) * 1.2 * wet }
    const blinks = (t + 0.6) % 2.6 < 0.7
    // Гоца dives into the sand and runs there
    const dive = ramp(t, LEAVE + 0.1, LEAVE + 0.7)
    const mound = poseAt([[LEAVE + 0.6, 176, 44], [LEAVE + 1, 176, 44], [LEAVE + 3.4, 560, 44]], t)
    // Пані Поволі
    const tuck = ramp(t, HIDES + 0.2, HIDES + 1)
    const left = t > DAWN - 1.6
    const side = left ? -1 : 1
    const hat = { x: HER.x + side * mix(HAT_AT.x, -8, tuck), y: HER.y + mix(HAT_AT.y, -40, tuck) - pulse(t, HIDES + 0.2, HIDES + 1) * 10, r: side * -tuck * 8 }
    const sighs = t > LEAVE + 3 && t < DAWN + 1.4
    const moth = poseAt([[2.4, 190, G - 20], [TICKLE, CLOUD.x - 7, CLOUD.y - 40], [SNEEZE, CLOUD.x - 7, CLOUD.y - 40], [SNEEZE + 1, 330, -30]], t)
    const cloud = during(t, TASK, GIVES, 0.35)
    const sign = ramp(t, HIDES - 0.9, HIDES - 0.4)
    const snore = t > HIDES + 1.2 ? snores(t, HER.x - 30, G + HER.y - 34) : []
    return [
      ...(here
        ? [
            { x: bat.x, y: G + bat.y, r: bat.r, s: 0.9, art: BAT(bat.open, mood) }, swallow(0), swallow(1),
            { x: bulk.x, y: G + bulk.y + breath(1) * 0.4, flip: !bulk.moving, art: BULK(mood, bulk.moving ? 0.5 + 0.5 * Math.sin(t * 18) : undefined) },
            { x: dzen.x, y: G + dzen.y, s: 0.95, flip: dzen.moving, r: breath(3), art: DZEN },
            { x: shtryk.x, y: G + shtryk.y, flip: shtryk.moving, art: SHTRYK(mood, t * 2) },
            { x: beetle.x, y: G + beetle.y, r: breath(5) * 2, art: BEETLE(mood, Math.sin(t * (beetle.moving ? 12 : 2)) * 0.6) },
          ]
        : []),
      ...(t > GIVES - 0.8 && t < GIVES + 0.25 ? [netOf(t)] : []),
      { x: HER.x, y: G + HER.y + wet * 3 + Math.sin(t * 2) * wet, flip: left, art: POVOLI(still ? (t < 9.8 ? 'wow' : sighs || t < DAWN ? 'sad' : t > HIDES - 1 ? 'asleep' : 'calm') : 'happy', 0, tuck) },
      { x: hat.x, y: G + hat.y + wet * 3 + Math.sin(t * 2) * wet, r: hat.r, flip: left, art: STRAW_HAT },
      ...(wet > 0.02 ? [wading(HER.x, HER.y + 3, t, wet, 50)] : []),
      ...(t < stands
        ? [
            { x: swims.x, y: G + swims.y, flip: true, s: 0.88, art: CROC_LOW({ look: Math.sin(t * 1.3) * 1.4, mood: still ? (t < dry + 0.6 ? 'wow' : 'sad') : blinks ? 'happy' : 'calm', under: t > dry, row: t > dry && t < dry + 0.9 ? t * 14 : 0 }) },
            ...(wet > 0.02 ? [wading(swims.x, swims.y + 6, t, wet, 40)] : []),
            // bubbles before his nose
            ...(t < POP ? [0, 1, 2].map((i): Item => ({ x: swims.x - 44 - i * 5, y: G + swims.y - 2 - ((t * 0.9 + i / 3) % 1) * 12, o: 1 - ((t * 0.9 + i / 3) % 1), art: [both(oval(0, 0, 2 + i * 0.7), '#e9fbff', '#7fcbe8', 1.2)] })) : []),
          ]
        : t < stands + 3.7 ? [{ x: croc.x, y: G + croc.y, flip: t < stands + 0.5, art: CROC('sad', 0, croc.moving ? t * 14 : 0) }] : []),
      ...(sign > 0 ? [{ x: HER.x + 4, y: G + HER.y - 14 - (1 - sign) * 60, o: sign, r: Math.sin(t * 5) * 5 * (1 - ramp(t, HIDES, HIDES + 1.2)), art: SIGN }] : []),
      // a warm stone by the water
      { x: STONE.x, y: G + STONE.y, art: [fill(oval(0, 1, 27, 9), '#a98c78'), fill(oval(-1, -2, 25, 7.5), '#d3b8a0'), fill(oval(-7, -4, 9, 2.6), '#ecd8c4')] },
      ...(dive < 1 ? [{ x: mix(STONE.x - 2, 174, dive), y: G + STONE.y - 3 - Math.sin(dive * Math.PI) * 34 + dive * 6, s: 0.88 - ramp(dive, 0.6, 1) * 0.6, r: dive * 160, art: GOTSA(still ? 0 : t * 1.4, mood) }] : []),
      ...(t > LEAVE + 0.55 && t < LEAVE + 3.2 ? [{ x: mound.x, y: G + mound.y, s: 0.5 + 0.5 * ramp(t, LEAVE + 0.55, LEAVE + 0.8), art: MOUND(t) }] : []),
      ...spray(176, 40, t, LEAVE + 0.5, 12, 46, 40, i => [fill(oval(0, 0, 2.4 + (i % 3)), i % 2 ? '#e3b26c' : '#f3d79c')], 0.9),
      nearPalm(1 - ramp(t, 8.6, 12.4), leafSway),
      ...(here
        ? [
            { x: HOUSE.x, y: G + HOUSE.y, o: home.o, art: home.art },
            ...(throws > 0 ? rope(spider.x, spider.y, mix(spider.y - 10, SKY_HIGH, throws), t, { to: mix(spider.x, UNDER_LEAF.x, throws), pull: climb > 0 && climb < 1 ? 1 : 0, coil: Math.min(1, climb * 1.6) }) : []),
            { x: spider.x, y: G + spider.y, s: 0.74, r: climb > 0 ? Math.sin(t * 12) * 7 : Math.sin(swings * Math.PI) * 16, art: SPIDER(mood, t * (climb > 0 ? 26 : still ? 14 : 3)) },
          ]
        : []),
      ...corners(green, Math.sin(t * 1.3) * 2 + pulse(t, SNEEZE, SNEEZE + 2) * 12),
      ...(near(CLOUD.x, green) > 0 ? rain(CLOUD.x, CLOUD.y + 4, t, 1 - ramp(t, SNEEZE - 0.2, POP - 0.4), 118, 28) : []),
      // tufts everywhere
      ...WAYS.flatMap(([dx, dy], i): Item[] => {
        const k = (t - POP - i * 0.03) / 2.1
        return k <= 0 || k >= 1 ? [] : [{ x: CLOUD.x + dx * 1.7 * k ** 0.7, y: CLOUD.y - 20 + dy * k + Math.sin(k * 7 + i) * 9, r: Math.sin(t * 4 + i) * 24, o: Math.min(1, (1 - k) * 4), art: TUFT_OF(i) }]
      }),
      // a butterfly comes from the flowers, sits on her nose — and the sneeze blows it away
      ...(t > 2.4 && t < SNEEZE + 1 ? [{ x: moth.x + Math.sin(t * (t > TICKLE ? 9 : 4)) * (t > TICKLE ? 2 : 12), y: moth.y, s: 0.9, r: Math.sin(t * 5) * 14, o: ramp(t, 2.4, 2.7) * (1 - ramp(t, SNEEZE + 0.6, SNEEZE + 1)), art: BUTTERFLY(0.5 + 0.5 * Math.sin(t * (t > TICKLE && t < SNEEZE ? 9 : 20))) }] : []),
      ...shout('Ха-ха!', 160, 40, t, 1, '#ffc3d2', 28), ...shout('Буль-буль', 328, 158, t, 1.8, '#d6f6ff', 18), ...shout('Ой, лоскотно!', 232, 22, t, TICKLE, '#ffc3d2', 24),
      ...shout('А-а-ап…', 232, 18, t, SNEEZE - 0.8, '#fff', 28), ...shout('ЧХИ!', 232, 30, t, SNEEZE, '#fff', 48), ...shout('Пух!', 236, 66, t, SNEEZE + 0.9, '#ffe08a', 40),
      ...shout('Ой!', 350, 128, t, TEAR + 0.4, '#e9c9f2', 22), ...shout('Ой… а вода?', 292, 122, t, dry + 0.2, '#d9f7a8', 24), ...shout('Шусть!', 176, 168, t, LEAVE + 0.5, '#ffe08a', 24),
      ...shout('Ех…', 208, 150, t, 17.2, '#fff', 20), ...shout('Агов!', 142, 130, t, DAWN + 2.1, '#fff', 26),
      // so many tufts — one cloud — rain — water
      ...thought(206, -104, cloud * 1.6, (x, y) => {
        const k = ramp(t, TASK + 1.4, TASK + 2.1)
        return [
          { x, y: G + y - 2, art: [fill(oval(0, 0, 62, 26), '#9fd6f2')] },
          ...[0, 1, 2, 3, 4].map((i): Item => ({ x: x + mix((i - 2) * 21, (i - 2) * 7, k), y: G + y + mix(i % 2 ? -14 : 4, -8, k), s: 0.72, o: 1 - ramp(t, TASK + 1.9, TASK + 2.2), art: TUFT_OF(i) })),
          ...(k > 0.6 ? [{ x: x + 2, y: G + y, s: 0.56 * ramp(t, TASK + 1.9, TASK + 2.2), art: mriaka() }, ...rain(x + 2, G + y + 1, t, ramp(t, TASK + 2.2, TASK + 2.6), 50, 9).map(item => ({ ...item, y: G + y + 2 + ((t * 40 + item.x! * 7) % 16), s: 0.7 })), { x: x + 2, y: G + y + 19, o: ramp(t, TASK + 2.6, TASK + 3.2), art: [fill(oval(0, 0, 30 * ramp(t, TASK + 2.6, TASK + 3.4), 4), '#43b7df')] }] : []),
        ]
      }),
      ...shout('Зберемо!', 146, 122, t, GIVES + 1, '#ffe08a', 28), ...snore,
      // she has kept a net for clouds behind her shell; now it is his
      ...(t >= GIVES + 0.25 && t < END ? [netOf(t)] : []),
    ]
  },
}
function netOf(t: number): Item {
  const h = poseAt(heroWay, t)
  const up = ramp(t, GIVES - 0.8, GIVES - 0.1)
  const given = ramp(t, GIVES, GIVES + 0.8)
  const runs = ramp(t, RUNS_OFF, RUNS_OFF + 0.5)
  // he tries it at once: one swing through the air
  const swing = pulse(t, GIVES + 1.05, GIVES + 1.75)
  return {
    x: mix(HER.x + 6, h.x + 5, given), y: G + mix(HER.y - 12 - up * 10, h.y - 21, given) - Math.sin(given * Math.PI) * 22, s: mix(0.25, 1, up),
    r: Math.sin(given * Math.PI) * -24 - given * 16 - runs * 16 + swing * 42 + Math.sin(t * 8) * 2 * given, art: [...net(0, Math.sin(t * (runs > 0.5 ? 13 : 4)) * 4 + swing * 14 + (1 - given) * 12), ...WOUND],
  }
}
