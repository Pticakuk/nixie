import { describe, expect, it } from 'vitest'
import { jigsawPieces } from '../app/utils/jigsaw'

describe('jigsawPieces', () => {
  const pieces = jigsawPieces(2, 2, 160, 90)

  it('one closed path per cell', () => {
    expect(pieces).toHaveLength(4)
    for (const piece of pieces) {
      expect(piece.d.startsWith('M')).toBe(true)
      expect(piece.d.endsWith('Z')).toBe(true)
    }
  })

  it('inner edges get knobs, a 2×2 piece has exactly 2 of them (3 curves each)', () => {
    for (const piece of pieces) {
      expect(piece.d.match(/C/g)).toHaveLength(6)
    }
  })

  it('neighbours share the exact same curve points (no gaps)', () => {
    const points = (d: string) => new Set(d.match(/-?\d+(\.\d+)?,-?\d+(\.\d+)?/g))
    const [topLeft, topRight] = pieces
    const shared = [...points(topLeft!.d)].filter(p => points(topRight!.d).has(p))
    // corners (80,0) and (80,45) + the knob points of the shared edge
    expect(shared.length).toBeGreaterThan(8)
  })
})
