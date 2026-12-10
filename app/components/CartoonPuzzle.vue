<script setup lang="ts">
import type { JigsawPiece } from '~/utils/jigsaw'

/**
 * The cartoon is loaded from the start but covered by jigsaw pieces;
 * each correct answer makes one piece fly away. When the puzzle is solved the frame grows,
 * glows and the cartoon starts playing. When the cartoon ends Знайка covers the frame (slot `ended`),
 * so YouTube's grid of other videos is never left there to tap.
 */
const props = defineProps<{
  url: string
  title: string
  revealed: boolean[]
  open: boolean
}>()
const emit = defineEmits<{ ended: [] }>()

const VIEW_W = 160
const VIEW_H = 90 // 16:9, same as the frame, so the SVG is not distorted

/** One piece per entry of `revealed`: 2 → 2×1, 4 → 2×2, 8 → 4×2 */
const rows = computed(() => (props.revealed.length >= 4 ? 2 : 1))
const cols = computed(() => Math.ceil(Math.max(props.revealed.length, 1) / rows.value))
const pieces = computed(() => jigsawPieces(cols.value, rows.value, VIEW_W, VIEW_H))
/** The "?" shrinks with the cells so it fits 8 small pieces too */
const markSize = computed(() => Math.min(28, Math.min(VIEW_W / cols.value, VIEW_H / rows.value) * 0.55))

const src = computed(() => cartoonSrc(props.url, props.open))

/** The cartoon has played to the end: the frame is covered until the child asks to watch again */
const ended = ref(false)
const player = useTemplateRef<HTMLIFrameElement>('player')

function post(messages: readonly object[]) {
  const target = player.value?.contentWindow
  messages.forEach(message => target?.postMessage(JSON.stringify(message), '*'))
}

/** Every (re)load of the player: ask it to report its state */
function onPlayerLoad() {
  post(PLAYER_MESSAGES.listen)
}

function onMessage(event: MessageEvent) {
  if (event.source !== player.value?.contentWindow || !isPlayerOrigin(event.origin)) return
  if (!props.open || ended.value || !isEndedMessage(event.data)) return
  ended.value = true
  // a fullscreen player would keep showing YouTube's grid above Знайка
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
  emit('ended')
}

function replay() {
  ended.value = false
  post(PLAYER_MESSAGES.replay)
}

onMounted(() => window.addEventListener('message', onMessage))
onBeforeUnmount(() => window.removeEventListener('message', onMessage))

/**
 * Pieces sit outside the clipped frame so a flying piece is not cut off at the edge;
 * pieces still in place are clipped to the frame's rounded corners instead.
 * The SVG scales uniformly (16:9 in 16:9), so the 2rem radius is converted to viewBox units.
 */
const overlay = useTemplateRef<SVGSVGElement>('overlay')
const cornerRadius = ref(9)
let resizeObserver: ResizeObserver | undefined
onMounted(() => {
  if (!overlay.value) return
  resizeObserver = new ResizeObserver(([entry]) => {
    const width = entry?.contentRect.width
    if (width) cornerRadius.value = (32 * VIEW_W) / width
  })
  resizeObserver.observe(overlay.value)
})
onBeforeUnmount(() => resizeObserver?.disconnect())

function pieceStyle(piece: JigsawPiece) {
  const gone = props.revealed[piece.index] ?? false
  const dx = piece.col < (cols.value - 1) / 2 ? -1 : 1
  const dy = piece.row < (rows.value - 1) / 2 ? -1 : 1
  return {
    transformBox: 'fill-box' as const,
    transformOrigin: 'center',
    transform: gone ? `translate(${dx * 90}px, ${dy * 70}px) rotate(${dx * dy * 50}deg) scale(0.5)` : 'none',
    opacity: gone ? 0 : 1,
    // flown pieces stay invisible over the riddle column: let clicks through to the answers
    pointerEvents: gone ? 'none' as const : undefined,
  }
}
</script>

<template>
  <div
    class="mx-auto w-full transition-[max-width] duration-1000 ease-out"
    :class="open ? 'max-w-3xl' : 'max-w-xl'"
  >
    <div class="relative aspect-video">
      <div
        class="absolute inset-0 overflow-hidden rounded-[2rem] bg-nixie-ink shadow-2xl ring-8 ring-white"
        :class="{ 'animate-glow': open }"
      >
        <iframe
          v-if="url"
          ref="player"
          :src="src"
          :title="title"
          class="absolute inset-0 size-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
          @load="onPlayerLoad"
        />

        <!-- opaque, over the whole player: nothing of YouTube's end screen shows through or can be tapped -->
        <Transition
          enter-from-class="opacity-0"
          enter-active-class="transition-opacity duration-500"
        >
          <div
            v-if="open && ended"
            class="absolute inset-0 z-20 grid place-items-center bg-linear-to-br from-candy-purple to-candy-pink p-3 sm:p-6"
          >
            <slot
              name="ended"
              :replay="replay"
            />
          </div>
        </Transition>
      </div>
      <svg
        ref="overlay"
        class="absolute inset-0 z-10 size-full overflow-visible"
        :class="{ 'pointer-events-none': open }"
        :viewBox="`0 0 ${VIEW_W} ${VIEW_H}`"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <clipPath id="nixie-frame">
            <rect
              :width="VIEW_W"
              :height="VIEW_H"
              :rx="cornerRadius"
            />
          </clipPath>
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
          :clip-path="revealed[piece.index] ? undefined : 'url(#nixie-frame)'"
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
            :font-size="markSize"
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
