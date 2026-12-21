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
  /** Dates under the example: as many as the first number, the second number of them roll away or in (desert lessons 1–4) */
  objects?: boolean
}>()
defineEmits<{ pick: [value: number] }>()

const sign = computed(() => SIGNS[props.riddle.sign] ?? props.riddle.sign)

/** Only small «+» and «−» examples get the dates: more than ten would be counting, not a hint */
const dates = computed(() => {
  const { firstNumber: a, secondNumber: b, sign: s } = props.riddle
  if (!props.objects || (s !== '+' && s !== '-') || a + b > 12 || b > a + 1) return []
  if (s === '-') return Array.from({ length: a }, (_, i) => (i >= a - b ? 'away' : 'stay'))
  return [...Array.from({ length: a }, () => 'stay'), ...Array.from({ length: b }, () => 'in')]
})

/** The slot shows the picked number while the answer is being checked */
const picked = computed(() => props.feedback?.optionId)

const slotClass = computed(() => {
  if (props.feedback?.kind === 'wrong') return 'animate-shake border-solid border-red-400 bg-red-400 text-white'
  if (props.feedback) return 'animate-tada border-solid border-candy-green bg-candy-green text-white'
  return 'border-dashed border-white bg-white/60 text-nixie-ink'
})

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

    <!-- the hint: count with a finger what is left (rules: «Підказка плюс-мінус один») -->
    <div
      v-if="dates.length"
      class="-my-2 flex items-end justify-center gap-1 sm:gap-2"
      aria-hidden="true"
    >
      <svg
        v-for="(date, i) in dates"
        :key="`${riddle.id}-${i}`"
        viewBox="-12 -16 24 32"
        class="h-9 w-7 sm:h-14 sm:w-11"
        :class="date === 'away' ? 'animate-roll-away' : date === 'in' ? 'animate-roll-in' : ''"
      >
        <path
          d="M0 -14C9 -14 10 -6 10 2C10 10 6 14 0 14C-6 14 -10 10 -10 2C-10 -6 -9 -14 0 -14Z"
          fill="#a8622f"
          stroke="#7a4220"
          stroke-width="1.6"
        />
        <path
          d="M-4 -8Q-6 0 -3 8"
          stroke="#d08a52"
          stroke-width="2.4"
          fill="none"
          stroke-linecap="round"
        />
      </svg>
    </div>

    <NumberChoices
      :choices="choices"
      :feedback="feedback"
      :calm="calm"
      @pick="$emit('pick', $event)"
    />
  </div>
</template>
