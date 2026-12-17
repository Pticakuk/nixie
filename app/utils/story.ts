import type { RunName } from './runs'
import type { SceneName } from './scenes'
import type { TripFriend } from './trip'

/**
 * The story a child helps along: every lesson is one episode about the ant Мандрик and his friends.
 * Nothing to read before the lesson. While it goes on, the stage is a pencil sketch with something missing; every
 * right answer adds one real piece of it. When all is there, the sketch comes alive as a cartoon with four lines of text.
 *
 * Maths tells a whole book, «Мандрик і Свято ліхтариків», in lesson order. Each friend has a worry small
 * children know (I am too slow / I am afraid / I am shy), and friends help without making it go away by magic.
 * Own characters and plot on purpose: nobody is lost, nobody rides other insects home, nobody fights.
 * In the other categories Мандрик travels alone: the same scenes without the friends, with their own words.
 */
interface EpisodeBase {
  /** Friends who travel with the ant in this episode (also on the map) */
  crew: TripFriend[]
  /** Friends met for the first time here */
  guest?: TripFriend
}
/** A sketch that gets its pieces and comes alive (utils/scenes.ts) */
export interface SceneEpisode extends EpisodeBase {
  scene: SceneName
  /** Shown one after another while the cartoon plays */
  lines: [string, string, string, string]
  /** Without friends on the stage */
  solo?: boolean
}
/** A level to run through, one obstacle for every right answer (utils/run.ts); one short line for the finale */
export interface RunEpisode extends EpisodeBase {
  run: RunName
  lines: [string]
}
export type Episode = SceneEpisode | RunEpisode

