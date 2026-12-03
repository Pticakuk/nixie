/** Visual identity of categories and lessons (UI only, not stored in Contentful). */

const CANDY = [
  'var(--color-candy-pink)',
  'var(--color-candy-blue)',
  'var(--color-candy-yellow)',
  'var(--color-candy-green)',
  'var(--color-candy-purple)',
  'var(--color-candy-orange)',
] as const

const CATEGORY_LOOK: Record<string, { emoji: string, color: string }> = {
  reading: { emoji: '📖', color: 'var(--color-candy-pink)' },
  mathematics: { emoji: '🔢', color: 'var(--color-candy-blue)' },
  spelling: { emoji: '✏️', color: 'var(--color-candy-yellow)' },
  listening: { emoji: '🎧', color: 'var(--color-candy-green)' },
}

export function categoryLook(slug: string): { emoji: string, color: string } {
  return CATEGORY_LOOK[slug] ?? { emoji: '⭐', color: 'var(--color-candy-purple)' }
}

export function candyColor(index: number): string {
  return CANDY[index % CANDY.length]!
}

/** "Читання 3" → "3"; falls back to the position in the list. */
export function lessonNumber(name: string, index: number): string {
  return name.match(/(\d+)\s*$/)?.[1] ?? String(index + 1)
}
