<script setup lang="ts">
const { data: categories, error } = await useFetch('/api/categories', { default: () => [] })

// picked on the client: a random line during SSR would not match the hydrated page
const hello = ref('')
onMounted(() => (hello.value = guideLine('homeHello')))
</script>

<template>
  <div class="flex w-full flex-col items-center gap-10">
    <header class="flex animate-pop-in flex-col items-center gap-1">
      <!-- Знайка, the guide of every lesson, greets the child already on the start page -->
      <ZnaykaGuide
        mood="idle"
        :message="hello"
        small
      />
      <h1 class="title-pop text-7xl text-white sm:text-8xl">
        Nixie
      </h1>
    </header>

    <p
      v-if="error"
      class="rounded-3xl bg-white/80 px-8 py-4 text-2xl"
    >
      Не вдалося завантажити категорії
    </p>
    <CategoryList
      v-else
      :categories="categories"
    />
  </div>
</template>
