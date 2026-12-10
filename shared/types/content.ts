/**
 * App-level content types shared by the server API (server/) and the UI (app/).
 * The server maps Contentful GraphQL responses into these, so components never see the CMS shape.
 */

/** Contentful `taskType`: Читання, Математика, Збери слово, Аудіювання */
export interface Category {
  id: string
  name: string
  slug: string
  active: boolean
}

/** Contentful `task` as shown in a category list */
export interface TaskSummary {
  id: string
  name: string
  slug: string
  /** Contentful `level`: 1 = easiest; titles in shared/utils/levels.ts */
  level: number
}

export interface Picture {
  url: string
  title: string
  width: number | null
  height: number | null
}

/** Contentful `readingRiddle`: a word (`со-ба-ка`) or a rhyme riddle, answered with a picture */
export interface ReadingRiddle {
  kind: 'reading'
  id: string
  /** Word to read, syllables split with hyphens */
  question: string
  /** Rhyme riddle paragraphs (from the RichText field); empty for plain words */
  riddleLines: string[]
  answer: Picture | null
}

/** Contentful `mathsRiddle`: `firstNumber sign secondNumber`, the child picks the result */
export interface MathsRiddle {
  kind: 'maths'
  id: string
  firstNumber: number
  sign: string
  secondNumber: number
}

/**
 * Contentful `countingRiddle` (maths level «Порахуй», before any sums): the picture is shown `count` times,
 * the child counts and picks the number
 */
export interface CountingRiddle {
  kind: 'counting'
  id: string
  /** How many pictures, 1–10 */
  count: number
  picture: Picture
}

/** Contentful `listeningRiddle`: an English word is spoken (and shown by syllables), answered with a picture */
export interface ListeningRiddle {
  kind: 'listening'
  id: string
  /** English word or phrase, syllables split with hyphens: "ap-ple", "ted-dy bear" */
  word: string
  /** Ukrainian translation, shown after the right answer */
  translation: string
  /** Recorded pronunciation; null → the browser's speech synthesis */
  audioUrl: string | null
  answer: Picture | null
}

/**
 * Contentful `spellingRiddle` («Збери слово»). Level 1: the child builds the word for a picture from syllable tiles.
 * Level 2 (`gap` set): one letter is missing — «к[і]т» — and the child picks it.
 */
export interface SpellingRiddle {
  kind: 'spelling'
  id: string
  /** The word, syllables split with hyphens: «ма-ши-на» — each syllable is a tile */
  word: string
  /** Extra syllable tiles that do not belong to the word (harder lessons) */
  extraSyllables: string[]
  /** Level 2: the word with the missing letter in brackets, «к[і]т»; '' for level 1 */
  gap: string
  /** Level 2: wrong letters to offer; empty → look-alike letters (utils/spelling.ts) */
  choices: string[]
  answer: Picture | null
}

/** Riddles answered by picking a picture */
export type PictureRiddle = ReadingRiddle | ListeningRiddle

export type Riddle = ReadingRiddle | MathsRiddle | CountingRiddle | ListeningRiddle | SpellingRiddle

/** Contentful `task`: a lesson — riddles plus a cartoon hidden behind the puzzle */
export interface Task {
  id: string
  name: string
  slug: string
  cartoonUrl: string
  category: { name: string, slug: string } | null
  level: number
  riddles: Riddle[]
  /** Contentful `finishMessage`: the lesson's own line for the win screen; '' = pick a random one */
  finishMessage: string
}
