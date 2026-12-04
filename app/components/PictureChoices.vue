<script setup lang="ts">
import type { PictureRiddle } from '~~/shared/types/content'
import type { Feedback } from '~/composables/useNixieGame'

/** The picture answers of a reading or listening round */
const props = defineProps<{
  options: PictureRiddle[]
  feedback: Feedback | null
  /** Answers wait during the «read / listen first» pause */
  calm?: boolean
}>()
defineEmits<{ pick: [option: PictureRiddle] }>()

/** 5–6 pictures (riddle lessons) sit in an even 3 × 2 grid instead of a ragged 4 + 2 */
const gridClass = computed(() => (props.options.length === 5 || props.options.length === 6
  ? 'sm:grid-cols-3 lg:max-w-xl'
  : 'sm:grid-cols-4 lg:max-w-2xl'))

/**
 * Animation of the card wrapper: pop in; tada for the right pick, a shake for a wrong one.
 * A wrong pick does not reveal the right picture: the riddle comes round again and the child should answer it then.
 */
function wrapperClass(option: PictureRiddle) {
  const f = props.feedback
  if (!f) return 'animate-pop-in'
  if (f.optionId === option.id) return f.kind === 'correct' ? 'animate-tada' : 'animate-shake'
  return f.kind === 'correct' ? 'opacity-50 transition-opacity duration-300' : ''
}

/** Coloured ring: green for a right pick, red for a wrong one — clear, no guessing what happened */
function ringClass(option: PictureRiddle) {
  const f = props.feedback
  if (f?.optionId === option.id) return f.kind === 'correct' ? 'ring-candy-green' : 'ring-red-400'
  return 'ring-white'
}
</script>

<template>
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
</template>
