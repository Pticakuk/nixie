<script setup lang="ts">
const route = useRoute('type')
const type = computed(() => route.params.type)

const { data: tasks, error } = await useFetch(() => `/api/categories/${type.value}/tasks`, { default: () => [] })
</script>

<template>
  <div>
    <BackLink to="/" />
    <p
      v-if="error"
      class="text-xl text-white"
    >
      Не вдалося завантажити завдання
    </p>
    <TaskList
      v-else
      :category="type"
      :tasks="tasks"
    />
  </div>
</template>
