<script setup lang="ts">
import type { Run } from '~/utils/run'
import type { Item } from '~/utils/stage'
import type { RunName } from '~/utils/runs'

/**
 * A lesson as a level of a side-scrolling game (utils/run.ts). The picture stands still while the child thinks;
 * every right answer (`built` grows) takes the hero through one obstacle, and after the last one, when the lesson
 * is won (`live`), the finale plays.
 */
const props = defineProps<{ run: RunName, pieces: number, built: number, live: boolean, label: string }>()
const emit = defineEmits<{ done: [] }>()

const { width: W, height: H, ground: G } = STAGE
const glow = `run-glow-${useId()}`
const level = computed(() => RUNS[props.run] as Run)
const n = computed(() => Math.max(1, props.pieces))

/** Obstacles behind the hero, and seconds inside the current one (or inside the finale when all are behind) */
const passed = ref(0)
const t = ref(0)
let frame = 0
let last = 0
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function tick(now: number) {
  const dt = Math.min(0.05, last ? (now - last) / 1000 : 0)
  last = now
  if (passed.value < props.built) {
    // quick answers queue up: the hero hurries to catch up with the child
    t.value += dt * (1 + (props.built - passed.value - 1) * 0.8)
    if (t.value >= runKeys(level.value, passed.value).seconds) {
      passed.value++
      t.value = 0
    }
  }
  else if (props.live && passed.value >= n.value) {
    t.value = Math.min(FINALE_SECONDS, t.value + dt)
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
    x: passed.value * SLOT + p.x,
    transform: tidy(`translate(${passed.value * SLOT + p.x} ${G + p.y}) rotate(${p.r}) scale(${p.face * p.s * 0.5} ${p.s * 0.5})`),
    o: p.o,
    running: p.moving && !still,
    happy: inFinale.value ? t.value > 4 : !!still,
  }
})
const friends = computed(() => {
  if (!inFinale.value) return []
  return [level.value.finale.friend ?? []].flat().map(({ who, track, onFoot: walks }) => {
    const onFoot = typeof walks === 'function' ? walks(t.value) : walks
    const p = poseAt(track, t.value)
    return { transform: tidy(`translate(${n.value * SLOT + p.x} ${G + p.y}) rotate(${p.r}) scale(${p.face * 0.5} 0.5)`), o: p.o, who, moving: p.moving || (who === 'ladybug' && p.y < -2 && !onFoot), onFoot: onFoot || (who === 'ladybug' && p.y > -2) }
  })
})

/** The camera runs with the hero; in the finale it settles on the whole room */
const camera = computed(() => {
  const end = n.value * SLOT
  if (!inFinale.value) return hero.value.x - LEAD
  const from = end + WAIT - LEAD
  return from + (end - from) * ramp(t.value, 0, 1.6)
})
const night = computed(() => (inFinale.value ? level.value.finale.night?.(t.value) ?? 0 : 0))

/** Only the slots in view are drawn */
const slots = computed(() => {
  const list: { i: number, back: Item[], front: Item[], decor: Item[] }[] = []
  for (let i = Math.max(-1, passed.value - 1); i <= Math.min(n.value, passed.value + 1); i++) {
    if (i < 0) list.push({ i, back: [], front: [], decor: level.value.room.decor(1) })
    else if (i === n.value) {
      const time = inFinale.value ? t.value : 0
      list.push({ i, back: level.value.finale.back(time), front: level.value.finale.front?.(time) ?? [], decor: [] })
    }
    else {
      const obstacle = runKeys(level.value, i)
      const time = i < passed.value ? obstacle.seconds : i === passed.value ? t.value : 0
      list.push({ i, back: obstacle.back(time), front: obstacle.front?.(time) ?? [], decor: level.value.room.decor(i) })
    }
  }
  return list
})
/** The floor between the holes */
const floor = computed(() => {
  const parts: { x: number, w: number }[] = []
  let x = (passed.value - 2) * SLOT
  for (const { i } of slots.value) {
    const hole = i >= 0 && i < n.value ? runKeys(level.value, i).hole : undefined
    if (!hole) continue
    parts.push({ x, w: i * SLOT + hole[0] - x })
    x = i * SLOT + hole[1]
  }
  parts.push({ x, w: (passed.value + 4) * SLOT - x })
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
    :viewBox="`0 0 ${W} ${H}`"
    class="block size-full"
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
    </defs>
    <rect
      :width="W"
      :height="H"
      :fill="level.room.wall"
    />
    <TripArt
      v-if="level.room.far"
      :items="level.room.far(camera)"
      :glow="glow"
    />
    <g :transform="tidy(`translate(${-camera} 0)`)">
      <rect
        v-for="x in stripes"
        :key="x"
        :x="x"
        width="30"
        :height="G"
        :fill="level.room.stripe"
      />
      <rect
        :x="camera - 5"
        :y="G - 4"
        :width="W + 10"
        :height="H"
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
          :height="H - G + 4"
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
          :happy="t > 4"
        />
      </g>
      <g
        :transform="hero.transform"
        :opacity="hero.o"
      >
        <TripAnt
          :phase="t * 17"
          :running="hero.running"
          :happy="hero.happy"
        />
      </g>
      <rect
        v-if="night > 0.01"
        :x="camera"
        :width="W"
        :height="H"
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
