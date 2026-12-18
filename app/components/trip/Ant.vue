<script setup lang="ts">
/** The hero: an ant with a little backpack. An svg group, feet at 0,0, facing right; `phase` moves the legs. */
const props = defineProps<{ phase?: number, running?: boolean, happy?: boolean, /** The little lantern on the backpack */ lantern?: boolean, /** 0–1: the antennae fly back like a scarf */ wind?: number }>()

const body = `trip-ant-${useId()}`
const p = computed(() => props.phase ?? 0)
const bob = computed(() => (props.running ? -3 * Math.abs(Math.sin(p.value)) : 0))
// rounded: the server and the browser count the last digits of a sine differently
const sway = computed(() => Math.round(Math.sin(p.value / 2) * 400) / 100)
const feelers = computed(() => {
  const k = props.wind ?? 0
  const flutter = Math.sin(p.value * 2) * 5 * k
  return [{ x: 26, y: -76, tip: [34, -104], back: [-14, -98], bend: [22, -96] }, { x: 44, y: -78, tip: [62, -100], back: [0, -112], bend: [48, -96] }].map(({ x, y, tip, back, bend }, i) => {
    const tx = tip[0]! + (back[0]! - tip[0]!) * k + sway.value * (1 - k)
    const ty = tip[1]! + (back[1]! - tip[1]!) * k + flutter * (i ? -1 : 1)
    return { x: tx, y: ty, d: `M${x} ${y}Q${bend[0]! - 8 * k} ${bend[1]! - 8 * k} ${tx} ${ty}` }
  })
})

const LEGS = [
  { x: -20, shift: 2.1 },
  { x: 4, shift: 4.2 },
  { x: 22, shift: 0 },
  { x: -24, shift: 5.2, near: true },
  { x: 8, shift: 1, near: true },
  { x: 27, shift: 3.1, near: true },
]
const legs = computed(() => LEGS.map(({ x, shift, near }) => {
  const swing = props.running ? Math.sin(p.value + shift) * 13 : 0
  const lift = props.running ? Math.max(0, Math.cos(p.value + shift)) * 8 : 0
  const d = `M${x * 0.45} ${bob.value - 27}Q${x * 0.8 + swing * 0.3} ${bob.value - 20} ${x + swing} ${-3 - lift}`
  return { d, near }
}))
</script>

<template>
  <g>
    <defs>
      <radialGradient
        :id="body"
        cx="40%"
        cy="28%"
        r="78%"
      >
        <stop
          offset="0"
          stop-color="#ffc39b"
        />
        <stop
          offset="1"
          stop-color="#e8703f"
        />
      </radialGradient>
    </defs>
    <g
      fill="none"
      stroke-width="6.5"
      stroke-linecap="round"
    >
      <path
        v-for="(leg, i) in legs.filter(l => !l.near)"
        :key="i"
        :d="leg.d"
        stroke="#a84a28"
      />
    </g>
    <g :transform="`translate(0 ${bob})`">
      <g :fill="`url(#${body})`">
        <ellipse
          cx="-34"
          cy="-34"
          rx="27"
          ry="21"
          transform="rotate(14 -34 -34)"
        />
        <ellipse
          cx="1"
          cy="-32"
          rx="15"
          ry="14"
        />
      </g>
      <path
        d="M-47 -49q-7 13 0 28M-33 -54q-7 18 1 39"
        fill="none"
        stroke="#c9592f"
        stroke-opacity="0.45"
        stroke-width="3"
        stroke-linecap="round"
      />
      <path
        :d="feelers.map(f => f.d).join('')"
        fill="none"
        stroke="#a84a28"
        stroke-width="4"
        stroke-linecap="round"
      />
      <circle
        :cx="feelers[0]!.x"
        :cy="feelers[0]!.y"
        r="5"
        fill="#ff8fb1"
      />
      <circle
        :cx="feelers[1]!.x"
        :cy="feelers[1]!.y"
        r="5"
        fill="#ff8fb1"
      />
      <circle
        cx="36"
        cy="-57"
        r="25"
        :fill="`url(#${body})`"
      />
      <path
        v-if="happy"
        d="M27 -60q6 -9 12 0M44 -60q5 -8 10 0"
        fill="none"
        stroke="#3b2a4f"
        stroke-width="3.6"
        stroke-linecap="round"
      />
      <template v-else>
        <g fill="#fff">
          <ellipse
            cx="33"
            cy="-61"
            rx="9"
            ry="10.5"
          />
          <ellipse
            cx="50"
            cy="-61"
            rx="7"
            ry="9.5"
          />
        </g>
        <g fill="#3b2a4f">
          <circle
            cx="36"
            cy="-60"
            r="5"
          />
          <circle
            cx="52"
            cy="-60"
            r="4.6"
          />
        </g>
      </template>
      <ellipse
        cx="25"
        cy="-47"
        rx="5"
        ry="3.8"
        fill="#ff8fb1"
        opacity="0.75"
      />
      <path
        d="M36 -45q6 7 13 0"
        fill="none"
        stroke="#3b2a4f"
        stroke-width="3"
        stroke-linecap="round"
      />
      <!-- backpack -->
      <rect
        x="-23"
        y="-61"
        width="24"
        height="28"
        rx="9"
        fill="#5dbbea"
      />
      <path
        d="M-23 -50q12 7 24 0"
        fill="none"
        stroke="#fff"
        stroke-width="2.5"
      />
      <path
        d="M-3 -58q12 8 5 25"
        fill="none"
        stroke="#3793c2"
        stroke-width="4"
        stroke-linecap="round"
      />
      <g
        v-if="lantern"
        :transform="`translate(-27 -48) rotate(${sway * 1.5})`"
      >
        <path
          d="M4 -5V2"
          stroke="#b8863c"
          stroke-width="3"
        />
        <rect
          x="-7"
          y="2"
          width="20"
          height="23"
          rx="7"
          fill="#ffd76b"
          stroke="#fff"
          stroke-width="2.5"
        />
        <ellipse
          cx="3"
          cy="14"
          rx="4"
          ry="6"
          fill="#fff6cf"
        />
      </g>
    </g>
    <g
      fill="none"
      stroke="#c9592f"
      stroke-width="6.5"
      stroke-linecap="round"
    >
      <path
        v-for="(leg, i) in legs.filter(l => l.near)"
        :key="i"
        :d="leg.d"
      />
    </g>
  </g>
</template>
