import type { Run } from './run'
import { COOKERY, COOKERY_ROOM, cocoaFinale } from './cloud-kitchen'
import { PASTURE, PASTURE_ROOM, haircutFinale } from './cloud-morning'
import { PAINTS, PAINTS_ROOM, frogFinale } from './cloud-rainbow'
import { PIER, PIER_ROOM, storkFinale } from './cloud-dawn'
import { KITES, KITES_ROOM, photoFinale } from './cloud-kites'
import { STREETS, STREETS_ROOM, pandaFinale } from './cloud-streets'
import { STARWAY, STARWAY_ROOM, moonFinale } from './cloud-starway'
import { WINDHOME, WINDHOME_ROOM, invitationFinale } from './cloud-castle'

/** The day of the cloud city (docs/worlds/clouds.md) */
const a = PIER
const b = PASTURE
const c = COOKERY
const d = PAINTS
const e = STREETS
const f = KITES
const g = STARWAY
const h = WINDHOME
export const CLOUD_DAY = {
  pier: { room: PIER_ROOM, finale: storkFinale, lantern: true, obstacles: [a.mist, a.ferry, a.bubbles, a.pelican, a.feather, a.geese, a.beam, a.careful] },
  pasture: { room: PASTURE_ROOM, finale: haircutFinale, lantern: true, obstacles: [b.queue, b.sheepdog, b.wool, b.rink, b.word, b.basket, b.slide, b.sneeze] },
  cookery: { room: COOKERY_ROOM, finale: cocoaFinale, lantern: true, obstacles: [c.pancakes, c.steam, c.floss, c.flour, c.waffle, c.dumplings, c.tray, c.rumble] },
  paints: { room: PAINTS_ROOM, finale: frogFinale, lantern: true, obstacles: [d.puddles, d.carousel, d.bunnies, d.paint, d.strings, d.drops, d.geese, d.scale] },
  streets: { room: STREETS_ROOM, finale: pandaFinale, lantern: true, obstacles: [e.roofs, e.socks, e.post, e.crossing, e.bus, e.clock, e.fountain, e.lean] },
  kites: { room: KITES_ROOM, finale: photoFinale, lantern: true, obstacles: [f.tail, f.static, f.feather, f.shadows, f.spoon, f.chimes, f.drops, f.photos] },
  starway: { room: STARWAY_ROOM, finale: moonFinale, lantern: true, light: 90, obstacles: [g.stork, g.dipper, g.cat, g.comet, g.sheep, g.planet, g.listen, g.peek] },
  windhome: { room: WINDHOME_ROOM, finale: invitationFinale, lantern: true, light: 90, obstacles: [h.vanes, h.bridge, h.lost, h.doors, h.umbrellas, h.shadow, h.breath, h.table] },
} satisfies Record<string, Run>
