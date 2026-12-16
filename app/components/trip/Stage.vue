<script setup lang="ts">
import type { Item, Moment } from '~/utils/stage'
import type { SceneEpisode } from '~/utils/story'

/**
 * The stage of an episode. While the lesson goes on it is a pencil sketch on paper: what is missing is dashed, and every
 * right answer (`built` of `pieces`) adds one real piece. With `live` the paper fades, the colours come and the scene
 * plays (utils/scenes.ts); `line` tells which of the four lines of the text belongs to the moment.
 */
const props = defineProps<{ episode: SceneEpisode, pieces: number, built: number, live: boolean }>()
const emit = defineEmits<{ line: [index: number], done: [] }>()

const { width: W, height: H, ground: G } = STAGE
const glow = `stage-glow-${useId()}`
const scene = computed(() => SCENES[props.episode.scene]())
const n = computed(() => Math.max(props.pieces, 1))

/* ---- the clock: runs only while the cartoon plays ---- */
const t = ref(0)
let frame = 0
let last = 0
function tick(now: number) {
  // a tab in the background pauses the story instead of jumping to its end
  t.value = Math.min(STORY_SECONDS, t.value + Math.min(0.05, last ? (now - last) / 1000 : 0))
  last = now
  if (t.value >= STORY_SECONDS) emit('done')
  else frame = requestAnimationFrame(tick)
}
function run() {
  cancelAnimationFrame(frame)
  last = 0
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    t.value = STORY_SECONDS
    emit('done')
    return
  }
  t.value = 0
  emit('line', 0)
  frame = requestAnimationFrame(tick)
}
watch(() => props.live, live => live && run())
watch(() => Math.min(3, Math.floor(t.value / LINE_SECONDS)), index => emit('line', index))
onBeforeUnmount(() => cancelAnimationFrame(frame))
defineExpose({ replay: run })

/* ---- the picture at this moment ---- */
const moment = computed<Moment>(() => ({ n: n.value, built: props.built, live: props.live }))
const back = computed(() => scene.value.back?.(t.value, moment.value) ?? [])
const mid = computed(() => scene.value.mid?.(t.value, moment.value) ?? [])
const front = computed(() => scene.value.front?.(t.value, moment.value) ?? [])
const dark = computed(() => scene.value.night?.(t.value, moment.value) ?? 0)

const parts = computed(() => Array.from({ length: n.value }, (_, i) => {
  const base = scene.value.piece(i, n.value)
  const item: Item = props.live ? { ...base, ...scene.value.move?.(i, n.value, t.value) } : base
  return { i, on: i < props.built, base, item }
}))
function at(item: Item): string {
  return tidy(`translate(${item.x ?? 0} ${item.y ?? 0}) rotate(${item.r ?? 0}) scale(${item.s ?? 1})`)
}

/** Actors are drawn big; on the stage they are half that size */
const SIZE = 0.5
const cast = computed(() => scene.value.cast
  .filter(actor => !props.episode.solo || actor.who === 'ant')
  .map((actor) => {
    const p = poseAt(actor.track, t.value)
    const y = G + p.y + (actor.lift ? stageLift(actor.lift, n.value, p.x) : 0)
    const flutter = actor.wings && t.value > actor.wings[0] && t.value < actor.wings[1]
    return {
      who: actor.who,
      transform: tidy(`translate(${p.x} ${y}) rotate(${p.r}) scale(${p.face * p.s * SIZE} ${p.s * SIZE})`),
      o: p.o,
      moving: actor.who === 'ladybug' ? !!flutter || (p.y < -8 && !actor.lift) : p.moving,
      happy: props.live && t.value >= (actor.happy ?? 99),
      onFoot: t.value < (actor.footUntil ?? -1),
      x: p.x,
      signY: Math.round(y - 66 * p.s),
      sign: actor.says?.find(([from, to]) => t.value >= from && t.value < to)?.[2],
    }
  }))

/** The camera never looks past the edges of the stage */
const camera = computed(() => {
  if (!props.live || !scene.value.cam) return undefined
  const { x, y, s } = poseAt(scene.value.cam, t.value)
  const cx = Math.min(W - W / 2 / s, Math.max(W / 2 / s, x))
  const cy = Math.min(H - H / 2 / s, Math.max(H / 2 / s, y))
  return `translate(${W / 2} ${H / 2}) scale(${s}) translate(${-cx} ${-cy})`
})

const SKY = { meadow: '#c9e9fb', forest: '#d5ecdc', swamp: '#cfe6ee' }
const TREES = [[24, 0.9], [92, 0.7], [392, 0.75], [456, 1]] as const
const gap = computed(() => scene.value.ground === 'pond' || scene.value.ground === 'ravine')
</script>

