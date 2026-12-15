<script setup lang="ts">
import type { TripFriend } from '~/utils/trip'

/** A house of the town: an svg group standing on 0,0. `empty` — the friend has not come yet: only an outline with «?». */
defineProps<{ owner: 'ant' | TripFriend, empty?: boolean }>()

const DOOR = 'M-16 0V-18A16 16 0 0 1 16 -18V0Z'
</script>

<template>
  <g v-if="empty">
    <path
      d="M-50 0Q-54 -92 0 -94Q54 -92 50 0Z"
      fill="#fff"
      fill-opacity="0.8"
      stroke="#fff"
      stroke-width="5"
      stroke-dasharray="11 9"
      stroke-linecap="round"
    />
    <text
      y="-28"
      text-anchor="middle"
      font-size="54"
      class="fill-nixie-ink/50 font-adigiana"
    >
      ?
    </text>
  </g>

  <g v-else-if="owner === 'ant'">
    <path
      d="M0 -112V-160"
      stroke="#8f5a34"
      stroke-width="5"
      stroke-linecap="round"
    />
    <path
      d="M2 -160L38 -148L2 -135Z"
      fill="#ff8fb1"
    />
    <path
      d="M-96 0C-70 -64 -34 -116 0 -116S70 -64 96 0Z"
      fill="#d39a66"
    />
    <path
      d="M-24 0V-28A24 24 0 0 1 24 -28V0Z"
      fill="#ffcf70"
      stroke="#8f5a34"
      stroke-width="5"
    />
    <circle
      cx="-36"
      cy="-58"
      r="10"
      fill="#ffe08a"
      stroke="#8f5a34"
      stroke-width="4"
    />
  </g>

  <g v-else-if="owner === 'snail'">
    <path
      d="M-56 0Q-60 -100 2 -102Q60 -98 58 0Z"
      fill="#5dbbea"
    />
    <path
      d="M8 -60q7 -8 12 2q1 14 -13 15q-19 -2 -18 -20q3 -21 24 -20q23 4 22 27"
      fill="none"
      stroke="#fff"
      stroke-width="6"
      stroke-linecap="round"
    />
    <path
      :d="DOOR"
      transform="translate(-22 0)"
      fill="#ffcf70"
      stroke="#3580a8"
      stroke-width="4"
    />
  </g>

  <g v-else-if="owner === 'ladybug'">
    <rect
      x="-38"
      y="-54"
      width="76"
      height="54"
      rx="12"
      fill="#ffe3cf"
    />
    <path
      d="M-60 -46A60 58 0 0 1 60 -46Z"
      fill="#ff6f7d"
    />
    <g fill="#fff">
      <circle
        cx="-30"
        cy="-64"
        r="8"
      />
      <circle
        cx="4"
        cy="-84"
        r="9"
      />
      <circle
        cx="32"
        cy="-62"
        r="7"
      />
    </g>
    <path
      :d="DOOR"
      fill="#ffcf70"
      stroke="#b8485a"
      stroke-width="4"
    />
  </g>

  <g v-else>
    <path
      d="M-54 0V-40Q-54 -62 -32 -62H32Q54 -62 54 -40V0Z"
      fill="#c8efb4"
    />
    <path
      d="M-66 -56Q0 -126 66 -56Q0 -70 -66 -56Z"
      fill="#3fa873"
    />
    <path
      d="M0 -90L-14 -112M0 -90L14 -112M0 -90V-118"
      stroke="#ff8fb1"
      stroke-width="10"
      stroke-linecap="round"
    />
    <circle
      cx="32"
      cy="-34"
      r="9"
      fill="#ffe08a"
      stroke="#2f8a5b"
      stroke-width="4"
    />
    <path
      :d="DOOR"
      transform="translate(-14 0)"
      fill="#ffcf70"
      stroke="#2f8a5b"
      stroke-width="4"
    />
  </g>
</template>
