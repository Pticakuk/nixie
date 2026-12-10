/**
 * Lesson progress kept on this device until there are accounts.
 * The shape is what the server will store per child later, so moving it there is a plain upload + merge.
 */

/** Bump the version when the shape changes; an old shape is then read as «nothing done yet» */
export const PROGRESS_KEY = 'nixie-progress-v1'

export interface LessonProgress {
  /** When the lesson was first finished (ISO date) */
  firstDone: string
  /** When it was last finished (ISO date) */
  lastDone: string
  /** How many times it has been finished */
  times: number
}

export interface Progress {
  /** By lesson slug: slugs stay the same when lessons are renamed or reordered */
  lessons: Record<string, LessonProgress>
}

export const emptyProgress = (): Progress => ({ lessons: {} })

/** Whatever is stored (or nothing, or something broken) → a valid progress; never throws */
export function parseProgress(raw: string | null): Progress {
  if (!raw) return emptyProgress()
  try {
    const data = JSON.parse(raw) as { lessons?: unknown }
    if (!data || typeof data.lessons !== 'object' || data.lessons === null) return emptyProgress()
    const lessons: Record<string, LessonProgress> = {}
    for (const [slug, value] of Object.entries(data.lessons as Record<string, Partial<LessonProgress>>)) {
      if (!value || typeof value.firstDone !== 'string') continue
      lessons[slug] = {
        firstDone: value.firstDone,
        lastDone: typeof value.lastDone === 'string' ? value.lastDone : value.firstDone,
        times: typeof value.times === 'number' && value.times > 0 ? value.times : 1,
      }
    }
    return { lessons }
  }
  catch {
    return emptyProgress()
  }
}

/** The progress after finishing a lesson once more */
export function withLessonDone(progress: Progress, slug: string, now = new Date()): Progress {
  const at = now.toISOString()
  const before = progress.lessons[slug]
  return {
    lessons: {
      ...progress.lessons,
      [slug]: before
        ? { ...before, lastDone: at, times: before.times + 1 }
        : { firstDone: at, lastDone: at, times: 1 },
    },
  }
}

/**
 * Where to go on in a lesson list (already in order, easiest first): the first lesson not finished yet.
 * Undefined when all are finished.
 */
export function nextLessonSlug(slugs: string[], progress: Progress): string | undefined {
  return slugs.find(slug => !progress.lessons[slug])
}
