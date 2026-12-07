/**
 * «Збери слово».
 * Level 1: the word for a picture is built from syllable tiles. The child taps tiles; the right next syllable
 * takes the next slot, a wrong one shakes and stays.
 * Level 2: one letter of the word is missing («к[і]т»); the child picks it among letters that are really confused.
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

export interface LetterGap {
  before: string
  letter: string
  after: string
}

/** «к[і]т» → { before: 'к', letter: 'і', after: 'т' }; null when there is no gap */
export function parseGap(gap: string): LetterGap | null {
  const m = gap.match(/^([^[]*)\[([^\]]+)\](.*)$/)
  return m ? { before: m[1]!, letter: m[2]!, after: m[3]! } : null
}

/**
 * Letters children really mix up — the wrong choices when the CMS gives none: vowels that sound alike when
 * unstressed (е / и / і), voiced and voiceless pairs (б / п, д / т, з / с, г / х, ж / ш), the soft sign,
 * the apostrophe and «й». So the child has to know the spelling, not spot an odd letter.
 */
const LOOKALIKES: Record<string, string[]> = {
  'а': ['о', 'у'], 'о': ['а', 'у'], 'у': ['о', 'ю'], 'и': ['і', 'е'], 'і': ['и', 'ї'], 'е': ['и', 'є'], 'є': ['е', 'ї'], 'ї': ['і', 'є'],
  'я': ['а', 'ю'], 'ю': ['у', 'я'],
  'б': ['п', 'в'], 'п': ['б', 'ф'], 'д': ['т', 'з'], 'т': ['д', 'к'], 'з': ['с', 'ж'], 'с': ['з', 'ш'], 'г': ['х', 'ґ'], 'х': ['г', 'к'],
  'ж': ['ш', 'з'], 'ш': ['ж', 'щ'], 'к': ['г', 'х'], 'ь': ['й', '\''], '\'': ['ь', 'й'], 'й': ['ь', 'и'],
}

/** The right letter plus 2–3 wrong ones, mixed */
export function letterChoices(riddle: SpellingRiddle, rng: Rng = Math.random): string[] {
  const letter = parseGap(riddle.gap)?.letter
  if (!letter) return []
  const wrong = (riddle.choices.length ? riddle.choices : LOOKALIKES[letter.toLowerCase()] ?? ['а', 'о'])
    .filter(l => l !== letter)
  return shuffle([...new Set([letter, ...wrong])].slice(0, 4), rng)
}

/** The apostrophe is shown as the typographic «ʼ» (the CMS keeps the plain ') */
export function shownLetters(text: string): string {
  return text.replace(/'/g, 'ʼ')
}
