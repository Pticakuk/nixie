/**
 * Nixie game rules as pure functions (ported from the Nuxt 2 Task.vue, minus jQuery):
 *  - riddles come in random order, one at a time;
 *  - reading: the word / rhyme + up to 8 pictures (the answer + 7 others from the task);
 *  - maths: the child types the result;
 *  - every correct answer removes one random piece of the puzzle over the cartoon,
 *    PUZZLE_PIECES correct answers open the cartoon;
 *  - one attempt per riddle shown; out of attempts before the puzzle is solved → lost.
 */
import type { MathsRiddle, ReadingRiddle, Riddle } from '~~/shared/types/content'

export const PUZZLE_PIECES = 4
export const MAX_READING_OPTIONS = 8

export type Rng = () => number
export type GameStatus = 'playing' | 'won' | 'lost'

export interface GameState {
  /** Riddles in the order they are shown */
  queue: Riddle[]
  /** Index of the current riddle in `queue` */
  index: number
  /** Pictures offered for the current reading riddle (includes the right one) */
  options: ReadingRiddle[]
  correct: number
  attemptsLeft: number
  /** Puzzle pieces already removed */
  revealed: boolean[]
  status: GameStatus
}

export function shuffle<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j]!, out[i]!]
  }
  return out
}

export function currentRiddle(state: GameState): Riddle | undefined {
  return state.status === 'playing' ? state.queue[state.index] : undefined
}

/** Wrong pictures come from the other reading riddles of the same task; no duplicate pictures. */
export function readingOptions(active: ReadingRiddle, all: readonly Riddle[], rng: Rng = Math.random): ReadingRiddle[] {
  const usedPictures = new Set([active.answer?.url])
  const others: ReadingRiddle[] = []
  for (const riddle of shuffle(all, rng)) {
    if (others.length >= MAX_READING_OPTIONS - 1) break
    if (riddle.kind !== 'reading' || riddle.id === active.id || !riddle.answer) continue
    if (usedPictures.has(riddle.answer.url)) continue
    usedPictures.add(riddle.answer.url)
    others.push(riddle)
  }
  return shuffle([...others, active], rng)
}

function withRound(state: GameState, index: number, rng: Rng): GameState {
  const riddle = state.queue[index]
  if (!riddle) return { ...state, index, options: [], status: 'lost' }
  return {
    ...state,
    index,
    options: riddle.kind === 'reading' ? readingOptions(riddle, state.queue, rng) : [],
  }
}

export function createGame(riddles: readonly Riddle[], rng: Rng = Math.random): GameState {
  const queue = shuffle(riddles, rng)
  const base: GameState = {
    queue,
    index: 0,
    options: [],
    correct: 0,
    attemptsLeft: queue.length,
    revealed: Array.from({ length: PUZZLE_PIECES }, () => false),
    status: 'playing',
  }
  return withRound(base, 0, rng)
}

function revealRandomPiece(revealed: boolean[], rng: Rng): boolean[] {
  const hidden = revealed.flatMap((open, i) => (open ? [] : [i]))
  if (!hidden.length) return revealed
  const pick = hidden[Math.floor(rng() * hidden.length)]!
  return revealed.map((open, i) => open || i === pick)
}

/** Register an answer for the current riddle and move on. */
export function answer(state: GameState, isCorrect: boolean, rng: Rng = Math.random): GameState {
  if (state.status !== 'playing') return state

  let next: GameState = { ...state, attemptsLeft: state.attemptsLeft - 1 }
  if (isCorrect) {
    next = { ...next, correct: next.correct + 1, revealed: revealRandomPiece(next.revealed, rng) }
    if (next.correct >= PUZZLE_PIECES) return { ...next, options: [], status: 'won' }
  }
  if (next.attemptsLeft <= 0) return { ...next, options: [], status: 'lost' }
  return withRound(next, next.index + 1, rng)
}

export function mathsResult(riddle: MathsRiddle): number {
  const { firstNumber: a, secondNumber: b } = riddle
  switch (riddle.sign) {
    case '-': return a - b
    case '*':
    case '×': return a * b
    case '/':
    case ':': return a / b
    default: return a + b
  }
}

export function isMathsAnswerCorrect(riddle: MathsRiddle, input: string | number): boolean {
  const value = typeof input === 'number' ? input : Number(String(input).trim().replace(',', '.'))
  return String(input).trim() !== '' && Number.isFinite(value) && value === mathsResult(riddle)
}
