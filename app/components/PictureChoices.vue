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

/**
 * Always two rows, so the answers fit under the riddle without scrolling even on a phone:
 * 5–6 pictures (riddle lessons) in an even 3 × 2 grid, 7–8 in 4 × 2. A phone held sideways has little height,
 * so the grid is narrower there (smaller tiles).
 */
const gridClass = computed(() => (props.options.length === 5 || props.options.length === 6
  ? 'grid-cols-3 max-w-sm sm:max-w-md lg:max-w-xl short:max-w-xs'
  : 'grid-cols-4 sm:max-w-2xl short:max-w-md'))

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
  <!--
    relative z-10: always above the riddle card's pink glow. After a pick the other answers drop their pop-in transform
    and fall back to normal flow, which paints under the still-transformed card, so its glow spread over them.
  -->
  <div
    class="relative z-10 grid w-full gap-2.5 sm:gap-4 lg:gap-5 short:gap-2.5"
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
        class="btn-3d block aspect-square w-full overflow-hidden rounded-2xl bg-white p-1.5 ring-4 transition-[box-shadow,transform] sm:rounded-3xl sm:p-2"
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
          class="size-full rounded-xl object-contain sm:rounded-2xl"
          draggable="false"
          decoding="async"
        >
      </button>
    </div>
  </div>
</template>
