<script setup lang="ts">
defineProps<{ to: string }>()
</script>

<template>
  <NuxtLink
    :to="to"
    class="btn-3d fixed top-4 left-4 z-20 grid size-14 place-items-center rounded-full bg-white text-nixie-ink sm:size-16"
    style="--tile: #ffffff"
    aria-label="Назад"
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
</template>
