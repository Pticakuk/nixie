import type { RunName } from './runs'
import type { SceneName } from './scenes'
import type { TripFriend } from './trip'

/**
 * The story a child helps along: every lesson is one episode about the ant Мандрик and his friends.
 * Nothing to read before the lesson. While it goes on, the stage is a pencil sketch with something missing; every
 * right answer adds one real piece of it. When all is there, the sketch comes alive as a cartoon with four lines of text.
 *
 * Maths is told in lesson order, a tale for every level (docs/game/rules.md, «Казка рівня»): the forest has «Мисочка для кожного»,
 * the desert «Хмаринка з клаптиків», the clouds still have the old story about lanterns. Each friend has a worry small children know
 * (I am too slow / I am afraid / I am shy), and friends help without making it go away by magic.
 * Own characters and plot on purpose: nobody is lost, nobody rides other insects home, nobody fights.
 * In the other categories Мандрик travels alone: the same scenes without the friends, with their own words.
 */
interface EpisodeBase {
  /** Friends who travel with the ant in this episode (also on the map) */
  crew: TripFriend[]
  /** Friends met for the first time here */
  guest?: TripFriend
  /** The lesson's short name on the screen instead of «Математика 19» (the «Назва на екрані» of docs/worlds/*.md) */
  title?: string
}
/** A sketch that gets its pieces and comes alive (utils/scenes.ts) */
export interface SceneEpisode extends EpisodeBase {
  scene: SceneName
  /** Shown one after another while the cartoon plays */
  lines: [string, string, string, string]
  /** Without friends on the stage */
  solo?: boolean
}
/**
 * A level to run through, one obstacle for every right answer (utils/run.ts).
 * One short line for the finale, or two: first what was done together, then the hook (docs/game/rules.md, «Тон»);
 * the second comes at second `next` of the finale.
 */
export interface RunEpisode extends EpisodeBase {
  run: RunName
  lines: [string] | [string, string]
  next?: number
  /** The world's tale begins before this lesson or ends after it: the run has it, this is its name on the screen; the map plays it again */
  opening?: string
  ending?: string
}
export type Episode = SceneEpisode | RunEpisode

/** «Плюс-мінус один»: the first desert lessons show dates under the example; from lesson 5 on the child does without (docs/worlds/desert-tale.md) */
export const OBJECT_HINT = new Set(['math-1', 'math-2', 'math-3', 'math-4'])

