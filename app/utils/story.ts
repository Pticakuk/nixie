/**
 * The story a child helps along: every lesson is one episode about the ant Мандрик and his friends.
 * While the lesson goes on, the stage is a pencil sketch with the way ahead missing; every right answer adds one real
 * piece of it (a plank, a stone, a lantern…). When all pieces are there the sketch comes alive and the ant goes on.
 *
 * Maths tells the first whole book, «Мандрик і Свято ліхтариків», in lesson order. Each friend has a worry small
 * children know (I am too slow / I am afraid / I am shy), and friends help without making it go away by magic.
 * Own characters and plot on purpose: nobody is lost, nobody rides other insects home, nobody fights.
 * The other categories have no book yet: their lessons are standalone episodes on the same stage.
 */
import type { TripFriend } from '~/utils/trip'

/** What is built on the stage; every kind works with any number of pieces */
export type StageKind = 'bridge' | 'stones' | 'steps' | 'leaves' | 'lanterns' | 'balloons' | 'house'
export type StagePlace = 'meadow' | 'forest' | 'swamp'

export interface Episode {
  kind: StageKind
  place: StagePlace
  /** Chapter title, only on the first episode of a chapter */
  chapter?: string
  /** Read before the lesson: what happened and how the child can help */
  before: string
  /** Read after the sketch came alive */
  after: string
  /** Friends who travel with the ant in this episode */
  crew: TripFriend[]
  /** Met on the other side in this episode */
  guest?: TripFriend
  /** Friends who go on their own feet: the ladybug before she dared to fly */
  onFoot?: TripFriend[]
  /** Whose house is built (kind `house`) */
  owner?: TripFriend
}

const MATHS_BOOK: Record<string, Episode> = {
  // 1. The snail: «I am too slow, everybody forgets me»
  'count-1': {
    kind: 'lanterns', place: 'meadow', crew: [],
    chapter: 'Розділ 1. Равлик, який завжди відстає',
    before: 'Мураха Мандрик живе на краю лугу. Він мріє про Свято ліхтариків і хоче запросити всіх, кому самотньо. Засвітимо перші ліхтарики?',
    after: 'Світять! Мандрик поклав один ліхтарик у рюкзак і вирушив шукати гостей.',
  },
  'count-2': {
    kind: 'stones', place: 'meadow', crew: [],
    before: 'Після дощу на стежці розлилася велика калюжа. Мандрик не вміє плавати. Покладемо йому камінці?',
    after: 'Стриб-стриб — і лапки сухі! Аж раптом попереду хтось тихенько зітхнув…',
  },
  'count-3': {
    kind: 'leaves', place: 'forest', crew: [], guest: 'snail',
    before: 'Вітер засипав стежку листям. А з-під листя чути: «Агов! Я тут!» Приберемо листя?',
    after: 'Під листям сидів равлик Тихон. «Усі побігли, а я повільний. От і відстав», — сказав він.',
  },
  'count-4': {
    kind: 'house', place: 'meadow', crew: ['snail'], owner: 'snail',
    before: '«З друзями не треба поспішати», — сказав Мандрик і змайстрував Тихонові скейт. Збудуємо равликові дім поруч із друзями?',
    after: 'Тепер у Тихона є дім і друг, який завжди почекає. А на святі буде перший гість!',
  },

  // 2. The ladybug: «I am afraid to fly»
  'math-1': {
    kind: 'bridge', place: 'meadow', crew: ['snail'],
    chapter: 'Розділ 2. Сонечко, яке боялося літати',
    before: 'Мандрик і Тихон шукають нових гостей. Та струмок розмив стежку. Збудуємо місток?',
    after: 'Місток міцний! Тихон їхав помалу, а Мандрик ішов поруч і нікуди не квапив.',
  },
  'math-2': {
    kind: 'lanterns', place: 'forest', crew: ['snail'],
    before: 'Стежка завела друзів у темний ліс. Тихонові трохи лячно. Засвітимо ліхтарики?',
    after: 'Зі світлом ліс зовсім не страшний. Але чуєте? Угорі хтось схлипує…',
  },
  'math-3': {
    kind: 'steps', place: 'forest', crew: ['snail'], guest: 'ladybug',
    before: 'На високому пеньку сидить сонечко Крапка. «Я не можу злетіти. Я боюся!» — каже вона. Складемо до неї сходинки?',
    after: 'Мандрик піднявся і сів поруч. «Боятися не соромно, — сказав він. — Ходімо з нами пішки».',
  },
  'math-4': {
    kind: 'leaves', place: 'forest', crew: ['snail', 'ladybug'], onFoot: ['ladybug'],
    before: 'Стежку знову засипало листям. «А якщо я просто помахаю крильцями?» — питає Крапка. Допоможемо їй здути листя?',
    after: 'Фух! Ні листочка! Крапка й сама не знала, що її крильця такі сильні.',
  },
  'math-5': {
    kind: 'stones', place: 'swamp', crew: ['snail', 'ladybug'], onFoot: ['ladybug'],
    before: 'Далі — широкий ставок. Крапка ще не літає, тож підемо камінцями. Покладемо їх разом?',
    after: 'Останній камінець був далеко, і Крапка підлетіла! Зовсім трішечки. Але ж підлетіла!',
  },
  'math-6': {
    kind: 'balloons', place: 'meadow', crew: ['snail', 'ladybug'],
    before: 'Дорогу перегородив високий живопліт. Надуємо кульки, і друзі перелетять його в кошику?',
    after: 'Мандрик і Тихон летіли в кошику, а Крапка — поруч, на своїх крильцях. Їй уже майже не страшно.',
  },
  'math-7': {
    kind: 'bridge', place: 'forest', crew: ['snail', 'ladybug'],
    before: 'Попереду глибокий яр. Крапка може перелетіти, а от друзі — ні. Складемо для них місток?',
    after: 'Крапка полетіла першою і показала дорогу. «Я боялась — і все одно змогла!» — сміялась вона.',
  },
  'math-8': {
    kind: 'house', place: 'meadow', crew: ['snail', 'ladybug'], owner: 'ladybug',
    before: 'Крапка теж хоче жити поруч із друзями. Збудуємо їй дім із червоним дахом?',
    after: 'Ось і дім! Тепер друзів троє, і до свята вже недалеко.',
  },

  // 3. The frog: «I only sing when nobody hears»
  'math-9': {
    kind: 'stones', place: 'swamp', crew: ['snail', 'ladybug'], guest: 'frog',
    chapter: 'Розділ 3. Жабка, яка соромилася співати',
    before: 'Увечері над болотом хтось гарно співав. А хто — не видно. Покладемо камінці й підемо на голос?',
    after: 'Це була жабка Рося. «Я співаю, тільки коли ніхто не чує», — прошепотіла вона.',
  },
  'math-10': {
    kind: 'lanterns', place: 'swamp', crew: ['snail', 'ladybug', 'frog'],
    before: '«А заспіваєш маленькому ліхтарику?» — спитав Мандрик. Рося подумала й кивнула. Засвітимо ліхтарики для неї?',
    after: 'Спершу Рося співала одному ліхтарику, потім двом… А тоді заспівали всі разом!',
  },
  'math-11': {
    kind: 'balloons', place: 'meadow', crew: ['snail', 'ladybug', 'frog'],
    before: 'Час додому, готувати свято! Та на дорозі знову живопліт. Надуємо кульки?',
    after: 'Рося співала, Крапка летіла, Тихон рахував кульки. Дорога додому минула непомітно.',
  },
  'math-12': {
    kind: 'house', place: 'meadow', crew: ['snail', 'ladybug', 'frog'], owner: 'frog',
    before: 'Лишилося збудувати дім для Росі, і можна починати свято. Допоможемо?',
    after: 'Свято ліхтариків почалося! Мандрик шукав гостей, а знайшов друзів. І ніхто більше не самотній.',
  },
}

