/** What Знайка says during a lesson; one line is picked at random for every reaction */
export const GUIDE_LINES = {
  hello: ['Привіт! Я Знайка 🦉'],
  readingHint: ['Прочитай слово і знайди картинку!', 'Читай по складах — у тебе вийде!'],
  riddleHint: ['Прочитай загадку і знайди відгадку!'],
  mathsHint: ['Порахуй і обери відповідь!'],
  correct: ['Молодець!', 'Так тримати!', 'Чудово!', 'Ура, правильно!', 'Ти справжній знайко!'],
  wrong: ['Ой! Спробуй ще раз', 'Майже! Подумай ще', 'Не біда, далі вийде!'],
  won: ['Ура! Мультик твій! 🎉'],
  lost: ['Нічого, спробуємо ще раз!'],
} as const

export type GuideLine = keyof typeof GUIDE_LINES

export function guideLine(kind: GuideLine, rng = Math.random): string {
  const lines = GUIDE_LINES[kind]
  return lines[Math.floor(rng() * lines.length)]!
}
