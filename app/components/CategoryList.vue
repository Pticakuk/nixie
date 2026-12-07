<script setup lang="ts">
import type { Category } from '~~/shared/types/content'

defineProps<{ categories: Category[] }>()
</script>

<template>
  <nav
    class="grid w-full max-w-3xl grid-cols-2 gap-4 sm:gap-8 short:max-w-3xl short:grid-cols-4 short:gap-3"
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
        class="btn-3d flex aspect-4/3 flex-col items-center justify-center gap-2 rounded-[1.75rem] bg-(--tile) p-3 text-white sm:gap-3 sm:rounded-[2rem] sm:p-4 short:aspect-square short:rounded-3xl"
        :style="{ '--tile': categoryLook(category.slug).color }"
      >
        <span
          class="inline-block animate-bob text-5xl sm:text-7xl short:text-4xl"
          :style="{ animationDelay: `${i * 0.4}s` }"
          aria-hidden="true"
        >{{ categoryLook(category.slug).emoji }}</span>
        <span class="text-xl text-shadow-md sm:text-4xl short:text-lg">{{ category.name }}</span>
      </NuxtLink>
    </div>
  </nav>
</template>
