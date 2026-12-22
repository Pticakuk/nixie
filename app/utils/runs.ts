import { CLOUD_DAY } from './cloud-day'
import { DESERT } from './desert'
import { DESERT_DAY } from './desert-day'
import { FOREST } from './forest'
import { FOREST_DAY } from './forest-day'
import { FOREST_ENDING } from './forest-ending'
import { FOREST_DUSK } from './forest-dusk'
import { FOREST_NIGHT } from './forest-night'
import { FOREST_NOON } from './forest-noon'
import { FOREST_OPENING } from './forest-opening'
import { HOUSE } from './house'
import { MEADOW } from './meadow'
import { SKY } from './sky'

/** All the places made as a run, one entry per lesson */
export const RUNS = {
  ...FOREST_DAY, ...FOREST_NOON, ...FOREST_DUSK, ...FOREST_NIGHT, ...MEADOW, ...FOREST, ...DESERT_DAY, ...DESERT, ...HOUSE, ...SKY, ...CLOUD_DAY,
  // the tale of the forest stands around its eight lessons
  dawn: { ...FOREST_DAY.dawn, opening: FOREST_OPENING }, lake: { ...FOREST_NIGHT.lake, ending: FOREST_ENDING },
}
export type RunName = keyof typeof RUNS
