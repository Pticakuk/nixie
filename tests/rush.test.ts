import { describe, expect, it } from 'vitest'
import type { MathsRiddle, ReadingRiddle } from '../shared/types/content'
import { minReadMs, nextRushCount, RUSH_LIMIT } from '../app/utils/rush'

const word = (question: string, riddleLines: string[] = []): ReadingRiddle => ({
  kind: 'reading',
  id: question,
  question,
  riddleLines,
  answer: null,
})
const maths: MathsRiddle = { kind: 'maths', id: 'm', firstNumber: 9, sign: '-', secondNumber: 2 }

describe('minReadMs', () => {
  it('short words get the minimum, longer words more (hyphens do not count)', () => {
    expect(minReadMs(word('мед'))).toBe(1000)
    expect(minReadMs(word('ба-ла-лай-ка'))).toBe(1000) // 9 letters × 110
    expect(minReadMs(word('смо-ро-ди-на'))).toBe(1000)
    expect(minReadMs(word('е-кска-ва-тор'))).toBe(1100)
  })

  it('rhymes count their letters, capped for long ones', () => {
    expect(minReadMs(word('слон', ['Вуха — наче два вітрила,']))).toBe(1980) // 18 letters
    const long = Array.from({ length: 4 }, () => 'Хоч маленька, та сильненька, тягне гілку чималеньку.')
    expect(minReadMs(word('мураха', long))).toBe(6000)
  })

  it('maths has its own time', () => {
    expect(minReadMs(maths)).toBe(1500)
  })
})

describe('nextRushCount', () => {
  it('counts rushed mistakes in a row up to the pause', () => {
    let count = 0
    for (let i = 0; i < RUSH_LIMIT; i++) count = nextRushCount(count, { rushed: true, correct: false })
    expect(count).toBe(RUSH_LIMIT)
  })

  it('an answer after reading resets, right or wrong', () => {
    expect(nextRushCount(1, { rushed: false, correct: false })).toBe(0)
    expect(nextRushCount(1, { rushed: false, correct: true })).toBe(0)
  })

  it('a fast right answer neither counts nor resets', () => {
    expect(nextRushCount(1, { rushed: true, correct: true })).toBe(1)
  })
})
