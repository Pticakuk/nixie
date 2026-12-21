<script setup lang="ts">
const { data: categories, error } = await useFetch('/api/categories', { default: () => [] })

// picked on the client: a random line during SSR would not match the hydrated page
const hello = ref('')
onMounted(() => (hello.value = guideLine('homeHello')))
</script>

<template>
  <div class="flex w-full flex-col items-center gap-6 sm:gap-10 short:gap-3">
    <!-- sideways phone: the owl and the title in one row, so the four cards fit below -->
    <header class="flex animate-pop-in flex-col items-center gap-1 short:flex-row short:gap-6">
      <!-- Знайка, the guide of every lesson, greets the child already on the start page -->
      <ZnaykaGuide
        mood="idle"
        :message="hello"
        small
        voice
      />
      <h1 class="title-pop text-6xl text-white sm:text-8xl short:order-first short:text-5xl">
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

    <!-- for parents, under the cards: Nixie on the home screen (the browser's own offer shows only once) -->
    <InstallApp class="short:hidden" />
  </div>
</template>
