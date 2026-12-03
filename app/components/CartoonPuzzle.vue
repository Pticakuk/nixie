<script setup lang="ts">
import type { JigsawPiece } from '~/utils/jigsaw'

/**
 * The cartoon is loaded from the start but covered by jigsaw pieces;
 * each correct answer makes one piece fly away. When the puzzle is solved the frame grows,
 * glows and the cartoon starts playing.
 */
const props = defineProps<{
  url: string
  title: string
  revealed: boolean[]
  open: boolean
}>()

const COLS = 2
const ROWS = Math.ceil(PUZZLE_PIECES / COLS)
const VIEW_W = 160
const VIEW_H = 90 // 16:9, same as the frame, so the SVG is not distorted
const pieces = jigsawPieces(COLS, ROWS, VIEW_W, VIEW_H)

/** [light, base] gradient stops per piece */
const PIECE_COLORS = [
  ['#ffc2d6', '#ff8fb1'],
  ['#ffe08f', '#ffc94d'],
  ['#9fd8f4', '#5dbbea'],
  ['#9ee6bf', '#5fd197'],
]

const src = computed(() => {
  if (!props.open || !props.url) return props.url
  try {
    const url = new URL(props.url)
    url.searchParams.set('autoplay', '1')
    return url.toString()
  }
  catch {
    return props.url
  }
})

function pieceStyle(piece: JigsawPiece) {
  const gone = props.revealed[piece.index] ?? false
  const dx = piece.col < (COLS - 1) / 2 ? -1 : 1
  const dy = piece.row < (ROWS - 1) / 2 ? -1 : 1
  return {
    transformBox: 'fill-box' as const,
    transformOrigin: 'center',
    transform: gone ? `translate(${dx * 55}px, ${dy * 40}px) rotate(${dx * dy * 40}deg) scale(0.2)` : 'none',
    opacity: gone ? 0 : 1,
  }
}
</script>

<template>
  <div
    class="mx-auto w-full transition-[max-width] duration-1000 ease-out"
    :class="open ? 'max-w-3xl' : 'max-w-xl'"
  >
    <div
      class="relative aspect-video overflow-hidden rounded-[2rem] bg-nixie-ink shadow-2xl ring-8 ring-white"
      :class="{ 'animate-glow': open }"
    >
      <iframe
        v-if="url"
        :src="src"
        :title="title"
        class="absolute inset-0 size-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      />
      <svg
        class="absolute inset-0 size-full"
        :class="{ 'pointer-events-none': open }"
        :viewBox="`0 0 ${VIEW_W} ${VIEW_H}`"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            v-for="(colors, i) in PIECE_COLORS"
            :id="`nixie-piece-${i}`"
            :key="i"
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop
              offset="0"
              :stop-color="colors[0]"
            />
            <stop
              offset="1"
              :stop-color="colors[1]"
            />
          </linearGradient>
        </defs>
        <g
          v-for="piece in pieces"
          :key="piece.index"
          class="transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.5,-0.6,0.6,1)]"
          :style="pieceStyle(piece)"
        >
          <path
            :d="piece.d"
            :fill="`url(#nixie-piece-${piece.index % PIECE_COLORS.length})`"
            stroke="#fff"
            stroke-width="1.4"
            stroke-linejoin="round"
          />
          <text
            :x="piece.cx"
            :y="piece.cy"
            text-anchor="middle"
            dominant-baseline="central"
            font-size="28"
            fill="#fff"
            stroke="rgb(61 58 79 / 0.18)"
            stroke-width="0.8"
            class="font-adigiana"
          >?</text>
        </g>
      </svg>
    </div>
  </div>
</template>
