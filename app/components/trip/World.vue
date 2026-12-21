<script setup lang="ts">
import type { TaskSummary } from '~~/shared/types/content'

/**
 * The choice of a lesson in a category with the trip, phone and tablet first: one level at a time, and its world
 * (utils/worlds.ts) fills the whole screen. Arrows or a swipe go to the other levels; all of them are open.
 */
const props = defineProps<{ category: string, title: string, tasks: TaskSummary[], hint: string }>()

const { progress, ready } = useProgress()
const levels = computed(() => [...new Set(props.tasks.map(t => t.level))].sort((a, b) => a - b))
const heroSlug = computed(() => {
  if (!ready.value) return undefined
  return nextLessonSlug(props.tasks.map(t => t.slug), progress.value) ?? props.tasks.at(-1)?.slug
})

/**
 * Opens on the level of the lesson the child has just left (`?from=`, so a medallion just won is seen flying to its
 * place, docs/game/rules.md, пункт 8), otherwise where the ant is, unless the child has already turned the page
 */
const route = useRoute()
const chosen = ref<number>()
const fromLevel = computed(() => props.tasks.find(t => t.slug === route.query.from)?.level)
const level = computed(() => chosen.value ?? fromLevel.value ?? props.tasks.find(t => t.slug === heroSlug.value)?.level ?? levels.value[0] ?? 1)
const at = computed(() => levels.value.indexOf(level.value))
const { play } = useSounds()
function turn(step: 1 | -1) {
  const to = levels.value[at.value + step]
  if (to === undefined) return
  play('tap')
  chosen.value = to
}

let from: { x: number, y: number } | undefined
const start = (e: TouchEvent) => (from = e.touches.length === 1 ? { x: e.touches[0]!.clientX, y: e.touches[0]!.clientY } : undefined)
function end(e: TouchEvent) {
  const to = e.changedTouches[0]
  if (!from || !to) return
  const dx = to.clientX - from.x
  if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(to.clientY - from.y)) turn(dx < 0 ? 1 : -1)
  from = undefined
}

const lessons = computed(() => props.tasks.filter(t => t.level === level.value))
const world = computed(() => worldOf(props.category, level.value))
const info = computed(() => levelInfo(props.category, level.value))
const crew = computed(() => (heroSlug.value ? episodeOf(heroSlug.value).crew : []))
const ratio = computed(() => MAP_WIDTH / mapHeight(lessons.value.length))

/* ---------- Development only: see the map after any number of lessons ---------- */
const dev = import.meta.dev
const pretend = ref<number | undefined>(!dev || route.query.done === undefined ? undefined : Number(route.query.done))
const doneHere = computed(() => lessons.value.filter(t => !!progress.value.lessons[t.slug]).length)
const pretended = (step: number) => (pretend.value = Math.min(8, Math.max(0, (pretend.value ?? doneHere.value) + step)))
</script>

<template>
  <!-- out of the page's paddings: the world goes from edge to edge -->
  <div
    class="absolute inset-x-0 top-0 flex min-h-dvh flex-col items-center overflow-clip px-2 pt-3 pb-2 text-center [--head:21rem] [@media(orientation:portrait)_and_(max-height:47rem)]:[--head:10rem] sm:pt-4 landscape:pb-4 landscape:[--head:12rem] short:pt-2 short:pb-2 short:[--head:6rem]"
    @touchstart.passive="start"
    @touchend.passive="end"
  >
    <header class="relative z-10 flex flex-col items-center gap-2 sm:gap-3 short:flex-row short:gap-4">
      <h1 class="title-pop text-4xl leading-12 text-white sm:leading-none sm:text-6xl short:text-3xl">
        {{ world?.name ?? title }}
      </h1>
      <div class="flex items-center gap-2 sm:gap-4">
        <button
          v-for="step in [-1, 1] as const"
          :key="step"
          type="button"
          class="btn-3d grid size-11 place-items-center rounded-full bg-white text-nixie-ink sm:size-14 short:size-9"
          :class="[step > 0 ? 'order-3' : 'order-1', { invisible: levels[at + step] === undefined }]"
          style="--tile: #ffffff"
          :aria-label="step > 0 ? 'Наступний рівень' : 'Попередній рівень'"
          @click="turn(step)"
        >
          <svg
            viewBox="0 0 24 24"
            class="size-6 sm:size-7"
            fill="none"
            stroke="currentColor"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path :d="step > 0 ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'" />
          </svg>
        </button>
        <p class="order-2 rounded-full bg-white/85 px-4 py-2 text-lg shadow-md sm:px-6 sm:text-2xl short:py-1 short:text-base">
          Рівень {{ level }} · {{ info.title }}
        </p>
      </div>
    </header>

    <!-- Знайка: under the title on an upright screen, in the corner on a wide one; a low screen is all for the map -->
    <ZnaykaGuide
      class="relative z-10 mt-4 [&_p]:mb-5 [&_p]:text-base sm:[&_p]:mb-10 sm:[&_p]:text-xl landscape:absolute landscape:bottom-5 landscape:left-5 landscape:mt-0 landscape:w-56 landscape:flex-col-reverse landscape:items-start landscape:gap-0 landscape:text-left landscape:[&_p]:mb-2 landscape:[&_p>span]:hidden short:hidden [@media(orientation:portrait)_and_(max-height:47rem)]:hidden"
      mood="idle"
      :message="hint"
      small
      voice
    />

    <div
      :key="level"
      class="my-auto"
      :class="{ 'animate-pop-in rounded-[2rem] bg-white/35 ring-4 ring-white/50': !world }"
      :style="{ width: `min(100%, calc((100dvh - var(--head)) * ${ratio.toFixed(3)}))` }"
    >
      <TripPath
        class="w-full"
        :category="category"
        :level="level"
        :tasks="lessons"
        :color-offset="at * 2"
        :hero-slug="heroSlug"
        :crew="crew"
        :done="ready && isLevelDone(tasks, level, progress)"
        :pretend="pretend"
      />
    </div>

    <div
      v-if="dev"
      class="fixed bottom-2 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-nixie-ink/85 px-3 py-1.5 text-base whitespace-nowrap text-white"
    >
      <span>пройдено</span>
      <button
        type="button"
        class="size-9 rounded-full bg-white/20"
        @click="pretended(-1)"
      >
        −
      </button>
      <span class="w-4">{{ pretend ?? doneHere }}</span>
      <button
        type="button"
        class="size-9 rounded-full bg-white/20"
        @click="pretended(1)"
      >
        +
      </button>
    </div>
  </div>
</template>
