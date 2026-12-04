<script setup lang="ts">
import type { ReadingRiddle } from '~~/shared/types/content'
import type { Feedback } from '~/composables/useNixieGame'

const props = defineProps<{
  riddle: ReadingRiddle
  options: ReadingRiddle[]
  feedback: Feedback | null
  /** «Let's read first» pause after rushed mistakes: the text glows, answers wait */
  calm?: boolean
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

/** 5–6 pictures (riddle lessons) sit in an even 3 × 2 grid instead of a ragged 4 + 2 */
const gridClass = computed(() => (props.options.length === 5 || props.options.length === 6
  ? 'sm:grid-cols-3 lg:max-w-xl'
  : 'sm:grid-cols-4 lg:max-w-2xl'))

/**
 * Animation of the card wrapper: pop in; tada for the right pick, a shake for a wrong one.
 * A wrong pick does not reveal the right picture: the riddle comes round again and the child should read it then.
 */
function wrapperClass(option: ReadingRiddle) {
  const f = props.feedback
  if (!f) return 'animate-pop-in'
  if (f.optionId === option.id) return f.kind === 'correct' ? 'animate-tada' : 'animate-shake'
  return f.kind === 'correct' ? 'opacity-50 transition-opacity duration-300' : ''
}

/** Coloured ring: green for a right pick, red for a wrong one — clear, no guessing what happened */
function ringClass(option: ReadingRiddle) {
  const f = props.feedback
  if (f?.optionId === option.id) return f.kind === 'correct' ? 'ring-candy-green' : 'ring-red-400'
  return 'ring-white'
}
</script>

<template>
  <div class="flex flex-col items-center gap-8 lg:gap-10">
    <!-- the word is the focus of the round: a wide white card with a softly breathing glow -->
    <div :class="calm ? 'animate-calm' : 'animate-pop-in'">
      <div class="animate-halo rounded-[2.5rem] bg-white px-10 py-6 sm:px-14 sm:py-8 lg:min-w-lg">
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
    </div>

    <!-- answers a step smaller than the word on desktop, so the word stays the main thing -->
    <div
      class="grid w-full max-w-4xl grid-cols-2 gap-4 sm:gap-6 lg:gap-5"
      :class="gridClass"
    >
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
          :disabled="!!feedback || calm"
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
