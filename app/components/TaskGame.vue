<script setup lang="ts">
import type { Task, TaskSummary } from '~~/shared/types/content'
import type { GuideMood } from '~/components/ZnaykaGuide.vue'
import type { Room } from '~/utils/run'

const props = defineProps<{
  task: Task
  /** Neighbour lessons of the same category, offered after the cartoon */
  prev?: TaskSummary
  next?: TaskSummary
}>()
const { state, riddle, status, feedback, calm, correct, total, pickPicture, pickNumber, spellTap, finishWord, pickLetter }
  = useNixieGame(toRef(props, 'task'))

/** The puzzle is solved = the lesson is finished: it gets its star in the lesson list */
const { markDone } = useProgress()
watch(status, now => now === 'won' && markDone(props.task.slug))

/**
 * The lesson as an episode of the story (utils/story.ts): every right answer adds a piece to the sketch on the stage;
 * after the last one the sketch comes alive, and the text under it follows line by line.
 */
const episode = computed(() => episodeOf(props.task.slug))
/** A run takes the whole width of the screen, and its ground goes on under the task (the colours come from its room) */
const room = computed<Room | undefined>(() => 'run' in episode.value ? RUNS[episode.value.run].room : undefined)
const storyLine = ref(0)
const told = ref(false)
const stage = useTemplateRef<{ replay: () => void }>('stage')
watch(status, () => {
  told.value = false
  storyLine.value = 0
})
function replayStory() {
  told.value = false
  storyLine.value = 0
  stage.value?.replay()
}

onBeforeUnmount(stopSpeaking)

/**
 * The tale of the world around its lessons (docs/worlds/forest.md): how it began, before the first task of the first lesson,
 * by itself once on this device, and again from the map (`?opening`); how it ended, right after the last finale,
 * and again from the map (`?ending`). A tap goes on.
 */
const OPENING_KEY = 'nixie-tale-seen'
const route = useRoute()
const mode = ref<'lesson' | 'opening' | 'ending'>('lesson')
const caption = ref('')
const mapLink = computed(() => `/${props.task.category?.slug ?? ''}?from=${props.task.slug}`)
const heading = computed(() => ('run' in episode.value && ((mode.value === 'opening' && episode.value.opening) || ((mode.value === 'ending' || (status.value === 'won' && caption.value)) && episode.value.ending))) || episode.value.title || props.task.name)
onMounted(() => {
  if (!('run' in episode.value)) return
  if (episode.value.ending && route.query.ending !== undefined) mode.value = 'ending'
  if (!episode.value.opening) return
  const key = `${OPENING_KEY}-${props.task.slug}`
  try {
    if (route.query.opening !== undefined || !localStorage.getItem(key)) mode.value = 'opening'
    localStorage.setItem(key, '1')
  }
  catch {
    // storage blocked: only the map plays it
    if (route.query.opening !== undefined) mode.value = 'opening'
  }
})
function startLesson() {
  if (mode.value !== 'opening') return
  mode.value = 'lesson'
  if (riddle.value) sayOnPhone(guideLine(hintFor(riddle.value)), 3500)
}

const isSyllableWord = computed(() => riddle.value?.kind === 'spelling' && !riddle.value.gap)

/** Quiet sounds: a bell + the piece's pop for a right answer, a neutral «tuk» for a mistake, a little tune for the win */
const { play } = useSounds()
watch(feedback, (f) => {
  if (f?.kind === 'correct') {
    play('correct')
    // no puzzle in a place with its own sounds: there the obstacle is heard
    if (!('run' in episode.value && SOUNDSCAPES[episode.value.run])) play('piece', 250)
  }
  // A word built from syllables with slips ends as «wrong» (no piece, it comes round again), but the child has just
  // put the last syllable in right and the word turns green: the bell, without the piece's pop. Each slip had its «tuk».
  else if (f?.kind === 'wrong' && isSyllableWord.value) play('correct')
  else if (f?.kind === 'wrong') play('wrong')
})
watch(status, now => now === 'won' && play('win', 400))

