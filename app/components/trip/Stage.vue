<script setup lang="ts">
import type { Episode } from '~/utils/story'

/**
 * The stage of an episode (see utils/story.ts). While the lesson goes on it is a pencil sketch on paper: the missing
 * way is dashed, and every right answer (`built` of `pieces`) adds one real piece. With `live` the paper fades,
 * the colours come and the ant goes on along what the child has built; then `done`.
 */
const props = defineProps<{ episode: Episode, pieces: number, built: number, live: boolean }>()
const emit = defineEmits<{ done: [] }>()

const { width: W, height: H, ground: G, from: A, to: B, start: START, top: TOP } = STAGE
const uid = useId()

const kind = computed(() => props.episode.kind)
const n = computed(() => Math.max(props.pieces, 1))
const parts = computed(() => Array.from({ length: n.value }, (_, i) => ({
  i,
  x: pieceX(i, n.value),
  on: i < props.built,
})))
const step = computed(() => (B - A) / n.value)

/* ---- the clock: runs only while the cartoon plays ---- */
const WAKE = 0.7
const TRAVEL = 3.8
const END = WAKE + TRAVEL + 2.4
const t = ref(0)
let frame = 0
let last = 0
function tick(now: number) {
  // a tab in the background pauses the story instead of jumping to its end
  t.value = Math.min(END, t.value + Math.min(0.05, last ? (now - last) / 1000 : 0))
  last = now
  if (t.value >= END) emit('done')
  else frame = requestAnimationFrame(tick)
}
function run() {
  cancelAnimationFrame(frame)
  last = 0
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    t.value = END
    emit('done')
    return
  }
  t.value = 0
  frame = requestAnimationFrame(tick)
}
watch(() => props.live, live => live && run())
onBeforeUnmount(() => cancelAnimationFrame(frame))
defineExpose({ replay: run })

/* ---- who is where ---- */
const way = computed(() => Math.min(1, Math.max(0, (t.value - WAKE) / TRAVEL)))
const arrived = computed(() => way.value >= 1)
const moving = computed(() => way.value > 0 && !arrived.value && kind.value !== 'house')
const cheer = (shift: number) => (arrived.value && t.value < END ? -Math.abs(Math.sin((t.value - WAKE - TRAVEL) * 5 + shift)) * 10 : 0)

const stop = computed(() => {
  if (kind.value === 'house') return START
  if (!props.episode.guest) return 405
  return kind.value === 'leaves' ? 176 : 372
})
const antX = computed(() => START + (stop.value - START) * way.value)
const flying = computed(() => kind.value === 'balloons')
const flight = computed(() => -Math.sin(way.value * Math.PI) * 74)
const antY = computed(() => stageLift(kind.value, n.value, antX.value))

/** Friends on the ground follow the ant one after another; in front of the stairs they wait below */
const followers = computed(() => props.episode.crew
  .filter(f => f !== props.episode.owner && !(f === 'ladybug' && !onFoot(f)) && !(flying.value && f === 'snail'))
  .map((friend, i) => {
    if (flying.value) {
      // the frog leaps over the hedge instead of taking a place in the basket
      const k = Math.min(1, Math.max(0, way.value * 1.6 - 0.45))
      return { friend, x: 30 + 290 * k, y: -Math.sin(k * Math.PI) * 92, moving: false }
    }
    const x = (kind.value === 'steps' ? START : antX.value) - 50 - i * 42
    return { friend, x, y: stageLift(kind.value, n.value, x), moving: moving.value && kind.value !== 'steps' }
  }))
function onFoot(friend: string) {
  return props.episode.onFoot?.includes(friend as 'ladybug') ?? false
}
const ladybugFlies = computed(() => props.episode.crew.includes('ladybug') && !onFoot('ladybug') && props.episode.owner !== 'ladybug')
const ladybug = computed(() => ({
  x: antX.value - 34 + (flying.value ? 78 * Math.sin(way.value * Math.PI) : 0),
  y: G - 88 + (flying.value ? flight.value * 0.7 : antY.value) + Math.sin(t.value * 4) * 5,
}))
const guestAt = computed(() => {
  if (kind.value === 'leaves') return { x: 240, y: 0 }
  return { x: 432, y: kind.value === 'steps' ? -TOP : 0 }
})

