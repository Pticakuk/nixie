/**
 * How lesson levels look in the UI. The level itself is the `level` field of a Contentful `task`
 * (1 = easiest); levels grow in order, so lists show the easy ones first.
 *  - reading: 1 — words by syllables ("со-ба-ка"), 8 puzzle pieces; 2 — rhyme riddles, 4 pieces;
 *  - maths:   1 — count pictures (1–10), 2 — plus / minus one, 3 — adding and subtracting other numbers; 8 pieces each;
 *  - listening (English): 1 — words, 2 — a word with a quality («big dog», «green flower»); 8 pieces each;
 *  - spelling («Збери слово»): 1 — build the word from syllables, 2 — add the missing letter; 8 pieces each.
 */
export interface Level {
  level: number
  title: string
  hint: string
  emoji: string
  /** Puzzle pieces over the cartoon = correct answers needed to open it */
  pieces: number
}

const LEVELS: Record<string, Level[]> = {
  reading: [
    { level: 1, title: 'Склади', hint: 'Читаємо слова по складах', emoji: '🔤', pieces: 8 },
    { level: 2, title: 'Фрази', hint: 'Відгадуємо загадки', emoji: '📜', pieces: 4 },
  ],
  listening: [
    { level: 1, title: 'Слова', hint: 'Слухаємо англійські слова', emoji: '🎧', pieces: 8 },
    { level: 2, title: 'Слово й ознака', hint: 'Великий, маленький, кольоровий', emoji: '🎨', pieces: 8 },
  ],
  spelling: [
    { level: 1, title: 'Склади', hint: 'Складаємо слово зі складів', emoji: '🧩', pieces: 8 },
    { level: 2, title: 'Додай букву', hint: 'Вставляємо пропущену літеру', emoji: '✏️', pieces: 8 },
  ],
  mathematics: [
    { level: 1, title: 'Порахуй', hint: 'Скільки тут картинок?', emoji: '🍎', pieces: 8 },
    { level: 2, title: 'Плюс-мінус один', hint: 'Додаємо й віднімаємо одиничку', emoji: '☝️', pieces: 8 },
    { level: 3, title: 'Додаємо й віднімаємо', hint: 'Приклади з різними числами', emoji: '🧮', pieces: 8 },
  ],
}

const DEFAULT_LEVEL: Level = { level: 1, title: 'Завдання', hint: '', emoji: '⭐', pieces: 4 }

export function levelInfo(category: string, level: number): Level {
  return LEVELS[category]?.find(l => l.level === level) ?? { ...DEFAULT_LEVEL, level, title: `Рівень ${level}` }
}

/** How many levels a category has (for the staircase in LevelBadge) */
export function levelCount(category: string): number {
  return LEVELS[category]?.length ?? 1
}
