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
  <div class="flex flex-col items-center gap-8 lg:gap-10">
    <div
      class="flex items-center gap-5 sm:gap-8"
      :class="calm ? 'animate-calm' : 'animate-pop-in'"
    >
      <div class="flex animate-halo flex-col items-center gap-2 rounded-[2.5rem] bg-white px-10 py-6 sm:px-14 sm:py-8">
        <SyllableWord
          :word="riddle.word"
          compact
        />
        <p
          v-if="solved && riddle.translation"
          class="animate-pop-in text-3xl text-nixie-ink/70"
        >
          {{ riddle.translation }}
        </p>
      </div>
      <!-- the speaker stands apart, on the right: the child can listen again whenever they want -->
      <button
        type="button"
        class="btn-3d grid size-20 shrink-0 place-items-center rounded-full bg-candy-blue text-4xl sm:size-24 sm:text-5xl"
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
