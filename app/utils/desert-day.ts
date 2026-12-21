import type { Run } from './run'
import { CANYON, CANYON_ROOM, whaleFinale } from './desert-canyon'
import { DAWN, DAWN_ROOM, wakeFinale } from './desert-dawn'
import { HEAT, HEAT_ROOM, hideFinale } from './desert-heat'
import { MORNING, MORNING_ROOM, sweaterFinale } from './desert-morning'
import { OASIS, OASIS_ROOM, palmFinale } from './desert-oasis'
import { PYRAMID, PYRAMID_ROOM, kittenFinale } from './desert-pyramid'
import { STARS, STARS_ROOM, stormFinale } from './desert-stars'
import { TOWN, TOWN_ROOM, sphinxFinale } from './desert-town'

/** The desert day (docs/worlds/desert.md) */
const a = DAWN
const b = MORNING
const c = HEAT
const d = OASIS
const e = CANYON
const f = TOWN
const g = PYRAMID
const h = STARS
export const DESERT_DAY = {
  edge: { room: DAWN_ROOM, finale: wakeFinale, lantern: true, obstacles: [a.slide, a.weeds, a.jerboas, a.turtles, a.wave, a.scarab, a.freeze, a.caravan] },
  cactuses: { room: MORNING_ROOM, finale: sweaterFinale, lantern: true, obstacles: [b.guards, b.bowling, b.snake, b.armadillo, b.shower, b.llama, b.seeds, b.cactlings] },
  salt: { room: HEAT_ROOM, finale: hideFinale, lantern: true, obstacles: [c.palace, c.hot, c.doubles, c.boat, c.shade, c.fan, c.melon, c.plume] },
  oasis: { room: OASIS_ROOM, finale: palmFinale, lantern: true, obstacles: [d.hammock, d.flamingos, d.hippo, d.wheel, d.juggler, d.crocodile, d.turtles, d.above] },
  gorge: { room: CANYON_ROOM, finale: whaleFinale, lantern: true, obstacles: [e.steps, e.cart, e.rocker, e.bridge, e.goat, e.updraft, e.pictures, e.singing] },
  town: { room: TOWN_ROOM, finale: sphinxFinale, lantern: true, obstacles: [f.awnings, f.carpet, f.scarabs, f.jar, f.lock, f.caravan, f.stairs, f.riddles] },
  mummy: { room: PYRAMID_ROOM, finale: kittenFinale, lantern: true, light: 92, obstacles: [g.wall, g.hourglass, g.stairs, g.profiles, g.mirrors, g.tiles, g.fennec, g.ribbon] },
  dunesky: { room: STARS_ROOM, finale: stormFinale, lantern: true, light: 96, obstacles: [h.slide, h.stars, h.postman, h.blanket, h.wave, h.llama, h.rope, h.wall] },
} satisfies Record<string, Run>
