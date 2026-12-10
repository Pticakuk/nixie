/**
 * The order of the categories on the start page: reading first (the main skill), then building words from what
 * was read, then listening, then maths. Contentful has no order of its own; a category not listed here goes last.
 */
export const CATEGORY_ORDER = ['reading', 'spelling', 'listening', 'mathematics']

export function byCategoryOrder(a: { slug: string }, b: { slug: string }): number {
  const rank = (slug: string) => {
    const i = CATEGORY_ORDER.indexOf(slug)
    return i === -1 ? CATEGORY_ORDER.length : i
  }
  return rank(a.slug) - rank(b.slug)
}