const MATHS_BOOK: Record<string, Episode> = {
  // 1. The snail: «I am too slow»
  'count-1': {
    scene: 'sun', crew: [],
    lines: [
      'Зійшло сонце й полоскотало променями мурашник.',
      'Мураха Мандрик прокинувся й пригадав: скоро ж Свято ліхтариків!',
      'Торік він святкував сам, і було сумно. Цього разу він покличе всіх, кому самотньо.',
      'Рюкзак на спину — і в дорогу!',
    ],
  },
  'count-2': {
    scene: 'stones', crew: [],
    lines: [
      'Після дощу розлилася калюжа. Для мурахи це ціле море!',
      'Стриб, стриб… І раптом камінець захитався. Ой-ой-ой!',
      'З води вистрибнула рибка: «Дивися не вниз, а на наступний камінець!»',
      'Мандрик послухався і перейшов. Аж тут хтось тихенько зітхнув…',
    ],
  },
  'count-3': {
    scene: 'leaves', crew: [], guest: 'snail',
    lines: [
      'Під листям сидів равлик Тихон. Листочок залоскотав йому носа: а-а-апчхи!',
      '«Ми грали в хованки, — сказав він. — Поки я ховався, усі пішли додому».',
      '«А я тебе знайшов! — зрадів Мандрик. — Отже, гра ще триває».',
      'І Тихон усміхнувся. Уперше за цілий день.',
    ],
  },
  'count-4': {
    scene: 'house', crew: ['snail'],
    lines: [
      'Ось і дах! Тихон обійшов свій новий дім. Це зайняло пів дня.',
      '«Я такий повільний, — зітхнув він. — Ти, мабуть, теж не дочекаєшся».',
      'А Мандрик саме майстрував сюрприз: дощечка, коліщатка… Скейт!',
      'Юху-у! А коли Тихон втомиться, друг просто почекає.',
    ],
  },

  // 2. The ladybug: «I am afraid to fly»
  // The forest (a run): here they meet
  'math-1': { run: 'grove', crew: ['snail'], lines: ['Ведмедик не міг заснути без зайчика!'] },
  'math-2': { run: 'autumn', crew: ['snail'], lines: ['Їжачок став ялинкою!'] },
  'math-3': { run: 'deep', crew: ['snail'], guest: 'ladybug', lines: ['Крапка боялася злізти з пенька!'] },
  'math-4': { run: 'wood', crew: ['snail', 'ladybug'], lines: ['Світлячки намалювали в небі дракона!'] },
  // The desert, made as a run; at its end the ladybug flies for the first time
  'math-5': { run: 'dunes', crew: ['snail', 'ladybug'], lines: ['Кактус просто хотів обійматися!'] },
  'math-6': { run: 'canyon', crew: ['snail', 'ladybug'], lines: ['Під піском спав кит!'] },
  'math-7': { run: 'pyramid', crew: ['snail', 'ladybug'], lines: ['У мумії сховалося кошеня!'] },
  'math-8': { run: 'night', crew: ['snail', 'ladybug'], lines: ['Крапка злетіла вище за бурю!'] },

  // 3. The old house with ghosts (also a run), and the frog: «I only sing when nobody hears»
  'math-9': { run: 'hall', crew: ['snail', 'ladybug'], lines: ['Привид боявся темряви!'] },
  'math-10': { run: 'library', crew: ['snail', 'ladybug'], lines: ['Привид загубив свою ковдру!'] },
  'math-11': { run: 'kitchen', crew: ['snail', 'ladybug'], lines: ['Рятуйся, каша тікає!'] },
  'math-12': { run: 'attic', crew: ['snail', 'ladybug'], guest: 'frog', lines: ['Страшний голос — це жабка Рося!'] },
  'math-13': {
    scene: 'berries', crew: ['snail', 'ladybug', 'frog'],
    lines: [
      'Для святкового варення потрібні ягоди. Крапка струснула кущ: тук-тук-тук!',
      'Стриб, стриб — просто в кошик. Тихон рахував кожну.',
      '«Гм, однієї бракує, — сказав Мандрик. — У кого це фіолетові щічки?»',
      '«Ква… Вона була така гарна», — зізналася Рося. І всі засміялися.',
    ],
  },
  'math-14': {
    scene: 'planes', crew: ['snail', 'ladybug', 'frog'],
    lines: [
      'Запрошення на свято склали літачками. Раз, два — полетіли!',
      'Цей — до рибки. Цей — до качки з каченятами. А цей — до світлячків.',
      'Друзі дивилися в небо й чекали. А раптом ніхто не прийде?',
      'Аж ось один літачок повернувся. На крилі було написано: «Будемо всі!»',
    ],
  },
  'math-15': {
    scene: 'flags', crew: ['snail', 'ladybug', 'frog'],
    lines: [
      'Сцена готова, прапорці майорять. Лишилося тільки заспівати.',
      'Рося вийшла — і забула всі слова. А серце: гуп, гуп, гуп!',
      '«Я теж боялася, — сказала Крапка. — Страх можна взяти із собою. Хай сидить поруч».',
      'Рося вдихнула і заспівала. Спершу тихо, а потім на весь луг!',
    ],
  },
  'math-16': {
    scene: 'lanterns', crew: ['snail', 'ladybug', 'frog'],
    lines: [
      'Засвітився останній ліхтарик — і Свято почалося!',
      'Прийшла качка з каченятами, прилетіли світлячки.',
      'Рося співала, Крапка кружляла, Тихон катався на скейті.',
      'Торік Мандрик святкував сам. А тепер у нього повен луг друзів.',
    ],
  },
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
  ['lanterns', ['Засвітився останній ліхтарик — і луг засяяв!', 'Прийшла качка з каченятами, прилетіли світлячки.', 'Бах! У небі розквітли вогняні квіти.', 'Який гарний вечір! Мандрик нікуди не поспішав.']],
]

/** Same lesson — same episode, always; lessons without a book go by the number at the end of the slug */
export function episodeOf(slug: string): Episode {
  const own = MATHS_BOOK[slug]
  if (own) return own
  const number = Math.max(1, Number(slug.match(/(\d+)$/)?.[1] ?? 1))
  const [scene, lines] = ALONE[(number - 1) % ALONE.length]!
  return { scene, lines, crew: [], solo: true }
}