<template>
  <svg
    :viewBox="`0 0 ${W} ${H}`"
    class="block size-full"
    role="img"
    :aria-label="live ? episode.lines.join(' ') : `Малюнок історії. Готово: ${built} з ${pieces}`"
  >
    <defs>
      <radialGradient :id="glow">
        <stop
          offset="0"
          stop-color="#ffe08a"
          stop-opacity="0.9"
        />
        <stop
          offset="1"
          stop-color="#ffe08a"
          stop-opacity="0"
        />
      </radialGradient>
    </defs>

    <g :transform="camera">
      <!-- 1. the land -->
      <rect
        :width="W"
        :height="H"
        :fill="SKY[scene.place]"
      />
      <circle
        v-if="!scene.noSun"
        cx="420"
        cy="42"
        r="20"
        fill="#ffd76b"
      />
      <ellipse
        v-for="[x, r, c] in [[70, 62, '#b7e5c9'], [250, 84, '#c9ecd6'], [430, 58, '#b7e5c9']] as const"
        :key="x"
        :cx="x"
        :cy="G + 10"
        rx="150"
        :ry="r"
        :fill="c"
      />
      <template v-if="scene.place === 'forest' && episode.scene !== 'train'">
        <g
          v-for="[x, s] in TREES"
          :key="x"
          :transform="`translate(${x} ${G}) scale(${s})`"
        >
          <path
            d="M0 0V-70"
            stroke="#a87a52"
            stroke-width="11"
          />
          <path
            d="M-34 -48Q-44 -82 -18 -92Q-14 -128 6 -124Q32 -124 28 -92Q46 -78 34 -50Q0 -34 -34 -48Z"
            fill="#6cc79a"
          />
        </g>
      </template>
      <rect
        v-if="scene.ground === 'lake'"
        :y="G - 14"
        :width="W"
        :height="H"
        fill="#7cc8ee"
      />
      <template v-else-if="gap">
        <rect
          x="130"
          :y="G + 12"
          width="220"
          :height="H - G"
          :fill="scene.ground === 'pond' ? '#5dbbea' : '#8a6748'"
        />
        <path
          v-if="scene.ground === 'pond'"
          :d="`M172 ${G + 28}q10 -7 20 0t20 0M262 ${G + 52}q10 -7 20 0t20 0`"
          fill="none"
          stroke="#fff"
          stroke-opacity="0.7"
          stroke-width="3"
          stroke-linecap="round"
        />
        <path
          :d="`M-5 ${H + 5}V${G}H146Q150 ${G + 34} 158 ${H + 5}ZM${W + 5} ${H + 5}V${G}H334Q330 ${G + 34} 322 ${H + 5}Z`"
          fill="#8fdcb0"
        />
        <path
          :d="`M-5 ${G}H140M340 ${G}H${W + 5}`"
          stroke="#f3d9a8"
          stroke-width="9"
          stroke-linecap="round"
        />
      </template>
      <template v-else>
        <rect
          :y="G"
          :width="W"
          :height="H - G"
          fill="#8fdcb0"
        />
        <path
          :d="`M0 ${G}H${W}`"
          stroke="#f3d9a8"
          stroke-width="9"
        />
      </template>
      <TripArt
        :items="back"
        :glow="glow"
      />

      <!-- 2. the paper: the land is only pencilled in until the story comes alive -->
      <rect
        :width="W"
        :height="H"
        fill="#fffaf0"
        class="transition-opacity duration-700"
        :opacity="live ? 0 : 0.66"
      />
      <rect
        v-if="dark > 0.01"
        :width="W"
        :height="H"
        fill="#3a3768"
        :opacity="dark.toFixed(2)"
      />

      <!-- 3. what the child builds: dashed while missing, real when earned -->
      <TripArt
        :items="mid"
        :glow="glow"
      />
      <template v-if="!scene.clears">
        <g
          v-for="p in parts"
          :key="p.i"
          :transform="at(p.item)"
          :opacity="p.item.o"
        >
          <path
            v-if="!p.on"
            :d="tidy(p.base.art.find(shape => shape.f !== 'glow')?.d ?? '')"
            fill="#fff"
            :fill-opacity="p.base.art[0]?.f ? 0.25 : 0"
            :stroke="dark > 0.25 ? '#fffaf0' : '#8f8577'"
            stroke-width="2"
            stroke-dasharray="4 4"
          />
          <g
            v-else
            class="origin-center animate-pop-in [transform-box:fill-box]"
          >
            <TripArt
              :items="[{ art: p.base.art }]"
              :glow="glow"
            />
          </g>
        </g>
      </template>

      <!-- 4. who is there -->
      <g
        v-for="a in cast"
        :key="a.who"
        :transform="a.transform"
        :opacity="a.o"
      >
        <TripAnt
          v-if="a.who === 'ant'"
          :phase="t * 15"
          :running="a.moving"
          :happy="a.happy"
        />
        <TripFriend
          v-else
          :kind="a.who"
          :time="t"
          :moving="a.moving"
          :happy="a.happy"
          :on-foot="a.onFoot"
        />
      </g>

      <!-- what is cleared away lies over whoever is under it -->
      <template v-if="scene.clears">
        <g
          v-for="p in parts"
          :key="p.i"
          class="transition-[translate,opacity] duration-700 ease-in"
          :style="p.on ? { translate: `${p.i % 2 ? 60 : -50}px -130px`, opacity: 0 } : undefined"
        >
          <TripArt
            :items="[p.base]"
            :glow="glow"
          />
        </g>
      </template>
      <TripArt
        :items="front"
        :glow="glow"
      />
      <template
        v-for="a in cast"
        :key="a.who"
      >
        <text
          v-if="a.sign"
          :key="a.sign"
          :x="a.x"
          :y="a.signY"
          text-anchor="middle"
          font-size="20"
          class="origin-bottom animate-pop-in [transform-box:fill-box]"
        >{{ a.sign }}</text>
      </template>
    </g>
  </svg>
</template>
