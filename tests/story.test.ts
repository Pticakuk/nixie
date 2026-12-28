import type { Run } from '../app/utils/run'
import { describe, expect, it } from 'vitest'
import { FINALE_SECONDS, FOLLOW, SLOT, TAIL, WAIT, said, shout } from '../app/utils/run'
import { RUNS } from '../app/utils/runs'
import { SOUNDSCAPES } from '../app/utils/forest-sounds'
import { SCENES } from '../app/utils/scenes'
import { STAGE, STORY_SECONDS, pieceX, poseAt, stageLift, tidy } from '../app/utils/stage'
import { episodeOf } from '../app/utils/story'

/** Maths lessons in the order the child plays them; 8 of the first level has no run yet */
const BOOK = [...[1, 2, 3, 4, 5, 6, 7, 8].map(n => `count-${n}`), ...Array.from({ length: 16 }, (_, i) => `math-${i + 1}`)]

describe('the maths book', () => {
  const episodes = BOOK.map(episodeOf)

  it('never repeats a scene or a line', () => {
    expect(new Set(episodes.map(e => 'run' in e ? e.run : e.scene)).size).toBe(BOOK.length)
    const lines = episodes.flatMap(e => e.lines)
    expect(new Set(lines).size).toBe(lines.length)
  })

  it('Тихон travels along after they have met, and then stays; guests help once and do not travel', () => {
    const met = new Set<string>()
    for (const e of episodes) {
      expect(new Set(e.crew)).toEqual(met)
      if (e.guest === 'snail') met.add(e.guest)
    }
    expect(met.size).toBe(1)
  })

  it('a run takes one or two short lines for a lesson, up to eight words each; the second has its moment', () => {
    const runs = episodes.filter(e => 'run' in e)
    expect(runs).toHaveLength(24)
    for (const e of runs) {
      expect(e.lines.length).toBeLessThanOrEqual(2)
      for (const line of e.lines) expect(line.split(/\s+/).filter(word => word !== '—').length).toBeLessThanOrEqual(8)
      if (e.lines.length === 2) expect('next' in e && e.next! > 0 && e.next! < FINALE_SECONDS).toBe(true)
    }
  })

  it('neighbouring runs share no obstacles', () => {
    const runs = episodes.flatMap(e => 'run' in e ? [RUNS[e.run]] : [])
    runs.slice(1).forEach((run, i) => {
      expect(run.obstacles.filter(obstacle => runs[i]!.obstacles.includes(obstacle))).toHaveLength(0)
    })
  })

  it('shows exactly the ant, the friends and the new guest', () => {
    for (const e of episodes) {
      if ('run' in e) continue
      const onStage = SCENES[e.scene]().cast.map(a => a.who).sort()
      expect(onStage, e.scene).toEqual(['ant', ...e.crew, ...(e.guest ? [e.guest] : [])].sort())
    }
  })
})

describe('lessons without a book', () => {
  it('get sixteen different episodes, always the same for a lesson', () => {
    const scenes = Array.from({ length: 16 }, (_, i) => episodeOf(`reading-${i + 1}`)).map(e => 'scene' in e && e.scene)
    expect(new Set(scenes).size).toBe(16)
    expect(episodeOf('reading-3')).toEqual(episodeOf('reading-3'))
    expect(episodeOf('something-new').lines).toHaveLength(4)
  })
})

describe('scenes', () => {
  it('can be drawn at any moment with any number of pieces', () => {
    for (const [name, make] of Object.entries(SCENES)) {
      const scene = make()
      for (const n of [1, 4, 8]) {
        for (let t = 0; t <= STORY_SECONDS; t += 0.5) {
          const moment = { n, built: n, live: true }
          const drawn = [
            scene.back?.(t, moment), scene.mid?.(t, moment), scene.front?.(t, moment),
            Array.from({ length: n }, (_, i) => ({ ...scene.piece(i, n), ...scene.move?.(i, n, t) })),
            scene.cast.map(actor => poseAt(actor.track, t)),
          ]
          // a broken number would show up as null in JSON or as NaN in a path
          const text = JSON.stringify(drawn.map(layer => layer ?? []))
          expect(text, `${name}, ${n} pieces, ${t} s`).not.toMatch(/NaN|null|Infinity/)
        }
      }
    }
  })
})

