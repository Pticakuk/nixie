import type { MathsRiddle, ReadingRiddle, Task } from '~~/shared/types/content'

/**
 * Vue wrapper around the pure rules in utils/game.ts.
 * The game starts on the client only: shuffling during SSR would not match the hydrated page.
 */
export function useNixieGame(task: Ref<Task | null | undefined>) {
  const state = shallowRef<GameState | null>(null)

  const riddle = computed(() => (state.value ? currentRiddle(state.value) : undefined))
  const status = computed<GameStatus>(() => state.value?.status ?? 'playing')

  function start() {
    state.value = task.value?.riddles.length ? createGame(task.value.riddles) : null
  }

  function pickPicture(option: ReadingRiddle) {
    if (!state.value || riddle.value?.kind !== 'reading') return
    state.value = answer(state.value, option.id === riddle.value.id)
  }

  function submitMaths(input: string | number) {
    if (!state.value || riddle.value?.kind !== 'maths') return
    state.value = answer(state.value, isMathsAnswerCorrect(riddle.value as MathsRiddle, input))
  }

  onMounted(start)
  watch(() => task.value?.id, (id, prev) => id !== prev && start())

  return { state, riddle, status, start, pickPicture, submitMaths }
}
