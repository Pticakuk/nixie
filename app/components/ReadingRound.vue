<script setup lang="ts">
import type { ReadingRiddle } from '~~/shared/types/content'

defineProps<{ riddle: ReadingRiddle, options: ReadingRiddle[] }>()
defineEmits<{ pick: [option: ReadingRiddle] }>()
</script>

<template>
  <div class="reading-round">
    <div class="active-riddle my-6 text-nixie-ink">
      <div
        v-if="riddle.riddleLines.length"
        class="active-riddle__text font-sans text-2xl font-black whitespace-pre-line sm:text-4xl"
      >
        <p
          v-for="(line, i) in riddle.riddleLines"
          :key="i"
        >
          {{ line }}
        </p>
      </div>
      <h1
        v-else
        class="active-riddle__question font-sans text-7xl sm:text-9xl"
      >
        {{ riddle.question }}
      </h1>
    </div>

    <div class="riddles mx-auto flex max-w-[1000px] flex-wrap items-center justify-center">
      <button
        v-for="option in options"
        :key="option.id"
        type="button"
        class="riddle relative m-3 size-36 cursor-pointer overflow-hidden transition duration-500 hover:shadow-[0_0_10px_brown] sm:m-5 sm:size-48"
        :aria-label="option.answer?.title || 'Картинка'"
        @click="$emit('pick', option)"
      >
        <img
          v-if="option.answer"
          :src="option.answer.url"
          :alt="option.answer.title"
          class="absolute top-1/2 left-1/2 w-full -translate-1/2"
          draggable="false"
        >
      </button>
    </div>
  </div>
</template>
