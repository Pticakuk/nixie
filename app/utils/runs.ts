import { DESERT } from './desert'
import { HOUSE } from './house'

/** All the places made as a run, one entry per lesson */
export const RUNS = { ...DESERT, ...HOUSE }
export type RunName = keyof typeof RUNS
