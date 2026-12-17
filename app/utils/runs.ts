import { DESERT } from './desert'
import { FOREST } from './forest'
import { HOUSE } from './house'

/** All the places made as a run, one entry per lesson */
export const RUNS = { ...FOREST, ...DESERT, ...HOUSE }
export type RunName = keyof typeof RUNS
