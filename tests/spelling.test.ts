import { describe, expect, it } from 'vitest'
import type { SpellingRiddle } from '../shared/types/content'
import { isNextSyllable, syllablesOf, syllableTiles } from '../app/utils/spelling'
import { minReadMs } from '../app/utils/rush'

const riddle = (word: string, extraSyllables: string[] = []): SpellingRiddle =>
  ({ kind: 'spelling', id: word, word, extraSyllables, answer: null })

describe('syllablesOf', () => {
  it('splits by hyphens', () => {
    expect(syllablesOf('ма-ши-на')).toEqual(['ма', 'ши', 'на'])
    expect(syllablesOf(' ко - за ')).toEqual(['ко', 'за'])
  })
})

describe('syllableTiles', () => {
  it('has every syllable and the extra ones', () => {
    const tiles = syllableTiles(riddle('ма-ши-на', ['ло']))
    expect(tiles.map(t => t.text).sort()).toEqual(['ло', 'ма', 'на', 'ши'])
  })

  it('never offers the word already in the right order', () => {
    // an rng that would keep the order: shuffle swaps each item with itself
    const keep = () => 0.999
    for (let i = 0; i < 20; i++) {
      const tiles = syllableTiles(riddle('ко-за'), i < 10 ? keep : Math.random)
      expect(tiles.map(t => t.text).join('')).not.toBe('коза')
    }
  })
})

describe('isNextSyllable', () => {
  it('checks the syllable for the next slot', () => {
    expect(isNextSyllable('ма-ши-на', 0, 'ма')).toBe(true)
    expect(isNextSyllable('ма-ши-на', 0, 'ши')).toBe(false)
    expect(isNextSyllable('ма-ши-на', 2, 'на')).toBe(true)
    expect(isNextSyllable('ма-ши-на', 3, 'на')).toBe(false)
  })

  it('accepts either tile of a repeated syllable', () => {
    expect(isNextSyllable('ма-ма', 0, 'ма')).toBe(true)
    expect(isNextSyllable('ма-ма', 1, 'ма')).toBe(true)
  })
})

describe('rush time for spelling', () => {
  it('is per tap, short', () => {
    expect(minReadMs(riddle('ко-за'))).toBe(800)
  })
})
