<script setup lang="ts">
import type { ListeningRiddle, PictureRiddle } from '~~/shared/types/content'
import type { Feedback } from '~/composables/useNixieGame'

/**
 * Listening (English): the word is said as soon as the round appears and is shown by syllables;
 * the speaker button says it again — normal, then slower, then normal… (like Google Translate).
 * After the right answer the Ukrainian translation appears and the word is said once more.
 */
const props = defineProps<{
  riddle: ListeningRiddle
  options: PictureRiddle[]
  feedback: Feedback | null
  /** «Let's listen first» pause after rushed mistakes: the word is said again and glows, answers wait */
  calm?: boolean
}>()
defineEmits<{ pick: [option: PictureRiddle] }>()

const presses = ref(0)

function play() {
  void sayWord(props.riddle.word, { slow: isSlowPress(presses.value), audioUrl: props.riddle.audioUrl })
  presses.value++
}

const solved = computed(() => props.feedback?.kind === 'correct')

/** The translation shares the card with the word: long ones («маленький ведмідь») get smaller so the card stays on screen */
const translationSize = computed(() => {
  const letters = props.riddle.translation?.replace(/\s/g, '').length ?? 0
  if (letters > 12) return 'text-2xl sm:text-4xl short:text-2xl'
  if (letters > 7) return 'text-3xl sm:text-5xl short:text-3xl'
  return 'text-5xl sm:text-7xl short:text-4xl'
})

onMounted(play)
onBeforeUnmount(stopSpeaking)
watch(solved, now => now && void sayWord(props.riddle.word, { audioUrl: props.riddle.audioUrl }))
watch(() => props.calm, (now) => {
  if (!now) return
  presses.value = 0
  play()
})
</script>

<template>
  <div class="flex flex-col items-center gap-5 sm:gap-8 lg:gap-10 short:gap-3">
    <div
      class="flex items-center gap-3 sm:gap-8 short:gap-4"
      :class="calm ? 'animate-calm' : 'animate-pop-in'"
    >
      <!-- the word and its translation share one place: after the right answer the word turns into the translation.
           Both stay in the same grid cell (the hidden one invisible), so the card keeps the size of the wider one -->
      <div class="grid animate-halo place-items-center rounded-[2rem] bg-white px-6 py-4 sm:rounded-[2.5rem] sm:px-14 sm:py-8 short:rounded-3xl short:px-6 short:py-2">
        <div
          class="col-start-1 row-start-1"
          :class="{ invisible: solved && riddle.translation }"
        >
          <SyllableWord
            :word="riddle.word"
            compact
          />
        </div>
        <p
          v-if="riddle.translation"
          class="col-start-1 row-start-1 font-reading font-bold whitespace-nowrap text-nixie-ink"
          :class="[translationSize, solved ? 'animate-pop-in' : 'invisible']"
        >
          {{ riddle.translation }}
        </p>
      </div>
      <!-- the speaker stands apart, on the right: the child can listen again whenever they want -->
      <button
        type="button"
        class="btn-3d grid size-16 shrink-0 place-items-center rounded-full bg-candy-blue text-3xl sm:size-24 sm:text-5xl short:size-14 short:text-3xl"
        style="--tile: var(--color-candy-blue)"
        aria-label="Прослухати слово"
        @click="play"
      >
        🔊
      </button>
    </div>

    <PictureChoices
      :options="options"
      :feedback="feedback"
      :calm="calm"
      @pick="$emit('pick', $event)"
    />
  </div>
</template>
