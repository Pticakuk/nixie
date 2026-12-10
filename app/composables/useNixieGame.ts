import type { PictureRiddle, Task } from '~~/shared/types/content'

/** What the child just answered: shown for a moment before moving to the next riddle. */
export interface Feedback {
  kind: 'correct' | 'wrong'
  /** Picked picture id (reading), picked number (maths) or the riddle id (a built word) */
  optionId?: string
}

const CORRECT_DELAY_MS = 800
/** Listening: the translation appears and the word is said once more — time to hear it and read it */
const LISTENING_CORRECT_DELAY_MS = 2500
/** The red frame is seen, then the riddle goes to the back of the queue (the right answer is not shown) */
const WRONG_DELAY_MS = 900
/** «Збери слово»: the built word stays on screen for a moment, with or without slips */
const SPELLING_DELAY_MS = 1400

/**
 * Vue wrapper around the pure rules in utils/game.ts.
 * The game starts on the client only: shuffling during SSR would not match the hydrated page.
 */
export function useNixieGame(task: Ref<Task | null | undefined>) {
  const state = shallowRef<GameState | null>(null)
  const feedback = shallowRef<Feedback | null>(null)
  let timer: ReturnType<typeof setTimeout> | undefined

  /** «Let's read first»: answers are locked for a moment after a few rushed mistakes in a row (utils/rush.ts) */
  const calm = ref(false)
  let calmTimer: ReturnType<typeof setTimeout> | undefined
  let rushCount = 0
  /** When the current riddle became answerable */
  let shownAt = 0
  const markShown = () => (shownAt = performance.now())

  const riddle = computed(() => (state.value ? currentRiddle(state.value) : undefined))
  const status = computed<GameStatus>(() => state.value?.status ?? 'playing')
  const correct = computed(() => state.value?.correct ?? 0)
  /** Puzzle size depends on the lesson level: 8 pieces for syllables, 2 for riddles… */
  const total = computed(() => task.value?.category
    ? levelInfo(task.value.category.slug, task.value.level).pieces
    : PUZZLE_PIECES)

  function stopTimer() {
    clearTimeout(timer)
    timer = undefined
    clearTimeout(calmTimer)
    calmTimer = undefined
  }

  function start() {
    stopTimer()
    feedback.value = null
    calm.value = false
    rushCount = 0
    state.value = task.value?.riddles.length ? createGame(task.value.riddles, Math.random, total.value) : null
    markShown()
  }

  /** Lock answers while the new riddle's text glows; reading time starts again after it */
  function calmDown() {
    rushCount = 0
    calm.value = true
    calmTimer = setTimeout(() => {
      calmTimer = undefined
      calm.value = false
      markShown()
    }, CALM_PAUSE_MS)
  }

  /** Show the result first, then apply it (piece flies away / next riddle). Input is locked meanwhile. */
  function respond(isCorrect: boolean, optionId: string, { countRush = true } = {}) {
    if (!state.value || feedback.value || calm.value || !riddle.value) return
    const rushed = performance.now() - shownAt < minReadMs(riddle.value)
    if (countRush) rushCount = nextRushCount(rushCount, { rushed, correct: isCorrect })
    feedback.value = { kind: isCorrect ? 'correct' : 'wrong', optionId }
    const kind = riddle.value.kind
    const correctDelay = kind === 'listening' ? LISTENING_CORRECT_DELAY_MS : kind === 'spelling' ? SPELLING_DELAY_MS : CORRECT_DELAY_MS
    const wrongDelay = kind === 'spelling' ? SPELLING_DELAY_MS : WRONG_DELAY_MS
    timer = setTimeout(() => {
      timer = undefined
      feedback.value = null
      if (!state.value) return
      state.value = answer(state.value, isCorrect)
      markShown()
      if (rushCount >= RUSH_LIMIT && state.value.status === 'playing') calmDown()
    }, isCorrect ? correctDelay : wrongDelay)
  }

  /**
   * «Збери слово» reports every tap. A right syllable only restarts the «thinking time»; a wrong one is a slip:
   * slips faster than SPELLING_TAP_MS in a row lead to the calm pause, like rushed answers elsewhere.
   */
  function spellTap(right: boolean) {
    if (riddle.value?.kind !== 'spelling' || feedback.value || calm.value) return
    if (!right) {
      const rushed = performance.now() - shownAt < minReadMs(riddle.value)
      rushCount = nextRushCount(rushCount, { rushed, correct: false })
    }
    markShown()
    if (rushCount >= RUSH_LIMIT) calmDown()
  }

  /** The word is complete: a clean one earns a piece, one with slips comes round again (its slips already counted) */
  function finishWord(clean: boolean) {
    if (riddle.value?.kind !== 'spelling') return
    respond(clean, riddle.value.id, { countRush: false })
  }

  /** «Додай букву»: one try, like a picture answer */
  function pickLetter(letter: string) {
    if (riddle.value?.kind !== 'spelling') return
    respond(letter === parseGap(riddle.value.gap)?.letter, letter)
  }

  function pickPicture(option: PictureRiddle) {
    if (!riddle.value || !isPictureRiddle(riddle.value)) return
    respond(option.id === riddle.value.id, option.id)
  }

  function pickNumber(value: number) {
    const r = riddle.value
    if (r?.kind === 'maths') respond(isMathsAnswerCorrect(r, value), String(value))
    else if (r?.kind === 'counting') respond(value === r.count, String(value))
  }

  onMounted(start)
  onBeforeUnmount(stopTimer)
  watch(() => task.value?.id, (id, prev) => id !== prev && start())

  return { state, riddle, status, correct, feedback, calm, total, start, pickPicture, pickNumber, spellTap, finishWord, pickLetter }
}
