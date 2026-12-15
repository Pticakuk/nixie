<script setup lang="ts">
/** "Рівень 2 · Фрази" with a little staircase: one more step lit for every level. */
const props = withDefaults(defineProps<{
  category: string
  level: number
  /** Steps drawn in the staircase; defaults to the number of levels in the category */
  steps?: number
  size?: 'sm' | 'lg'
}>(), { size: 'sm' })

const info = computed(() => levelInfo(props.category, props.level))
const stepCount = computed(() => Math.max(props.steps ?? levelCount(props.category), props.level))
</script>

<template>
  <div
    class="flex items-center gap-3 rounded-full bg-white/80 shadow-md"
    :class="size === 'lg' ? 'px-4 py-2 sm:px-6 sm:py-3 short:py-1.5' : 'px-3 py-1 sm:px-4 sm:py-1.5'"
  >
    <!-- three narrow columns on a sideways phone: the words need the place more than the staircase -->
    <span
      class="flex items-end gap-1"
      :class="{ 'short:hidden': size === 'lg' && stepCount > 2 }"
      aria-hidden="true"
    >
      <span
        v-for="step in stepCount"
        :key="step"
        class="w-2 rounded-full transition-colors"
        :class="[
          step <= level ? 'bg-nixie-pink-deep' : 'bg-nixie-ink/15',
          size === 'lg' ? 'sm:w-2.5' : '',
        ]"
        :style="{ height: `${(size === 'lg' ? 0.6 : 0.45) + step * (size === 'lg' ? 0.45 : 0.3)}rem` }"
      />
    </span>
    <span :class="size === 'lg' ? 'text-xl sm:text-3xl lg:text-2xl short:text-center short:text-base short:leading-tight' : 'text-base sm:text-xl'">
      {{ info.emoji }} Рівень {{ level }} · {{ info.title }}
    </span>
  </div>
</template>
