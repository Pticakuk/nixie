<script setup lang="ts">
import type { Category } from '~~/shared/types/content'

defineProps<{ categories: Category[] }>()
</script>

<template>
  <section class="flex flex-col items-center gap-2">
    <NuxtLink
      v-for="category in categories"
      :key="category.id"
      :to="`/${category.slug}`"
      class="category-link text-3xl text-white transition hover:scale-105"
    >
      {{ category.name }}
    </NuxtLink>
  </section>
</template>
