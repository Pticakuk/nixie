<script setup lang="ts">
const { data: categories, error } = await useFetch('/api/categories', { default: () => [] })
</script>

<template>
  <div>
    <h1 class="p-title mb-8 text-4xl">
      Обери категорію
    </h1>
    <p
      v-if="error"
      class="text-xl text-white"
    >
      Не вдалося завантажити категорії
    </p>
    <CategoryList
      v-else
      :categories="categories"
    />
  </div>
</template>
