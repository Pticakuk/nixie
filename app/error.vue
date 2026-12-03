<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
</script>

<template>
  <main class="flex min-h-dvh flex-col items-center justify-center gap-6 text-center text-white">
    <h1 class="text-4xl">
      {{ error.statusCode === 404 ? 'Такого завдання немає' : 'Щось пішло не так' }}
    </h1>
    <button
      type="button"
      class="text-2xl underline"
      @click="clearError({ redirect: '/' })"
    >
      На головну
    </button>
  </main>
</template>
