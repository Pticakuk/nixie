import type { Progress } from '~/utils/progress'

/**
 * The child's progress for the whole app, from localStorage. The server cannot see localStorage,
 * so it renders «nothing done» and the marks appear right after hydration (`ready`);
 * pages show marks only when ready, so the server and the client render the same HTML.
 * Later the storage behind these functions becomes the API; the components stay as they are.
 */
/** The lesson won a moment ago, for its medallion to fly to the map (docs/game/rules.md, пункт 8) */
export const JUST_WON_KEY = 'nixie-just-won'

const progress = ref<Progress>(emptyProgress())
const ready = ref(false)

function read() {
  try {
    progress.value = parseProgress(localStorage.getItem(PROGRESS_KEY))
  }
  catch {
    // storage blocked (private mode, settings): the lesson still works, nothing is remembered
  }
}

function onStorage(event: StorageEvent) {
  if (event.key === PROGRESS_KEY) read()
}

export function useProgress() {
  onMounted(() => {
    if (!ready.value) {
      read()
      // another tab finished a lesson: show it here too
      window.addEventListener('storage', onStorage)
      ready.value = true
    }
  })

  function markDone(slug: string) {
    // read first: another tab may have saved since this one loaded
    read()
    const fresh = !progress.value.lessons[slug]
    progress.value = withLessonDone(progress.value, slug)
    // the map shows the new medallion flying to its place (Path.vue); once, so only a first win flies
    if (fresh) {
      try {
        sessionStorage.setItem(JUST_WON_KEY, slug)
      }
      catch {
        // no session storage: the medallion is simply there
      }
    }
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress.value))
    }
    catch {
      // storage full or blocked: keep it for this visit only
    }
  }

  const isDone = (slug: string) => ready.value && !!progress.value.lessons[slug]

  return { progress: readonly(progress), ready: readonly(ready), isDone, markDone }
}
