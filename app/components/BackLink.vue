<script setup lang="ts">
defineProps<{ to: string }>()
</script>

<template>
  <NuxtLink
    :to="to"
    class="fixed top-4 left-4 text-2xl text-white hover:underline"
  >
    ← Назад
  </NuxtLink>
</template>
