<script setup lang="ts">
defineProps<{ total: number, filled: number }>()
</script>

<template>
  <div
    class="flex gap-1 rounded-full bg-white/70 px-4 py-1 shadow-md sm:gap-2"
    role="img"
    :aria-label="`Зірочок: ${filled} з ${total}`"
  >
    <span
      v-for="i in total"
      :key="i"
      class="inline-block text-3xl transition sm:text-4xl"
      :class="i <= filled ? 'animate-tada' : 'opacity-30 grayscale'"
    >⭐</span>
  </div>
</template>
