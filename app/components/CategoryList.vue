<script setup lang="ts">
import type { Category } from '~~/shared/types/content'

defineProps<{ categories: Category[] }>()

/**
 * The emojis stand still (four of them swaying together next to the flying owl made the page restless);
 * a tapped card answers instead: its emoji jumps, a soft tick sounds, and the category opens right after.
 */
const JUMP_MS = 450
const jumping = ref<string | null>(null)
const { play } = useSounds()

function open(event: MouseEvent, slug: string) {
  // a new tab / window (ctrl, cmd, shift, middle click) is the browser's business
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  if (jumping.value) return
  play('tap')
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  jumping.value = slug
  setTimeout(() => navigateTo(`/${slug}`), reduced ? 0 : JUMP_MS)
}
</script>

<template>
  <nav
    class="grid w-full max-w-3xl grid-cols-2 gap-4 sm:gap-8 short:max-w-3xl short:grid-cols-4 short:gap-3"
    aria-label="Категорії"
  >
    <div
      v-for="(category, i) in categories"
      :key="category.id"
      class="animate-pop-in"
      :style="{ animationDelay: `${150 + i * 90}ms` }"
    >
      <!-- a plain link: NuxtLink would navigate on its own before the jump could play -->
      <a
        :href="$router.resolve(`/${category.slug}`).href"
        class="btn-3d flex aspect-4/3 flex-col items-center justify-center gap-2 rounded-[1.75rem] bg-(--tile) p-3 text-white sm:gap-3 sm:rounded-[2rem] sm:p-4 short:aspect-square short:rounded-3xl"
        :style="{ '--tile': categoryLook(category.slug).color }"
        @click="open($event, category.slug)"
      >
        <span
          class="inline-block text-5xl sm:text-7xl short:text-4xl"
          :class="{ 'animate-jump': jumping === category.slug }"
          aria-hidden="true"
        >{{ categoryLook(category.slug).emoji }}</span>
        <span class="text-xl text-shadow-md sm:text-4xl short:text-lg">{{ category.name }}</span>
      </a>
    </div>
  </nav>
</template>
