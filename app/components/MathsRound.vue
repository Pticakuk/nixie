<script setup lang="ts">
import type { MathsRiddle } from '~~/shared/types/content'
import type { Feedback } from '~/composables/useNixieGame'

/** Child-friendly signs for display */
const SIGNS: Record<string, string> = { '-': '−', '*': '×', '/': ':' }

const props = defineProps<{
  riddle: MathsRiddle
  /** Numbers to pick from (includes the right one) */
  choices: number[]
  feedback: Feedback | null
  /** «Let's count first» pause after rushed mistakes: the example glows, answers wait */
  calm?: boolean
}>()
defineEmits<{ pick: [value: number] }>()

const sign = computed(() => SIGNS[props.riddle.sign] ?? props.riddle.sign)

/** The slot shows the picked number while the answer is being checked */
const picked = computed(() => props.feedback?.optionId)

const slotClass = computed(() => {
  if (props.feedback?.kind === 'wrong') return 'animate-shake border-solid border-red-400 bg-red-400 text-white'
  if (props.feedback) return 'animate-tada border-solid border-candy-green bg-candy-green text-white'
  return 'border-dashed border-white bg-white/60 text-nixie-ink'
})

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

/** Phones (and phones held sideways, `short:`) get smaller tiles so «12 − 3 = ?» stays on one line */
const NUMBER = 'tile-3d grid h-16 min-w-16 place-items-center rounded-2xl bg-(--tile) px-3 text-white text-shadow-md sm:h-32 sm:min-w-32 sm:rounded-3xl sm:px-5 short:h-16 short:min-w-16 short:rounded-2xl short:px-3'
</script>

<template>
  <div class="flex flex-col items-center gap-6 sm:gap-10 short:gap-4">
    <div
      class="flex flex-wrap items-center justify-center gap-2 font-reading text-4xl font-black sm:gap-5 sm:text-8xl short:gap-2 short:text-4xl"
      :class="calm ? 'animate-calm' : 'animate-pop-in'"
    >
      <span
        :class="NUMBER"
        style="--tile: var(--color-candy-blue)"
      >{{ riddle.firstNumber }}</span>
      <span class="grid size-11 place-items-center rounded-full bg-white text-3xl text-nixie-pink-deep shadow-lg sm:size-20 sm:text-6xl short:size-11 short:text-3xl">{{ sign }}</span>
      <span
        :class="NUMBER"
        style="--tile: var(--color-candy-purple)"
      >{{ riddle.secondNumber }}</span>
      <span class="title-pop text-white">=</span>
      <!-- Fixed width that fits two digits: the slot must not grow when the answer appears, or the whole row jumps -->
      <span
        class="grid h-16 w-20 place-items-center rounded-2xl border-4 transition-colors duration-300 sm:h-32 sm:w-44 sm:rounded-3xl short:h-16 short:w-20 short:rounded-2xl"
        :class="slotClass"
        role="status"
        aria-live="polite"
        :aria-label="picked ? `Відповідь ${picked}` : 'Обери відповідь'"
      >
        <template v-if="picked">{{ picked }}</template>
        <span
          v-else
          class="animate-blink text-nixie-ink/40"
        >?</span>
      </span>
    </div>

    <div
      class="flex flex-wrap justify-center gap-3 sm:gap-6 short:gap-3"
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
  </div>
</template>