const MATHS_BOOK: Record<string, Episode> = {
  // 1. The forest, one long day (docs/worlds/forest.md); from 7 on Тихон travels along
  'count-1': { title: 'Узлісся', run: 'dawn', opening: 'Мисочка для кожного', crew: [], lines: ['Ура! Разом ми пройшли все узлісся!', 'Дивись, сонечко встає! Доброго ранку!'], next: 4.4 },
  'count-2': { title: 'Галявина з нірками', run: 'burrows', crew: [], lines: ['Дякую! Разом ми пройшли галявину з нірками!', 'Мисочка — Зайчикові! Лишилося 5.'], next: 8.5 },
  'count-3': { title: 'Старі дуби', run: 'oaks', crew: [], lines: ['Ура! Ми пройшли під старими дубами!', 'Мисочка — Білочці! Лишилося 4.'], next: 8.5 },
  'count-4': { title: 'Лісова річка', run: 'river', crew: [], lines: ['Дякую! Разом ми перебралися через річку!', 'Мисочка — Боброві! Лишилося 3.'], next: 8.5 },
  'count-5': { title: 'Листяний яр', run: 'gully', crew: [], lines: ['Ура! Ми пройшли весь листяний яр!', 'Мисочка — Їжачкові! Лишилося 2.'], next: 8.5 },
  'count-6': { title: 'Галявина пеньків', run: 'stumps', crew: [], guest: 'snail', lines: ['Дякую! Разом ми обійшли всі пеньки!', 'Мисочка — Тихонові! Далі йдемо вдвох.'], next: 8.5 },
  'count-7': { title: 'Хаща', run: 'thicket', crew: ['snail'], lines: ['Ура! Удвох ми пройшли темну хащу!', 'Остання мисочка — Ведмедикові! Лишилося 0.'], next: 8.5 },
  'count-8': { title: 'Озеро й найвища сосна', run: 'lake', ending: 'Каша для всіх', crew: ['snail'], lines: ['Дякую! Разом ми дійшли до найвищої сосни!', 'Ой! А кого ми не порахували?'], next: 8.2 },

  // 2. The desert (docs/worlds/desert-tale.md): a cloud blown to pieces, one piece with a new friend in every lesson
  'math-1': { title: 'Край пустелі', run: 'edge', opening: 'Хмаринка з клаптиків', crew: ['snail'], lines: ['Ура! Ми пройшли край пустелі!', 'Перший клаптик! А далі?'], next: 8.2 },
  'math-2': { title: 'Поле кактусів', run: 'cactuses', crew: ['snail'], lines: ['Дякую! Разом ми пройшли поле кактусів!', 'Затінок кращий за капці! Уже 2.'], next: 8.5 },
  'math-3': { title: 'Солоне дзеркало', run: 'salt', crew: ['snail'], lines: ['Ура! Ми перейшли солоне дзеркало!', 'То був не сніданок, а хмаринка!'], next: 8 },
  'math-4': { title: 'Баштан', run: 'melons', crew: ['snail'], lines: ['Дякую! Разом ми пройшли весь баштан!', 'Колючого теж можна обійняти! Уже 4.'], next: 9 },
  'math-5': { title: 'Каньйон', run: 'gorge', crew: ['snail'], lines: ['Ура! Ми пройшли весь каньйон!', 'Половинка до половинки — цілий!'], next: 8.8 },
  'math-6': { title: 'Базар', run: 'bazaar', crew: ['snail'], lines: ['Дякую! Разом ми пройшли весь базар!', 'Вата виявилась хмаринкою! Уже 6.'], next: 8.2 },
  'math-7': { title: 'Печера скарбів', run: 'cave', crew: ['snail'], lines: ['Ура! Ми пройшли всю печеру!', 'Темрява була повна світлячків!'], next: 8.8 },
  'math-8': { title: 'Зоряні дюни', run: 'dunesky', ending: 'Дощ', crew: ['snail'], lines: ['Дякую! Разом ми перейшли зоряні дюни!', 'Вісім клаптиків! А вона спить…'], next: 8.6 },

  // 3. The cloud city (docs/worlds/clouds-tale.md): a striped thread is wound up, and in every lesson somebody is untangled
  'math-9': { title: 'Хмарна пристань', run: 'pier', opening: 'Бабусин клубочок', crew: ['snail'], lines: ['Ура! Ми пройшли хмарну пристань!', 'Лелеченя розмоталося й приземлилося!'], next: 8 },
  'math-10': { title: 'Пухнасте пасовисько', run: 'pasture', crew: ['snail'], lines: ['Дякую! Разом ми пройшли пухнасте пасовисько!', 'У клубку сидів баранчик!'], next: 7.6 },
  'math-11': { title: 'Небесна кухня', run: 'cookery', crew: ['snail'], lines: ['Ура! Ми пройшли небесну кухню!', 'Вона не сердилася, вона була голодна!'], next: 8.2 },
  'math-12': { title: 'Майстерня веселки', run: 'paints', crew: ['snail'], guest: 'frog', lines: ['Дякую! Разом ми пройшли майстерню веселки!', 'Кумка допомогла, і веселка розкрилася!'], next: 8 },
  'math-13': { title: 'Вулиці міста', run: 'streets', crew: ['snail'], lines: ['Ура! Ми пройшли вулиці міста!', 'Нитка зв\'язала двері, а сусіди подружилися!'], next: 7.2 },
  'math-14': { title: 'Пагорб зміїв', run: 'kites', crew: ['snail'], lines: ['Дякую! Разом ми піднялися на пагорб зміїв!', 'П\'ять зміїв… А хто ж був шостий?'], next: 7.4 },
  'math-15': { title: 'Зоряна вулиця', run: 'starway', crew: ['snail'], guest: 'ladybug', lines: ['Ура! Ми пройшли зоряну вулицю!', 'Місяць розмотався, і стало світло!'], next: 7.4 },
  'math-16': { title: 'Дім із флюгерами', run: 'windhome', ending: 'Теплі шкарпетки', crew: ['snail'], lines: ['Дякую! Разом ми знайшли дім із флюгерами!', 'Він хотів щось сплести, та не вмів!'], next: 6.2 },
}

