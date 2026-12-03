<script setup lang="ts">
/**
 * Lesson progress as a little path to the cartoon: one stepping stone per riddle, a bunny hops
 * onto the next stone after every right answer, the cartoon 🎬 waits at the end.
 * Stones take the puzzle-piece colours, so the path and the falling pieces read as one story.
 * (Stars were dropped: kids read them as a grade or a level, not as "riddles left".)
 */
const props = defineProps<{ total: number, filled: number }>()

/** Cell width in rem: start spot, the stones, the finish — the bunny moves cell by cell */
const CELL = 2.1
const bunnyLeft = computed(() => `${(Math.min(props.filled, props.total) + 0.5) * CELL}rem`)

function stoneStyle(i: number) {
  const [light, base] = PIECE_COLORS[i % PIECE_COLORS.length]!
  return { background: `radial-gradient(circle at 35% 30%, ${light}, ${base})` }
}
</script>

<template>
  <div
    class="rounded-full bg-white/60 px-3 pt-8 pb-2 shadow-md"
    role="progressbar"
    :aria-valuemin="0"
    :aria-valuemax="total"
    :aria-valuenow="filled"
    :aria-label="`Відгадано ${filled} з ${total}`"
  >
    <div
      class="relative flex items-center"
      :style="{ width: `${(total + 2) * CELL}rem` }"
    >
      <!-- the path itself -->
      <span
        class="absolute inset-x-3 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-nixie-ink/15"
        aria-hidden="true"
      />

      <span
        class="relative grid h-8 shrink-0 place-items-center"
        :style="{ width: `${CELL}rem` }"
        aria-hidden="true"
      >
        <span class="size-2 rounded-full bg-nixie-ink/20" />
      </span>

      <span
        v-for="i in total"
        :key="i"
        class="relative grid h-8 shrink-0 place-items-center"
        :style="{ width: `${CELL}rem` }"
        aria-hidden="true"
      >
        <span
          class="block size-5 rounded-full transition-all duration-500"
          :class="i <= filled ? 'scale-110 shadow-sm ring-2 ring-white' : 'bg-nixie-ink/10'"
          :style="i <= filled ? stoneStyle(i - 1) : undefined"
        />
      </span>

      <span
        class="relative grid h-8 shrink-0 place-items-center text-2xl"
        :class="{ 'animate-bob': filled >= total }"
        :style="{ width: `${CELL}rem` }"
        aria-hidden="true"
      >🎬</span>

      <!-- the bunny: slides to the next cell, the inner span replays the hop on every step -->
      <span
        class="absolute bottom-4 -translate-x-1/2 transition-[left] duration-500 ease-out"
        :style="{ left: bunnyLeft }"
        aria-hidden="true"
      >
        <span
          :key="filled"
          class="inline-block text-3xl"
          :class="{ 'animate-hop': filled > 0 }"
        >🐰</span>
      </span>
    </div>
  </div>
</template>
