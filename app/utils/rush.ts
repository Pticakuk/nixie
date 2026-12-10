/**
 * Noticing random tapping ("anything to get to the cartoon faster") without punishing it.
 * A wrong answer given faster than the riddle could be read counts as rushed; RUSH_LIMIT rushed mistakes in a row
 * make Знайка pause the game for a moment and ask the child to read first. Any answer given after reading resets it.
 * Rushed but correct answers neither count nor reset: a child who knows the word is fast for a good reason.
 */
import type { Riddle } from '~~/shared/types/content'

/** Rushed wrong answers in a row before the calm pause */
export const RUSH_LIMIT = 2
/** How long answers stay locked while the riddle text glows */
export const CALM_PAUSE_MS = 3000

/** Even a three-letter word needs a moment to look at */
const MIN_READ_MS = 1000
/** A beginner reads roughly 8–10 letters a second when they actually read */
const MS_PER_LETTER = 110
/** A long rhyme: past this a child who has read the first lines may already know the answer */
const MAX_READ_MS = 6000
/** "9 − 2": look at both numbers and count */
const MATHS_READ_MS = 1500
/** «Порахуй»: a few pictures are seen at a glance, more need counting one by one */
const COUNT_BASE_MS = 1000
const COUNT_PER_ITEM_MS = 250
/** An English word: hear it, look at it */
const LISTEN_MS = 1500
/** «Збери слово»: between two syllable taps — look at the tiles, think which comes next */
const SPELLING_TAP_MS = 800
/** «Додай букву»: read a short word and think which letter fits */
const GAP_READ_MS = 1500

/** The shortest time in which the riddle could be read (and an answer be more than a guess) */
export function minReadMs(riddle: Riddle): number {
  if (riddle.kind === 'maths') return MATHS_READ_MS
  if (riddle.kind === 'counting') return COUNT_BASE_MS + riddle.count * COUNT_PER_ITEM_MS
  // the word is heard (≈1 s) and shown; give a moment to listen and look
  if (riddle.kind === 'listening') return LISTEN_MS
  // level 2: read the word, think which letter; level 1: measured from the previous syllable tap
  if (riddle.kind === 'spelling') return riddle.gap ? GAP_READ_MS : SPELLING_TAP_MS
  const text = riddle.riddleLines.length ? riddle.riddleLines.join('') : riddle.question
  const letters = text.replace(/[^\p{L}]/gu, '').length
  return Math.min(MAX_READ_MS, Math.max(MIN_READ_MS, letters * MS_PER_LETTER))
}

/** Rushed-mistakes-in-a-row counter after one answer */
export function nextRushCount(count: number, { rushed, correct }: { rushed: boolean, correct: boolean }): number {
  if (!rushed) return 0
  return correct ? count : count + 1
}
