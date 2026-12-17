<script setup lang="ts">
import type { TaskSummary } from '~~/shared/types/content'

const props = defineProps<{ category: string, tasks: TaskSummary[] }>()

/** Lessons grouped by level, easiest first (the API already sorts by level, then name) */
const groups = computed(() => {
  const byLevel = new Map<number, TaskSummary[]>()
  for (const task of props.tasks) byLevel.set(task.level, [...(byLevel.get(task.level) ?? []), task])
  return [...byLevel].sort(([a], [b]) => a - b).map(([level, tasks]) => ({ level, tasks }))
})
/**
 * Finished lessons get a star; the first unfinished one gently bobs: «go on here»
 * (in a category with the trip the ant stands there instead, and nothing bobs).
 * For now: the owl flies instead of bobbing and the category emoji stands still, so the bob is the only one on the page.
 * Rings, an outline and a «breathing» button were tried and felt too pushy; a calmer cue is still to be thought out.
 */
const { isDone, progress, ready } = useProgress()
const nextSlug = computed(() => (ready.value ? nextLessonSlug(props.tasks.map(t => t.slug), progress.value) : undefined))
const trip = computed(() => hasTrip(props.category))
/** The ant waits at the next lesson; when all are finished — at the last one, next to the town */
const heroSlug = computed(() => nextSlug.value ?? (ready.value ? props.tasks.at(-1)?.slug : undefined))
const crew = computed(() => (heroSlug.value ? episodeOf(heroSlug.value).crew : []))

/** In a level with its own world the map's picture fills the whole panel */
const hasWorld = (level: number) => trip.value && !!worldOf(props.category, level)

const steps = computed(() => Math.max(levelCount(props.category), ...groups.value.map(g => g.level)))
</script>

<template>
  <!-- Levels go left → right on desktop (top → bottom on narrow screens); each level's lessons in two rows -->
  <div
    v-if="tasks.length"
    class="flex w-full flex-col items-center gap-4 sm:gap-6 lg:flex-row lg:items-stretch lg:justify-center short:flex-row short:items-stretch short:justify-center short:gap-3"
  >
    <template
      v-for="(group, g) in groups"
      :key="group.level"
    >
      <span
        v-if="g"
        class="self-center text-3xl text-white/80 sm:text-4xl lg:-rotate-90 short:-rotate-90"
        aria-hidden="true"
      >⬇</span>

      <section
        class="flex w-full animate-pop-in flex-col items-center gap-4 rounded-[2rem] bg-white/35 px-3 py-4 shadow-lg ring-4 sm:gap-6 sm:rounded-[2.5rem] sm:px-8 sm:py-6 lg:w-auto lg:gap-4 lg:py-5 short:w-auto short:gap-3 short:px-4 short:py-3"
        :class="[{ 'lg:px-5': trip }, hasWorld(group.level) ? 'overflow-hidden ring-white/80' : 'ring-white/50']"
        :style="{ animationDelay: `${g * 120}ms` }"
        :aria-label="`Рівень ${group.level}`"
      >
        <!-- three maps side by side: the level's name must not push a panel wider than its map -->
        <div
          class="relative z-10 flex flex-col items-center gap-1 text-center"
          :class="{ 'lg:max-w-52 xl:max-w-68 short:max-w-40': trip }"
        >
          <LevelBadge
            :category="category"
            :level="group.level"
            :steps="steps"
            size="lg"
          />
          <p class="text-base text-nixie-ink/70 sm:text-lg short:hidden">
            {{ levelInfo(category, group.level).hint }}
          </p>
        </div>

        <!-- «Мураха та друзі»: the lessons are places on a road, the ant stands at the next one -->
        <TripPath
          v-if="trip"
          class="w-full max-w-md lg:w-52 xl:w-68 short:w-40"
          :category="category"
          :level="group.level"
          :tasks="group.tasks"
          :color-offset="g * 2"
          :hero-slug="heroSlug"
          :crew="crew"
          :done="ready && isLevelDone(tasks, group.level, progress)"
        />
        <div
          v-else
          class="grid gap-x-3 gap-y-4 sm:gap-x-6 sm:gap-y-8 lg:gap-y-5 short:gap-x-3 short:gap-y-3"
          :style="{ gridTemplateColumns: `repeat(${Math.ceil(group.tasks.length / 2)}, minmax(0, auto))` }"
        >
          <div
            v-for="(task, i) in group.tasks"
            :key="task.id"
            class="flex animate-pop-in flex-col items-center gap-2"
            :style="{ animationDelay: `${150 + g * 120 + i * 70}ms` }"
          >
            <!-- the bob sits on a wrapper: the link's own transform is the 3D press -->
            <LessonBubble
              class="size-16 text-3xl sm:size-28 sm:text-6xl lg:size-24 lg:text-5xl short:size-14 short:text-3xl"
              :class="{ 'animate-bob': task.slug === nextSlug }"
              :category="category"
              :task="task"
              :index="i"
              :color="candyColor(i + g * 2)"
              :done="isDone(task.slug)"
            />
            <span class="hidden text-lg text-nixie-ink/80 sm:block lg:hidden short:hidden">{{ task.name }}</span>
          </div>
        </div>
      </section>
    </template>
  </div>

  <div
    v-else
    class="flex animate-pop-in flex-col items-center gap-3 rounded-[2rem] bg-white/80 px-10 py-8 shadow-xl"
  >
    <span
      class="animate-bob text-6xl"
      aria-hidden="true"
    >🌱</span>
    <p class="text-3xl">
      Скоро тут з'являться завдання
    </p>
  </div>
</template>
