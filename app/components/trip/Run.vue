<script setup lang="ts">
import { pulse } from '~/utils/forest-kit/draw'
import type { Cue } from '~/utils/voices'
import type { Run } from '~/utils/run'
import type { Item } from '~/utils/stage'
import type { RunName } from '~/utils/runs'

/**
 * A lesson as a level of a side-scrolling game (utils/run.ts). The picture stands still while the child thinks;
 * every right answer (`built` grows) takes the hero through one obstacle, and after the last one, when the lesson
 * is won (`live`), the finale plays.
 */
const props = defineProps<{ run: RunName, pieces: number, built: number, live: boolean, label: string, /** Second of the finale for the next line of the story */ lineAt?: number }>()
const emit = defineEmits<{ done: [], line: [number] }>()

const { width: W, height: H, ground: G } = STAGE
const glow = `run-glow-${useId()}`
const level = computed(() => RUNS[props.run] as Run)
const n = computed(() => Math.max(1, props.pieces))

/** Everything that happens has its sound (utils/forest-sounds.ts) */
const { playSound } = useSounds()
const sounds = computed(() => SOUNDSCAPES[props.run])
function hear(cues: Cue[] | undefined, from: number, to: number) {
  cues?.forEach(([at, sound]) => at >= from && at < to && playSound(sound))
}

/** Obstacles behind the hero, and seconds inside the current one (or inside the finale when all are behind) */
const passed = ref(0)
const t = ref(0)
let frame = 0
let last = 0
/** The slow clock of a place that waits: leaves, breathing, mist. A dozen pictures a second are enough for that */
const w = ref(0)
let idle: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  if (level.value.room.sky && !calm()) idle = setInterval(() => document.hidden || (w.value += 0.08), 80)
})
onBeforeUnmount(() => clearInterval(idle))
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function tick(now: number) {
  const dt = Math.min(0.05, last ? (now - last) / 1000 : 0)
  last = now
  const before = t.value
  if (passed.value < props.built) {
    // quick answers queue up: the hero hurries to catch up with the child
    t.value += dt * RUN_TEMPO * (1 + (props.built - passed.value - 1) * 0.8)
    hear(sounds.value?.obstacles[passed.value % 8], before, t.value)
    if (t.value >= runKeys(level.value, passed.value).seconds) {
      passed.value++
      t.value = 0
    }
  }
  else if (props.live && passed.value >= n.value) {
    t.value = Math.min(FINALE_SECONDS, t.value + dt)
    hear(sounds.value?.finale, before, t.value)
    if (props.lineAt !== undefined && before < props.lineAt && t.value >= props.lineAt) emit('line', 1)
    if (t.value >= FINALE_SECONDS) {
      frame = 0
      emit('done')
      return
    }
  }
  else {
    frame = 0
    return
  }
  frame = requestAnimationFrame(tick)
}
function wake() {
  if (calm()) {
    passed.value = props.built
    t.value = props.live ? FINALE_SECONDS : 0
    if (props.live) emit('done')
    return
  }
  if (frame) return
  last = 0
  frame = requestAnimationFrame(tick)
}
function replay() {
  emit('line', 0)
  passed.value = n.value
  t.value = 0
  wake()
}
watch(() => [props.built, props.live] as const, ([built]) => {
  // the same lesson once more
  if (built < passed.value) {
    passed.value = built
    t.value = 0
  }
  wake()
})
onBeforeUnmount(() => cancelAnimationFrame(frame))
defineExpose({ replay })

const inFinale = computed(() => passed.value >= n.value)
const hero = computed(() => {
  const now = inFinale.value ? level.value.finale : runKeys(level.value, passed.value)
  const p = poseAt(now.hero, t.value)
  const still = now.still && t.value > now.still[0] && t.value < now.still[1]
  return {
    x: passed.value * SLOT + ('look' in now && now.look ? poseAt(now.look, t.value).x : p.x),
    transform: tidy(`translate(${passed.value * SLOT + p.x} ${G + p.y}) rotate(${p.r}) scale(${p.face * p.s * 0.5} ${p.s * 0.5})`),
    light: { x: (passed.value * SLOT + p.x).toFixed(1), y: (G + p.y - 24).toFixed(1) },
    o: p.o,
    running: p.moving && !still,
    wind: 'wind' in now && now.wind ? pulse(t.value, now.wind[0], now.wind[1]) ** 0.4 : 0,
    happy: inFinale.value ? t.value > 4 : !!still,
  }
})
const friends = computed(() => {
  const now = inFinale.value ? level.value.finale : runKeys(level.value, passed.value)
  const base = passed.value * SLOT
  return [now.friend ?? []].flat().map(({ who, track, onFoot: walks }) => {
    const onFoot = typeof walks === 'function' ? walks(t.value) : walks
    const p = poseAt(track, t.value)
    return { x: base + p.x, transform: tidy(`translate(${base + p.x} ${G + p.y}) rotate(${p.r}) scale(${p.face * 0.5} 0.5)`), o: p.o, who, moving: p.moving || (who === 'ladybug' && p.y < -2 && !onFoot), onFoot: onFoot || (who === 'ladybug' && p.y > -2) }
  })
})

