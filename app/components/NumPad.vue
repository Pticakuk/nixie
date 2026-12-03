<script setup lang="ts">
/** Big colourful on-screen number keys, so tablets don't pop up the system keyboard. */
defineProps<{ disabled?: boolean, canSubmit?: boolean }>()
defineEmits<{ digit: [digit: string], erase: [], submit: [] }>()

const DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9']
const KEY = 'btn-3d grid size-20 place-items-center rounded-2xl font-reading text-4xl font-black sm:size-24 sm:text-5xl'
</script>

<template>
  <div
    class="grid grid-cols-3 gap-3 sm:gap-4"
    role="group"
    aria-label="Цифри"
  >
    <button
      v-for="(digit, i) in DIGITS"
      :key="digit"
      type="button"
      :class="KEY"
      class="bg-(--tile) text-white text-shadow-sm"
      :style="{ '--tile': candyColor(i) }"
      :disabled="disabled"
      @click="$emit('digit', digit)"
    >
      {{ digit }}
    </button>

    <button
      type="button"
      :class="KEY"
      class="bg-white text-nixie-ink"
      style="--tile: #ffffff"
      :disabled="disabled"
      aria-label="Стерти"
      @click="$emit('erase')"
    >
      <svg
        viewBox="0 0 24 24"
        class="size-9 sm:size-11"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1z" />
        <path d="m17 9-6 6M11 9l6 6" />
      </svg>
    </button>

    <button
      type="button"
      :class="KEY"
      class="bg-(--tile) text-white text-shadow-sm"
      :style="{ '--tile': candyColor(9) }"
      :disabled="disabled"
      @click="$emit('digit', '0')"
    >
      0
    </button>

    <button
      type="button"
      :class="KEY"
      class="bg-nixie-green text-white disabled:opacity-50"
      style="--tile: var(--color-nixie-green)"
      :disabled="disabled || !canSubmit"
      aria-label="Відповісти"
      @click="$emit('submit')"
    >
      <svg
        viewBox="0 0 24 24"
        class="size-10 sm:size-12"
        fill="none"
        stroke="currentColor"
        stroke-width="3.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M5 12.5 10 17 19 7" />
      </svg>
    </button>
  </div>
</template>
