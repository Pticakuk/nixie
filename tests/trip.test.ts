import { describe, expect, it } from 'vitest'
import { emptyProgress, withLessonDone } from '../app/utils/progress'
import { friendOfLevel, hasTrip, isLevelDone, mapHeight, mapRoad, mapSpot } from '../app/utils/trip'
import { worldOf } from '../app/utils/worlds'

const lessons = [['a', 1], ['b', 1], ['c', 2], ['d', 3]].map(([slug, level]) => ({
  id: `${slug}`, name: `${slug}`, slug: `${slug}`, level: Number(level),
}))
const done = (...slugs: string[]) => slugs.reduce((p, s) => withLessonDone(p, s), emptyProgress())

describe('trip friends', () => {
  it('a level is finished when all its lessons are', () => {
    expect(isLevelDone(lessons, 1, done('a'))).toBe(false)
    expect(isLevelDone(lessons, 1, done('a', 'b'))).toBe(true)
    expect(isLevelDone([], 1, done('a'))).toBe(false)
  })

  it('only maths has a map for now', () => {
    expect(hasTrip('mathematics')).toBe(true)
    expect(hasTrip('reading')).toBe(false)
    expect(friendOfLevel('mathematics', 1)).toBe('snail')
    expect(friendOfLevel('mathematics', 9)).toBeUndefined()
  })
})

describe('level map', () => {
  it('goes like a snake and has a place for the house', () => {
    expect([0, 1, 2, 3, 4].map(i => mapSpot(i).x)).toEqual([60, 170, 280, 280, 170])
    expect(mapHeight(4)).toBeGreaterThan(mapSpot(4).y)
    expect(mapRoad(4).startsWith('M60 ')).toBe(true)
  })
})

describe('worlds of the levels', () => {
  it.each([[1, 'Ліс'], [2, 'Пустеля'], [3, 'Хмарне місто']])('maths level %i is a world, with a colour and a hero for each of its eight lessons', (level, name) => {
    const world = worldOf('mathematics', level)!
    expect(world.name).toBe(name)
    expect(world.lessons).toHaveLength(8)
    expect(world.finales).toHaveLength(8)
    // both ends of the road are drawn, before and after the last lesson
    expect(JSON.stringify([world.tale!.start, world.tale!.end(false), world.tale!.end(true)])).not.toMatch(/NaN|null|undefined/)
    expect(JSON.stringify(world)).not.toMatch(/NaN|null|undefined/)
  })

  it('other categories have no worlds yet', () => {
    expect(worldOf('reading', 1)).toBeUndefined()
  })
})
