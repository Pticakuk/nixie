<script setup lang="ts">
/**
 * Знайка — the lesson guide (an original little owl): blinks and sways while waiting,
 * hops and flaps on a right answer, shakes its head on a wrong one, and says a short line
 * in a speech bubble. Pure SVG + CSS, no assets.
 */
export type GuideMood = 'idle' | 'happy' | 'sad'

const props = defineProps<{
  mood: GuideMood
  message: string
  /** A smaller owl for the start page and the lesson lists */
  small?: boolean
  /**
   * An upright phone in a lesson: the owl sits under the answers (the parent places it),
   * and the bubble floats to its right instead of taking a place in the layout
   */
  overlay?: boolean
  /** Say every new line aloud, and again on a tap (pages; a lesson decides itself when Знайка speaks) */
  voice?: boolean
}>()
/** A tap on the owl: say the last line again (docs/game/rules.md, «Голос») */
const emit = defineEmits<{ repeat: [] }>()
const { muted } = useSounds()
const say = () => props.voice && props.message && !muted.value && sayLine(props.message)
watch(() => props.message, say)
onBeforeUnmount(() => props.voice && stopSpeaking())
function tap() {
  emit('repeat')
  say()
}

/** A new number on every reaction so the hop / shake animation replays */
const beat = ref(0)
watch(() => [props.mood, props.message], () => beat.value++)

const bodyClass = computed(() => {
  if (props.mood === 'happy') return 'animate-hop'
  if (props.mood === 'sad') return 'animate-wiggle'
  return 'animate-fly'
})
</script>

<template>
  <!-- overlay: the parent positions this (absolute), which also anchors the floating bubble; no own position here -->
  <div :class="overlay ? '' : 'flex items-end gap-3'">
    <button
      :key="beat"
      type="button"
      class="block shrink-0 origin-bottom cursor-pointer drop-shadow-lg"
      :class="[bodyClass, overlay ? 'w-20 sm:w-32 short:w-16' : small ? 'w-24 sm:w-32 short:w-20' : 'w-40 short:w-20']"
      aria-label="Знайка, скажи ще раз"
      @click="tap"
    >
      <ZnaykaOwl
        :mood="mood"
        :flying="mood === 'idle'"
      />
    </button>

    <Transition
      mode="out-in"
      enter-from-class="opacity-0 scale-90"
      enter-active-class="transition duration-300 ease-out"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="opacity-0"
    >
      <!-- no empty bubble while the line is not picked yet (pages pick it on the client) -->
      <p
        v-if="message"
        :key="message"
        class="origin-left rounded-3xl bg-white leading-snug text-nixie-ink shadow-md"
        :class="overlay
          ? 'absolute top-0 left-full ml-1 w-56 px-3 py-2 text-base sm:top-auto sm:bottom-12 sm:ml-3 sm:w-80 sm:px-5 sm:py-3 sm:text-xl short:top-auto short:bottom-4 short:w-52 short:px-3 short:py-2 short:text-base'
          : 'relative mb-12 max-w-52 px-4 py-2.5 text-lg sm:mb-16 sm:max-w-60 sm:px-5 sm:py-3 sm:text-xl short:mb-8 short:text-base'"
        role="status"
        aria-live="polite"
      >
        {{ message }}
        <!-- bubble tail pointing at Знайка. On an upright phone the bubble hangs down from the owl's head, so a long
             line grows into the free space below, not up over the answers (Знайка sits right under them) -->
        <span
          class="absolute top-1/2 -left-1.5 size-4 -translate-y-1/2 rotate-45 bg-white"
          aria-hidden="true"
        />
      </p>
    </Transition>
  </div>
</template>
