<script setup lang="ts">
import type { TaskSummary } from '~~/shared/types/content'

/** After the cartoon: arrows to the previous and the next lesson of the category, the cheer in between */
defineProps<{ category: string, prev?: TaskSummary, next?: TaskSummary }>()

const ARROW = 'btn-3d grid place-items-center rounded-full'
</script>

<template>
  <nav
    class="flex animate-pop-in flex-wrap items-center justify-center gap-6"
    aria-label="Інші уроки"
  >
    <NuxtLink
      v-if="prev"
      :to="`/${category}/${prev.slug}`"
      :class="ARROW"
      class="size-16 bg-white text-nixie-ink"
      style="--tile: #ffffff"
      :aria-label="`Попередній урок: ${prev.name}`"
    >
      <svg
        viewBox="0 0 24 24"
        class="size-8"
        fill="none"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M15 5l-7 7 7 7" />
      </svg>
    </NuxtLink>

    <slot />

    <!-- the next lesson is the main way on: bigger, coloured and gently bobbing -->
    <NuxtLink
      v-if="next"
      :to="`/${category}/${next.slug}`"
      :class="ARROW"
      class="size-20 animate-bob bg-candy-green text-white"
      style="--tile: var(--color-candy-green)"
      :aria-label="`Наступний урок: ${next.name}`"
    >
      <svg
        viewBox="0 0 24 24"
        class="size-10"
        fill="none"
        stroke="currentColor"
        stroke-width="3.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M9 5l7 7-7 7" />
      </svg>
    </NuxtLink>
  </nav>
</template>
