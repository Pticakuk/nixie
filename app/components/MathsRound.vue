<script setup lang="ts">
import type { MathsRiddle } from '~~/shared/types/content'
import type { Feedback } from '~/composables/useNixieGame'

const MAX_DIGITS = 3
/** Child-friendly signs for display */
const SIGNS: Record<string, string> = { '-': '−', '*': '×', '/': ':' }

const props = defineProps<{ riddle: MathsRiddle, feedback: Feedback | null }>()
const emit = defineEmits<{ submit: [value: string] }>()

const value = ref('')
const sign = computed(() => SIGNS[props.riddle.sign] ?? props.riddle.sign)

function type(digit: string) {
  if (props.feedback || value.value.length >= MAX_DIGITS) return
  value.value = value.value === '0' ? digit : value.value + digit
}

function erase() {
  if (!props.feedback) value.value = value.value.slice(0, -1)
}

function submit() {
  if (!props.feedback && value.value) emit('submit', value.value)
}

/** A physical keyboard works too: digits, Backspace, Enter */
function onKeydown(event: KeyboardEvent) {
  if (/^\d$/.test(event.key)) type(event.key)
  else if (event.key === 'Backspace') erase()
  else if (event.key === 'Enter') submit()
  else return
  event.preventDefault()
}
onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))

const slotClass = computed(() => {
  if (props.feedback?.kind === 'correct') return 'animate-tada border-solid border-candy-green bg-candy-green text-white'
  if (props.feedback?.kind === 'wrong') return 'animate-shake border-solid border-red-400 bg-red-400 text-white'
  return 'border-dashed border-white bg-white/60 text-nixie-ink'
})

const NUMBER = 'tile-3d grid h-24 min-w-24 place-items-center rounded-3xl bg-(--tile) px-5 text-white text-shadow-md sm:h-32 sm:min-w-32'
</script>

<template>
  <div class="flex flex-col items-center gap-10">
    <div class="flex animate-pop-in flex-wrap items-center justify-center gap-3 font-reading text-6xl font-black sm:gap-5 sm:text-8xl">
      <span
        :class="NUMBER"
        style="--tile: var(--color-candy-blue)"
      >{{ riddle.firstNumber }}</span>
      <span class="grid size-16 place-items-center rounded-full bg-white text-5xl text-nixie-pink-deep shadow-lg sm:size-20 sm:text-6xl">{{ sign }}</span>
      <span
        :class="NUMBER"
        style="--tile: var(--color-candy-purple)"
      >{{ riddle.secondNumber }}</span>
      <span class="title-pop text-white">=</span>
      <span
        class="grid h-24 min-w-28 place-items-center rounded-3xl border-4 px-5 transition-colors duration-300 sm:h-32 sm:min-w-36"
        :class="slotClass"
        role="status"
        aria-live="polite"
        :aria-label="value ? `Відповідь ${value}` : 'Введи відповідь'"
      >
        <template v-if="value">{{ value }}</template>
        <span
          v-else
          class="animate-blink text-nixie-ink/40"
        >?</span>
      </span>
    </div>

    <NumPad
      :disabled="!!feedback"
      :can-submit="!!value"
      @digit="type"
      @erase="erase"
      @submit="submit"
    />
  </div>
</template>
