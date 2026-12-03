<script setup lang="ts">
import type { Category } from '~~/shared/types/content'

defineProps<{ categories: Category[] }>()
</script>

<template>
  <nav
    class="grid w-full max-w-3xl grid-cols-2 gap-5 sm:gap-8"
    aria-label="Категорії"
  >
    <div
      v-for="(category, i) in categories"
      :key="category.id"
      class="animate-pop-in"
      :style="{ animationDelay: `${150 + i * 90}ms` }"
    >
      <NuxtLink
        :to="`/${category.slug}`"
        class="btn-3d flex aspect-4/3 flex-col items-center justify-center gap-3 rounded-[2rem] bg-(--tile) p-4 text-white"
        :style="{ '--tile': categoryLook(category.slug).color }"
      >
        <span
          class="inline-block animate-bob text-6xl sm:text-7xl"
          :style="{ animationDelay: `${i * 0.4}s` }"
          aria-hidden="true"
        >{{ categoryLook(category.slug).emoji }}</span>
        <span class="text-2xl text-shadow-md sm:text-4xl">{{ category.name }}</span>
      </NuxtLink>
    </div>
  </nav>
</template>
