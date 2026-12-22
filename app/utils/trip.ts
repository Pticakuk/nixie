/**
 * The map of the ant's journey on a category's page: lessons are places on a road,
 * every finished level brings a friend who moves into a house at its end. The story itself is in story.ts.
 */
import type { TaskSummary } from '~~/shared/types/content'
import type { Progress } from '~/utils/progress'

export type TripFriend = 'snail' | 'ladybug' | 'frog'

/** Maths only for now: the first category to try the trip in */
const TRIP_FRIENDS: Record<string, TripFriend[]> = {
  mathematics: ['snail', 'ladybug', 'frog'],
}

export const FRIEND_NAMES: Record<TripFriend, string> = {
  snail: 'Равлик Тихон',
  ladybug: 'Сонечко Крапка',
  frog: 'Жабка Кумка',
}

export const hasTrip = (category: string) => category in TRIP_FRIENDS

/** The friend who comes when this level is finished */
export function friendOfLevel(category: string, level: number): TripFriend | undefined {
  return TRIP_FRIENDS[category]?.[level - 1]
}

export function isLevelDone(tasks: readonly TaskSummary[], level: number, progress: Progress): boolean {
  const lessons = tasks.filter(t => t.level === level)
  return lessons.length > 0 && lessons.every(t => !!progress.lessons[t.slug])
}

/** Map of one level: lessons go in rows of three, snake-like, and the friend's house takes the next place */
export const MAP_WIDTH = 340
const MAP_COLUMNS = [60, 170, 280] as const
const MAP_TOP = 100
const MAP_ROW = 134

export function mapSpot(index: number): { x: number, y: number } {
  const row = Math.floor(index / 3)
  const column = row % 2 ? 2 - (index % 3) : index % 3
  return { x: MAP_COLUMNS[column]!, y: MAP_TOP + row * MAP_ROW }
}

export function mapHeight(lessons: number): number {
  return mapSpot(lessons).y + 62
}

/** Where the tale of a world begins: a small stop at the edge of the wood, above the first lesson */
export const MAP_START = { x: 24, y: 34 }

/** The road through `lessons` places and on to the house; with a `tale` it comes from where the tale begins */
export function mapRoad(lessons: number, tale = false): string {
  let d = ''
  for (let i = 0; i <= lessons; i++) {
    const { x, y } = mapSpot(i)
    if (!i) d = tale ? `M${MAP_START.x} ${MAP_START.y}Q${MAP_START.x} ${y - 12} ${x} ${y}` : `M${x} ${y}`
    else if (i % 3) d += `L${x} ${y}`
    else {
      // turn at the edge of the panel down to the next row
      const out = x > MAP_WIDTH / 2 ? x + 52 : x - 52
      d += `C${out} ${y - MAP_ROW} ${out} ${y} ${x} ${y}`
    }
  }
  return d
}
