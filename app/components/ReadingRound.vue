<script setup lang="ts">
import type { PictureRiddle, ReadingRiddle } from '~~/shared/types/content'
import type { Feedback } from '~/composables/useNixieGame'

defineProps<{
  riddle: ReadingRiddle
  options: PictureRiddle[]
  feedback: Feedback | null
  /** «Let's read first» pause after rushed mistakes: the text glows, answers wait */
  calm?: boolean
}>()
defineEmits<{ pick: [option: PictureRiddle] }>()
</script>

<template>
  <div class="flex flex-col items-center gap-5 sm:gap-8 lg:gap-10 short:gap-3">
    <!-- the word is the focus of the round: a wide white card with a softly breathing glow -->
    <div :class="calm ? 'animate-calm' : 'animate-pop-in'">
      <div class="animate-halo rounded-[2rem] bg-white px-6 py-4 sm:rounded-[2.5rem] sm:px-12 sm:py-6 lg:min-w-lg short:rounded-3xl short:px-6 short:py-2">
        <div
          v-if="riddle.riddleLines.length"
          class="font-reading text-xl leading-snug font-bold whitespace-pre-line text-nixie-ink sm:text-3xl short:text-base short:leading-tight"
        >
          <p
            v-for="(line, i) in riddle.riddleLines"
            :key="i"
          >
            {{ line }}
          </p>
        </div>
        <SyllableWord
          v-else
          :word="riddle.question"
        />
      </div>
    </div>

    <PictureChoices
      :options="options"
      :feedback="feedback"
      :calm="calm"
      @pick="$emit('pick', $event)"
    />
  </div>
</template>
