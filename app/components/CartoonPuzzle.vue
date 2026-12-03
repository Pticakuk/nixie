<script setup lang="ts">
import questionsImage from '~/assets/images/questions.jpg'

/** The cartoon is loaded from the start but covered by puzzle pieces; each correct answer removes one. */
defineProps<{
  url: string
  title: string
  revealed: boolean[]
  open: boolean
}>()
</script>

<template>
  <div
    class="video relative mx-auto aspect-video w-full transition-all duration-[2000ms]"
    :class="open ? 'video--show max-w-[700px]' : 'max-w-[560px]'"
  >
    <iframe
      v-if="url"
      :src="url"
      :title="title"
      class="relative z-[1] h-full w-full"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
    />
    <div
      class="puzzle-wrap absolute inset-0 z-[2] grid grid-cols-2 grid-rows-2 transition-opacity duration-[2000ms]"
      :class="{ 'pointer-events-none opacity-0': open }"
    >
      <div
        v-for="(isRevealed, i) in revealed"
        :key="i"
        class="puzzle bg-white/70 bg-[length:100%_100%] bg-center bg-no-repeat transition-opacity duration-500"
        :class="isRevealed ? 'puzzle--hidden opacity-0' : 'opacity-90'"
        :style="{ backgroundImage: `url(${questionsImage})` }"
      />
    </div>
  </div>
</template>
