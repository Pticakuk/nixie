import { describe, expect, it } from 'vitest'
import type { MathsRiddle, ReadingRiddle, Riddle } from '../shared/types/content'
import {
  MATHS_CHOICES,
  MAX_READING_OPTIONS,
  PUZZLE_PIECES,
  answer,
  createGame,
  currentRiddle,
  isMathsAnswerCorrect,
  mathsChoices,
  mathsResult,
  readingOptions,
} from '../app/utils/game'

function seeded(seed = 7) {
  let s = seed
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
}

const word = (id: string, url = `https://img/${id}.webp`): ReadingRiddle => ({
  kind: 'reading',
  id,
  question: id,
  riddleLines: [],
  answer: { url, title: id, width: 400, height: 300 },
})

const sum = (id: string, a: number, sign: string, b: number): MathsRiddle => ({
  kind: 'maths',
  id,
  firstNumber: a,
  sign,
  secondNumber: b,
})

const words = Array.from({ length: 12 }, (_, i) => word(`w${i}`))

describe('readingOptions', () => {
  it('max 8 options, contains the answer, no duplicate pictures', () => {
    const withTwin = [...words, word('twin', words[1]!.answer!.url)]
    const options = readingOptions(words[0]!, withTwin, seeded())
    expect(options).toHaveLength(MAX_READING_OPTIONS)
    expect(options.map(o => o.id)).toContain('w0')
    expect(new Set(options.map(o => o.answer!.url)).size).toBe(options.length)
  })

  it('small task → fewer options', () => {
    expect(readingOptions(words[0]!, words.slice(0, 4), seeded())).toHaveLength(4)
  })
})

describe('game flow', () => {
  it('PUZZLE_PIECES correct answers win and reveal all pieces', () => {
    let s = createGame(words, seeded())
    for (let i = 0; i < PUZZLE_PIECES; i++) {
      expect(s.status).toBe('playing')
      s = answer(s, true, seeded(i + 1))
    }
    expect(s.status).toBe('won')
    expect(s.revealed.every(Boolean)).toBe(true)
  })

  it('wrong answer moves to the next riddle without revealing', () => {
    let s = createGame(words, seeded())
    const first = currentRiddle(s)
    s = answer(s, false)
    expect(currentRiddle(s)?.id).not.toBe(first?.id)
    expect(s.revealed.some(Boolean)).toBe(false)
    expect(s.attemptsLeft).toBe(words.length - 1)
  })

  it('runs out of attempts → lost (old app crashed here)', () => {
    const few: Riddle[] = words.slice(0, 5)
    let s = createGame(few, seeded())
    s = answer(s, true)
    for (let i = 0; i < 4; i++) s = answer(s, false)
    expect(s.status).toBe('lost')
    expect(currentRiddle(s)).toBeUndefined()
  })

  it('ignores answers after the game is over', () => {
    let s = createGame(words.slice(0, 1), seeded())
    s = answer(s, false)
    expect(answer(s, true)).toBe(s)
  })
})

describe('maths', () => {
  it.each([
    [sum('a', 5, '+', 8), 13],
    [sum('b', 6, '-', 2), 4],
    [sum('c', 3, '*', 4), 12],
    [sum('d', 8, '/', 2), 4],
  ])('%o = %i', (riddle, result) => {
    expect(mathsResult(riddle)).toBe(result)
    expect(isMathsAnswerCorrect(riddle, String(result))).toBe(true)
    expect(isMathsAnswerCorrect(riddle, String(result + 1))).toBe(false)
  })

  it('empty input is never correct (0 - 0 included)', () => {
    expect(isMathsAnswerCorrect(sum('z', 0, '-', 0), '')).toBe(false)
    expect(isMathsAnswerCorrect(sum('z', 0, '-', 0), ' 0 ')).toBe(true)
  })
})

describe('maths choices', () => {
  it('offers the right result among close, non-negative numbers, ascending', () => {
    for (const [a, sign, b] of [[5, '+', 6], [1, '-', 1], [10, '-', 1], [2, '+', 0]] as const) {
      const riddle = sum('c', a, sign, b)
      const choices = mathsChoices(riddle, seeded(a + b))
      const result = mathsResult(riddle)
      expect(choices).toContain(result)
      expect(new Set(choices).size).toBe(choices.length)
      expect(choices.every(n => n >= 0 && Math.abs(n - result) <= 3)).toBe(true)
      expect(choices).toEqual([...choices].sort((x, y) => x - y))
    }
    expect(mathsChoices(sum('d', 5, '+', 6))).toHaveLength(MATHS_CHOICES)
  })

  it('game state carries choices for maths riddles only', () => {
    const game = createGame([sum('m1', 2, '+', 2), sum('m2', 3, '+', 1)], seeded())
    expect(game.choices).toHaveLength(MATHS_CHOICES)
    expect(game.options).toEqual([])
  })
})

describe('puzzle size per level', () => {
  it('wins after as many correct answers as there are pieces', () => {
    const riddles = Array.from({ length: 10 }, (_, i) => sum(`p${i}`, i, '+', 1))
    for (const pieces of [2, 8]) {
      let game = createGame(riddles, seeded(), pieces)
      expect(game.revealed).toHaveLength(pieces)
      for (let i = 0; i < pieces; i++) game = answer(game, true, seeded(i + 1))
      expect(game.status).toBe('won')
      expect(game.revealed.every(Boolean)).toBe(true)
    }
  })
})
