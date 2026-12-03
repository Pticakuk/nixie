<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
</script>

<template>
  <NuxtLayout>
    <div class="flex animate-pop-in flex-col items-center gap-6 rounded-[2rem] bg-white/90 px-10 py-10 shadow-xl">
      <span
        class="inline-block animate-bob text-7xl"
        aria-hidden="true"
      >{{ error.statusCode === 404 ? '🔍' : '😿' }}</span>
      <h1 class="text-4xl">
        {{ error.statusCode === 404 ? 'Такого завдання немає' : 'Щось пішло не так' }}
      </h1>
      <button
        type="button"
        class="btn-3d rounded-full bg-candy-pink px-8 py-3 text-2xl text-white"
        style="--tile: var(--color-candy-pink)"
        @click="clearError({ redirect: '/' })"
      >
        🏠 На головну
      </button>
    </div>
  </NuxtLayout>
</template>
