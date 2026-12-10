<script setup lang="ts">
import type { GuideMood } from '~/components/ZnaykaGuide.vue'

/** Знайка the owl itself (an original drawing): pure SVG, sized by the parent's width; the mood changes eyes and beak */
const props = withDefaults(defineProps<{
  mood?: GuideMood
  /** Hovering while it waits: the wings beat in time with the body's `animate-fly` (set by the parent) */
  flying?: boolean
}>(), { mood: 'idle' })

/**
 * Own gradient id per owl: a lesson page has two owls (the tiny phone one and the big one), and `url(#id)` takes the
 * first element with that id in the page. With a shared id the visible owl borrowed the gradient of the hidden one
 * (display: none), which Safari and Firefox do not paint: the owl's body came out transparent.
 */
const bodyGradient = `znayka-body-${useId()}`

const wingClass = computed(() => {
  if (props.mood === 'happy') return 'animate-flap'
  return props.flying ? 'animate-flutter' : ''
})
</script>

<template>
  <svg
    viewBox="0 0 120 130"
    class="block w-full overflow-visible"
    role="img"
    aria-label="Знайка"
  >
    <defs>
      <radialGradient
        :id="bodyGradient"
        cx="40%"
        cy="30%"
        r="75%"
      >
        <stop
          offset="0%"
          stop-color="#d4bfff"
        />
        <stop
          offset="100%"
          stop-color="#9b6cf5"
        />
      </radialGradient>
    </defs>

    <!-- feet -->
    <ellipse
      cx="46"
      cy="122"
      rx="9"
      ry="5"
      fill="#ffa26b"
    />
    <ellipse
      cx="74"
      cy="122"
      rx="9"
      ry="5"
      fill="#ffa26b"
    />

    <!-- wings (behind the body): flap when happy, beat now and then while flying; at full swing they reach past the viewBox, so the svg is overflow-visible -->
    <ellipse
      cx="20"
      cy="82"
      rx="12"
      ry="24"
      fill="#8a5cf0"
      class="origin-top-right [transform-box:fill-box]"
      :class="wingClass"
      style="--flap: 1"
    />
    <ellipse
      cx="100"
      cy="82"
      rx="12"
      ry="24"
      fill="#8a5cf0"
      class="origin-top-left [transform-box:fill-box]"
      :class="wingClass"
      style="--flap: -1"
    />

    <!-- ear tufts -->
    <path
      d="M28 36 L24 12 L46 28 Z"
      fill="#9b6cf5"
    />
    <path
      d="M92 36 L96 12 L74 28 Z"
      fill="#9b6cf5"
    />

    <!-- body + belly -->
    <ellipse
      cx="60"
      cy="74"
      rx="44"
      ry="50"
      :fill="`url(#${bodyGradient})`"
    />
    <ellipse
      cx="60"
      cy="94"
      rx="27"
      ry="26"
      fill="#f6f0ff"
    />
    <path
      d="M50 90 q4 4 8 0 M62 90 q4 4 8 0 M56 100 q4 4 8 0"
      fill="none"
      stroke="#d4bfff"
      stroke-width="2.5"
      stroke-linecap="round"
    />

    <!-- cheeks -->
    <circle
      cx="30"
      cy="74"
      r="6"
      fill="#ff8fb1"
      opacity="0.6"
    />
    <circle
      cx="90"
      cy="74"
      r="6"
      fill="#ff8fb1"
      opacity="0.6"
    />

    <!-- eyes -->
    <g
      v-for="x in [42, 78]"
      :key="x"
    >
      <circle
        :cx="x"
        cy="56"
        r="16"
        fill="#fff"
        stroke="#ffc94d"
        stroke-width="3"
      />
      <!-- happy: closed smiling eyes -->
      <path
        v-if="mood === 'happy'"
        :d="`M${x - 8} 58 q8 -10 16 0`"
        fill="none"
        stroke="#3b2a4f"
        stroke-width="4"
        stroke-linecap="round"
      />
      <g
        v-else
        class="origin-center animate-wink [transform-box:fill-box]"
      >
        <circle
          :cx="x"
          :cy="mood === 'sad' ? 61 : 57"
          r="7.5"
          fill="#3b2a4f"
        />
        <circle
          :cx="x + 2.5"
          :cy="mood === 'sad' ? 58 : 54"
          r="2.5"
          fill="#fff"
        />
      </g>
    </g>

    <!-- worried brows when sad -->
    <g
      v-if="mood === 'sad'"
      stroke="#3b2a4f"
      stroke-width="3.5"
      stroke-linecap="round"
    >
      <path d="M32 38 L48 34" />
      <path d="M88 38 L72 34" />
    </g>

    <!-- beak -->
    <path
      d="M54 72 L66 72 L60 82 Z"
      fill="#ffa26b"
      stroke="#ff8a4d"
      stroke-width="1.5"
      stroke-linejoin="round"
    />
  </svg>
</template>
