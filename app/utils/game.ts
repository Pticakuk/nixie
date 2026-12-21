/**
 * Nixie game rules as pure functions (ported from the Nuxt 2 Task.vue, minus jQuery):
 *  - riddles come in random order, one at a time;
 *  - reading: the word / rhyme + up to 8 pictures (the answer + 7 others from the task);
 *  - maths: the child picks the result among MATHS_CHOICES numbers (one tap, no keyboard);
 *  - counting (maths «Порахуй»): the same number choice for how many pictures there are;
 *  - spelling: the child builds the word from syllable tiles (utils/spelling.ts); a word built with slips counts as wrong;
 *  - one attempt per riddle shown; every correct answer removes one random piece of the puzzle over the cartoon;
 *    as many correct answers as there are pieces (per level, PUZZLE_PIECES by default) open it;
 *  - a lesson cannot be lost (little kids learn fear of mistakes, not care, from "game over"):
 *    a wrongly answered riddle comes round again after one other riddle (docs/game/rules.md, «Помилка»), so Знайка's
 *    «we'll come back to it» is true; only a slip on the very last step cannot come back before the win (`comesBack`).
 *    No retries on the spot and no dimmed options: they would turn reading into tapping by elimination.
 */
import type { CountingRiddle, MathsRiddle, PictureRiddle, Riddle } from '~~/shared/types/content'

export const PUZZLE_PIECES = 4
export const MAX_READING_OPTIONS = 8
export const MATHS_CHOICES = 4

export type Rng = () => number
export type GameStatus = 'playing' | 'won'

export interface GameState {
  /** Riddles in the order they are shown; a wrongly answered riddle is appended again */
  queue: Riddle[]
  /** Index of the current riddle in `queue` */
  index: number
  /** Pictures offered for the current reading / listening riddle (includes the right one) */
  options: PictureRiddle[]
  /** Numbers offered for the current maths / counting riddle (includes the right one), ascending */
  choices: number[]
  /** Correct answers (= pieces removed) */
  correct: number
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

/** Wrong pictures come from the other picture riddles of the same task; no duplicate pictures. */
export function readingOptions(active: PictureRiddle, all: readonly Riddle[], rng: Rng = Math.random): PictureRiddle[] {
  const usedPictures = new Set([active.answer?.url])
  const others: PictureRiddle[] = []
  for (const riddle of shuffle(all, rng)) {
    if (others.length >= MAX_READING_OPTIONS - 1) break
    if (!isPictureRiddle(riddle) || riddle.id === active.id || !riddle.answer) continue
    if (usedPictures.has(riddle.answer.url)) continue
    usedPictures.add(riddle.answer.url)
    others.push(riddle)
  }
  return shuffle([...others, active], rng)
}

export function isPictureRiddle(riddle: Riddle): riddle is PictureRiddle {
  return riddle.kind === 'reading' || riddle.kind === 'listening'
}

function roundChoices(riddle: Riddle, rng: Rng): number[] {
  if (riddle.kind === 'maths') return mathsChoices(riddle, rng)
  if (riddle.kind === 'counting') return countingChoices(riddle, rng)
  return []
}

function withRound(state: GameState, index: number, rng: Rng): GameState {
  const riddle = state.queue[index]
  // only if the lesson has fewer riddles than pieces (content mistake): never leave the child stuck
  if (!riddle) return { ...state, index, options: [], choices: [], revealed: state.revealed.map(() => true), status: 'won' }
  return {
    ...state,
    index,
    options: isPictureRiddle(riddle) ? readingOptions(riddle, state.queue, rng) : [],
    choices: roundChoices(riddle, rng),
  }
}

export function createGame(riddles: readonly Riddle[], rng: Rng = Math.random, pieces = PUZZLE_PIECES): GameState {
  const queue = shuffle(riddles, rng)
  const base: GameState = {
    queue,
    index: 0,
    options: [],
    choices: [],
    correct: 0,
    revealed: Array.from({ length: pieces }, () => false),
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

/** A riddle answered wrongly now will be shown again before the lesson is won: one other riddle must come first */
export function comesBack(state: GameState): boolean {
  return state.revealed.length - state.correct >= 2
}

/** Register an answer for the current riddle and move on; a wrong one comes round again after one other riddle. */
export function answer(state: GameState, isCorrect: boolean, rng: Rng = Math.random): GameState {
  const riddle = currentRiddle(state)
  if (!riddle) return state
  if (!isCorrect) {
    const at = comesBack(state) ? state.index + 2 : state.queue.length
    return withRound({ ...state, queue: [...state.queue.slice(0, at), riddle, ...state.queue.slice(at)] }, state.index + 1, rng)
  }

  const next = { ...state, correct: state.correct + 1, revealed: revealRandomPiece(state.revealed, rng) }
  if (next.correct >= next.revealed.length) return { ...next, options: [], choices: [], status: 'won' }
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

/**
 * The right result plus close wrong ones (±1 and ±2 first, ±3 only where the number line is too short; never negative),
 * sorted like a number line, so the child has to count rather than throw out a number that is far off (owner, 2026-12-21:
 * 4, 5, 6, 9 for «3 + 3» gave the nine away).
 */
export function mathsChoices(riddle: MathsRiddle, rng: Rng = Math.random): number[] {
  return nearChoices(mathsResult(riddle), 0, Infinity, rng)
}

/** «Порахуй»: there is at least one picture and at most ten, so the wrong numbers stay within 1–10 */
export function countingChoices(riddle: CountingRiddle, rng: Rng = Math.random): number[] {
  return nearChoices(riddle.count, 1, 10, rng)
}

function nearChoices(result: number, min: number, max: number, rng: Rng): number[] {
  const fits = (d: number[]) => d.map(x => result + x).filter(n => n >= min && n <= max)
  const near = shuffle(fits([-2, -1, 1, 2]), rng)
  const wrong = [...near, ...shuffle(fits([-3, 3]), rng)].slice(0, MATHS_CHOICES - 1)
  return [result, ...wrong].sort((a, b) => a - b)
}
