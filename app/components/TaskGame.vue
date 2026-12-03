<script setup lang="ts">
import type { Task } from '~~/shared/types/content'

const props = defineProps<{ task: Task }>()
const { state, riddle, status, start, pickPicture, submitMaths } = useNixieGame(toRef(props, 'task'))
</script>

<template>
  <section class="task w-full">
    <h1 class="mb-4 text-2xl">
      {{ task.name }}
    </h1>

    <CartoonPuzzle
      :url="task.cartoonUrl"
      :title="task.name"
      :revealed="state?.revealed ?? []"
      :open="status === 'won'"
    />

    <Transition
      leave-active-class="transition-all duration-[2000ms]"
      leave-to-class="opacity-0 max-h-0"
    >
      <div
        v-if="status === 'playing' && riddle"
        class="riddles-wrap max-h-[1000px] overflow-hidden"
      >
        <ReadingRound
          v-if="riddle.kind === 'reading'"
          :riddle="riddle"
          :options="state?.options ?? []"
          @pick="pickPicture"
        />
        <MathsRound
          v-else
          :riddle="riddle"
          @submit="submitMaths"
        />
      </div>
    </Transition>

    <div
      v-if="status === 'lost'"
      class="mt-10 flex flex-col items-center gap-6 text-3xl text-white"
    >
      <p>Спробуй ще раз!</p>
      <button
        type="button"
        class="rounded-md bg-nixie-green px-10 py-3 text-white shadow-[2px_2px_10px_#777] hover:bg-nixie-green-light"
        @click="start"
      >
        Ще раз
      </button>
    </div>
  </section>
</template>