/** Lessons of categories without a book: the kinds take turns, so neighbours differ */
const STANDALONE: Episode[] = [
  {
    kind: 'bridge', place: 'meadow', crew: [],
    before: 'Мураха Мандрик вирушає на прогулянку, а стежку розмив струмок. Збудуємо місток?',
    after: 'Місток міцний! Мандрик перейшов і пішов далі.',
  },
  {
    kind: 'stones', place: 'swamp', crew: [],
    before: 'Попереду ставок, а Мандрик не вміє плавати. Покладемо йому камінці?',
    after: 'Стриб-стриб — і лапки сухі!',
  },
  {
    kind: 'lanterns', place: 'forest', crew: [],
    before: 'У лісі вже темно. Засвітимо для Мандрика ліхтарики?',
    after: 'Тепер видно кожен кущик. Зовсім не страшно!',
  },
  {
    kind: 'steps', place: 'forest', crew: [],
    before: 'Мандрик хоче подивитися на луг із високого пенька. Складемо йому сходинки?',
    after: 'Оце краєвид! Звідси видно весь луг.',
  },
  {
    kind: 'leaves', place: 'forest', crew: [],
    before: 'Вітер засипав стежку листям, і Мандрик не бачить дороги. Приберемо листя?',
    after: 'Чисто! Тепер можна бігти далі.',
  },
  {
    kind: 'balloons', place: 'meadow', crew: [],
    before: 'Дорогу перегородив живопліт. Надуємо кульки, щоб Мандрик його перелетів?',
    after: 'Полетіли! Мандрик помахав лугу згори.',
  },
]

/** Same lesson — same episode, always; other lessons go by the number at the end of the slug */
export function episodeOf(slug: string): Episode {
  const number = Number(slug.match(/(\d+)$/)?.[1] ?? 1)
  return MATHS_BOOK[slug] ?? STANDALONE[(number - 1 + STANDALONE.length) % STANDALONE.length]!
}

/* ---------- Geometry of the stage, 480 × 270, the ground at y = 205 ---------- */

export const STAGE = { width: 480, height: 270, ground: 205, from: 150, to: 330, start: 112, top: 100 } as const

/** Centre of piece `i` of `n` across the obstacle */
export function pieceX(i: number, n: number): number {
  return STAGE.from + ((i + 0.5) * (STAGE.to - STAGE.from)) / n
}

/**
 * How high above the ground (negative = up) somebody walking at `x` is.
 * Stones and steps are hopped one by one; everything else is flat.
 */
export function stageLift(kind: StageKind, n: number, x: number): number {
  if (kind !== 'stones' && kind !== 'steps') return 0
  const high = kind === 'steps' ? STAGE.top : 0
  const points = [
    { x: STAGE.from - 22, y: 0 },
    ...Array.from({ length: n }, (_, i) => ({ x: pieceX(i, n), y: (high * (i + 1)) / n })),
    { x: STAGE.to + 22, y: high },
  ]
  if (x <= points[0]!.x) return 0
  if (x >= points.at(-1)!.x) return -high || 0
  const j = points.findIndex(p => p.x > x)
  const a = points[j - 1]!
  const b = points[j]!
  const k = (x - a.x) / (b.x - a.x)
  return -(a.y + (b.y - a.y) * k + Math.sin(k * Math.PI) * 12)
}
