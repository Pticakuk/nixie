<script setup lang="ts">
/** A one-off confetti shower; rendered only on the client after the puzzle is solved. */
const COLORS = ['#ff8fb1', '#ffc94d', '#5dbbea', '#5fd197', '#b38cff', '#ffa26b']
const DURATION_MS = 5000

const pieces = Array.from({ length: 90 }, (_, i) => {
  const size = 8 + Math.random() * 8
  const round = Math.random() > 0.6
  return {
    id: i,
    round,
    style: {
      'left': `${Math.random() * 100}%`,
      'width': `${size}px`,
      'height': `${round ? size : size * 0.5}px`,
      'background': COLORS[i % COLORS.length],
      'animationDelay': `${Math.random() * 0.8}s`,
      '--fall': `${2.6 + Math.random() * 1.8}s`,
      '--drift': `${(Math.random() - 0.5) * 200}px`,
      '--spin': `${360 + Math.random() * 720}deg`,
    },
  }
})

const visible = ref(true)
let timer: ReturnType<typeof setTimeout> | undefined
onMounted(() => {
  timer = setTimeout(() => (visible.value = false), DURATION_MS)
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div
    v-if="visible"
    class="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    aria-hidden="true"
  >
    <span
      v-for="piece in pieces"
      :key="piece.id"
      class="absolute -top-4 block animate-confetti"
      :class="piece.round ? 'rounded-full' : 'rounded-xs'"
      :style="piece.style"
    />
  </div>
</template>