describe('runs', () => {
  for (const [name, run] of Object.entries(RUNS) as [string, Run][]) {
    it(`${name}: eight different obstacles, each ends where the next one starts`, () => {
      expect(new Set(run.obstacles).size).toBe(8)
      for (const obstacle of run.obstacles) {
        expect(poseAt(obstacle.hero, 0)).toMatchObject({ x: WAIT, y: 0, r: 0, o: 1 })
        const end = poseAt(obstacle.hero, obstacle.seconds)
        expect(end.x).toBe(WAIT + SLOT)
        expect(end.y).toBeCloseTo(0)
        expect(end).toMatchObject({ r: 0, s: 1, o: 1 })
        expect(obstacle.seconds).toBeLessThan(3)
      }
    })

    it(`${name}: a friend goes through all the obstacles or through none`, () => {
      const all = run.obstacles.flatMap(o => [o.friend ?? []].flat().map(f => ({ ...f, seconds: o.seconds })))
      const friends = all.filter(f => f.who !== 'ladybug')
      // the ladybug rides on the shell: she ends just as she started, one slot further
      const riders = all.filter(f => f.who === 'ladybug')
      // or she is a guest of one or two obstacles, helps there and stays
      expect([0, 1, 2, 8]).toContain(riders.length)
      for (const { track, seconds } of riders.length === 8 ? riders : []) {
        const from = poseAt(track, 0)
        const to = poseAt(track, seconds)
        expect(to.x - from.x).toBeCloseTo(SLOT)
        expect(to.y).toBeCloseTo(from.y)
        expect(to).toMatchObject({ o: 1, face: 1 })
      }
      for (const who of new Set(friends.map(f => f.who))) expect(friends.filter(f => f.who === who)).toHaveLength(8)
      for (const { who, track, seconds } of friends) {
        // Тихон goes right behind the hero, Кумка behind him
        const start = who === 'frog' ? TAIL : FOLLOW
        expect(poseAt(track, 0)).toMatchObject({ x: start, y: 0, r: 0, o: 1, face: 1 })
        const end = poseAt(track, seconds)
        expect(end.x).toBeCloseTo(start + SLOT)
        expect(end.y).toBeCloseTo(0)
        expect(end).toMatchObject({ r: 0, o: 1, face: 1 })
      }
    })

    it(`${name}: can be drawn at any moment`, () => {
      const layers = [...run.obstacles, run.finale, run.opening ?? [], run.ending ?? []].flat()
      for (const layer of layers) {
        for (let t = 0; t <= Math.max(12, 'cam' in layer ? layer.seconds : 0); t += 0.1) {
          const text = JSON.stringify([layer.back(t, t * 3), layer.front?.(t, t * 3) ?? [], poseAt(layer.hero, t), [layer.friend ?? []].flat().map(f => poseAt(f.track, t))])
          expect(text, `${t} s`).not.toMatch(/NaN|null|Infinity/)
        }
      }
    })
  }
})

describe('words', () => {
  it('stay on the screen when the camera runs on, everything else keeps its place', () => {
    const [word] = shout('Ой!', 100, 50, 0.3, 0, '#fff', 20)
    const half = word!.words! * word!.s! + 6
    expect(said([word!], 200, 500)[0]!.x).toBeCloseTo(200 + half)
    expect(said([word!], -300, 90)[0]!.x).toBeCloseTo(90 - half)
    expect(said([word!, { x: 5 }], 0, 300).map(item => item.x)).toEqual([100, 5])
  })
})