const worn = computed(() => {
  const now = inFinale.value ? level.value.finale : runKeys(level.value, passed.value)
  return now.wear?.(t.value, w.value) ?? []
})

/**
 * The camera runs with the hero, but holds back for a friend who lags behind, so nobody slips out at the left edge
 * of a phone (docs/game/rules.md, «Усі в кадрі»); in the finale it settles on the whole room
 */
const camera = computed(() => {
  const end = n.value * SLOT
  if (!inFinale.value) {
    const lead = hero.value.x - LEAD
    const rear = Math.min(...friends.value.filter(f => f.o > 0.5 && f.x > hero.value.x - 260).map(f => f.x))
    return Number.isFinite(rear) ? Math.max(hero.value.x - 330, Math.min(lead, rear - 90)) : lead
  }
  const from = end + WAIT - LEAD
  return from + (end - from) * ramp(t.value, 0, 1.6)
})
/**
 * The visible piece of the stage: a little closer while the hero runs, the whole room in the finale. While the hero runs
 * the view keeps more room behind him than before, so the friends who wait behind are in the picture on a phone
 * (docs/game/rules.md, «Усі в кадрі»). The ground stays at
 * one height of the screen. The svg is not cut at its edges, so a higher or wider panel simply shows more of the place.
 */
const view = computed(() => {
  const k = inFinale.value ? ramp(t.value, 0, 1.6) : 0
  const width = 400 + (W - 400) * k
  const height = width * H / W
  return `${tidy(String(20 * (1 - k)))} ${tidy(String(G - height * G / H))} ${tidy(String(width))} ${tidy(String(height))}`
})
const lantern = computed(() => {
  const now = inFinale.value ? level.value.finale : runKeys(level.value, passed.value)
  return level.value.lantern && now.lantern?.(t.value) !== false
})
const night = computed(() => (inFinale.value ? level.value.finale.night?.(t.value) ?? 0 : 0))

/** Only the slots in view are drawn, and nothing grows in the air over a hole */
const slots = computed(() => {
  const list: { i: number, back: Item[], front: Item[], decor: Item[] }[] = []
  const reach = level.value.room.sky ? 2 : 1
  for (let i = Math.max(-reach, passed.value - reach); i <= Math.min(n.value + reach - 1, passed.value + reach); i++) {
    if (i < 0 || i > n.value) list.push({ i, back: [], front: [], decor: level.value.room.decor(Math.abs(i)) })
    else if (i === n.value) {
      const time = inFinale.value ? t.value : 0
      list.push({ i, back: level.value.finale.back(time), front: level.value.finale.front?.(time) ?? [], decor: [] })
    }
    else {
      const obstacle = runKeys(level.value, i)
      const time = i < passed.value ? obstacle.seconds : i === passed.value ? t.value : 0
      list.push({ i, back: obstacle.back(time, w.value), front: obstacle.front?.(time, w.value) ?? [], decor: level.value.room.decor(i).filter(item => !obstacle.hole || (item.y ?? 0) < G + 10 || (item.x ?? 0) < obstacle.hole[0] - 20 || (item.x ?? 0) > obstacle.hole[1] + 20) })
    }
  }
  return list
})
/** The floor between the holes */
const floor = computed(() => {
  const parts: { x: number, w: number }[] = []
  let x = (passed.value - 4) * SLOT
  for (const { i } of slots.value) {
    const hole = i >= 0 && i < n.value ? runKeys(level.value, i).hole : undefined
    if (!hole) continue
    parts.push({ x, w: i * SLOT + hole[0] - x })
    x = i * SLOT + hole[1]
  }
  parts.push({ x, w: (passed.value + 6) * SLOT - x })
  return parts
})
const stripes = computed(() => {
  if (level.value.room.far) return []
  const first = Math.floor(camera.value / 60)
  return Array.from({ length: 10 }, (_, i) => (first + i) * 60)
})
</script>

