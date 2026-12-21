import { describe, expect, it } from 'vitest'
import type { CountingRiddle, MathsRiddle, ReadingRiddle } from '../shared/types/content'
import {
  MATHS_CHOICES,
  MAX_READING_OPTIONS,
  PUZZLE_PIECES,
  answer,
  comesBack,
  countingChoices,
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

const counting = (id: string, count: number): CountingRiddle => ({
  kind: 'counting',
  id,
  count,
  picture: { url: `https://img/${id}.webp`, title: id, width: 200, height: 200 },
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

  it('a wrong answer moves on without a piece and the riddle comes back after one other', () => {
    let s = createGame(words, seeded())
    const first = currentRiddle(s)!
    s = answer(s, false)
    expect(currentRiddle(s)).not.toBe(first)
    expect(s.revealed.some(Boolean)).toBe(false)
    expect(s.queue).toHaveLength(words.length + 1)
    s = answer(s, true)
    expect(currentRiddle(s)).toBe(first)
  })

  it('a riddle missed before the last step always comes back before the win', () => {
    let s = createGame(words, seeded())
    for (let i = 0; i < PUZZLE_PIECES - 2; i++) s = answer(s, true)
    const missed = currentRiddle(s)!
    expect(comesBack(s)).toBe(true)
    s = answer(s, false)
    s = answer(s, true)
    expect(s.status).toBe('playing')
    expect(currentRiddle(s)).toBe(missed)
    s = answer(s, true)
    expect(s.status).toBe('won')
    expect(comesBack({ ...s, correct: PUZZLE_PIECES - 1 })).toBe(false)
  })

  it('cannot be lost: wrong answers come round until the puzzle is solved', () => {
    let s = createGame(words.slice(0, 5), seeded())
    for (let i = 0; i < 20; i++) s = answer(s, false) // far more mistakes than riddles
    expect(s.status).toBe('playing')
    expect(currentRiddle(s)).toBeDefined()
    for (let i = 0; i < PUZZLE_PIECES; i++) s = answer(s, true)
    expect(s.status).toBe('won')
  })

  it('fewer riddles than pieces (content mistake) still ends in a win', () => {
    let s = createGame(words.slice(0, 2), seeded(), 4)
    s = answer(answer(s, true), true)
    expect(s.status).toBe('won')
    expect(s.revealed.every(Boolean)).toBe(true)
  })

  it('ignores answers after the game is over', () => {
    let s = createGame(words.slice(0, 1), seeded(), 1)
    s = answer(s, true)
    expect(s.status).toBe('won')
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
      expect(choices.every(n => n >= 0 && Math.abs(n - result) <= (result < 2 ? 3 : 2))).toBe(true)
      expect(choices).toEqual([...choices].sort((x, y) => x - y))
    }
    expect(mathsChoices(sum('d', 5, '+', 6))).toHaveLength(MATHS_CHOICES)
    // «3 + 3»: no far-off nine to throw out
    for (let i = 0; i < 20; i++) expect(mathsChoices(sum('e', 3, '+', 3), seeded(i)).every(n => Math.abs(n - 6) <= 2)).toBe(true)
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

describe('counting («Порахуй»)', () => {
  it('offers the count among close numbers within 1–10, ascending', () => {
    for (const n of [1, 2, 5, 9, 10]) {
      const choices = countingChoices(counting('c', n), seeded(n))
      expect(choices).toHaveLength(MATHS_CHOICES)
      expect(choices).toContain(n)
      expect(choices.every(x => x >= 1 && x <= 10 && Math.abs(x - n) <= 3)).toBe(true)
      expect(choices).toEqual([...choices].sort((x, y) => x - y))
    }
  })

  it('game state carries number choices and no picture options', () => {
    const game = createGame([counting('a', 3), counting('b', 4), word('w')], seeded())
    const riddle = currentRiddle(game)!
    if (riddle.kind === 'counting') {
      expect(game.choices).toContain(riddle.count)
      expect(game.options).toEqual([])
    }
  })

  it('counting riddles are never offered as pictures in reading options', () => {
    const options = readingOptions(word('w0'), [word('w0'), counting('c', 3), word('w1')], seeded())
    expect(options.map(o => o.id).sort()).toEqual(['w0', 'w1'])
  })
})
