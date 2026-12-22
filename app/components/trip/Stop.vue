<script setup lang="ts">
import type { Item } from '~/utils/stage'

/** A stop of the road without a number: the beginning or the end of the world's tale. Without `to` its secret is kept */
defineProps<{ to?: string, name: string, color: string, art: Item[] }>()
const { play } = useSounds()
const Link = resolveComponent('NuxtLink')
</script>

<template>
  <component
    :is="to ? Link : 'div'"
    :to="to"
    class="relative block size-full"
    :role="to ? undefined : 'img'"
    :aria-label="name"
    @click="to && play('tap')"
  >
    <span
      class="btn-3d absolute inset-0 rounded-full border-4 border-(--tile) sm:border-6 short:border-3"
      :class="to ? 'bg-[#f6ffe9]' : 'bg-[#f1eff6]'"
      :style="{ '--tile': color }"
    />
    <svg
      viewBox="-50 -50 100 100"
      class="pointer-events-none absolute inset-0 size-full overflow-visible"
      aria-hidden="true"
    >
      <g :class="{ 'opacity-25 brightness-0': !to }">
        <TripArt
          :items="art"
          glow=""
        />
      </g>
      <text
        v-if="!to"
        y="17"
        text-anchor="middle"
        class="fill-white font-adigiana text-[48px]"
      >?</text>
    </svg>
  </component>
</template>