/* ---- what is built ---- */
const dark = computed(() => kind.value === 'lanterns' || props.episode.owner === 'frog')
const lit = computed(() => props.built / n.value)
/** The lantern rope hangs between two posts */
const ropeY = (x: number) => 62 + 26 * Math.sin(((x - 40) / (W - 80)) * Math.PI)
const lanterns = computed(() => parts.value.map(p => ({ ...p, x: 40 + ((p.i + 0.5) * (W - 80)) / n.value })))
const LEAF_COLOURS = ['#f2a541', '#e8703f', '#d9534f', '#f7c948', '#c98a3c', '#ef8e5b']
const balloons = computed(() => parts.value.map((p) => {
  const k = n.value === 1 ? 0.5 : p.i / (n.value - 1)
  return { ...p, x: (k - 0.5) * 108, y: -78 - Math.sin(k * Math.PI) * 18 - (p.i % 2) * 18, colour: candyColor(p.i) }
}))
const party = computed(() => props.live && props.episode.owner === 'frog')
const neighbours = computed(() => props.episode.crew.filter(f => f !== props.episode.owner))
const TREES = [[24, 0.9], [92, 0.7], [392, 0.75], [456, 1]] as const
</script>

<template>
  <svg
    :viewBox="`0 0 ${W} ${H}`"
    class="block size-full"
    role="img"
    :aria-label="live ? episode.after : `${episode.before} Готово: ${built} з ${pieces}`"
  >
    <defs>
      <clipPath :id="`${uid}-house`">
        <rect
          x="-100"
          width="200"
          :y="-128 * lit"
          height="140"
          class="transition-[y] duration-500"
        />
      </clipPath>
      <radialGradient :id="`${uid}-glow`">
        <stop
          offset="0"
          stop-color="#ffe08a"
          stop-opacity="0.95"
        />
        <stop
          offset="1"
          stop-color="#ffe08a"
          stop-opacity="0"
        />
      </radialGradient>
    </defs>

    <!-- 1. the land -->
    <rect
      :width="W"
      :height="H"
      :fill="episode.place === 'swamp' ? '#cfe6ee' : episode.place === 'forest' ? '#d5ecdc' : '#c9e9fb'"
    />
    <circle
      v-if="!dark"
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
    <g v-if="episode.place === 'forest'">
      <g
        v-for="[x, s] in TREES"
        :key="x"
        :transform="`translate(${x} ${G}) scale(${s})`"
      >
        <path
          d="M0 0V-70"
          stroke="#a87a52"
          stroke-width="11"
          stroke-linecap="round"
        />
        <path
          d="M-34 -48Q-44 -82 -18 -92Q-14 -128 6 -124Q32 -124 28 -92Q46 -78 34 -50Q0 -34 -34 -48Z"
          fill="#6cc79a"
        />
      </g>
    </g>
    <g
      v-if="episode.place === 'swamp'"
      stroke="#4f9d74"
      stroke-width="4"
      stroke-linecap="round"
    >
      <g
        v-for="x in [18, 34, 452, 468]"
        :key="x"
      >
        <path :d="`M${x} ${G}V${G - 62 - (x % 4) * 6}`" />
        <path
          :d="`M${x} ${G - 60 - (x % 4) * 6}v-16`"
          stroke="#a87a52"
          stroke-width="9"
        />
      </g>
    </g>

    <!-- ground: whole, or with a gap to cross -->
    <template v-if="kind === 'bridge' || kind === 'stones'">
      <rect
        :x="A - 8"
        :y="G + 12"
        :width="B - A + 16"
        :height="H - G"
        :fill="kind === 'bridge' && episode.place === 'forest' ? '#8a6748' : '#5dbbea'"
      />
      <path
        v-if="!(kind === 'bridge' && episode.place === 'forest')"
        :d="`M${A + 14} ${G + 30}q10 -7 20 0t20 0M${B - 70} ${G + 46}q10 -7 20 0t20 0`"
        fill="none"
        stroke="#fff"
        stroke-opacity="0.7"
        stroke-width="3"
        stroke-linecap="round"
      />
      <path
        :d="`M-5 ${H + 5}V${G}H${A - 4}Q${A} ${G + 34} ${A + 12} ${H + 5}ZM${W + 5} ${H + 5}V${G}H${B + 4}Q${B} ${G + 34} ${B - 12} ${H + 5}Z`"
        fill="#8fdcb0"
      />
      <path
        :d="`M-5 ${G}H${A - 10}M${B + 10} ${G}H${W + 5}`"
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
    <!-- the stump to climb, the hedge to fly over -->
    <g v-if="kind === 'steps'">
      <path
        :d="`M${B} ${H}V${G - TOP}H${W + 5}V${H}Z`"
        fill="#b97b4b"
      />
      <path
        :d="`M${B} ${G - TOP}H${W + 5}`"
        stroke="#ecc99c"
        stroke-width="12"
        stroke-linecap="round"
      />
      <path
        :d="`M${B + 36} ${H}V${G - 70}M${B + 92} ${H}V${G - 46}`"
        stroke="#9c6238"
        stroke-width="5"
        stroke-linecap="round"
      />
    </g>
    <path
      v-if="flying"
      :d="`M206 ${G}V${G - 40}Q206 ${G - 62} 226 ${G - 58}Q240 ${G - 72} 256 ${G - 58}Q276 ${G - 60} 274 ${G - 40}V${G}Z`"
      fill="#4bbd84"
    />

    <!-- 2. the paper: everything above is only pencilled in until the story comes alive -->
    <rect
      :width="W"
      :height="H"
      fill="#fffaf0"
      class="transition-opacity duration-700"
      :opacity="live ? 0 : 0.72"
    />
    <rect
      v-if="dark"
      :width="W"
      :height="H"
      fill="#3a3768"
      class="transition-opacity duration-700"
      :opacity="party ? 0.5 : kind === 'lanterns' ? 0.55 - lit * 0.3 : 0"
    />

    <!-- 3. what the child builds: dashed while missing, real when earned -->
    <g v-if="kind === 'lanterns' || party">
      <path
        :d="`M40 62Q${W / 2} ${62 + 52} ${W - 40} 62M40 ${G}V56M${W - 40} ${G}V56`"
        fill="none"
        stroke="#8f5a34"
        stroke-width="4"
        stroke-linecap="round"
      />
      <g
        v-for="p in lanterns"
        :key="p.i"
        :transform="`translate(${p.x} ${ropeY(p.x)})`"
      >
        <g :class="{ 'animate-pop-in [transform-box:fill-box] origin-center': p.on }">
          <circle
            v-if="p.on"
            cy="20"
            r="38"
            :fill="`url(#${uid}-glow)`"
          />
          <rect
            x="-12"
            y="5"
            width="24"
            height="30"
            rx="10"
            :fill="p.on ? candyColor(p.i) : '#ffffff22'"
            :stroke="p.on ? '#fff' : '#fffaf0'"
            stroke-width="2.5"
            :stroke-dasharray="p.on ? undefined : '4 4'"
          />
          <ellipse
            v-if="p.on"
            cy="20"
            rx="5"
            ry="8"
            fill="#fff6cf"
          />
        </g>
      </g>
    </g>

    <g v-if="kind === 'bridge'">
      <g
        v-for="p in parts"
        :key="p.i"
      >
        <rect
          :x="p.x - step / 2 + 1.5"
          :y="G - 5"
          :width="step - 3"
          height="14"
          rx="4"
          fill="none"
          stroke="#8f8577"
          stroke-width="2"
          stroke-dasharray="4 4"
        />
        <rect
          v-if="p.on"
          :x="p.x - step / 2 + 1.5"
          :y="G - 5"
          :width="step - 3"
          height="14"
          rx="4"
          fill="#d39a66"
          stroke="#9c6238"
          stroke-width="2"
          class="origin-center animate-pop-in [transform-box:fill-box]"
        />
      </g>
    </g>

    <g v-if="kind === 'stones'">
      <g
        v-for="p in parts"
        :key="p.i"
      >
        <ellipse
          :cx="p.x"
          :cy="G + 8"
          :rx="Math.min(17, step / 2 - 1.5)"
          ry="8"
          fill="none"
          stroke="#8f8577"
          stroke-width="2"
          stroke-dasharray="4 4"
        />
        <ellipse
          v-if="p.on"
          :cx="p.x"
          :cy="G + 8"
          :rx="Math.min(17, step / 2 - 1.5)"
          ry="8"
          fill="#a9a3b8"
          stroke="#7d778f"
          stroke-width="2"
          class="origin-center animate-pop-in [transform-box:fill-box]"
        />
      </g>
    </g>

    <g v-if="kind === 'steps'">
      <template
        v-for="p in parts"
        :key="p.i"
      >
        <rect
          :x="p.x - step / 2 + 1"
          :y="G - (TOP * (p.i + 1)) / n"
          :width="step - 2"
          :height="(TOP * (p.i + 1)) / n"
          rx="4"
          fill="none"
          stroke="#8f8577"
          stroke-width="2"
          stroke-dasharray="4 4"
        />
        <rect
          v-if="p.on"
          :x="p.x - step / 2 + 1"
          :y="G - (TOP * (p.i + 1)) / n"
          :width="step - 2"
          :height="(TOP * (p.i + 1)) / n"
          rx="4"
          fill="#ffd08a"
          stroke="#c98a3c"
          stroke-width="2"
          class="origin-bottom animate-pop-in [transform-box:fill-box]"
        />
      </template>
    </g>

    <g
      v-if="kind === 'house' && episode.owner"
    >
      <g
        v-for="(friend, i) in neighbours"
        :key="friend"
        :transform="`translate(${392 + i * 52} ${G}) scale(0.5)`"
        :opacity="live ? 1 : 0.35"
        class="transition-opacity duration-700"
      >
        <TripHouse :owner="friend" />
      </g>
      <g :transform="`translate(240 ${G}) scale(1.25)`">
        <g opacity="0.2">
          <TripHouse :owner="episode.owner" />
        </g>
        <path
          v-for="i in live ? 0 : pieces - 1"
          :key="i"
          :d="`M-66 ${(-128 * i) / pieces}H66`"
          stroke="#8f8577"
          stroke-opacity="0.45"
          stroke-width="1.5"
          stroke-dasharray="4 4"
        />
        <g :clip-path="`url(#${uid}-house)`">
          <TripHouse :owner="episode.owner" />
        </g>
      </g>
    </g>

    <!-- 4. who goes there -->
    <g
      v-if="episode.guest && (kind === 'leaves' || live)"
      class="animate-pop-in origin-center [transform-box:fill-box]"
    >
      <g :transform="`translate(${guestAt.x} ${G + guestAt.y + cheer(1)}) scale(${guestAt.x > 300 ? -0.52 : 0.52} 0.52)`">
        <TripFriend
          :kind="episode.guest"
          :on-foot="episode.guest === 'snail'"
          :happy="arrived"
        />
      </g>
    </g>

    <g
      v-for="(f, i) in followers"
      :key="f.friend"
      :transform="`translate(${f.x} ${G + f.y + cheer(i + 1)}) scale(0.5)`"
    >
      <TripFriend
        :kind="f.friend"
        :time="t"
        :moving="f.moving && f.friend !== 'ladybug'"
        :happy="arrived"
      />
    </g>

    <g :transform="`translate(${antX} ${flying ? G + flight : 0})`">
      <template v-if="flying">
        <g
          v-for="b in balloons"
          :key="b.i"
        >
          <path
            :d="`M${b.x} ${b.y + 18}L${b.x * 0.28} -34`"
            :stroke="b.on ? '#7d778f' : '#8f857788'"
            stroke-width="1.5"
            :stroke-dasharray="b.on ? undefined : '3 4'"
          />
          <g :class="{ 'animate-pop-in origin-bottom [transform-box:fill-box]': b.on }">
            <ellipse
              :cx="b.x"
              :cy="b.y"
              rx="15"
              ry="18"
              :fill="b.on ? b.colour : '#fffaf0'"
              :stroke="b.on ? '#fff' : '#8f8577'"
              stroke-width="2"
              :stroke-dasharray="b.on ? undefined : '4 4'"
            />
          </g>
        </g>
        <g
          v-if="episode.crew.includes('snail')"
          transform="translate(-22 -14) scale(0.36)"
        >
          <TripFriend
            kind="snail"
            :happy="way > 0"
          />
        </g>
        <g transform="translate(8 -12) scale(0.4)">
          <TripAnt :happy="way > 0" />
        </g>
        <path
          d="M-36 -32H36L28 2Q0 8 -28 2Z"
          fill="#d39a66"
          stroke="#9c6238"
          stroke-width="3"
          stroke-linejoin="round"
        />
        <path
          d="M-33 -20H33M-31 -9H31"
          stroke="#9c6238"
          stroke-opacity="0.6"
          stroke-width="2"
        />
      </template>
      <g
        v-else
        :transform="`translate(0 ${G + antY + cheer(0)}) scale(0.52)`"
      >
        <TripAnt
          :phase="t * 15"
          :running="moving"
          :happy="arrived"
        />
      </g>
    </g>

    <g
      v-if="episode.owner"
      :transform="`translate(332 ${G + 22 + cheer(2)}) scale(0.5)`"
    >
      <TripFriend
        :kind="episode.owner"
        :happy="live"
      />
    </g>
    <g
      v-if="ladybugFlies"
      :transform="`translate(${ladybug.x} ${ladybug.y}) scale(0.5)`"
    >
      <TripFriend
        kind="ladybug"
        :time="t"
        moving
        :happy="arrived"
      />
    </g>

    <!-- leaves lie over the path (and over who sits under them) and fly off one by one -->
    <g v-if="kind === 'leaves'">
      <g
        v-for="p in parts"
        :key="p.i"
        class="transition-[translate,opacity] duration-700 ease-in"
        :style="p.on ? { translate: `${p.i % 2 ? 60 : -50}px -130px`, opacity: 0 } : undefined"
      >
        <g :transform="`translate(${p.x} ${G - 6 - (p.i % 2) * 16}) rotate(${(p.i * 47) % 70 - 35}) scale(${n > 4 ? 1 : 1.5})`">
          <path
            d="M-25 4Q-12 -23 25 -5Q10 22 -25 4Z"
            :fill="LEAF_COLOURS[p.i % LEAF_COLOURS.length]"
            stroke="#fffaf0"
            stroke-width="2"
          />
          <path
            d="M-25 4Q0 2 18 -4"
            fill="none"
            stroke="#8f5a34"
            stroke-opacity="0.5"
            stroke-width="2"
            stroke-linecap="round"
          />
        </g>
      </g>
    </g>
  </svg>
</template>