/** Building a word: a tick for every right syllable, the same neutral «tuk» for a slip */
function onSpellTap(right: boolean) {
  play(right ? 'tap' : 'wrong')
  spellTap(right)
}

/** Знайка reacts to every answer and to the end of the game; between answers it gives a hint */
const guideMood = computed<GuideMood>(() => {
  if (status.value === 'won' || feedback.value?.kind === 'correct') return 'happy'
  if (feedback.value?.kind === 'wrong') return 'sad'
  return 'idle'
})
const guideMessage = ref(guideLine('hello'))
let greeted = false
/**
 * An upright phone has no room for the owl's bubble all the time: the owl under the answers only reacts,
 * and its words pop up beside it at the moments that matter — the first hint, a mistake, «don't rush»
 * (for as long as the pause lasts) — then go. A right answer gets the owl's hop, no words.
 */
const phoneMessage = ref('')
let phoneTimer: ReturnType<typeof setTimeout> | undefined
function sayOnPhone(line: string, ms?: number) {
  clearTimeout(phoneTimer)
  phoneMessage.value = line
  if (ms) phoneTimer = setTimeout(() => (phoneMessage.value = ''), ms)
}
onBeforeUnmount(() => clearTimeout(phoneTimer))

/** Знайка's line over the ended cartoon */
const endLine = ref('')
/** Win-screen line: the lesson's own phrase from the CMS, otherwise a random one; picked once per win */
const finishMessage = ref('')
watch([status, feedback, () => riddle.value?.id, calm], ([now, f, , calming], [, prevFeedback, , wasCalm]) => {
  const kind = riddle.value?.kind === 'spelling' && riddle.value.gap ? 'letter' : riddle.value?.kind
  if (now === 'won') {
    sayOnPhone('')
    guideMessage.value = guideLine('won')
    finishMessage.value ||= props.task.finishMessage || guideLine('finish')
  }
  else if (f?.kind === 'correct') {
    guideMessage.value = guideLine('correct')
    sayOnPhone('')
  }
  else if (f) {
    guideMessage.value = guideLine(state.value && !comesBack(state.value) ? 'wrongLast' : WRONG_LINES[kind ?? 'reading'])
    sayOnPhone(guideMessage.value, 3000)
  }
  else if (calming && !wasCalm) {
    guideMessage.value = guideLine(RUSH_LINES[kind ?? 'reading'])
    sayOnPhone(guideMessage.value)
  }
  // the pause is over: back to the usual hint for this riddle
  else if (!calming && wasCalm && riddle.value) {
    guideMessage.value = guideLine(hintFor(riddle.value))
    sayOnPhone('')
  }
  // keep the praise / "try again" on screen while the next riddle slides in
  else if (!prevFeedback && riddle.value) {
    const line = guideLine(hintFor(riddle.value))
    if (!greeted && mode.value === 'lesson') sayOnPhone(line, 3500)
    guideMessage.value = greeted ? line : `${guideLine('hello')} ${line}`
    greeted = true
  }
})

/** «letter» = «Збери слово» level 2 (a spelling riddle with a gap) */
const RUSH_LINES = { reading: 'rush', listening: 'rushListening', maths: 'rushMaths', counting: 'rushMaths', spelling: 'rushSpelling', letter: 'rushLetter' } as const
const WRONG_LINES = { reading: 'wrong', listening: 'wrong', maths: 'wrongMaths', counting: 'wrongCounting', spelling: 'wrongSpelling', letter: 'wrongLetter' } as const

function hintFor(r: NonNullable<typeof riddle.value>): GuideLine {
  if (r.kind === 'maths') return 'mathsHint'
  if (r.kind === 'counting') return 'countingHint'
  if (r.kind === 'listening') return 'listeningHint'
  if (r.kind === 'spelling') return r.gap ? 'letterHint' : 'spellingHint'
  return props.task.level > 1 ? 'riddleHint' : 'readingHint'
}

