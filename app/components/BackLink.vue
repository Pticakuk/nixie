<script setup lang="ts">
defineProps<{ to: string }>()
</script>

<template>
  <NuxtLink
    :to="to"
    class="btn-3d fixed top-3 left-3 z-20 grid size-12 place-items-center rounded-full bg-white text-nixie-ink sm:top-4 sm:left-4 sm:size-16 short:top-2 short:left-2 short:size-11"
    style="--tile: #ffffff"
    aria-label="Назад"
  >
    <svg
      viewBox="0 0 24 24"
      class="size-7 sm:size-8"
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
