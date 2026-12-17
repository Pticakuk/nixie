<script setup lang="ts">
import type { Shape } from '~/utils/stage'
import type { TripFriend } from '~/utils/trip'

/**
 * One lesson on the map of a world: a white medallion, only its rim and edge are coloured, so the hero stands out.
 * Finished — who waited at its end is inside; the next one — bigger, with the ant and the friends;
 * the others keep the secret: a shadow with a question mark.
 */
const props = defineProps<{
  state: 'done' | 'now' | 'ahead'
  to: string
  name: string
  number: string
  color: string
  finale: Shape[]
  crew: TripFriend[]
  /** The road goes to the left here: the ant and the friends look that way */
  left: boolean
}>()
const { play } = useSounds()
const plate = computed(() => `color-mix(in oklab, ${props.color} 72%, black)`)
const label = computed(() => (props.state === 'done' ? `${props.name}, пройдено` : props.name))
</script>

<template>
  <NuxtLink
    :to="to"
    class="relative block size-full"
    :aria-label="label"
    @click="play('tap')"
  >
    <span
      class="btn-3d absolute inset-0 rounded-full border-5 border-(--tile) sm:border-8 short:border-3"
      :class="state === 'ahead' ? 'bg-[#f1eff6]' : 'bg-white'"
      :style="{ '--tile': color }"
    />

    <svg
      viewBox="-50 -50 100 100"
      class="pointer-events-none absolute inset-0 size-full overflow-visible"
      aria-hidden="true"
    >
      <!-- looking right, the ant keeps its head clear of the play button -->
      <g
        v-if="state === 'now'"
        :transform="left ? 'translate(-3 -3) scale(-0.92 0.92)' : 'translate(-8 0) scale(0.88)'"
      >
        <g transform="translate(0 20) scale(0.56)">
          <TripAnt />
        </g>
        <g
          v-if="crew.includes('snail')"
          transform="translate(-20 36) scale(0.27)"
        >
          <TripFriend kind="snail" />
        </g>
        <g
          v-if="crew.includes('frog')"
          transform="translate(22 37) scale(0.3)"
        >
          <TripFriend kind="frog" />
        </g>
        <g
          v-if="crew.includes('ladybug')"
          transform="translate(-20 -20) scale(0.28)"
        >
          <TripFriend
            kind="ladybug"
            moving
          />
        </g>
      </g>
      <g
        v-else
        transform="translate(0 -3) scale(0.85)"
        :class="{ 'opacity-25 brightness-0': state === 'ahead' }"
      >
        <TripArt
          :items="[{ art: finale }]"
          glow=""
        />
      </g>
      <text
        v-if="state === 'ahead'"
        y="17"
        text-anchor="middle"
        class="fill-white font-adigiana text-[48px]"
      >?</text>
    </svg>

    <!-- «press here»: a round play button on the rim, no words -->
    <span
      v-if="state === 'now'"
      class="absolute top-[-5%] right-[-5%] grid size-[33%] place-items-center rounded-full border-2 border-white text-white shadow-md sm:border-4 short:border-2"
      :style="{ background: plate }"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 12 12"
        class="size-[52%]"
        fill="currentColor"
        stroke="currentColor"
        stroke-width="2"
        stroke-linejoin="round"
      >
        <path d="M3.5 2v8L10 6z" />
      </svg>
    </span>
    <span
      class="absolute -bottom-[12%] left-1/2 grid min-w-[40%] -translate-x-1/2 place-items-center rounded-full px-1 py-[3%] font-reading text-[0.42em] leading-none font-black text-white shadow-sm"
      :style="{ background: plate }"
      aria-hidden="true"
    >{{ number }}</span>
  </NuxtLink>
</template>
