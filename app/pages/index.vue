<script setup lang="ts">
const { data: categories, error } = await useFetch('/api/categories', { default: () => [] })
</script>

<template>
  <div class="flex w-full flex-col items-center gap-10">
    <header class="flex animate-pop-in flex-col items-center gap-1">
      <!-- Знайка, the guide of every lesson, greets the child already on the start page -->
      <div class="w-28 animate-bob drop-shadow-lg sm:w-32">
        <ZnaykaOwl />
      </div>
      <h1 class="title-pop text-7xl text-white sm:text-8xl">
        Nixie
      </h1>
      <p class="text-2xl text-nixie-ink/70 sm:text-3xl">
        Обери категорію
      </p>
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
