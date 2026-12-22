<script setup lang="ts">
import type { TaskSummary } from '~~/shared/types/content'
import type { Item } from '~/utils/stage'
import type { TripFriend } from '~/utils/trip'

/**
 * One level as a road: lessons in rows of three, snake-like, and at the end the house of the friend
 * who comes when the level is finished (until then an outline with «?»).
 * The ant stands on the next lesson, the friends who travel with it in that episode stand around it.
 */
const props = defineProps<{
  category: string
  level: number
  tasks: TaskSummary[]
  colorOffset: number
  /** Where the ant is, maybe on another level */
  heroSlug?: string
  crew: TripFriend[]
  /** The level is finished: its friend has moved in */
  done: boolean
  /** Development only: how many lessons to show as finished */
  pretend?: number
}>()

const { isDone: reallyDone, ready } = useProgress()

/**
 * A medallion just won flies in big from the middle of the screen and settles on its place on the road,
 * so the child sees where the reward went (docs/game/rules.md, пункт 8).
 */
const spots = useTemplateRef<HTMLElement[]>('spots')
onMounted(() => {
  if (props.pretend !== undefined) return
  watch(ready, async (now) => {
    if (!now) return
    let slug: string | null = null
    try {
      slug = sessionStorage.getItem(JUST_WON_KEY)
    }
    catch {
      return
    }
    if (!slug || !props.tasks.some(t => t.slug === slug)) return
    sessionStorage.removeItem(JUST_WON_KEY)
    await nextTick()
    const el = spots.value?.find(spot => spot.dataset.slug === slug)
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    const away = `translate(${innerWidth / 2 - r.left - r.width / 2}px, ${innerHeight / 2 - r.top - r.height / 2}px) scale(2.4)`
    el.animate(
      [{ transform: away, zIndex: 30, offset: 0 }, { transform: away, zIndex: 30, offset: 0.35 }, { transform: 'none', zIndex: 30 }],
      { duration: 1900, delay: 250, easing: 'cubic-bezier(0.45, 0, 0.2, 1)', fill: 'backwards' },
    )
  }, { immediate: true })
})
const isDone = (slug: string) => (props.pretend === undefined ? reallyDone(slug) : props.tasks.findIndex(t => t.slug === slug) < props.pretend)
const now = computed(() => (props.pretend === undefined ? props.heroSlug : props.tasks[props.pretend]?.slug))
const complete = computed(() => (props.pretend === undefined ? props.done : props.pretend >= props.tasks.length))

/** The big lantern without its long rope */
const goal = computed(() => {
  const lantern = bigLantern(0, 0, complete.value ? 1 : 0, world.value?.lantern)
  return [{ ...lantern, art: [line('M-9 -18Q-9 -32 0 -32Q9 -32 9 -18', '#b8863c', 4), ...lantern.art!.filter(shape => shape.f)] }]
})
const height = computed(() => mapHeight(props.tasks.length))
/** The lessons around which the tale of this world is told; its two halves are played again from the ends of the road */
const tale = computed(() => {
  const slug = (part: 'opening' | 'ending') => props.tasks.find((t) => {
    const episode = episodeOf(t.slug)
    return part in episode
  })?.slug
  const [opening, ending] = [slug('opening'), slug('ending')]
  return opening && ending ? { opening: `/${props.category}/${opening}?opening`, ending: `/${props.category}/${ending}?ending` } : undefined
})
/** Grandma's pot: the tale begins and ends at it */
const TALE_START: Item[] = [{ x: 0, y: 25, art: POT(1) }]
/** Full of porridge when the whole road is walked; until then only the dark shape of a bowl */
const taleEnd = computed<Item[]>(() => [{ x: 0, y: 24, s: 3, art: BOWL(complete.value ? 1 : 0) }])
const road = computed(() => mapRoad(props.tasks.length, !!tale.value))
const house = computed(() => mapSpot(props.tasks.length))
const friend = computed(() => friendOfLevel(props.category, props.level))
/** The picture of the level's world; it is bigger than the map, the panel cuts it (TaskList.vue) */
const world = computed(() => worldOf(props.category, props.level))
const id = useId()
const lessonColor = (i: number) => world.value!.lessons[i % world.value!.lessons.length]!

const hero = computed(() => {
  const i = props.tasks.findIndex(t => t.slug === props.heroSlug)
  return i < 0 ? undefined : mapSpot(i)
})
/** Between two lessons there is room for one friend on the road; the ladybug flies above it */
const beside = computed(() => (!hero.value ? 0 : hero.value.x < 100 ? 55 : -55))

function place(i: number) {
  const { x, y } = mapSpot(i)
  return { left: `${(x / MAP_WIDTH) * 100}%`, top: `${(y / height.value) * 100}%` }
}
</script>

