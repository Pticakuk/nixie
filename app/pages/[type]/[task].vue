<script setup lang="ts">
const route = useRoute('type-task')

const { data: task, error } = await useFetch(() => `/api/tasks/${route.params.task}`)
if (error.value) {
  throw createError({ statusCode: error.value.statusCode ?? 500, statusMessage: error.value.statusMessage, fatal: true })
}

// lessons of the category (already sorted by level, then name) for the prev / next arrows after the cartoon
const { data: lessons } = useLazyFetch(() => `/api/categories/${route.params.type}/tasks`, { default: () => [] })
const index = computed(() => lessons.value.findIndex(l => l.slug === route.params.task))
const prev = computed(() => (index.value > 0 ? lessons.value[index.value - 1] : undefined))
const next = computed(() => (index.value >= 0 ? lessons.value[index.value + 1] : undefined))

useHead({ title: () => task.value?.name ?? 'nixie' })
</script>

<template>
  <div class="flex w-full flex-col items-center max-sm:mb-auto max-sm:pt-2">
    <!-- the wrapper: on an upright phone the lesson sits at the top, so the answers are not pushed to the bottom edge -->
    <!-- back to the map of this lesson's level, not the first one -->
    <BackLink :to="`/${route.params.type}?from=${route.params.task}`" />
    <!-- keyed: a fresh game (and Знайка's greeting) when the arrows open the next lesson -->
    <TaskGame
      v-if="task"
      :key="task.id"
      :task="task"
      :prev="prev"
      :next="next"
    />
  </div>
</template>
