<script setup lang="ts">
import type { Task } from '~~/shared/types/content'

const props = defineProps<{ task: Task }>()
const { state, riddle, status, correct, feedback, total, start, pickPicture, pickNumber }
  = useNixieGame(toRef(props, 'task'))

/**
 * The cartoon is the prize: while playing it sits in the left column under the progress; on a win the layout
 * collapses into one column and the cartoon glides to the middle and grows.
 * FLIP: remember where it was, switch the layout, then animate from the old spot to the new one.
 */
const prize = useTemplateRef<HTMLElement>('prize')
const prizeLayout = ref(false)

watch(status, async (now) => {
  const el = prize.value
  if (now !== 'won' || !el) {
    prizeLayout.value = false
    return
  }
  const from = el.getBoundingClientRect()
  prizeLayout.value = true
  await nextTick()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const to = el.getBoundingClientRect()
  const dx = from.left + from.width / 2 - (to.left + to.width / 2)
  const dy = from.top - to.top
  if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return
  el.animate(
    [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }],
    { duration: 900, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
  )
})
</script>

<template>
  <!--
    Desktop (lg+): a narrow left column with the lesson info, the progress trail and under it the
    cartoon puzzle (the motivator); the riddle and its answers take the rest, so everything fits one
    screen. After a win it is one column with the cartoon in the middle.
    Narrower screens keep the single column.
  -->
  <section
    class="flex w-full flex-col items-center gap-6"
    :class="prizeLayout
      ? 'max-w-5xl'
      : 'max-w-5xl lg:grid lg:max-w-6xl lg:grid-cols-[22rem_minmax(0,1fr)] lg:items-center lg:gap-12'"
  >
    <aside class="flex w-full flex-col items-center gap-4 lg:gap-5">
      <header class="flex animate-pop-in flex-col items-center gap-3">
        <h1 class="title-pop text-center text-4xl text-white sm:text-5xl">
          {{ task.name }}
        </h1>
        <LevelBadge
          v-if="task.category"
          :category="task.category.slug"
          :level="task.level"
        />
        <TrailProgress
          :total="total"
          :filled="correct"
        />
      </header>

      <div
        ref="prize"
        class="w-full transition-[max-width] duration-1000 ease-out"
        :class="prizeLayout ? 'max-w-3xl' : 'max-w-xl lg:max-w-none'"
      >
        <CartoonPuzzle
          :url="task.cartoonUrl"
          :title="task.name"
          :revealed="state?.revealed ?? []"
          :open="status === 'won'"
        />
      </div>
    </aside>

    <!-- When the game ends the last riddle disappears at once (no leave animation), so the layout
         does not shift under the prize animation; won / lost cards have their own entrance. -->
    <Transition
      mode="out-in"
      :css="status === 'playing'"
      enter-from-class="opacity-0 scale-90"
      enter-active-class="transition duration-300 ease-out"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="status === 'playing' && riddle"
        :key="riddle.id"
        class="mt-2 w-full lg:col-start-2 lg:mt-0"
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
          :choices="state?.choices ?? []"
          :feedback="feedback"
          @pick="pickNumber"
        />
      </div>
    </Transition>

    <p
      v-if="status === 'won'"
      class="mt-4 animate-tada justify-self-center rounded-full bg-white px-8 py-3 text-3xl shadow-xl sm:text-4xl"
    >
      🎉 Ура! Дивись мультик!
    </p>

    <div
      v-else-if="status === 'lost'"
      class="mt-4 flex animate-pop-in flex-col items-center gap-5 justify-self-center lg:col-start-2 rounded-[2rem] bg-white/90 px-10 py-8 shadow-xl"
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

    <ConfettiBurst v-if="status === 'won'" />
  </section>
</template>
