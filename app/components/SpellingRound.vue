<script setup lang="ts">
import type { SpellingRiddle } from '~~/shared/types/content'
import type { Feedback } from '~/composables/useNixieGame'

/**
 * «Збери слово», level 1: a picture, empty slots for the syllables and the syllable tiles mixed below.
 * A tap on the right next syllable moves it into the next slot; a wrong one turns red, shakes and stays.
 * The child always finishes the word; a word built with slips earns no piece and comes round again
 * (useNixieGame decides that). The right syllable is never shown for the child.
 */
const props = defineProps<{
  riddle: SpellingRiddle
  feedback: Feedback | null
  /** «Think first» pause after rushed slips: the picture glows, tiles wait */
  calm?: boolean
}>()
const emit = defineEmits<{
  /** Every tap: right syllable or a slip (for the «don't rush» counter) */
  tap: [right: boolean]
  /** All slots filled; clean = without a single slip */
  done: [clean: boolean]
}>()

const syllables = computed(() => syllablesOf(props.riddle.word))
const tiles = ref<SyllableTile[]>([])
/** Tile ids in the slots, in order */
const placed = ref<string[]>([])
const slips = ref(0)
/** The tile that was wrong a moment ago: red + shake */
const shaking = ref<string | null>(null)
let shakeTimer: ReturnType<typeof setTimeout> | undefined

/**
 * Tiles pop in once. After that a tile that has stopped shaking must not get `animate-pop-in` again:
 * the animation would restart from opacity 0 and the tile would blink out for its delay.
 */
const entered = ref(false)
let enterTimer: ReturnType<typeof setTimeout> | undefined

// mixed on the client only, like the game itself (SSR shuffling would not match hydration)
onMounted(() => {
  tiles.value = syllableTiles(props.riddle)
  enterTimer = setTimeout(() => (entered.value = true), 1200)
})
onBeforeUnmount(() => {
  clearTimeout(shakeTimer)
  clearTimeout(enterTimer)
})

const done = computed(() => placed.value.length >= syllables.value.length)
const locked = computed(() => done.value || !!props.feedback || props.calm)
const textOf = (id: string) => tiles.value.find(t => t.id === id)?.text ?? ''

function tap(tile: SyllableTile) {
  if (locked.value || placed.value.includes(tile.id)) return
  const right = isNextSyllable(props.riddle.word, placed.value.length, tile.text)
  emit('tap', right)
  if (!right) {
    slips.value++
    shaking.value = tile.id
    clearTimeout(shakeTimer)
    shakeTimer = setTimeout(() => (shaking.value = null), 600)
    return
  }
  placed.value = [...placed.value, tile.id]
  if (done.value) emit('done', slips.value === 0)
}

/**
 * Slots: dashed while empty. A built word always turns green and does a tada, slips or not: the child did put
 * every syllable in place. Whether it earns a piece is the game's business (with slips it comes round again).
 */
const built = computed(() => done.value && !!props.feedback)
const slotsClass = computed(() => (built.value ? 'animate-tada' : ''))
function slotClass(i: number) {
  if (i >= placed.value.length) return 'border-dashed border-white bg-white/50'
  if (built.value) return 'border-solid border-candy-green bg-white'
  return 'border-solid border-white bg-white animate-pop-in'
}

/** A used tile leaves an invisible gap (the others do not jump); a wrong one shakes */
function wrapperClass(tile: SyllableTile) {
  if (placed.value.includes(tile.id)) return 'invisible'
  if (shaking.value === tile.id) return 'animate-shake'
  return entered.value ? '' : 'animate-pop-in'
}
</script>

<template>
  <div class="flex flex-col items-center gap-5 sm:gap-8 lg:gap-10 short:gap-3">
    <!-- the picture says which word to build -->
    <div :class="calm ? 'animate-calm' : 'animate-pop-in'">
      <div class="animate-halo rounded-[2rem] bg-white p-3 sm:rounded-[2.5rem] sm:p-5 short:rounded-3xl short:p-2">
        <img
          v-if="riddle.answer"
          :src="riddle.answer.url"
          :alt="riddle.answer.title"
          class="size-28 object-contain sm:size-48 short:size-20"
          draggable="false"
        >
      </div>
    </div>

    <!-- slots: one per syllable; filled ones show the syllables in the reading colours -->
    <!-- slots and tiles: relative z-10, above the picture card's glow whatever their animation (see PictureChoices) -->
    <div
      class="relative z-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
      :class="slotsClass"
      role="status"
      aria-live="polite"
    >
      <template
        v-for="(_, i) in syllables"
        :key="i"
      >
        <span
          v-if="i"
          class="font-reading text-3xl font-black text-white/70 sm:text-4xl"
          aria-hidden="true"
        >-</span>
        <span
          class="grid h-16 min-w-18 place-items-center rounded-2xl border-4 px-3 font-reading text-4xl font-black transition-colors duration-300 sm:h-24 sm:min-w-28 sm:rounded-3xl sm:px-4 sm:text-6xl short:h-14 short:min-w-16 short:rounded-2xl short:text-4xl"
          :class="[slotClass(i), i % 2 ? 'text-syllable-b' : 'text-syllable-a']"
        >
          <span
            v-if="placed[i]"
            class="glyph-center"
          >{{ textOf(placed[i]!) }}</span>
        </span>
      </template>
    </div>

    <!-- syllable tiles, mixed -->
    <div
      class="relative z-10 flex flex-wrap justify-center gap-2.5 sm:gap-4"
      role="group"
      aria-label="Склади"
    >
      <div
        v-for="(tile, i) in tiles"
        :key="tile.id"
        :class="wrapperClass(tile)"
        :style="entered || shaking === tile.id ? undefined : { animationDelay: `${150 + i * 70}ms` }"
      >
        <button
          type="button"
          class="btn-3d grid h-16 min-w-18 place-items-center rounded-2xl bg-(--tile) px-4 font-reading text-4xl font-black text-white ring-4 text-shadow-md transition-[box-shadow,transform] sm:h-24 sm:min-w-28 sm:rounded-3xl sm:px-5 sm:text-6xl short:h-14 short:min-w-16 short:text-4xl"
          :class="shaking === tile.id ? 'ring-red-400' : 'ring-transparent'"
          :style="{ '--tile': shaking === tile.id ? 'var(--color-red-400)' : candyColor(i + 1) }"
          :disabled="locked"
          :aria-label="`Склад ${tile.text}`"
          @click="tap(tile)"
        >
          <span class="glyph-center">{{ tile.text }}</span>
        </button>
      </div>
    </div>
  </div>
</template>
