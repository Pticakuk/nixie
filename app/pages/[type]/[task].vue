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
  <div class="flex w-full flex-col items-center">
    <BackLink :to="`/${route.params.type}`" />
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
