<script setup lang="ts">
import { balloon, shouldered } from '~/utils/desert-tale/led'
import { YARN, ahead, resting, tip } from '~/utils/cloud-tale/yarn'
import { perch } from '~/utils/desert-kit'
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
const props = defineProps<{ run: RunName, pieces: number, built: number, live: boolean, label: string, /** Second of the finale for the next line of the story */ lineAt?: number, /** Play the opening of the world's tale before the first task */ opening?: boolean, /** Play only the ending of the tale: the map shows it again */ ending?: boolean }>()
const emit = defineEmits<{ done: [], line: [number], opened: [], caption: [string] }>()

const { width: W, height: H, ground: G } = STAGE
const glow = `run-glow-${useId()}`
const level = computed(() => RUNS[props.run] as Run)
const n = computed(() => Math.max(1, props.pieces))
/**
 * A half of the world's tale while it plays. The opening has its room two slots to the left of the road, and near its end
 * the camera goes along to the first obstacle; the ending comes after the finale, in a room of its own.
 */
const OPENING_SLOT = -2
const epilogue = ref(false)
const tale = computed(() => (epilogue.value ? level.value.ending : props.opening ? level.value.opening : undefined))
const room = computed(() => tale.value?.room ?? level.value.room)

/** Everything that happens has its sound (utils/forest-sounds.ts) */
const { playSound } = useSounds()
const sounds = computed(() => SOUNDSCAPES[props.run])
function hear(cues: Cue[] | undefined, from: number, to: number) {
  cues?.forEach(([at, sound]) => at >= from && at < to && playSound(sound))
}

