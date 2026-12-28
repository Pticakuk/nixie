import type { Run } from './run'
import { COOKERY, COOKERY_ROOM } from './cloud-kitchen'
import { PASTURE, PASTURE_ROOM } from './cloud-morning'
import { PAINTS, PAINTS_ROOM } from './cloud-rainbow'
import { PIER, PIER_ROOM } from './cloud-dawn'
import { KITES, KITES_ROOM } from './cloud-kites'
import { STREETS, STREETS_ROOM } from './cloud-streets'
import { STARWAY, STARWAY_ROOM } from './cloud-starway'
import { WINDHOME, WINDHOME_ROOM } from './cloud-castle'
import { EVENING } from './cloud-tale/evening'
import { FINALES } from './cloud-tale/finales'
import { NEAR } from './cloud-tale/near'

/** The day of the cloud city (docs/worlds/clouds.md); every lesson adds one more friend to the ball of yarn (docs/worlds/clouds-tale.md) */
const a = PIER
const b = PASTURE
const c = COOKERY
const d = PAINTS
const e = STREETS
const f = KITES
const g = STARWAY
const h = WINDHOME
export const CLOUD_DAY = {
  pier: { room: { ...PIER_ROOM, near: NEAR.pier }, finale: FINALES.stork, yarn: 0, obstacles: [a.mist, a.ferry, a.bubbles, a.pelican, a.feather, a.geese, a.beam, a.careful] },
  pasture: { room: { ...PASTURE_ROOM, near: NEAR.pasture }, finale: FINALES.lamb, yarn: 1, obstacles: [b.queue, b.sheepdog, b.wool, b.rink, b.word, b.basket, b.slide, b.sneeze] },
  cookery: { room: { ...COOKERY_ROOM, near: NEAR.cookery }, finale: FINALES.cocoa, yarn: 2, obstacles: [c.pancakes, c.steam, c.floss, c.flour, c.waffle, c.dumplings, c.tray, c.rumble] },
  paints: { room: { ...PAINTS_ROOM, near: NEAR.paints }, finale: FINALES.rainbow, yarn: 3, obstacles: [d.puddles, d.carousel, d.bunnies, d.paint, d.strings, d.drops, d.geese, d.scale] },
  streets: { room: { ...STREETS_ROOM, near: NEAR.streets }, finale: FINALES.doors, yarn: 4, obstacles: [e.roofs, e.socks, e.post, e.crossing, e.bus, e.clock, e.fountain, e.lean] },
  kites: { room: { ...KITES_ROOM, near: NEAR.kites }, finale: EVENING.kites, yarn: 5, obstacles: [f.tail, f.static, f.feather, f.shadows, f.spoon, f.chimes, f.drops, f.knots] },
  starway: { room: { ...STARWAY_ROOM, near: NEAR.starway }, finale: EVENING.moon, yarn: 6, light: 90, obstacles: [g.stork, g.dipper, g.cat, g.comet, g.sheep, g.planet, g.touch, g.peek] },
  windhome: { room: { ...WINDHOME_ROOM, near: NEAR.windhome }, finale: EVENING.wind, yarn: 7, light: 90, obstacles: [h.vanes, h.bridge, h.lost, h.doors, h.umbrellas, h.shadow, h.breath, h.small] },
} satisfies Record<string, Run>
