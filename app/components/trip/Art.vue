<script setup lang="ts">
import type { Item } from '~/utils/stage'

/** Shapes from utils/scenes.ts as svg; `glow` is the id of the stage's soft light */
defineProps<{ items: Item[], glow: string }>()

function place(item: Item): string {
  const s = item.s ?? 1
  return tidy(`translate(${item.x ?? 0} ${item.y ?? 0}) rotate(${item.r ?? 0}) scale(${item.flip ? -s : s} ${s})`)
}
</script>

<template>
  <g
    v-for="(item, i) in items"
    :key="i"
    :transform="place(item)"
    :opacity="item.o === undefined ? undefined : tidy(String(item.o))"
  >
    <TripHouse
      v-if="item.house"
      :owner="item.house"
    />
    <template
      v-for="(shape, j) in item.art"
      :key="j"
    >
      <text
        v-if="shape.text"
        :font-size="shape.size"
        :fill="shape.f"
        :stroke="shape.stroke"
        :stroke-width="shape.w"
        stroke-linejoin="round"
        paint-order="stroke"
        font-weight="800"
        text-anchor="middle"
      >
        {{ shape.text }}
      </text>
      <path
        v-else
        :d="tidy(shape.d ?? '')"
        :fill="shape.f === 'glow' ? `url(#${glow})` : shape.f ?? 'none'"
        :stroke="shape.stroke"
        :stroke-width="shape.w"
        :opacity="shape.o === undefined ? undefined : tidy(String(shape.o))"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </template>
  </g>
</template>
