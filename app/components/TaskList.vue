<script setup lang="ts">
import type { TaskSummary } from '~~/shared/types/content'

defineProps<{ category: string, tasks: TaskSummary[] }>()
</script>

<template>
  <div
    v-if="tasks.length"
    class="grid grid-cols-3 gap-x-6 gap-y-8 sm:grid-cols-4 lg:grid-cols-5"
  >
    <div
      v-for="(task, i) in tasks"
      :key="task.id"
      class="flex animate-pop-in flex-col items-center gap-2"
      :style="{ animationDelay: `${150 + i * 70}ms` }"
    >
      <NuxtLink
        :to="`/${category}/${task.slug}`"
        class="btn-3d grid size-24 place-items-center rounded-full bg-(--tile) font-reading text-5xl font-black text-white text-shadow-md sm:size-28 sm:text-6xl"
        :style="{ '--tile': candyColor(i) }"
        :aria-label="task.name"
      >
        {{ lessonNumber(task.name, i) }}
      </NuxtLink>
      <span class="text-lg text-nixie-ink/80">{{ task.name }}</span>
    </div>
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
