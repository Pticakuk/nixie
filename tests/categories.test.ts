import { describe, expect, it } from 'vitest'
import { byCategoryOrder } from '../shared/utils/categories'

describe('byCategoryOrder', () => {
  it('puts reading, spelling, listening, maths in that order and unknown ones last', () => {
    const slugs = ['mathematics', 'new-thing', 'listening', 'spelling', 'reading']
    expect(slugs.map(slug => ({ slug })).sort(byCategoryOrder).map(c => c.slug))
      .toEqual(['reading', 'spelling', 'listening', 'mathematics', 'new-thing'])
  })
})
