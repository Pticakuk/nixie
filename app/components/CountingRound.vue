<script setup lang="ts">
import type { CountingRiddle } from '~~/shared/types/content'
import type { Feedback } from '~/composables/useNixieGame'

/**
 * «Порахуй» — maths for the youngest, before any sums: the picture is shown `count` times and the child picks the number.
 * Rows of five, the second one starting under the first (like a ten-frame), so «five and three more» can be seen.
 */
const props = defineProps<{
  riddle: CountingRiddle
  choices: number[]
  feedback: Feedback | null
  calm?: boolean
}>()
defineEmits<{ pick: [value: number] }>()

const columns = computed(() => Math.min(props.riddle.count, 5))
const solved = computed(() => props.feedback?.kind === 'correct')
</script>

<template>
  <div class="flex flex-col items-center gap-6 sm:gap-10 short:gap-4">
    <div :class="calm ? 'animate-calm' : 'animate-pop-in'">
      <div
        class="grid gap-2 rounded-[2rem] bg-white px-4 py-3 shadow-xl sm:gap-4 sm:rounded-[2.5rem] sm:px-8 sm:py-6 short:gap-1.5 short:px-4 short:py-2"
        :style="{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }"
        role="img"
        :aria-label="`Скільки тут: ${riddle.picture.title}?`"
      >
        <img
          v-for="i in riddle.count"
          :key="i"
          :src="riddle.picture.url"
          alt=""
          class="size-12 object-contain sm:size-20 short:size-11"
          :class="solved ? 'animate-tada' : 'animate-pop-in'"
          :style="{ animationDelay: `${solved ? 0 : (i - 1) * 60}ms` }"
          draggable="false"
        >
      </div>
    </div>

    <NumberChoices
      :choices="choices"
      :feedback="feedback"
      :calm="calm"
      @pick="$emit('pick', $event)"
    />
  </div>
</template>
