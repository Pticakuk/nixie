<script setup lang="ts">
import type { TripFriend } from '~/utils/trip'

/** A friend of the ant: an svg group, feet at 0,0, facing right. `time` (seconds) turns wheels and beats wings; `onFoot` — the snail before it got its skateboard. */
const props = defineProps<{ kind: TripFriend, time?: number, moving?: boolean, happy?: boolean, onFoot?: boolean }>()

const t = computed(() => props.time ?? 0)
const wheel = computed(() => (props.moving ? t.value * 700 : 0))
const beat = computed(() => Math.sin(t.value * 38) * 12)
</script>

<template>
  <!-- the snail rides a skateboard -->
  <g
    v-if="kind === 'snail'"
    :transform="onFoot ? 'translate(0 16)' : undefined"
  >
    <path
      v-if="!onFoot"
      d="M-46 -19q4 6 12 6H36q8 0 12 -6"
      fill="none"
      stroke="#b38cff"
      stroke-width="7"
      stroke-linecap="round"
    />
    <g
      v-for="x in onFoot ? [] : [-26, 28]"
      :key="x"
      :transform="`translate(${x} -6) rotate(${wheel})`"
    >
      <circle
        r="7"
        fill="#3d3a4f"
      />
      <path
        d="M-4 0H4"
        stroke="#fff"
        stroke-width="2.4"
      />
    </g>
    <path
      d="M28 -38L27 -60M40 -38L43 -60"
      stroke="#f0bd4a"
      stroke-width="5"
      stroke-linecap="round"
    />
    <path
      d="M-42 -17Q-20 -30 8 -27Q14 -50 33 -50Q50 -49 48 -32Q46 -17 26 -17Z"
      fill="#ffd77d"
    />
    <circle
      cx="-8"
      cy="-44"
      r="27"
      fill="#5dbbea"
    />
    <path
      d="M-8 -44q5 -6 9 1q2 11 -9 12q-15 -1 -15 -15q2 -17 18 -17q19 2 19 21"
      fill="none"
      stroke="#fff"
      stroke-width="4.5"
      stroke-linecap="round"
    />
    <path
      v-if="happy"
      d="M22 -62q5 -8 10 0M39 -62q5 -8 10 0"
      fill="none"
      stroke="#3b2a4f"
      stroke-width="3"
      stroke-linecap="round"
    />
    <template v-else>
      <g
        v-for="x in [27, 44]"
        :key="x"
      >
        <circle
          :cx="x"
          cy="-64"
          r="8"
          fill="#fff"
        />
        <circle
          :cx="x + 2"
          cy="-64"
          r="4.2"
          fill="#3b2a4f"
        />
      </g>
    </template>
    <circle
      cx="30"
      cy="-33"
      r="4"
      fill="#ff8fb1"
      opacity="0.8"
    />
    <path
      d="M36 -35q4 5 8 0"
      fill="none"
      stroke="#3b2a4f"
      stroke-width="2.8"
      stroke-linecap="round"
    />
  </g>

  <g v-else-if="kind === 'ladybug'">
    <g
      v-if="moving"
      fill="#fff"
      opacity="0.8"
    >
      <ellipse
        cx="-12"
        cy="-48"
        rx="12"
        ry="25"
        :transform="`rotate(${beat - 42} -12 -30)`"
      />
      <ellipse
        cx="0"
        cy="-50"
        rx="12"
        ry="25"
        :transform="`rotate(${beat - 8} 0 -30)`"
      />
    </g>
    <path
      d="M-14 -6V1M0 -6V1M12 -6V1"
      stroke="#4a4560"
      stroke-width="5"
      stroke-linecap="round"
    />
    <path
      d="M20 -38q0 -13 8 -17M30 -36q4 -11 13 -11"
      fill="none"
      stroke="#4a4560"
      stroke-width="3.4"
      stroke-linecap="round"
    />
    <g fill="#ffc94d">
      <circle
        cx="29"
        cy="-56"
        r="4"
      />
      <circle
        cx="44"
        cy="-47"
        r="4"
      />
    </g>
    <path
      d="M-34 -5A29 31 0 0 1 24 -5Z"
      fill="#ff6f7d"
    />
    <g fill="#4a4560">
      <circle
        cx="-18"
        cy="-15"
        r="5"
      />
      <circle
        cx="-5"
        cy="-25"
        r="5"
      />
      <circle
        cx="3"
        cy="-11"
        r="4.5"
      />
    </g>
    <circle
      cx="25"
      cy="-22"
      r="17"
      fill="#ffe3cf"
    />
    <path
      d="M8 -24A17 17 0 0 1 41 -27Q25 -33 8 -24Z"
      fill="#4a4560"
    />
    <path
      v-if="happy"
      d="M17 -20q4 -7 8 0M30 -20q4 -7 8 0"
      fill="none"
      stroke="#3b2a4f"
      stroke-width="3"
      stroke-linecap="round"
    />
    <g
      v-else
      fill="#3b2a4f"
    >
      <circle
        cx="22"
        cy="-20"
        r="3.6"
      />
      <circle
        cx="34"
        cy="-20"
        r="3.6"
      />
    </g>
    <path
      d="M24 -13q4 5 8 0"
      fill="none"
      stroke="#3b2a4f"
      stroke-width="2.6"
      stroke-linecap="round"
    />
  </g>

  <g v-else>
    <!-- hind leg, body, belly -->
    <path
      d="M-30 -4H-6M14 -4H34"
      stroke="#3fa873"
      stroke-width="9"
      stroke-linecap="round"
    />
    <path
      d="M-34 -16C-36 -44 -10 -62 14 -62C40 -62 44 -40 38 -24C33 -8 18 -5 0 -5C-20 -5 -33 -5 -34 -16Z"
      fill="#5fd197"
    />
    <path
      d="M4 -6Q8 -30 30 -27Q40 -24 34 -14Q28 -5 4 -6Z"
      fill="#e6f9d8"
    />
    <ellipse
      cx="-18"
      cy="-18"
      rx="16"
      ry="13"
      fill="#4bbd84"
    />
    <g fill="#5fd197">
      <circle
        cx="10"
        cy="-62"
        r="13"
      />
      <circle
        cx="33"
        cy="-60"
        r="12"
      />
    </g>
    <path
      v-if="happy"
      d="M4 -61q6 -9 12 0M28 -59q5 -8 10 0"
      fill="none"
      stroke="#3b2a4f"
      stroke-width="3.2"
      stroke-linecap="round"
    />
    <template v-else>
      <g fill="#fff">
        <circle
          cx="11"
          cy="-63"
          r="8.5"
        />
        <circle
          cx="34"
          cy="-61"
          r="7.5"
        />
      </g>
      <g fill="#3b2a4f">
        <circle
          cx="14"
          cy="-63"
          r="4.4"
        />
        <circle
          cx="36.5"
          cy="-61"
          r="4"
        />
      </g>
    </template>
    <circle
      cx="4"
      cy="-41"
      r="5"
      fill="#ff8fb1"
      opacity="0.8"
    />
    <path
      d="M14 -41q11 9 23 -1"
      fill="none"
      stroke="#3b2a4f"
      stroke-width="3"
      stroke-linecap="round"
    />
  </g>
</template>