<template>
  <div
    class="relative"
    :style="{ aspectRatio: `${MAP_WIDTH} / ${height}` }"
  >
    <svg
      :viewBox="`0 0 ${MAP_WIDTH} ${height}`"
      class="absolute inset-0 size-full overflow-visible"
      role="img"
      :aria-label="friend && done ? `${FRIEND_NAMES[friend]} вже живе тут` : 'Тут оселиться новий друг'"
    >
      <template v-if="world">
        <defs>
          <radialGradient :id="`glow-${id}`">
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
            :id="`sky-${id}`"
            gradientUnits="userSpaceOnUse"
            x1="0"
            x2="0"
            y1="-230"
            y2="60"
          >
            <stop
              v-for="(colour, i) in world.sky"
              :key="i"
              :offset="i / (world.sky.length - 1)"
              :stop-color="colour"
            />
          </linearGradient>
          <linearGradient
            :id="`shade-${id}`"
            gradientUnits="userSpaceOnUse"
            x1="0"
            x2="0"
            y1="0"
            :y2="height"
          >
            <stop
              v-for="([y, colour, opacity], i) in world.shade"
              :key="i"
              :offset="(y / height).toFixed(3)"
              :stop-color="colour"
              :stop-opacity="opacity"
            />
          </linearGradient>
        </defs>
        <rect
          x="-560"
          y="-900"
          :width="MAP_WIDTH + 1120"
          height="1060"
          :fill="`url(#sky-${id})`"
        />
        <TripArt
          :items="world.land"
          :glow="`glow-${id}`"
        />
      </template>
      <path
        :d="road"
        fill="none"
        :stroke="world?.road ?? '#fbe6bf'"
        stroke-width="30"
        stroke-linecap="round"
      />
      <path
        :d="road"
        fill="none"
        :stroke="world?.dash ?? '#e3b877'"
        stroke-width="4"
        stroke-dasharray="1 13"
        stroke-linecap="round"
      />
      <template v-if="world">
        <rect
          x="-560"
          y="0"
          :width="MAP_WIDTH + 1120"
          :height="height + 900"
          :fill="`url(#shade-${id})`"
        />
        <TripArt
          :items="world.lights"
          :glow="`glow-${id}`"
        />
      </template>
      <!-- a world ends with a big lantern the wind has carried away; it lights up after the last lesson -->
      <g
        v-if="world && !tale"
        :transform="`translate(${house.x} ${house.y - 8})`"
      >
        <TripArt
          :items="goal"
          :glow="`glow-${id}`"
        />
        <text
          v-if="!complete"
          y="33"
          text-anchor="middle"
          class="fill-white font-adigiana text-[48px]"
        >?</text>
      </g>
      <g
        v-else-if="friend && !world"
        :transform="`translate(${house.x} ${house.y + 34}) scale(0.82)`"
      >
        <TripHouse
          :owner="friend"
          :empty="!done"
        />
      </g>
    </svg>

    <div
      v-for="(task, i) in tasks"
      ref="spots"
      :key="task.id"
      :data-slug="task.slug"
      class="absolute -translate-1/2"
      :class="task.slug === now ? 'z-10' : ''"
      :style="[place(i), { width: `${(world && task.slug === now ? 31 : 22.5)}%`, fontSize: 'min(9vw, 4.4dvh)' }]"
    >
      <TripSpot
        v-if="world"
        class="aspect-square"
        :class="task.slug === now ? 'z-10' : ''"
        :style="{ width: '100%' }"
        :state="task.slug === now ? 'now' : isDone(task.slug) ? 'done' : 'ahead'"
        :to="`/${category}/${task.slug}`"
        :name="task.name"
        :number="lessonNumber(task.name, i)"
        :color="lessonColor(i)"
        :finale="world.finales[i % world.finales.length]!"
        :crew="crew"
        :left="mapSpot(i + 1).x < mapSpot(i).x || (i > 0 && mapSpot(i).x < mapSpot(i - 1).x)"
      />
      <LessonBubble
        v-else
        class="aspect-square text-[length:min(9vw,4.4dvh)]"
        :category="category"
        :task="task"
        :index="i"
        :color="candyColor(i + colorOffset)"
        :done="isDone(task.slug)"
      />
    </div>

    <!-- the tale of the world: its beginning before the first lesson, its end after the last one -->
    <template v-if="tale">
      <div
        class="absolute aspect-square w-[14%] -translate-1/2"
        :style="{ left: `${(MAP_START.x / MAP_WIDTH) * 100}%`, top: `${(MAP_START.y / height) * 100}%` }"
      >
        <TripStop
          :to="tale.opening"
          name="Початок казки"
          color="#5cb978"
          :art="TALE_START"
        />
      </div>
      <div
        class="absolute aspect-square w-[22.5%] -translate-1/2"
        :style="place(tasks.length)"
      >
        <TripStop
          :to="complete ? tale.ending : undefined"
          :name="complete ? 'Кінець казки' : 'Кінець казки: відкриється, коли пройдеш увесь рівень'"
          color="#5cb978"
          :art="taleEnd"
        />
      </div>
    </template>

    <!-- above the buttons, but taps go through to them -->
    <svg
      v-if="hero && !world"
      :viewBox="`0 0 ${MAP_WIDTH} ${height}`"
      class="pointer-events-none absolute inset-0 size-full animate-pop-in overflow-visible"
      aria-hidden="true"
    >
      <g
        v-if="crew.includes('snail')"
        :transform="`translate(${hero.x + beside} ${hero.y + 6}) scale(0.42)`"
      >
        <TripFriend kind="snail" />
      </g>
      <g
        v-if="crew.includes('ladybug')"
        :transform="`translate(${hero.x + beside} ${hero.y - 62}) scale(0.5)`"
      >
        <TripFriend
          kind="ladybug"
          moving
        />
      </g>
      <g
        v-if="crew.includes('frog')"
        :transform="`translate(${hero.x + (beside > 0 ? 112 : beside * 2)} ${hero.y - 30}) scale(0.5)`"
      >
        <TripFriend kind="frog" />
      </g>
      <g :transform="`translate(${hero.x} ${hero.y - 29}) scale(0.62)`">
        <TripAnt />
      </g>
    </svg>
  </div>
</template>