/**
 * The cartoon is the prize: while playing it sits in the left column under the progress; on a win the layout
 * collapses into one column and the cartoon glides to the middle and grows.
 * FLIP: remember where it was, switch the layout, then animate from the old spot to the new one.
 */
const prize = useTemplateRef<HTMLElement>('prize')
const prizeLayout = ref(false)

watch(status, async (now) => {
  const el = prize.value
  if (now !== 'won' || !el) {
    prizeLayout.value = false
    return
  }
  const from = el.getBoundingClientRect()
  prizeLayout.value = true
  await nextTick()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const to = el.getBoundingClientRect()
  const dx = from.left + from.width / 2 - (to.left + to.width / 2)
  const dy = from.top - to.top
  if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return
  el.animate(
    [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }],
    { duration: 900, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
  )
})
</script>

<template>
  <!--
    Desktop (lg+): the title and level on top; below, the cartoon puzzle (the motivator) with Знайка
    on the left and the riddle and its answers on the right, so everything fits one screen. After a win it is one column with the cartoon in the middle.
    Narrower screens keep the single column.

    A lesson with a run (`room`) has its own layout, out of the page's paddings: the run from edge to edge on top, the task
    on calm light ground of the same place under it. A phone and a tablet are alike; a phone held sideways puts them side by side.
  -->
  <section
    class="flex w-full flex-col items-center"
    :style="room && { '--floor': room.floor }"
    :class="room
      ? 'absolute inset-x-0 top-0 min-h-dvh overflow-clip bg-[color-mix(in_oklab,var(--floor)_26%,#fffaf0)] pb-4 [--stage:min(66vw,46dvh)] short:pb-0 short:pl-[46vw] short:[--stage:25.9vw]'
      : prizeLayout
        ? 'max-w-5xl gap-4 sm:gap-5'
        : 'max-w-5xl gap-4 sm:gap-5 lg:grid lg:max-w-6xl lg:grid-cols-[26rem_minmax(0,1fr)] lg:items-start lg:gap-x-12 lg:gap-y-8 short:grid short:max-w-none short:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] short:items-center short:gap-x-6 short:gap-y-0'"
  >
    <!--
      Title and level in one row at the very top of the page (level with the back button), so the work area below stays uncluttered.
      An upright phone shows only the title up there: the level badge does not fit next to the back button, and every pixel goes to the answers.
    -->
    <header
      class="absolute inset-x-0 top-5 flex animate-pop-in flex-col items-center gap-2"
      :class="room
        ? 'z-10 short:top-3 short:left-[46vw]'
        : 'sm:static sm:gap-3 lg:absolute lg:inset-x-0 lg:top-5 lg:flex-row lg:justify-center lg:gap-5 short:absolute short:inset-x-0 short:top-2.5 short:flex-row short:justify-center short:gap-3'"
    >
      <h1 class="title-pop text-center text-2xl text-white sm:text-5xl short:text-2xl">
        {{ heading }}
      </h1>
      <LevelBadge
        v-if="task.category && !room"
        class="max-sm:hidden"
        :category="task.category.slug"
        :level="task.level"
      />
    </header>

    <!-- a low hill of the same place at the very bottom, quiet enough not to call for attention -->
    <svg
      v-if="room"
      viewBox="0 0 400 60"
      preserveAspectRatio="none"
      class="pointer-events-none absolute inset-x-0 bottom-0 h-[9dvh] w-full text-[color-mix(in_oklab,var(--floor)_48%,#fffaf0)] short:hidden"
      aria-hidden="true"
    >
      <path
        d="M0 60V26Q70 -6 160 18T310 16T400 8V60Z"
        fill="currentColor"
      />
    </svg>

    <div
      v-if="'run' in episode"
      class="relative h-[max(calc(var(--stage)+4rem),46dvh)] w-full shrink-0 overflow-clip sm:h-[max(calc(var(--stage)+5rem),46dvh)] short:absolute short:inset-y-0 short:left-0 short:h-auto short:w-[46vw]"
      :class="{ 'landscape:mx-auto landscape:w-[calc(var(--stage)*16/9)] short:mx-0 short:w-[46vw]': !room?.sky }"
    >
      <TripRun
        ref="stage"
        class="absolute bottom-0 left-1/2 aspect-video h-(--stage) max-w-none -translate-x-1/2 short:bottom-[18dvh]"
        :run="episode.run"
        :pieces="total"
        :built="status === 'won' ? total : correct + (feedback?.kind === 'correct' ? 1 : 0)"
        :live="status === 'won'"
        :label="episode.lines.join(' ')"
        :line-at="'next' in episode ? episode.next : undefined"
        :opening="mode === 'opening'"
        :ending="mode === 'ending'"
        @caption="caption = $event"
        @opened="startLesson"
        @line="storyLine = $event"
        @done="told = true"
      />
    </div>

    <!-- Above the riddle column, so a flying puzzle piece passes over the word card, not under it
         (z-20: the answers inside the rounds are z-10, to stay above the card's glow) -->
    <aside
      v-else
      class="relative z-20 flex w-full flex-col items-center gap-4 lg:gap-5"
    >
      <div
        ref="prize"
        class="relative w-full transition-[max-width] duration-1000 ease-out"
        :class="prizeLayout ? 'max-w-[min(48rem,80dvh)] short:max-w-60' : CARTOON_PRIZE ? 'max-w-44 sm:max-w-sm lg:max-w-none short:max-w-none' : 'max-w-60 sm:max-w-sm lg:max-w-none short:max-w-none'"
      >
        <div
          v-if="!CARTOON_PRIZE"
          class="aspect-video overflow-hidden rounded-3xl bg-white shadow-2xl ring-4 ring-white sm:rounded-[2rem] sm:ring-8"
        >
          <TripStage
            ref="stage"
            :episode="episode"
            :pieces="total"
            :built="status === 'won' ? total : correct"
            :live="status === 'won'"
            @line="storyLine = $event"
            @done="told = true"
          />
        </div>
        <CartoonPuzzle
          v-else
          :url="task.cartoonUrl"
          :title="task.name"
          :revealed="state?.revealed ?? []"
          :open="status === 'won'"
          @ended="endLine = guideLine(next ? 'cartoonEnd' : 'cartoonEndLast')"
        >
          <!-- the cartoon is over: Знайка leads on to the next lesson instead of leaving YouTube's other videos there -->
          <template #ended="{ replay }">
            <div class="flex items-center gap-3 sm:gap-6">
              <div class="w-16 shrink-0 animate-hop drop-shadow-lg sm:w-32">
                <ZnaykaOwl mood="happy" />
              </div>
              <div class="flex flex-col items-center gap-2 sm:gap-4">
                <p
                  class="max-w-64 text-center text-lg leading-tight text-balance text-white text-shadow-md sm:max-w-sm sm:text-3xl"
                  role="status"
                >
                  {{ endLine }}
                </p>
                <div class="flex flex-wrap justify-center gap-2 sm:gap-4">
                  <button
                    type="button"
                    class="btn-3d h-11 rounded-full bg-white px-4 text-base text-nixie-ink sm:h-16 sm:px-6 sm:text-2xl"
                    style="--tile: #ffffff"
                    @click="replay"
                  >
                    ↻ Ще раз
                  </button>
                  <NuxtLink
                    :to="next ? `/${task.category?.slug}/${next.slug}` : mapLink"
                    class="btn-3d grid h-11 animate-bob place-items-center rounded-full bg-candy-green px-4 text-base text-white text-shadow-md sm:h-16 sm:px-6 sm:text-2xl"
                    style="--tile: var(--color-candy-green)"
                  >
                    {{ next ? 'Далі ➜' : 'До уроків' }}
                  </NuxtLink>
                </div>
              </div>
            </div>
          </template>
        </CartoonPuzzle>
      </div>

      <!-- next to the puzzle where there is a side column (desktop, phone held sideways); an upright phone has the small one under the answers -->
      <ZnaykaGuide
        v-if="!prizeLayout"
        class="mt-2 hidden self-start lg:flex short:mt-0 short:flex"
        :mood="guideMood"
        :message="guideMessage"
      />
    </aside>

    <!-- the grass ends softly, the calm ground of the task begins -->
    <svg
      v-if="room"
      viewBox="0 0 400 20"
      preserveAspectRatio="none"
      class="relative -mt-4 h-4.5 w-full shrink-0 text-[color-mix(in_oklab,var(--floor)_26%,#fffaf0)] sm:-mt-7 sm:h-7.5 short:hidden"
      aria-hidden="true"
    >
      <path
        d="M0 20V9Q50 -3 104 8T212 9T318 7T400 10V20Z"
        fill="currentColor"
      />
    </svg>

    <!--
      The old riddle fades out and the new one fades in inside the same grid cell at the same time,
      so the column never goes empty: with out-in it collapsed for a moment and the vertically centred
      page jumped. When the game ends the last riddle disappears at once (the wrapper goes), so the
      layout does not shift under the prize animation; the win card has its own entrance.
    -->
    <div
      v-if="status === 'playing'"
      class="grid w-full"
      :class="[room ? 'relative mt-auto px-2 py-3 sm:py-6 short:pt-14 short:pb-2' : 'mt-1 sm:mt-2 lg:col-start-2 lg:mt-0 short:col-start-2 short:mt-0', { invisible: mode !== 'lesson' }]"
    >
      <Transition
        enter-from-class="opacity-0 scale-90"
        enter-active-class="transition duration-300 ease-out"
        leave-active-class="transition duration-150 ease-in"
        leave-to-class="opacity-0 scale-95"
      >
        <div
          v-if="riddle"
          :key="`${riddle.id}-${state?.index}`"
          class="w-full [grid-area:1/1]"
        >
          <ReadingRound
            v-if="riddle.kind === 'reading'"
            :riddle="riddle"
            :options="state?.options ?? []"
            :feedback="feedback"
            :calm="calm"
            @pick="pickPicture"
          />
          <ListeningRound
            v-else-if="riddle.kind === 'listening'"
            :riddle="riddle"
            :options="state?.options ?? []"
            :feedback="feedback"
            :calm="calm"
            @pick="pickPicture"
          />
          <MissingLetterRound
            v-else-if="riddle.kind === 'spelling' && riddle.gap"
            :riddle="riddle"
            :feedback="feedback"
            :calm="calm"
            @pick="pickLetter"
          />
          <SpellingRound
            v-else-if="riddle.kind === 'spelling'"
            :riddle="riddle"
            :feedback="feedback"
            :calm="calm"
            @tap="onSpellTap"
            @done="finishWord"
          />
          <CountingRound
            v-else-if="riddle.kind === 'counting'"
            :riddle="riddle"
            :choices="state?.choices ?? []"
            :feedback="feedback"
            :calm="calm"
            @pick="pickNumber"
          />
          <MathsRound
            v-else
            :riddle="riddle"
            :objects="OBJECT_HINT.has(task.slug)"
            :choices="state?.choices ?? []"
            :feedback="feedback"
            :calm="calm"
            @pick="pickNumber"
          />
        </div>
      </Transition>
    </div>

    <!--
      Upright phone only: Знайка right under the answers (not pinned to the screen bottom, where Netlify's badge
      covered it); its words pop up beside it now and then. `relative` anchors the floating bubble.
    -->
    <ZnaykaGuide
      v-if="!prizeLayout && status === 'playing' && mode === 'lesson'"
      overlay
      class="relative self-start"
      :class="room ? 'z-10 mb-auto ml-3 sm:ml-8 landscape:absolute landscape:bottom-3 landscape:left-4 landscape:m-0 short:bottom-2 short:left-2' : 'mt-3 sm:hidden'"
      :mood="guideMood"
      :message="phoneMessage"
    />

    <!-- a tale takes the place of the tasks: its text under the picture, one sentence at a time, and the way on -->
    <template v-if="mode !== 'lesson'">
      <button
        v-if="mode === 'opening'"
        type="button"
        class="absolute inset-0 z-10"
        aria-label="Пропустити початок казки"
        @click="startLesson"
      />
      <div class="pointer-events-none absolute inset-x-0 top-[max(calc(var(--stage)+4rem),46dvh)] bottom-0 z-10 flex flex-col items-center justify-center gap-6 px-3 pb-[8dvh] sm:gap-8 short:top-10 short:left-[46vw] short:gap-4 short:pb-0">
        <p
          class="grid min-h-28 w-full max-w-2xl place-items-center rounded-[2rem] bg-white px-6 py-3 text-center text-2xl leading-snug text-balance shadow-xl sm:min-h-32 sm:px-10 sm:text-4xl sm:leading-snug short:min-h-20 short:text-xl short:leading-snug"
          aria-live="polite"
        >
          <span
            :key="caption"
            class="animate-pop-in"
          >{{ caption }}</span>
        </p>
        <div class="flex items-center gap-4 text-xl text-nixie-ink sm:text-2xl">
          <span
            v-if="mode === 'opening'"
            class="btn-3d rounded-full bg-white px-6 py-3"
            style="--tile: #ffffff"
            aria-hidden="true"
          >Далі ➜</span>
          <template v-else>
            <button
              v-if="told"
              type="button"
              class="btn-3d pointer-events-auto rounded-full bg-white px-6 py-3"
              style="--tile: #ffffff"
              @click="replayStory"
            >
              ↻ Ще раз
            </button>
            <NuxtLink
              :to="mapLink"
              class="btn-3d pointer-events-auto rounded-full bg-white px-6 py-3"
              style="--tile: #ffffff"
            >До мапи ➜</NuxtLink>
          </template>
        </div>
      </div>
    </template>

    <!-- the story under its cartoon: one line at a time, in a box of one size, so nothing jumps when the line changes -->
    <div
      v-if="status === 'won' && !CARTOON_PRIZE"
      class="grid min-h-32 w-full max-w-2xl animate-pop-in place-items-center rounded-[2rem] bg-white px-6 py-3 shadow-xl sm:min-h-32 sm:px-10 short:min-h-16 short:py-2"
      :class="{ 'mt-auto max-w-[min(42rem,calc(100%-1.5rem))] short:pt-2': room }"
      aria-live="polite"
    >
      <div class="flex items-center gap-3">
        <p
          :key="caption || storyLine"
          class="animate-pop-in text-center text-2xl leading-snug text-balance sm:text-4xl sm:leading-snug short:text-xl short:leading-snug"
        >
          {{ caption || episode.lines[storyLine] }}
        </p>
      </div>
    </div>

    <LessonNav
      v-if="status === 'won'"
      class="mt-4 justify-self-center"
      :class="{ 'mb-auto min-h-24 short:mt-2': room }"
      :category="task.category?.slug ?? ''"
      :prev="prev"
      :next="next"
    >
      <p
        v-if="CARTOON_PRIZE"
        class="max-w-md animate-tada rounded-[2rem] bg-white px-8 py-3 text-center text-2xl text-balance shadow-xl sm:max-w-xl sm:text-4xl short:text-2xl"
      >
        {{ finishMessage }}
      </p>
      <button
        v-else-if="told"
        type="button"
        class="btn-3d rounded-full bg-white px-5 py-3 text-xl text-nixie-ink"
        style="--tile: #ffffff"
        @click="replayStory"
      >
        ↻ Ще раз
      </button>
    </LessonNav>

    <ConfettiBurst v-if="status === 'won'" />
  </section>
</template>
