import type { Run } from './run'
import { CANYON, CANYON_ROOM } from './desert-canyon'
import { CAVE, CAVE_ROOM } from './desert-cave'
import { DAWN, DAWN_ROOM } from './desert-dawn'
import { HEAT, HEAT_ROOM } from './desert-heat'
import { MELONS, MELONS_ROOM } from './desert-melons'
import { MORNING, MORNING_ROOM } from './desert-morning'
import { STARS, STARS_ROOM } from './desert-stars'
import { GIFTS } from './desert-tale/gifts'
import { TOWN, TOWN_ROOM } from './desert-town'

/**
 * The desert day (docs/worlds/desert-tale.md). `cloud` — how many pieces of the cloud Мандрик has on the red string when the lesson starts:
 * he gets the next one in the finale. In the dark the shell of Тихон shines.
 */
const a = DAWN
const b = MORNING
const c = HEAT
const d = MELONS
const e = CANYON
const f = TOWN
const g = CAVE
const h = STARS
export const DESERT_DAY = {
  edge: { room: DAWN_ROOM, finale: GIFTS.mist, cloud: 0, obstacles: [a.slide, a.weeds, a.jerboas, a.turtles, a.pit, a.scarab, a.freeze, a.fog] },
  cactuses: { room: MORNING_ROOM, finale: GIFTS.slippers, cloud: 1, obstacles: [b.guards, b.bowling, b.snake, b.armadillo, b.pads, b.llama, b.seeds, b.dancefloor] },
  salt: { room: HEAT_ROOM, finale: GIFTS.breakfast, cloud: 2, obstacles: [c.lake, c.hot, c.doubles, c.parasol, c.shade, c.fan, c.shadow, c.sneeze] },
  melons: { room: MELONS_ROOM, finale: GIFTS.sheep, cloud: 3, obstacles: [d.hats, d.melon, d.seesaw, d.curl, d.seeds, d.sleepy, d.heap, d.bleat] },
  gorge: { room: CANYON_ROOM, finale: GIFTS.blanket, cloud: 4, obstacles: [e.steps, e.cart, e.egg, e.bridge, e.goat, e.updraft, e.pictures, e.mine] },
  bazaar: { room: TOWN_ROOM, finale: GIFTS.candy, cloud: 5, obstacles: [f.awnings, f.carpet, f.scarabs, f.jar, f.lock, f.backwards, f.stairs, f.candy] },
  cave: { room: CAVE_ROOM, finale: GIFTS.sparks, cloud: 6, light: 92, obstacles: [g.please, g.hourglass, g.stairs, g.profiles, g.mirrors, g.tiles, g.fennec, g.sparks] },
  dunesky: { room: STARS_ROOM, finale: GIFTS.moon, cloud: 7, light: 96, obstacles: [h.slide, h.stars, h.postman, h.blanket, h.drum, h.carpet, h.string, h.thread] },
} satisfies Record<string, Run>
