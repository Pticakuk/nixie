<script setup lang="ts">
/** The sounds switch, top right on every page (opposite the back button); the choice is remembered on the device */
const { muted, toggle } = useSounds()
</script>

<template>
  <button
    type="button"
    class="btn-3d fixed top-3 right-3 z-20 grid size-12 place-items-center rounded-full bg-white text-nixie-ink sm:top-4 sm:right-4 sm:size-16 short:top-2 short:right-2 short:size-11"
    style="--tile: #ffffff"
    :aria-label="muted ? 'Увімкнути звуки' : 'Вимкнути звуки'"
    :aria-pressed="!muted"
    @click="toggle"
  >
    <svg
      viewBox="0 0 24 24"
      class="size-7 sm:size-8"
      fill="none"
      stroke="currentColor"
      stroke-width="2.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path
        d="M4 9h3l5-4v14l-5-4H4z"
        fill="currentColor"
      />
      <template v-if="muted">
        <path d="M16 9l5 6M21 9l-5 6" />
      </template>
      <template v-else>
        <path d="M16 9.5a3.5 3.5 0 0 1 0 5" />
        <path d="M18.5 7a7 7 0 0 1 0 10" />
      </template>
    </svg>
  </button>
</template>
