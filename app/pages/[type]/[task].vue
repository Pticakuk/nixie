<script setup lang="ts">
const route = useRoute('type-task')

const { data: task, error } = await useFetch(() => `/api/tasks/${route.params.task}`)
if (error.value) {
  throw createError({ statusCode: error.value.statusCode ?? 500, statusMessage: error.value.statusMessage, fatal: true })
}

useHead({ title: () => task.value?.name ?? 'nixie' })
</script>

<template>
  <div class="flex w-full flex-col items-center">
    <BackLink :to="`/${route.params.type}`" />
    <TaskGame
      v-if="task"
      :task="task"
    />
  </div>
</template>
