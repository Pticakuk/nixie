<script setup lang="ts">
/** Slowly floating blurred bubbles and sparkles behind every screen. */
const BUBBLES = [
  { class: '-top-24 -left-16 size-72 bg-candy-yellow', duration: 16, delay: 0 },
  { class: 'top-1/3 -right-24 size-80 bg-candy-blue', duration: 19, delay: 4 },
  { class: '-bottom-28 left-1/4 size-96 bg-candy-purple', duration: 22, delay: 8 },
  { class: 'top-2/3 -left-20 size-64 bg-candy-green', duration: 18, delay: 2 },
  { class: 'top-10 right-1/4 size-48 bg-white', duration: 14, delay: 6 },
]

const SPARKLES = [
  { char: '✨', top: '12%', left: '8%', delay: 0 },
  { char: '⭐', top: '22%', left: '88%', delay: 1.2 },
  { char: '✨', top: '78%', left: '92%', delay: 0.6 },
  { char: '💫', top: '85%', left: '6%', delay: 1.8 },
  { char: '⭐', top: '55%', left: '3%', delay: 2.4 },
]
</script>

<template>
  <div
    class="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    aria-hidden="true"
  >
    <div
      v-for="(bubble, i) in BUBBLES"
      :key="`b${i}`"
      class="absolute animate-float rounded-full opacity-40 blur-3xl"
      :class="bubble.class"
      :style="{ animationDuration: `${bubble.duration}s`, animationDelay: `-${bubble.delay}s` }"
    />
    <span
      v-for="(sparkle, i) in SPARKLES"
      :key="`s${i}`"
      class="absolute animate-bob text-2xl opacity-60 sm:text-3xl"
      :style="{ top: sparkle.top, left: sparkle.left, animationDelay: `${sparkle.delay}s` }"
    >{{ sparkle.char }}</span>
  </div>
</template>
