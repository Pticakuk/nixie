<script setup lang="ts">
/**
 * Знайка — the lesson guide (an original little owl): blinks and sways while waiting,
 * hops and flaps on a right answer, shakes its head on a wrong one, and says a short line
 * in a speech bubble. Pure SVG + CSS, no assets.
 */
export type GuideMood = 'idle' | 'happy' | 'sad'

const props = defineProps<{ mood: GuideMood, message: string }>()

/** A new number on every reaction so the hop / shake animation replays */
const beat = ref(0)
watch(() => [props.mood, props.message], () => beat.value++)

const bodyClass = computed(() => {
  if (props.mood === 'happy') return 'animate-hop'
  if (props.mood === 'sad') return 'animate-wiggle'
  return 'animate-bob'
})
</script>

<template>
  <div class="flex items-end gap-3">
    <div
      :key="beat"
      class="w-40 shrink-0 origin-bottom drop-shadow-lg"
      :class="bodyClass"
    >
      <svg
        viewBox="0 0 120 130"
        class="block w-full"
        role="img"
        aria-label="Знайка"
      >
        <defs>
          <radialGradient
            id="znayka-body"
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

        <!-- wings (behind the body), flap when happy -->
        <ellipse
          cx="20"
          cy="82"
          rx="12"
          ry="24"
          fill="#8a5cf0"
          class="origin-top-right [transform-box:fill-box]"
          :class="{ 'animate-flap': mood === 'happy' }"
          style="--flap: 1"
        />
        <ellipse
          cx="100"
          cy="82"
          rx="12"
          ry="24"
          fill="#8a5cf0"
          class="origin-top-left [transform-box:fill-box]"
          :class="{ 'animate-flap': mood === 'happy' }"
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
          fill="url(#znayka-body)"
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
    </div>

    <Transition
      mode="out-in"
      enter-from-class="opacity-0 scale-90"
      enter-active-class="transition duration-300 ease-out"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="opacity-0"
    >
      <p
        :key="message"
        class="relative mb-16 max-w-60 origin-left rounded-3xl bg-white px-5 py-3 text-xl leading-snug text-nixie-ink shadow-md"
        role="status"
        aria-live="polite"
      >
        {{ message }}
        <!-- bubble tail pointing at Знайка -->
        <span
          class="absolute top-1/2 -left-1.5 size-4 -translate-y-1/2 rotate-45 bg-white"
          aria-hidden="true"
        />
      </p>
    </Transition>
  </div>
</template>