<template>
  <svg
    :viewBox="view"
    class="block overflow-visible"
    role="img"
    :aria-label="live ? label : `Мандрик у дорозі. Пройдено: ${built} з ${pieces}`"
  >
    <defs>
      <radialGradient :id="glow">
        <stop
          offset="0"
          stop-color="#ffe08a"
          stop-opacity="0.85"
        />
        <stop
          offset="1"
          stop-color="#ffe08a"
          stop-opacity="0"
        />
      </radialGradient>
      <linearGradient
        v-if="level.room.sky"
        :id="`${glow}-sky`"
        gradientUnits="userSpaceOnUse"
        x1="0"
        y1="-40"
        x2="0"
        :y2="G"
      >
        <stop
          v-for="(colour, i) in level.room.sky"
          :key="colour"
          :offset="i / (level.room.sky.length - 1)"
          :stop-color="colour"
        />
      </linearGradient>
    </defs>
    <rect
      x="-1000"
      y="-800"
      width="2500"
      :height="H + 800"
      :fill="level.room.sky ? `url(#${glow}-sky)` : level.room.wall"
    />
    <TripArt
      v-if="level.room.far"
      :items="level.room.far(camera, w)"
      :glow="glow"
    />
    <g :transform="tidy(`translate(${-camera} 0)`)">
      <rect
        v-for="x in stripes"
        :key="x"
        :x="x"
        y="-200"
        width="30"
        :height="G + 200"
        :fill="level.room.stripe"
      />
      <rect
        :x="camera - 1000"
        :y="G"
        :width="2500"
        :height="900"
        :fill="level.room.pit ?? '#2f2a55'"
      />
      <g
        v-for="part in floor"
        :key="part.x"
      >
        <rect
          :x="part.x"
          :y="G - 2"
          :width="part.w"
          :height="900"
          :fill="level.room.floor"
        />
        <rect
          :x="part.x"
          :y="G - 2"
          :width="part.w"
          height="6"
          :fill="level.room.board"
        />
      </g>
      <g
        v-for="slot in slots"
        :key="`d${slot.i}`"
        :transform="`translate(${slot.i * SLOT} 0)`"
      >
        <TripArt
          :items="slot.decor"
          :glow="glow"
        />
      </g>
      <g
        v-for="slot in slots"
        :key="`b${slot.i}`"
        :transform="`translate(${slot.i * SLOT} 0)`"
      >
        <TripArt
          :items="slot.back"
          :glow="glow"
        />
      </g>
      <rect
        v-if="level.room.dusk"
        :x="camera - 1000"
        y="-800"
        width="2500"
        height="2000"
        fill="#1f1b40"
        :opacity="level.room.dusk"
      />
      <circle
        v-if="level.light && lantern"
        :cx="hero.light.x"
        :cy="hero.light.y"
        :r="level.light"
        :fill="`url(#${glow})`"
        opacity="0.6"
      />
      <g
        v-for="friend in friends"
        :key="friend.who"
        :transform="friend.transform"
        :opacity="friend.o"
      >
        <TripFriend
          :kind="friend.who"
          :time="t"
          :moving="friend.moving"
          :on-foot="friend.onFoot"
          :happy="hero.happy"
        />
      </g>
      <g
        :transform="hero.transform"
        :opacity="hero.o"
      >
        <TripAnt
          :phase="hero.running ? t * 17 : w * 1.6"
          :lantern="lantern"
          :running="hero.running"
          :wind="hero.wind"
          :happy="hero.happy"
        />
      </g>
      <g
        v-if="worn.length"
        :transform="`translate(${passed * SLOT} 0)`"
      >
        <TripArt
          :items="worn"
          :glow="glow"
        />
      </g>
      <rect
        v-if="night > 0.01"
        :x="camera - 1000"
        y="-800"
        width="2500"
        height="2000"
        fill="#1f1b40"
        :opacity="night.toFixed(2)"
      />
      <g
        v-for="slot in slots"
        :key="`f${slot.i}`"
        :transform="`translate(${slot.i * SLOT} 0)`"
      >
        <TripArt
          :items="slot.front"
          :glow="glow"
        />
      </g>
    </g>
  </svg>
</template>
