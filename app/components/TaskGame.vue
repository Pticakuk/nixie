<script setup lang="ts">
import type { Task } from '~~/shared/types/content'

const props = defineProps<{ task: Task }>()
const { state, riddle, status, correct, feedback, total, start, pickPicture, submitMaths }
  = useNixieGame(toRef(props, 'task'))
</script>

<template>
  <section class="flex w-full max-w-5xl flex-col items-center gap-6">
    <header class="flex animate-pop-in flex-col items-center gap-3">
      <h1 class="title-pop text-4xl text-white sm:text-5xl">
        {{ task.name }}
      </h1>
      <StarProgress
        :total="total"
        :filled="correct"
      />
    </header>

    <CartoonPuzzle
      :url="task.cartoonUrl"
      :title="task.name"
      :revealed="state?.revealed ?? []"
      :open="status === 'won'"
    />

    <Transition
      mode="out-in"
      enter-from-class="opacity-0 scale-90"
      enter-active-class="transition duration-300 ease-out"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="status === 'playing' && riddle"
        :key="riddle.id"
        class="mt-2 w-full"
      >
        <ReadingRound
          v-if="riddle.kind === 'reading'"
          :riddle="riddle"
          :options="state?.options ?? []"
          :feedback="feedback"
          @pick="pickPicture"
        />
        <MathsRound
          v-else
          :riddle="riddle"
          :feedback="feedback"
          @submit="submitMaths"
        />
      </div>

      <p
        v-else-if="status === 'won'"
        key="won"
        class="mt-4 animate-tada rounded-full bg-white px-8 py-3 text-3xl shadow-xl sm:text-4xl"
      >
        🎉 Ура! Дивись мультик!
      </p>

      <div
        v-else-if="status === 'lost'"
        key="lost"
        class="mt-4 flex flex-col items-center gap-5 rounded-[2rem] bg-white/90 px-10 py-8 shadow-xl"
      >
        <span
          class="animate-bob text-7xl"
          aria-hidden="true"
        >🙈</span>
        <p class="text-4xl">
          Спробуй ще раз!
        </p>
        <button
          type="button"
          class="btn-3d rounded-full bg-nixie-green px-10 py-4 text-3xl text-white"
          style="--tile: var(--color-nixie-green)"
          @click="start"
        >
          🔄 Ще раз
        </button>
      </div>
    </Transition>

    <ConfettiBurst v-if="status === 'won'" />
  </section>
</template>