/** Obstacles behind the hero, and seconds inside the current one (or inside the finale when all are behind). What was built before the stage appeared is behind already */
const passed = ref(props.built)
const t = ref(0)
const caption = computed(() => tale.value?.captions.findLast(([at]) => t.value >= at)?.[1] ?? '')
watch(caption, text => emit('caption', text))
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
  if (tale.value) {
    t.value = Math.min(tale.value.seconds, t.value + dt)
    hear(epilogue.value ? sounds.value?.ending : sounds.value?.opening, before, t.value)
    if (t.value >= tale.value.seconds) {
      frame = 0
      if (epilogue.value) return emit('done')
      t.value = 0
      return emit('opened')
    }
  }
  else if (passed.value < props.built) {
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
    if (t.value >= FINALE_SECONDS && level.value.ending) {
      t.value = 0
      epilogue.value = true
    }
    else if (t.value >= FINALE_SECONDS) {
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
  if (calm() && props.opening) return emit('opened')
  if (calm() && level.value.ending && (props.live || props.ending)) {
    epilogue.value = true
    t.value = level.value.ending.seconds
    return emit('done')
  }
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
  passed.value = props.ending ? 0 : n.value
  epilogue.value = !!props.ending
  t.value = 0
  wake()
}
watch(() => [props.built, props.live] as const, ([built]) => {
  // the same lesson once more
  if (built < passed.value) {
    passed.value = built
    epilogue.value = false
    t.value = 0
  }
  wake()
})
// the tale starts, or the child has skipped it
watch(() => [props.opening, props.ending], () => {
  cancelAnimationFrame(frame)
  frame = 0
  t.value = 0
  epilogue.value = !!props.ending
  if (tale.value) wake()
})
onBeforeUnmount(() => cancelAnimationFrame(frame))
defineExpose({ replay })

const inFinale = computed(() => !tale.value && passed.value >= n.value)
/** What plays now, and where on the road it stands */
const now = computed(() => tale.value ?? (inFinale.value ? level.value.finale : runKeys(level.value, passed.value)))
const base = computed(() => (epilogue.value ? passed.value + 2 : tale.value ? OPENING_SLOT : passed.value) * SLOT)
const hero = computed(() => {
  const at = now.value
  const p = poseAt(at.hero, t.value)
  const still = at.still && t.value > at.still[0] && t.value < at.still[1]
  return {
    x: base.value + ('look' in at && at.look ? poseAt(at.look, t.value).x : p.x),
    transform: tidy(`translate(${base.value + p.x} ${G + p.y}) rotate(${p.r}) scale(${p.face * p.s * 0.5} ${p.s * 0.5})`),
    light: { x: (base.value + p.x).toFixed(1), y: (G + p.y - 24).toFixed(1) },
    o: p.o,
    running: p.moving && !still,
    wind: 'wind' in at && at.wind ? pulse(t.value, at.wind[0], at.wind[1]) ** 0.4 : 0,
    happy: tale.value ? !!tale.value.happy?.(t.value) : inFinale.value ? t.value > 4 : !!still,
  }
})
const friends = computed(() => {
  return [now.value.friend ?? []].flat().map(({ who, track, onFoot: walks }) => {
    const onFoot = typeof walks === 'function' ? walks(t.value) : walks
    const p = poseAt(track, t.value)
    return { x: base.value + p.x, y: G + p.y, transform: tidy(`translate(${base.value + p.x} ${G + p.y}) rotate(${p.r}) scale(${p.face * 0.5} 0.5)`), o: p.o, who, moving: p.moving || (who === 'ladybug' && p.y < -2 && !onFoot), onFoot: onFoot || (who === 'ladybug' && p.y > -2) }
  })
})

/** The pile of bowls goes along through the lesson; a tale draws it itself */
const bowls = computed(() => (tale.value ? 0 : (inFinale.value && level.value.finale.bowls ? level.value.finale.bowls(t.value) : level.value.bowls) ?? 0))
/** The desert: the net over his shoulder and the cloud on its string. A tale draws them itself */
const cloud = computed(() => (tale.value ? undefined : inFinale.value && level.value.finale.cloud ? level.value.finale.cloud(t.value) : level.value.cloud))
const swing = computed(() => (inFinale.value ? level.value.finale.swing?.(t.value) ?? 0 : 0))
/** She floats a little behind: over the place where he was a moment ago, even if that was in the obstacle before */
const LAG = 0.26
const led = computed(() => {
  if (!cloud.value) return []
  const early = t.value < LAG && passed.value > 0
  const before = early ? runKeys(level.value, passed.value - 1) : undefined
  const ago = before ? poseAt(before.hero, before.seconds - LAG + t.value) : poseAt(now.value.hero, Math.max(0, t.value - LAG))
  const float = 'float' in now.value ? now.value.float : undefined
  const k = float?.k(t.value) ?? 0
  const own = k && float ? poseAt(float.track, t.value) : { x: 0, y: 0 }
  const h = poseAt(now.value.hero, t.value)
  const mix = (from: number, to: number) => base.value + from + (to - from) * k
  const at = { x: mix(ago.x - (before ? SLOT : 0) - 14, own.x), y: G + ago.y - 92 + (own.y - ago.y + 92) * k + Math.sin(w.value * 1.6) * 3 }
  return balloon({ x: base.value + h.x + 5 * h.face, y: G + h.y - 24 }, at, cloud.value, w.value, h.o ?? 1)
})
/** The clouds: the ball of yarn on the shell of Тихон and the thread that leads on from it. A tale draws them itself */
const yarn = computed(() => {
  const { finale, yarn: size } = level.value
  const snail = [now.value.friend ?? []].flat().find(({ who }) => who === 'snail')
  if (tale.value || size === undefined || !snail) return undefined
  const { onFoot } = snail
  const seat = poseAt(perch(snail.track, typeof onFoot === 'function' ? onFoot : () => !!onFoot), t.value)
  const wound = inFinale.value ? finale.yarn?.(t.value) ?? size : size
  const at = resting(seat, wound)
  const ball = { x: base.value + at.x, y: G + at.y }
  // on the road it leads to what it is fastened to in the finale
  const tie = finale.tie?.(inFinale.value ? t.value : 0)
  const sags = [0, 1, 2].flatMap((d): [number, number, number][] => {
    const i = passed.value + d
    const sag = i < n.value ? runKeys(level.value, i).sag : undefined
    return sag ? [[i * SLOT + sag[0], i * SLOT + sag[1], sag[2]]] : []
  })
  const end = tie ? { x: n.value * SLOT + tie.x, y: tie.y } : undefined
  return {
    ball: [{ ...ball, r: (at.x * 5 + (inFinale.value ? tie?.flow ?? 0 : 0) * 3) % 360, o: seat.o, art: YARN(wound) }],
    thread: seat.o < 0.5 || tie === null ? [] : [{ art: ahead(tip(ball, wound), camera.value + W + 260, { tie: end, flow: tie?.flow, sags }) }],
  }
})
/** Things near to the one who looks go by one and a half times as fast as the road (`Room.near`); none in the finale */
const NEAR = 1.5
const nearby = computed(() => {
  // at the end of an opening the camera brings the first one in, so it does not pop up
  const { near } = level.value.room
  if (!near || epilogue.value) return []
  const at = (i: number) => i * SLOT + WAIT - LEAD
  return [-1, 0, 1].map(d => passed.value + d).filter(i => i >= 0 && i < n.value).map(i => ({ i, x: at(i) * NEAR - camera.value * (NEAR - 1), items: near(i, w.value) }))
})
const worn = computed(() => now.value.wear?.(t.value, w.value) ?? [])

/** A tale is told in its own shots: where the camera looks and how close. A finale may come closer too, when the room is in view */
const shot = computed(() => {
  const cam = tale.value?.cam ?? (inFinale.value ? level.value.finale.cam : undefined)
  if (!cam || (!tale.value && t.value < cam[0]![0])) return undefined
  const { x, y, s } = poseAt(cam, t.value)
  // the end of an opening is the usual look at a hero who waits
  const k = tale.value?.leaves ? ramp(t.value, ...tale.value.leaves) : 0
  const to = (from: number, end: number) => from + (end - from) * k
  return { camera: to(base.value + x - W / 2, hero.value.x - LEAD), left: to((W - W / s) / 2, 20), width: to(W / s, 400), up: to(y, 0) }
})

/**
 * The camera runs with the hero, but holds back for a friend who lags behind, so nobody slips out at the left edge
 * of a phone (docs/game/rules.md, «Усі в кадрі»); in the finale it settles on the whole room
 */
const camera = computed(() => {
  const end = n.value * SLOT
  if (shot.value) return shot.value.camera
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
  const width = shot.value?.width ?? 400 + (W - 400) * k
  const height = width * H / W
  return `${tidy(String(shot.value?.left ?? 20 * (1 - k)))} ${tidy(String(G - height * G / H + (shot.value?.up ?? 0)))} ${tidy(String(width))} ${tidy(String(height))}`
})
const lantern = computed(() => level.value.lantern && now.value.lantern?.(t.value) !== false)
/** In the dark: the little lantern shines, or, where there is none, the blue shell of Тихон; inside the shell he goes with the hero */
const shine = computed(() => {
  if (!level.value.light || tale.value) return undefined
  if (level.value.lantern) return lantern.value ? { ...hero.value.light, shell: false } : undefined
  const snail = friends.value.find(f => f.who === 'snail')
  if (!snail) return undefined
  return snail.o > 0.5 ? { x: snail.x.toFixed(1), y: (snail.y - 22).toFixed(1), shell: true } : { ...hero.value.light, shell: true }
})
const night = computed(() => ('night' in now.value && now.value.night ? now.value.night(t.value) : 0))

/** Which part of the view the screen shows: on a phone the sides are cut off. From 0 to 1, over 1 when the screen is wider */
const svg = useTemplateRef<SVGSVGElement>('svg')
const screen = ref<[number, number]>([0, 1])
function measure() {
  const box = svg.value?.getBoundingClientRect()
  if (!box?.width) return
  const wide = Math.min(box.width, box.height * W / H)
  const left = box.left + (box.width - wide) / 2
  screen.value = [-left / wide, (window.innerWidth - left) / wide]
}
let watcher: ResizeObserver | undefined
onMounted(() => {
  measure()
  watcher = new ResizeObserver(measure)
  watcher.observe(svg.value!)
})
onBeforeUnmount(() => watcher?.disconnect())
/** Words of the obstacle that plays stay on the screen; those of the last one are gone */
function heard(items: Item[], i: number): Item[] {
  if (i < passed.value) return items.filter(item => !item.words)
  if (i > passed.value || tale.value) return items
  const at = (k: number) => 20 + 400 * k + camera.value - i * SLOT
  return said(items, at(screen.value[0]), at(screen.value[1]))
}

/** Nothing grows in the air over a hole */
function decorOf(i: number, hole?: [number, number]): Item[] {
  const { decor, hollow } = level.value.room
  if (!hole) return decor(i)
  return [...(hollow?.(...hole) ?? []), ...decor(i).filter(({ x = 0, y = 0 }) => y < G + 10 || x < hole[0] - 20 || x > hole[1] + 20)]
}
/** Only the slots in view are drawn */
const slots = computed(() => {
  const list: { i: number, back: Item[], front: Item[], decor: Item[] }[] = []
  if (epilogue.value && tale.value) return [{ i: passed.value + 2, back: tale.value.back(t.value), front: tale.value.front?.(t.value) ?? [], decor: tale.value.room?.decor(0) ?? [] }]
  const reach = level.value.room.sky ? 2 : 1
  for (let i = Math.max(-reach, passed.value - reach); i <= Math.min(n.value + reach - 1, passed.value + reach); i++) {
    // the glade of the opening stays behind the hero when he sets off
    if (i === OPENING_SLOT && level.value.opening) {
      const time = tale.value ? t.value : level.value.opening.seconds
      list.push({ i, back: level.value.opening.back(time), front: level.value.opening.front?.(time) ?? [], decor: [] })
    }
    else if (i < 0 || i > n.value) list.push({ i, back: [], front: [], decor: level.value.room.decor(Math.abs(i)) })
    else if (i === n.value) {
      const time = inFinale.value ? t.value : 0
      list.push({ i, back: level.value.finale.back(time), front: level.value.finale.front?.(time) ?? [], decor: [] })
    }
    else {
      const obstacle = runKeys(level.value, i)
      const time = i < passed.value ? obstacle.seconds : i === passed.value && !tale.value ? t.value : 0
      list.push({ i, back: heard(obstacle.back(time, w.value), i), front: heard(obstacle.front?.(time, w.value) ?? [], i), decor: decorOf(i, obstacle.hole) })
    }
  }
  return list
})
/** The floor between the holes */
const floor = computed(() => {
  const parts: { x: number, w: number }[] = []
  let x = (passed.value - 4) * SLOT
  for (const { i } of slots.value) {
    const hole = i >= 0 && i < n.value && !epilogue.value ? runKeys(level.value, i).hole : undefined
    if (!hole) continue
    parts.push({ x, w: i * SLOT + hole[0] - x })
    x = i * SLOT + hole[1]
  }
  parts.push({ x, w: (passed.value + 6) * SLOT - x })
  return parts
})
const stripes = computed(() => {
  if (room.value.far) return []
  const first = Math.floor(camera.value / 60)
  return Array.from({ length: 10 }, (_, i) => (first + i) * 60)
})
</script>

<template>
  <svg
    ref="svg"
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
      <radialGradient
        v-if="level.light"
        :id="`${glow}-shell`"
      >
        <stop
          offset="0"
          stop-color="#b9e9ff"
          stop-opacity="0.9"
        />
        <stop
          offset="1"
          stop-color="#b9e9ff"
          stop-opacity="0"
        />
      </radialGradient>
      <linearGradient
        v-if="room.sky"
        :id="`${glow}-sky`"
        gradientUnits="userSpaceOnUse"
        x1="0"
        y1="-40"
        x2="0"
        :y2="G"
      >
        <stop
          v-for="(colour, i) in room.sky"
          :key="colour"
          :offset="i / (room.sky.length - 1)"
          :stop-color="colour"
        />
      </linearGradient>
    </defs>
    <rect
      x="-1000"
      y="-800"
      width="2500"
      :height="H + 800"
      :fill="room.sky ? `url(#${glow}-sky)` : room.wall"
    />
    <TripArt
      v-if="room.far"
      :items="room.far(camera, w, inFinale ? t : 0)"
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
        :fill="room.stripe"
      />
      <rect
        :x="camera - 1000"
        :y="G"
        :width="2500"
        :height="900"
        :fill="room.pit ?? '#2f2a55'"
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
          :fill="room.floor"
        />
        <rect
          :x="part.x"
          :y="G - 2"
          :width="part.w"
          height="6"
          :fill="room.board"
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
      <TripArt
        v-if="yarn"
        :items="yarn.thread"
        :glow="glow"
      />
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
        v-if="room.dusk"
        :x="camera - 1000"
        y="-800"
        width="2500"
        height="2000"
        fill="#1f1b40"
        :opacity="room.dusk"
      />
      <circle
        v-if="shine"
        :cx="shine.x"
        :cy="shine.y"
        :r="level.light"
        :fill="`url(#${glow}${shine.shell ? '-shell' : ''})`"
        opacity="0.6"
      />
      <TripArt
        v-if="led.length"
        :items="led"
        :glow="glow"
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
      <TripArt
        v-if="yarn"
        :items="yarn.ball"
        :glow="glow"
      />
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
        <TripArt
          v-if="cloud !== undefined"
          :items="shouldered(cloud, hero.running ? t : w, hero.running, swing)"
          :glow="glow"
        />
        <TripArt
          v-if="bowls"
          :items="pile(bowls, hero.running ? t * 5 : w)"
          :glow="glow"
        />
      </g>
      <g
        v-if="worn.length"
        :transform="`translate(${base} 0)`"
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
      <g
        v-for="thing in nearby"
        :key="`n${thing.i}`"
        :transform="tidy(`translate(${thing.x} 0)`)"
      >
        <TripArt
          :items="thing.items"
          :glow="glow"
        />
      </g>
    </g>
  </svg>
</template>