/** Мандрик alone: one scene for every lesson of a category without a book (they have up to 16) */
const ALONE: [SceneName, SceneEpisode['lines']][] = [
  ['bridge', ['Місток готовий! Мандрик побіг на той бік.', 'Аж раптом унизу щось хлюпнуло. Він вернувся подивитися.', 'Під містком пливла качка, а за нею — троє каченят.', 'Добре, що не поспішав!']],
  ['sun', ['Зійшло сонце й полоскотало променями мурашник.', 'Мандрик прокинувся і стрибнув просто в новий день.', 'Що сьогодні робити? Він мав аж сто ідей!', 'Почати він вирішив з першої. Рюкзак на спину — і в дорогу!']],
  ['kite', ['Без хвостика змій падав у траву. А з хвостиком — полетів!', 'Вище за кущі! Вище за дерева!', 'Змій смикав мотузку: «Ходи зі мною!»', '«Лети, — сміявся Мандрик. — А я тебе потримаю».']],
  ['stones', ['Після дощу розлилася калюжа. Для мурахи це ціле море!', 'Стриб, стриб… І раптом камінець захитався. Ой-ой-ой!', 'З води вистрибнула рибка: «Дивися не вниз, а вперед!»', 'І Мандрик перейшов. Дякую, рибко!']],
  ['xylophone', ['Мандрик стрибнув на дощечку, а вона — дзень! І друга — дзень!', 'Вийшла справжня пісенька.', 'Мандрик послухав, як вона стихає над водою.', 'І сам собі поплескав. А чом би й ні?']],
  ['fireflies', ['У лісі стемніло. Де ж стежка?', 'Аж раптом прокинулися світлячки: блим! блим! блим!', 'Вони стали рядочком, наче ліхтарики.', '«Дякую!» — сказав Мандрик і пішов за вогниками.']],
  ['planes', ['Мандрик склав із паперу літачки. Раз, два — полетіли!', 'Один — за хмару. Другий — за пагорб. Третій — хтозна-куди!', 'Мандрик довго дивився в небо.', 'Аж ось один повернувся. На крилі було написано: «Привіт!»']],
  ['umbrella', ['Кап, кап… ШУРХ! Злива! Добре, що парасолька вже готова.', 'Під нею сухо, а навколо все шумить і блищить.', 'Дощ ущух, і хмари попливли далі.', 'А скільки тепер калюж! Стриб! Стриб!']],
  ['train', ['Потяг готовий! Мандрик стрибнув у перший вагончик.', 'Тух-тух, тух-тух! Повз дерева, повз хмари.', '«Наступна зупинка… — він подумав. — Яка захочу!»', 'Ту-ту-у-у! Аж листя полетіло.']],
  ['leaves', ['Вітер засипав стежку листям, та тепер вона чиста.', 'Останній листочок закрутився й полетів геть.', 'Мандрик вибіг на стежку й озирнувся.', 'Як гарно восени в лісі!']],
  ['balloons', ['Кошик піднявся в небо, і живопліт лишився внизу.', 'Ой! Одна кулька відв\'язалася й полетіла геть!', 'Та вітер був добрий і приніс її назад.', 'Кошик м\'яко сів у траву. Ще раз?']],
  ['berries', ['Мандрик приніс кошик під ягідний кущ. Вітер хить-хить!', 'Стриб, стриб — ягоди самі застрибали в кошик.', 'Одна покотилася в траву. Це комусь гостинець.', 'А з решти вийде смачне варення!']],
  ['boat', ['Вітрило готове! Мандрик поплив через озеро.', 'А посеред озера вітер ліг спати. Кораблик зупинився…', 'Мандрик тихенько почекав. І вітер прокинувся!', 'Вперед, до того берега!']],
  ['steps', ['Ого, який високий пеньок! Що ж видно згори?', 'Сходинка, ще сходинка… Мандрик виліз на самий верх.', 'Увесь ліс як на долоні!', 'А тепер додому: розказати, що він бачив.']],
  ['rainbow', ['Просто посеред лугу виросла веселка.', 'Мандрик порахував усі кольори. А тоді ще раз.', '«А що там, з іншого боку?»', 'І він пішов під веселкою, як під великою брамою.']],
  ['lanterns', ['Засвітився останній ліхтарик — і луг засяяв!', 'Прийшла качка з каченятами, прилетіли світлячки.', 'А над лугом висипали зірки.', 'Який гарний вечір! Мандрик нікуди не поспішав.']],
]

/** Same lesson — same episode, always; lessons without a book go by the number at the end of the slug */
export function episodeOf(slug: string): Episode {
  const own = MATHS_BOOK[slug]
  if (own) return own
  const number = Math.max(1, Number(slug.match(/(\d+)$/)?.[1] ?? 1))
  const [scene, lines] = ALONE[(number - 1) % ALONE.length]!
  return { scene, lines, crew: [], solo: true }
}
