/**
 * «Збери слово», level 1: the word for a picture is built from syllable tiles.
 * The child taps tiles; the right next syllable takes the next slot, a wrong one shakes and stays.
 */
import type { SpellingRiddle } from '~~/shared/types/content'
import { shuffle, type Rng } from './game'

export interface SyllableTile {
  id: string
  text: string
}

/** «ма-ши-на» → ['ма', 'ши', 'на'] */
export function syllablesOf(word: string): string[] {
  return word.split('-').map(s => s.trim()).filter(Boolean)
}

/** The word's syllables plus the extra ones, mixed — never in the right order already (that would be no task) */
export function syllableTiles(riddle: SpellingRiddle, rng: Rng = Math.random): SyllableTile[] {
  const word = syllablesOf(riddle.word)
  const tiles = [...word, ...riddle.extraSyllables].map((text, i) => ({ id: `${i}`, text }))
  // the word's own tiles (ids below word.length) must not already stand in the right order
  const solved = (mixed: SyllableTile[]) =>
    mixed.filter(t => Number(t.id) < word.length).map(t => t.text).join('|') === word.join('|')
  let mixed = shuffle(tiles, rng)
  for (let tries = 0; word.length > 1 && solved(mixed) && tries < 10; tries++) mixed = shuffle(tiles, rng)
  // still in order (a very unlucky shuffle): move the first tile to the end
  return word.length > 1 && solved(mixed) ? [...mixed.slice(1), mixed[0]!] : mixed
}

/**
 * Is this the syllable for the next slot? Compared by text, not by tile, so a word with a repeated syllable
 * («ма-ма») accepts either «ма» tile.
 */
export function isNextSyllable(word: string, placed: number, text: string): boolean {
  const next = syllablesOf(word)[placed]
  return next !== undefined && next.toLowerCase() === text.toLowerCase()
}
