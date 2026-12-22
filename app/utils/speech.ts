/**
 * Saying English words for the listening lessons.
 * A recorded file (Contentful `audio`) wins; without one the browser's speech synthesis speaks, with the voice
 * picked below. Like Google Translate, presses alternate: normal speed, then slower, then normal again…
 */

/** Voices in order of preference: Samantha (Apple) sounds clear and calm; the rest are good fallbacks elsewhere */
const PREFERRED_VOICES = ['Samantha', 'Google US English', 'Microsoft Aria', 'Microsoft Jenny', 'Karen', 'Daniel', 'Moira', 'Google UK English Female']
/** macOS joke voices: never for a child learning to pronounce */
const NOVELTY_VOICES = new Set(['Albert', 'Bad News', 'Bahh', 'Bells', 'Boing', 'Bubbles', 'Cellos', 'Good News', 'Jester', 'Organ', 'Superstar', 'Trinoids', 'Whisper', 'Wobble', 'Zarvox', 'Deranged', 'Hysterical', 'Pipe Organ'])

export const NORMAL_RATE = 0.5
export const SLOW_RATE = 0.2
/** Tuned by ear with Samantha: slow and slightly higher, friendly for a child */
export const PITCH = 1.25

/** "ap-ple" → "apple", "ted-dy bear" → "teddy bear": the hyphens only show syllables */
export function spokenText(word: string): string {
  return word.replace(/-/g, '').replace(/\s+/g, ' ').trim()
}

/** Every second press is slow (the first one — usually the automatic one — is normal) */
export function isSlowPress(pressesBefore: number): boolean {
  return pressesBefore % 2 === 1
}

type VoiceLike = Pick<SpeechSynthesisVoice, 'name' | 'lang'>

/** The best English voice available: a preferred one, otherwise any US / other English voice that is not a joke voice */
export function pickVoice<V extends VoiceLike>(voices: readonly V[]): V | undefined {
  const english = voices.filter(v => v.lang.toLowerCase().startsWith('en') && !NOVELTY_VOICES.has(v.name.split(' (')[0]!))
  for (const name of PREFERRED_VOICES) {
    const found = english.find(v => v.name === name || v.name.startsWith(`${name} `))
    if (found) return found
  }
  return english.find(v => v.lang.toLowerCase() === 'en-us') ?? english[0]
}

/** Voices load asynchronously in Chrome: wait for them a little */
function voicesReady(): Promise<SpeechSynthesisVoice[]> {
  const now = speechSynthesis.getVoices()
  if (now.length) return Promise.resolve(now)
  return new Promise((resolve) => {
    const done = () => resolve(speechSynthesis.getVoices())
    speechSynthesis.addEventListener('voiceschanged', done, { once: true })
    setTimeout(done, 1500)
  })
}

let currentAudio: HTMLAudioElement | undefined

/** Say a word now (stops anything still playing). Resolves when the sound has started or failed. */
export async function sayWord(word: string, { slow = false, audioUrl = null as string | null } = {}): Promise<void> {
  if (import.meta.server) return
  currentAudio?.pause()
  if ('speechSynthesis' in window) speechSynthesis.cancel()

  if (audioUrl) {
    currentAudio = new Audio(audioUrl)
    currentAudio.preservesPitch = true
    currentAudio.playbackRate = slow ? 0.7 : 1
    await currentAudio.play().catch(() => {}) // blocked until the first tap on iOS: the speaker button is there
    return
  }
  if (!('speechSynthesis' in window)) return
  const voice = pickVoice(await voicesReady())
  const utterance = new SpeechSynthesisUtterance(spokenText(word))
  utterance.lang = voice?.lang ?? 'en-US'
  if (voice) utterance.voice = voice
  utterance.rate = slow ? SLOW_RATE : NORMAL_RATE
  utterance.pitch = PITCH
  speechSynthesis.speak(utterance)
}

export function stopSpeaking() {
  if (import.meta.server) return
  currentAudio?.pause()
  if ('speechSynthesis' in window) speechSynthesis.cancel()
}

/* Знайка does not speak: his lines are only written (docs/game/rules.md, «Без озвучки») */
