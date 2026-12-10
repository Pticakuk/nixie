import { describe, expect, it } from 'vitest'
import { emptyProgress, nextLessonSlug, parseProgress, withLessonDone } from '../app/utils/progress'

describe('parseProgress', () => {
  it('reads nothing or anything broken as «nothing done»', () => {
    expect(parseProgress(null)).toEqual(emptyProgress())
    expect(parseProgress('not json')).toEqual(emptyProgress())
    expect(parseProgress('{"lessons":null}')).toEqual(emptyProgress())
    expect(parseProgress('[]')).toEqual(emptyProgress())
  })

  it('keeps valid lessons and drops broken ones', () => {
    const raw = JSON.stringify({ lessons: {
      'reading-1': { firstDone: '2026-12-10T10:00:00.000Z', lastDone: '2026-12-11T10:00:00.000Z', times: 2 },
      'reading-2': { firstDone: '2026-12-10T11:00:00.000Z' },
      'reading-3': { times: 4 },
      'reading-4': null,
    } })
    expect(parseProgress(raw).lessons).toEqual({
      'reading-1': { firstDone: '2026-12-10T10:00:00.000Z', lastDone: '2026-12-11T10:00:00.000Z', times: 2 },
      'reading-2': { firstDone: '2026-12-10T11:00:00.000Z', lastDone: '2026-12-10T11:00:00.000Z', times: 1 },
    })
  })
})

describe('withLessonDone', () => {
  it('records the first finish, then counts the repeats', () => {
    const first = withLessonDone(emptyProgress(), 'math-1', new Date('2026-12-10T10:00:00Z'))
    expect(first.lessons['math-1']).toEqual({ firstDone: '2026-12-10T10:00:00.000Z', lastDone: '2026-12-10T10:00:00.000Z', times: 1 })
    const again = withLessonDone(first, 'math-1', new Date('2026-12-12T09:00:00Z'))
    expect(again.lessons['math-1']).toEqual({ firstDone: '2026-12-10T10:00:00.000Z', lastDone: '2026-12-12T09:00:00.000Z', times: 2 })
    // the old object is not changed
    expect(first.lessons['math-1']!.times).toBe(1)
  })
})

describe('nextLessonSlug', () => {
  const slugs = ['reading-1', 'reading-2', 'reading-3']

  it('is the first lesson for a new child', () => {
    expect(nextLessonSlug(slugs, emptyProgress())).toBe('reading-1')
  })

  it('is the first unfinished one, even with a gap', () => {
    const done = withLessonDone(withLessonDone(emptyProgress(), 'reading-1'), 'reading-3')
    expect(nextLessonSlug(slugs, done)).toBe('reading-2')
  })

  it('is nothing when all are finished', () => {
    const all = slugs.reduce((p, slug) => withLessonDone(p, slug), emptyProgress())
    expect(nextLessonSlug(slugs, all)).toBeUndefined()
  })
})
