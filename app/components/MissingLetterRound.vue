<script setup lang="ts">
import type { SpellingRiddle } from '~~/shared/types/content'
import type { Feedback } from '~/composables/useNixieGame'

/**
 * «Збери слово», level 2 «Додай букву»: a picture, the word with one empty slot («к _ т») and 3–4 letters.
 * One try, like a picture answer: the right letter lands in the slot with a tada; a wrong one shows red in the slot
 * and shakes, the right letter is not revealed (the word comes round again).
 */
const props = defineProps<{
  riddle: SpellingRiddle
  feedback: Feedback | null
  /** «Read first» pause after rushed mistakes: the word glows, letters wait */
  calm?: boolean
}>()
defineEmits<{ pick: [letter: string] }>()

const gap = computed(() => parseGap(props.riddle.gap))
const letters = ref<string[]>([])
// mixed on the client only, like the game itself (SSR shuffling would not match hydration)
onMounted(() => (letters.value = letterChoices(props.riddle)))

const picked = computed(() => props.feedback?.optionId)

const slotClass = computed(() => {
  if (props.feedback?.kind === 'wrong') return 'animate-shake border-solid border-red-400 bg-red-400 text-white'
  if (props.feedback) return 'animate-tada border-solid border-candy-green bg-candy-green text-white'
  return 'border-dashed border-nixie-ink/30 bg-nixie-ink/5'
})

/** Same feedback as the other rounds: tada for the right letter, a shake for a wrong one */
function wrapperClass(letter: string) {
  const f = props.feedback
  if (!f) return 'animate-pop-in'
  if (f.optionId === letter) return f.kind === 'correct' ? 'animate-tada' : 'animate-shake'
  return f.kind === 'correct' ? 'opacity-50 transition-opacity duration-300' : ''
}

function ringClass(letter: string) {
  const f = props.feedback
  if (f?.optionId === letter) return f.kind === 'correct' ? 'ring-candy-green' : 'ring-red-400'
  return 'ring-white'
}
</script>

<template>
  <div class="flex flex-col items-center gap-8 lg:gap-10">
    <div
      class="flex flex-col items-center gap-5"
      :class="calm ? 'animate-calm' : 'animate-pop-in'"
    >
      <img
        v-if="riddle.answer"
        :src="riddle.answer.url"
        :alt="riddle.answer.title"
        class="size-32 object-contain drop-shadow-lg sm:size-40"
        draggable="false"
      >

      <!-- the word with its gap: a fixed-size slot, so the word does not move when a letter lands in it -->
      <p
        v-if="gap"
        class="flex animate-halo items-center gap-1 rounded-[2.5rem] bg-white px-10 py-5 font-reading text-6xl leading-none font-black text-nixie-ink sm:px-14 sm:text-7xl"
      >
        <span v-if="gap.before">{{ shownLetters(gap.before) }}</span>
        <span
          class="mx-1 grid h-20 w-16 place-items-center rounded-2xl border-4 transition-colors duration-300 sm:h-24 sm:w-20"
          :class="slotClass"
          role="status"
          aria-live="polite"
          :aria-label="picked ? `Буква ${picked}` : 'Пропущена буква'"
        >
          <span
            v-if="picked"
            class="glyph-center"
          >{{ shownLetters(picked) }}</span>
          <span
            v-else
            class="animate-blink text-nixie-ink/40"
          >?</span>
        </span>
        <span v-if="gap.after">{{ shownLetters(gap.after) }}</span>
      </p>
    </div>

    <div
      class="flex flex-wrap justify-center gap-4 sm:gap-6"
      role="group"
      aria-label="Букви"
    >
      <div
        v-for="(letter, i) in letters"
        :key="letter"
        :class="wrapperClass(letter)"
        :style="feedback ? undefined : { animationDelay: `${150 + i * 70}ms` }"
      >
        <button
          type="button"
          class="btn-3d grid size-24 place-items-center rounded-full bg-(--tile) font-reading text-6xl font-black text-white ring-4 text-shadow-md transition-[box-shadow,transform] sm:size-28 sm:text-7xl"
          :class="ringClass(letter)"
          :style="{ '--tile': candyColor(i + 2) }"
          :disabled="!!feedback || calm"
          :aria-label="`Буква ${letter}`"
          @click="$emit('pick', letter)"
        >
          <span class="glyph-center">{{ shownLetters(letter) }}</span>
        </button>
      </div>
    </div>
  </div>
</template>
