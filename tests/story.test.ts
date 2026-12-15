import { describe, expect, it } from 'vitest'
import { STAGE, episodeOf, pieceX, stageLift } from '../app/utils/story'

/** Maths lessons in the order the child plays them */
const BOOK = [...[1, 2, 3, 4].map(n => `count-${n}`), ...Array.from({ length: 12 }, (_, i) => `math-${i + 1}`)]

describe('the maths book', () => {
  const episodes = BOOK.map(episodeOf)

  it('has its own page for every lesson', () => {
    expect(new Set(episodes.map(e => e.before)).size).toBe(BOOK.length)
    expect(new Set(episodes.map(e => e.after)).size).toBe(BOOK.length)
  })

  it('a friend travels along only after they have met, and then stays', () => {
    const met = new Set<string>()
    for (const e of episodes) {
      expect(new Set(e.crew)).toEqual(met)
      if (e.guest) met.add(e.guest)
    }
    expect(met.size).toBe(3)
  })

  it('gives every friend one house, after the meeting', () => {
    const owners = episodes.filter(e => e.kind === 'house').map(e => e.owner)
    expect(owners).toEqual(['snail', 'ladybug', 'frog'])
    for (const e of episodes) if (e.owner) expect(e.crew).toContain(e.owner)
  })
})

describe('lessons without a book', () => {
  it('always get the same episode, different from the neighbour', () => {
    expect(episodeOf('reading-3')).toBe(episodeOf('reading-3'))
    expect(episodeOf('reading-3').kind).not.toBe(episodeOf('reading-4').kind)
    expect(episodeOf('something-new').before).toBeTruthy()
  })
})

describe('the stage', () => {
  it('spreads the pieces evenly between the two sides', () => {
    expect(pieceX(0, 1)).toBe((STAGE.from + STAGE.to) / 2)
    expect(pieceX(0, 8) - STAGE.from).toBeCloseTo(STAGE.to - pieceX(7, 8))
  })

  it('steps lead up to the top, stones bring back to the ground', () => {
    expect(stageLift('steps', 8, STAGE.start)).toBe(0)
    expect(stageLift('steps', 8, 400)).toBe(-STAGE.top)
    expect(stageLift('steps', 8, pieceX(3, 8))).toBeCloseTo(-STAGE.top / 2)
    expect(stageLift('stones', 8, 400)).toBe(0)
    expect(stageLift('bridge', 8, 240)).toBe(0)
  })
})
