import type { MathsRiddle, ReadingRiddle, Task } from '~~/shared/types/content'

/** What the child just answered: shown for a moment before moving to the next riddle. */
export interface Feedback {
  kind: 'correct' | 'wrong'
  /** Picked picture (reading) */
  optionId?: string
}

const CORRECT_DELAY_MS = 800
/** A bit longer: the right picture is highlighted so the child sees the answer */
const WRONG_DELAY_MS = 1100

/**
 * Vue wrapper around the pure rules in utils/game.ts.
 * The game starts on the client only: shuffling during SSR would not match the hydrated page.
 */
export function useNixieGame(task: Ref<Task | null | undefined>) {
  const state = shallowRef<GameState | null>(null)
  const feedback = shallowRef<Feedback | null>(null)
  let timer: ReturnType<typeof setTimeout> | undefined

  const riddle = computed(() => (state.value ? currentRiddle(state.value) : undefined))
  const status = computed<GameStatus>(() => state.value?.status ?? 'playing')
  const correct = computed(() => state.value?.correct ?? 0)

  function stopTimer() {
    clearTimeout(timer)
    timer = undefined
  }

  function start() {
    stopTimer()
    feedback.value = null
    state.value = task.value?.riddles.length ? createGame(task.value.riddles) : null
  }

  /** Show the result first, then apply it (piece flies away / next riddle). Input is locked meanwhile. */
  function respond(isCorrect: boolean, optionId?: string) {
    if (!state.value || feedback.value) return
    feedback.value = { kind: isCorrect ? 'correct' : 'wrong', optionId }
    timer = setTimeout(() => {
      timer = undefined
      feedback.value = null
      if (state.value) state.value = answer(state.value, isCorrect)
    }, isCorrect ? CORRECT_DELAY_MS : WRONG_DELAY_MS)
  }

  function pickPicture(option: ReadingRiddle) {
    if (riddle.value?.kind !== 'reading') return
    respond(option.id === riddle.value.id, option.id)
  }

  function submitMaths(input: string | number) {
    if (riddle.value?.kind !== 'maths') return
    respond(isMathsAnswerCorrect(riddle.value as MathsRiddle, input))
  }

  onMounted(start)
  onBeforeUnmount(stopTimer)
  watch(() => task.value?.id, (id, prev) => id !== prev && start())

  return { state, riddle, status, correct, feedback, total: PUZZLE_PIECES, start, pickPicture, submitMaths }
}
