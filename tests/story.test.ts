import { describe, expect, it } from 'vitest'
import { SCENES } from '../app/utils/scenes'
import { STAGE, STORY_SECONDS, pieceX, poseAt, stageLift, tidy } from '../app/utils/stage'
import { episodeOf } from '../app/utils/story'

/** Maths lessons in the order the child plays them: 4 + 8 + 8 */
const BOOK = [...[1, 2, 3, 4].map(n => `count-${n}`), ...Array.from({ length: 16 }, (_, i) => `math-${i + 1}`)]

describe('the maths book', () => {
  const episodes = BOOK.map(episodeOf)

  it('never repeats a scene or a line', () => {
    expect(new Set(episodes.map(e => e.scene)).size).toBe(BOOK.length)
    const lines = episodes.flatMap(e => e.lines)
    expect(new Set(lines).size).toBe(lines.length)
  })

  it('a friend travels along only after they have met, and then stays', () => {
    const met = new Set<string>()
    for (const e of episodes) {
      expect(new Set(e.crew)).toEqual(met)
      if (e.guest) met.add(e.guest)
    }
    expect(met.size).toBe(3)
  })

  it('shows exactly the ant, the friends and the new guest', () => {
    for (const e of episodes) {
      const onStage = SCENES[e.scene]().cast.map(a => a.who).sort()
      expect(onStage, e.scene).toEqual(['ant', ...e.crew, ...(e.guest ? [e.guest] : [])].sort())
    }
  })
})

describe('lessons without a book', () => {
  it('get sixteen different episodes, always the same for a lesson', () => {
    const scenes = Array.from({ length: 16 }, (_, i) => episodeOf(`reading-${i + 1}`).scene)
    expect(new Set(scenes).size).toBe(16)
    expect(episodeOf('reading-3')).toEqual(episodeOf('reading-3'))
    expect(episodeOf('something-new').lines).toHaveLength(4)
  })
})

describe('scenes', () => {
  it('can be drawn at any moment with any number of pieces', () => {
    for (const [name, make] of Object.entries(SCENES)) {
      const scene = make()
      for (const n of [1, 4, 8]) {
        for (let t = 0; t <= STORY_SECONDS; t += 0.5) {
          const moment = { n, built: n, live: true }
          const drawn = [
            scene.back?.(t, moment), scene.mid?.(t, moment), scene.front?.(t, moment),
            Array.from({ length: n }, (_, i) => ({ ...scene.piece(i, n), ...scene.move?.(i, n, t) })),
            scene.cast.map(actor => poseAt(actor.track, t)),
          ]
          // a broken number would show up as null in JSON or as NaN in a path
          const text = JSON.stringify(drawn.map(layer => layer ?? []))
          expect(text, `${name}, ${n} pieces, ${t} s`).not.toMatch(/NaN|null|Infinity/)
        }
      }
    }
  })
})

describe('the stage', () => {
  it('walks between two places and looks where it goes', () => {
    const track = [[0, 10], [2, 110], [4, 10]] as [number, number][]
    expect(poseAt(track, 1)).toMatchObject({ x: 60, face: 1, moving: true })
    expect(poseAt(track, 3)).toMatchObject({ x: 60, face: -1, moving: true })
    expect(poseAt(track, 9)).toMatchObject({ x: 10, moving: false })
  })

  it('steps lead up to the top, stones bring back to the ground', () => {
    expect(stageLift('steps', 8, 110)).toBe(0)
    expect(stageLift('steps', 8, 400)).toBe(-STAGE.top)
    expect(stageLift('steps', 8, pieceX(3, 8))).toBeCloseTo(-STAGE.top / 2)
    expect(stageLift('stones', 8, 400)).toBe(0)
  })

  it('rounds long numbers in svg and leaves the rest alone', () => {
    expect(tidy('M-9.854101966249685 2.5L1e 3')).toBe('M-9.85 2.5L1e 3')
    expect(tidy('translate(0.0000001 4)')).not.toContain('e-')
  })
})
