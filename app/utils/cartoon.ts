/**
 * The lesson cartoon is a YouTube embed. Left as is, YouTube fills the frame with other videos when it ends,
 * and one tap takes the child out of Nixie to anywhere on YouTube. So the embed is made as quiet as it can be
 * and Nixie listens for the end itself (the IFrame API over postMessage, no script from YouTube),
 * to cover the frame with Знайка before that grid matters.
 */

/**
 * The YouTube cartoon behind a puzzle as the prize of a lesson: switched off since 2026-12-15 in favour of our own story
 * (utils/story.ts, TripStage). Everything for it is still here: `true` brings the puzzle, the cartoon
 * and Знайка's lines about it back.
 */
export const CARTOON_PRIZE: boolean = false

/** Embed hosts whose player answers the IFrame API messages */
const YOUTUBE_HOSTS = ['www.youtube.com', 'youtube.com', 'www.youtube-nocookie.com', 'youtube-nocookie.com']

/**
 * The embed URL for a lesson cartoon:
 * - youtube-nocookie: no tracking cookies until the child presses play;
 * - rel=0: only videos of the same channel at the end, not any video;
 * - enablejsapi=1: the player reports its state, so Nixie can see the end;
 * - playsinline=1: on iPhone it plays inside the frame, not in the system player;
 * - iv_load_policy=3: no pop-up annotations over the cartoon.
 * A URL that is not a YouTube embed is returned as it is.
 */
export function cartoonSrc(url: string, autoplay: boolean): string {
  if (!url) return url
  let parsed: URL
  try {
    parsed = new URL(url)
  }
  catch {
    return url
  }
  if (!YOUTUBE_HOSTS.includes(parsed.hostname) || !parsed.pathname.startsWith('/embed/')) return url
  parsed.hostname = 'www.youtube-nocookie.com'
  parsed.searchParams.set('rel', '0')
  parsed.searchParams.set('enablejsapi', '1')
  parsed.searchParams.set('playsinline', '1')
  parsed.searchParams.set('iv_load_policy', '3')
  if (autoplay) parsed.searchParams.set('autoplay', '1')
  else parsed.searchParams.delete('autoplay')
  return parsed.toString()
}

/** Whether a message really comes from a YouTube player (any other window could post one) */
export function isPlayerOrigin(origin: string): boolean {
  try {
    return YOUTUBE_HOSTS.includes(new URL(origin).hostname)
  }
  catch {
    return false
  }
}

/** YouTube player state «ended» */
const ENDED = 0

/**
 * True when a player message says the video has ended. The player sends JSON strings in two shapes:
 * `{"event":"onStateChange","info":0}` and `{"event":"infoDelivery","info":{"playerState":0,…}}`.
 */
export function isEndedMessage(data: unknown): boolean {
  let message: unknown = data
  if (typeof data === 'string') {
    try {
      message = JSON.parse(data)
    }
    catch {
      return false
    }
  }
  if (!message || typeof message !== 'object') return false
  const { event, info } = message as { event?: unknown, info?: unknown }
  if (event === 'onStateChange') return info === ENDED
  if (event === 'infoDelivery' && info && typeof info === 'object')
    return (info as { playerState?: unknown }).playerState === ENDED
  return false
}

/**
 * Messages to the player: «listening» asks it to start reporting its state to this page,
 * the commands control it (replay = seekTo 0 + playVideo).
 */
export const PLAYER_MESSAGES = {
  listen: [
    { event: 'listening', id: 1, channel: 'widget' },
    { event: 'command', func: 'addEventListener', args: ['onStateChange'], id: 1, channel: 'widget' },
  ],
  replay: [
    { event: 'command', func: 'seekTo', args: [0, true], id: 1, channel: 'widget' },
    { event: 'command', func: 'playVideo', args: [], id: 1, channel: 'widget' },
  ],
} as const
