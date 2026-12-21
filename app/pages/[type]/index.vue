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

// Знайка tells what this category is about and how to start; picked on the client (no SSR mismatch)
const hint = ref('')
onMounted(() => (hint.value = lessonsLine(type.value)))
watch(type, now => (hint.value = lessonsLine(now)))
</script>

<template>
  <div v-if="hasTrip(type) && tasks.length">
    <BackLink to="/" />
    <TripWorld
      :category="type"
      :title="category?.name ?? type"
      :tasks="tasks"
      :hint="hint"
    />
  </div>
  <div
    v-else
    class="flex w-full max-w-6xl flex-col items-center gap-6 sm:gap-10 lg:gap-6 short:gap-3"
  >
    <BackLink to="/" />

    <header class="flex animate-pop-in items-center gap-3 sm:gap-4 short:absolute short:inset-x-0 short:top-3 short:justify-center">
      <span
        class="inline-block text-5xl sm:text-7xl short:text-3xl"
        aria-hidden="true"
      >{{ look.emoji }}</span>
      <h1 class="title-pop text-4xl text-white sm:text-6xl short:text-3xl">
        {{ category?.name ?? type }}
      </h1>
    </header>

    <!-- no room for Знайка on a phone held sideways: the lessons come first -->
    <ZnaykaGuide
      class="-mt-2 sm:-mt-4 short:hidden"
      mood="idle"
      :message="hint"
      small
      voice
    />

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
