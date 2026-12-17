<script setup lang="ts">
import type { TaskSummary } from '~~/shared/types/content'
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
}>()

const { isDone } = useProgress()

const height = computed(() => mapHeight(props.tasks.length))
const road = computed(() => mapRoad(props.tasks.length))
const house = computed(() => mapSpot(props.tasks.length))
const friend = computed(() => friendOfLevel(props.category, props.level))
/** The picture of the level's world; it is bigger than the map, the panel cuts it (TaskList.vue) */
const world = computed(() => worldOf(props.category, props.level))
const id = useId()
const lessonColor = (i: number) => world.value?.lessons[i % world.value.lessons.length] ?? candyColor(i + props.colorOffset)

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
          x="-260"
          y="-600"
          :width="MAP_WIDTH + 520"
          height="760"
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
          x="-260"
          y="0"
          :width="MAP_WIDTH + 520"
          :height="height + 600"
          :fill="`url(#shade-${id})`"
        />
        <TripArt
          :items="world.lights"
          :glow="`glow-${id}`"
        />
      </template>
      <g
        v-if="friend"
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
      :key="task.id"
      class="absolute -translate-1/2"
      :style="place(i)"
    >
      <LessonBubble
        class="size-16 text-3xl sm:size-20 sm:text-4xl lg:size-12 lg:text-2xl xl:size-15 xl:text-3xl short:size-9 short:text-lg"
        :category="category"
        :task="task"
        :index="i"
        :class="{ 'rounded-full ring-3 ring-(--ring) sm:ring-4 lg:ring-3 xl:ring-4 short:ring-2': world }"
        :style="{ '--ring': world?.ring }"
        :color="lessonColor(i)"
        :done="isDone(task.slug)"
      />
    </div>

    <!-- above the buttons, but taps go through to them -->
    <svg
      v-if="hero"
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
