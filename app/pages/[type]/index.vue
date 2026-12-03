<script setup lang="ts">
const route = useRoute('type')
const type = computed(() => route.params.type)

const [{ data: categories }, { data: tasks, error }] = await Promise.all([
  useFetch('/api/categories', { default: () => [] }),
  useFetch(() => `/api/categories/${type.value}/tasks`, { default: () => [] }),
])

const category = computed(() => categories.value.find(c => c.slug === type.value))
const look = computed(() => categoryLook(type.value))

useHead({ title: () => category.value?.name ?? 'nixie' })
</script>

<template>
  <div class="flex w-full max-w-4xl flex-col items-center gap-10">
    <BackLink to="/" />

    <header class="flex animate-pop-in items-center gap-4">
      <span
        class="inline-block animate-bob text-6xl sm:text-7xl"
        aria-hidden="true"
      >{{ look.emoji }}</span>
      <h1 class="title-pop text-5xl text-white sm:text-6xl">
        {{ category?.name ?? type }}
      </h1>
    </header>

    <p
      v-if="error"
      class="rounded-3xl bg-white/80 px-8 py-4 text-2xl"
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
