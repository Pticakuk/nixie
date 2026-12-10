import { describe, expect, it } from 'vitest'
import { levelCount, levelInfo } from '../shared/utils/levels'

describe('lesson levels', () => {
  it('describes known and unknown levels', () => {
    expect(levelInfo('reading', 1).title).toBe('Склади')
    expect(levelInfo('reading', 2).title).toBe('Фрази')
    expect(levelInfo('spelling', 1).title).toBe('Склади')
    expect(levelInfo('unknown', 1).title).toBe('Рівень 1')
    expect(levelCount('mathematics')).toBe(3)
    expect(levelInfo('reading', 1).pieces).toBe(8)
    expect(levelInfo('reading', 2).pieces).toBe(4)
    expect(levelInfo('mathematics', 1).pieces).toBe(8)
  })
})
