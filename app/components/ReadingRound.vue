<script setup lang="ts">
import type { ReadingRiddle } from '~~/shared/types/content'
import type { Feedback } from '~/composables/useNixieGame'

const props = defineProps<{
  riddle: ReadingRiddle
  options: ReadingRiddle[]
  feedback: Feedback | null
}>()
defineEmits<{ pick: [option: ReadingRiddle] }>()

/** Words are stored with syllables split by hyphens: "со-ба-ка" */
const syllables = computed(() => props.riddle.question.split('-').map(s => s.trim()).filter(Boolean))

const wordSize = computed(() => {
  const letters = syllables.value.join('').length
  if (letters > 9) return 'text-5xl sm:text-7xl'
  if (letters > 6) return 'text-6xl sm:text-8xl'
  return 'text-7xl sm:text-9xl'
})

/** Animation of the card wrapper: pop in, then tada/shake for the picked one */
function wrapperClass(option: ReadingRiddle) {
  const f = props.feedback
  if (!f) return 'animate-pop-in'
  if (f.optionId === option.id) return f.kind === 'correct' ? 'animate-tada' : 'animate-shake'
  if (f.kind === 'wrong' && option.id === props.riddle.id) return 'animate-tada'
  return 'opacity-50 transition-opacity duration-300'
}

/** Coloured ring: green for the right picture, red for a wrong pick */
function ringClass(option: ReadingRiddle) {
  const f = props.feedback
  if (f && option.id === props.riddle.id) return 'ring-candy-green'
  if (f?.optionId === option.id) return 'ring-red-400'
  return 'ring-white'
}
</script>

<template>
  <div class="flex flex-col items-center gap-8">
    <div class="animate-pop-in rounded-[2rem] bg-white/95 px-8 py-5 shadow-xl ring-4 ring-white/70 sm:px-12 sm:py-6">
      <div
        v-if="riddle.riddleLines.length"
        class="font-reading text-2xl leading-snug font-bold whitespace-pre-line text-nixie-ink sm:text-3xl"
      >
        <p
          v-for="(line, i) in riddle.riddleLines"
          :key="i"
        >
          {{ line }}
        </p>
      </div>
      <p
        v-else
        class="font-reading leading-none font-black tracking-wide"
        :class="wordSize"
      >
        <template
          v-for="(syllable, i) in syllables"
          :key="i"
        >
          <span
            v-if="i"
            class="text-nixie-ink/25"
          >-</span>
          <span :class="i % 2 ? 'text-syllable-b' : 'text-syllable-a'">{{ syllable }}</span>
        </template>
      </p>
    </div>

    <div class="grid w-full max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
      <div
        v-for="(option, i) in options"
        :key="option.id"
        :class="wrapperClass(option)"
        :style="feedback ? undefined : { animationDelay: `${i * 60}ms` }"
      >
        <button
          type="button"
          class="btn-3d block aspect-square w-full overflow-hidden rounded-3xl bg-white p-2 ring-4 transition-[box-shadow,transform]"
          :class="ringClass(option)"
          style="--tile: #ffffff"
          :disabled="!!feedback"
          :aria-label="option.answer?.title || 'Картинка'"
          @click="$emit('pick', option)"
        >
          <img
            v-if="option.answer"
            :src="option.answer.url"
            :alt="option.answer.title"
            class="size-full rounded-2xl object-contain"
            draggable="false"
            decoding="async"
          >
        </button>
      </div>
    </div>
  </div>
</template>
