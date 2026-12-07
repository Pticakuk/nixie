<script setup lang="ts">
/** A word stored with syllables split by hyphens («со-ба-ка», «ap-ple»), syllables in two alternating colours */
const props = defineProps<{
  word: string
  /** One step smaller: listening shows the word next to the speaker button, the word is not the only thing to read */
  compact?: boolean
}>()

const syllables = computed(() => props.word.split('-').map(s => s.trim()).filter(Boolean))

const wordSize = computed(() => {
  const letters = syllables.value.join('').length
  // one line, never split mid-word: the speaker button sits right of it
  if (props.compact) {
    if (letters > 9) return 'whitespace-nowrap text-3xl sm:text-5xl short:text-3xl'
    if (letters > 6) return 'whitespace-nowrap text-4xl sm:text-6xl short:text-4xl'
    return 'whitespace-nowrap text-5xl sm:text-7xl short:text-4xl'
  }
  // a phone held sideways (short:) has little height: the word gets one step smaller than on a tablet
  if (letters > 9) return 'text-4xl sm:text-7xl short:text-4xl'
  if (letters > 6) return 'text-5xl sm:text-8xl short:text-5xl'
  return 'text-6xl sm:text-9xl short:text-5xl'
})
</script>

<template>
  <p
    class="font-reading leading-none font-black tracking-wide"
    :class="wordSize"
  >
    <template
      v-for="(syllable, i) in syllables"
      :key="i"
    >
      <span
        v-if="i"
        class="text-nixie-ink/25"
      >-</span>
      <span :class="i % 2 ? 'text-syllable-b' : 'text-syllable-a'">{{ syllable }}</span>
    </template>
  </p>
</template>