describe('the tale of a world', () => {
  const TALES = { forest: { opening: 'dawn', ending: 'lake', first: 'count-1', last: 'count-8' }, desert: { opening: 'edge', ending: 'dunesky', first: 'math-1', last: 'math-8' }, clouds: { opening: 'pier', ending: 'windhome', first: 'math-9', last: 'math-16' } } as const
  for (const [world, tale] of Object.entries(TALES)) {
    const opening = (RUNS[tale.opening] as Run).opening!
    const ending = (RUNS[tale.ending] as Run).ending!

    it(`${world}: hands the hero over to the first obstacle`, () => {
      expect(poseAt(opening.hero, opening.seconds)).toMatchObject({ x: 2 * SLOT + WAIT, y: 0, r: 0, o: 1, face: 1 })
    })

    it(`${world}: has short captions in their order, each long enough on the screen to be read`, () => {
      for (const { captions, seconds } of [opening, ending]) {
        expect(captions[0]![0]).toBe(0)
        captions.forEach(([at, text], i) => {
          expect(text.replace(/[—]/g, '').split(/\s+/).length, text).toBeLessThanOrEqual(8)
          expect((captions[i + 1]?.[0] ?? seconds) - at, text).toBeGreaterThan(2.4)
        })
      }
    })

    it(`${world}: begins and ends in the lessons the map knows about, and is heard`, () => {
      expect(episodeOf(tale.first)).toHaveProperty('opening')
      expect(episodeOf(tale.last)).toHaveProperty('ending')
      expect(SOUNDSCAPES[tale.opening]!.opening!.length).toBeGreaterThan(10)
      expect(SOUNDSCAPES[tale.ending]!.ending!.length).toBeGreaterThan(10)
    })
  }

  it('gives the six bowls away one by one, and every lesson begins with those that are left', () => {
    const lessons = ['dawn', 'burrows', 'oaks', 'river', 'gully', 'stumps', 'thicket', 'lake'].map(name => RUNS[name as keyof typeof RUNS] as Run)
    expect(lessons.map(run => run.bowls ?? 0)).toEqual([6, 6, 5, 4, 3, 2, 1, 0])
    // nobody gets one in the first finale
    for (const [i, run] of lessons.entries()) if (i < 7) expect(run.finale.bowls!(FINALE_SECONDS)).toBe(lessons[i + 1]!.bowls ?? 0)
  })

  it('winds up the thread of the clouds: the ball gets bigger by one friend a lesson', () => {
    const lessons = Array.from({ length: 8 }, (_, i) => episodeOf(`math-${i + 9}`)).map(e => RUNS[(e as { run: keyof typeof RUNS }).run] as Run)
    expect(lessons.map(run => run.yarn)).toEqual([0, 1, 2, 3, 4, 5, 6, 7])
    lessons.forEach((run, i) => {
      expect(run.finale.yarn!(0)).toBe(i)
      expect(run.finale.yarn!(FINALE_SECONDS)).toBe(i + 1)
      expect(run.lantern).toBeUndefined()
      // while somebody is tied up, the thread leads to them; behind the armchair it ends
      expect(run.finale.tie!(0)).toMatchObject({ x: expect.any(Number), y: expect.any(Number) })
      expect(run.finale.tie!(FINALE_SECONDS) === null).toBe(i === 7)
      for (const { friend } of run.obstacles) for (const f of [friend ?? []].flat()) if (f.who !== 'snail') expect(f.who).toBe('ladybug')
    })
  })

  it('gathers the cloud piece by piece: every lesson of the desert begins with those that are found', () => {
    const lessons = ['edge', 'cactuses', 'salt', 'melons', 'gorge', 'bazaar', 'cave', 'dunesky'].map(name => RUNS[name as keyof typeof RUNS] as Run)
    expect(lessons.map(run => run.cloud)).toEqual([0, 1, 2, 3, 4, 5, 6, 7])
    for (const [i, run] of lessons.entries()) {
      expect(run.finale.cloud!(0)).toBe(i)
      expect(run.finale.cloud!(FINALE_SECONDS)).toBe(i + 1)
      // Мандрик and Тихон only, and no lantern
      expect(run.lantern).toBeUndefined()
      expect(run.obstacles.flatMap(o => [o.friend ?? []].flat().map(f => f.who)).every(who => who === 'snail')).toBe(true)
    }
  })
})

describe('the sounds of the runs', () => {
  for (const [name, { obstacles, finale, opening = [], ending = [] }] of Object.entries(SOUNDSCAPES)) {
    it(`${name}: every obstacle and the finale are heard, nothing too loud, long or late`, () => {
      const run = RUNS[name as keyof typeof RUNS] as Run
      expect(obstacles).toHaveLength(8)
      obstacles.forEach((cues, i) => {
        expect(cues.length).toBeGreaterThan(0)
        for (const [at] of cues) expect(at).toBeLessThan(run.obstacles[i]!.seconds)
      })
      for (const [at] of finale) expect(at).toBeLessThan(FINALE_SECONDS)
      for (const [at] of opening) expect(at).toBeLessThan(run.opening!.seconds)
      for (const [at] of ending) expect(at).toBeLessThan(run.ending!.seconds)
      const sounds = [...obstacles.flat(), ...finale, ...opening, ...ending].map(([, sound]) => sound)
      for (const voice of sounds.flat()) {
        expect(voice.freq).toBeGreaterThan(40)
        expect(voice.freq).toBeLessThan(8000)
        expect(voice.length).toBeLessThanOrEqual(2)
        expect(voice.volume ?? 1).toBeLessThanOrEqual(1.5)
      }
    })
  }

  it('the forest, the desert and the clouds are heard', () => {
    expect(Object.keys(SOUNDSCAPES)).toHaveLength(24)
  })
})

describe('the stage', () => {
  it('walks between two places and looks where it goes', () => {
    const track = [[0, 10], [2, 110], [4, 10]] as [number, number][]
    expect(poseAt(track, 1)).toMatchObject({ x: 60, face: 1, moving: true })
    expect(poseAt(track, 3)).toMatchObject({ x: 60, face: -1, moving: true })
    expect(poseAt(track, 9)).toMatchObject({ x: 10, moving: false })
  })

  it('steps lead up to the top, stones bring back to the ground', () => {
    expect(stageLift('steps', 8, 110)).toBe(0)
    expect(stageLift('steps', 8, 400)).toBe(-STAGE.top)
    expect(stageLift('steps', 8, pieceX(3, 8))).toBeCloseTo(-STAGE.top / 2)
    expect(stageLift('stones', 8, 400)).toBe(0)
  })

  it('rounds long numbers in svg and leaves the rest alone', () => {
    expect(tidy('M-9.854101966249685 2.5L1e 3')).toBe('M-9.85 2.5L1e 3')
    expect(tidy('translate(0.0000001 4)')).not.toContain('e-')
  })
})
