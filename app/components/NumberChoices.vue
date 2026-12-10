<script setup lang="ts">
import type { Feedback } from '~/composables/useNixieGame'

/** Round number buttons to pick an answer from: shared by the maths examples and «Порахуй» */
const props = defineProps<{
  /** Numbers to pick from (includes the right one) */
  choices: number[]
  feedback: Feedback | null
  /** «Let's count first» pause: answers wait */
  calm?: boolean
}>()
defineEmits<{ pick: [value: number] }>()

/** Same feedback as the reading pictures: tada for the right number, a shake for a wrong one; the right one stays hidden */
function wrapperClass(value: number) {
  const f = props.feedback
  if (!f) return 'animate-pop-in'
  if (f.optionId === String(value)) return f.kind === 'correct' ? 'animate-tada' : 'animate-shake'
  return f.kind === 'correct' ? 'opacity-50 transition-opacity duration-300' : ''
}

function ringClass(value: number) {
  const f = props.feedback
  if (f?.optionId === String(value)) return f.kind === 'correct' ? 'ring-candy-green' : 'ring-red-400'
  return 'ring-white'
}
</script>

<template>
  <!-- relative z-10: above the riddle card's glow once the pop-in transform is gone -->
  <div
    class="relative z-10 flex flex-wrap justify-center gap-3 sm:gap-6 short:gap-3"
    role="group"
    aria-label="Варіанти відповіді"
  >
    <div
      v-for="(value, i) in choices"
      :key="value"
      :class="wrapperClass(value)"
      :style="feedback ? undefined : { animationDelay: `${150 + i * 70}ms` }"
    >
      <button
        type="button"
        class="btn-3d grid size-18 place-items-center rounded-full bg-(--tile) font-reading text-4xl font-black text-white ring-4 text-shadow-md transition-[box-shadow,transform] sm:size-32 sm:text-7xl short:size-16 short:text-4xl"
        :class="ringClass(value)"
        :style="{ '--tile': candyColor(i + 2) }"
        :disabled="!!feedback || calm"
        :aria-label="`Відповідь ${value}`"
        @click="$emit('pick', value)"
      >
        {{ value }}
      </button>
    </div>
  </div>
</template>
