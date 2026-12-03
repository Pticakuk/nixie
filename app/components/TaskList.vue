<script setup lang="ts">
import type { TaskSummary } from '~~/shared/types/content'

defineProps<{ category: string, tasks: TaskSummary[] }>()
</script>

<template>
  <section class="flex flex-col items-center gap-2">
    <NuxtLink
      v-for="task in tasks"
      :key="task.id"
      :to="`/${category}/${task.slug}`"
      class="task-link text-3xl text-white transition hover:scale-105"
    >
      {{ task.name }}
    </NuxtLink>
    <p
      v-if="!tasks.length"
      class="text-2xl text-white"
    >
      Тут поки немає завдань
    </p>
  </section>
</template>
