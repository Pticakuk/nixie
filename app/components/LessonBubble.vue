<script setup lang="ts">
import type { TaskSummary } from '~~/shared/types/content'

/** A round lesson button with its number, and a star once the lesson is finished. Size and text size come from the parent. */
defineProps<{ category: string, task: TaskSummary, index: number, color: string, done: boolean }>()

/** The same soft tick as a tapped category card */
const { play } = useSounds()
</script>

<template>
  <div class="relative">
    <NuxtLink
      :to="`/${category}/${task.slug}`"
      class="btn-3d grid size-full place-items-center rounded-full bg-(--tile) font-reading font-black text-white text-shadow-md"
      :style="{ '--tile': color }"
      :aria-label="done ? `${task.name}, пройдено` : task.name"
      @click="play('tap')"
    >
      {{ lessonNumber(task.name, index) }}
    </NuxtLink>
    <span
      v-if="done"
      class="pointer-events-none absolute -top-1 -right-1 grid size-2/5 animate-pop-in place-items-center rounded-full bg-white text-[0.45em] drop-shadow-md"
      aria-hidden="true"
    >⭐</span>
  </div>
</template>
