<script setup lang="ts">
import type { MathsRiddle } from '~~/shared/types/content'

const props = defineProps<{ riddle: MathsRiddle }>()
const emit = defineEmits<{ submit: [value: string] }>()

// v-model on <input type="number"> yields a number (or '' when empty)
const value = ref<string | number>('')
const input = useTemplateRef<HTMLInputElement>('input')

function submit() {
  const answer = String(value.value).trim()
  if (answer === '') return
  emit('submit', answer)
  value.value = ''
}

// Keep the cursor in the field for the next example, like the old app did
watch(() => props.riddle.id, () => nextTick(() => input.value?.focus()))
onMounted(() => input.value?.focus())
</script>

<template>
  <form
    class="maths-round font-sans"
    @submit.prevent="submit"
  >
    <div class="active-math-riddle mt-12 flex items-center justify-center">
      <span class="math-riddle__number text-7xl sm:text-8xl">{{ riddle.firstNumber }}</span>
      <span class="math-riddle__sign mx-8 text-7xl font-bold sm:mx-12 sm:text-8xl">{{ riddle.sign }}</span>
      <span class="math-riddle__number text-7xl sm:text-8xl">{{ riddle.secondNumber }}</span>
    </div>
    <div class="math-riddle__answer mt-12 flex flex-col items-center justify-center">
      <input
        ref="input"
        v-model="value"
        type="number"
        inputmode="numeric"
        aria-label="Відповідь"
        class="h-16 w-72 border-0 bg-white text-center text-6xl text-blue-900 shadow-[2px_2px_10px_#777] outline-none"
      >
      <button
        type="submit"
        class="mt-8 h-16 rounded-md bg-nixie-green px-12 text-4xl text-white shadow-[2px_2px_10px_#777] transition duration-300 hover:bg-nixie-green-light"
      >
        Відповісти
      </button>
    </div>
  </form>
</template>
