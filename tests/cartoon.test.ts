import { describe, expect, it } from 'vitest'
import { cartoonSrc, isEndedMessage, isPlayerOrigin } from '../app/utils/cartoon'

describe('cartoonSrc', () => {
  it('makes a quiet nocookie embed that reports its state', () => {
    const src = new URL(cartoonSrc('https://www.youtube.com/embed/XwwXNli5ik8', false))
    expect(src.hostname).toBe('www.youtube-nocookie.com')
    expect(src.pathname).toBe('/embed/XwwXNli5ik8')
    expect(src.searchParams.get('rel')).toBe('0')
    expect(src.searchParams.get('enablejsapi')).toBe('1')
    expect(src.searchParams.get('playsinline')).toBe('1')
    expect(src.searchParams.has('autoplay')).toBe(false)
  })

  it('autoplays once the puzzle is open', () => {
    expect(new URL(cartoonSrc('https://www.youtube.com/embed/abc', true)).searchParams.get('autoplay')).toBe('1')
  })

  it('leaves other URLs alone', () => {
    expect(cartoonSrc('https://example.com/video.mp4', true)).toBe('https://example.com/video.mp4')
    expect(cartoonSrc('https://www.youtube.com/watch?v=abc', true)).toBe('https://www.youtube.com/watch?v=abc')
    expect(cartoonSrc('', true)).toBe('')
  })
})

describe('isEndedMessage', () => {
  it('sees the end in both message shapes', () => {
    expect(isEndedMessage('{"event":"onStateChange","info":0}')).toBe(true)
    expect(isEndedMessage('{"event":"infoDelivery","info":{"playerState":0,"currentTime":120}}')).toBe(true)
  })

  it('ignores playing, pausing and anything else', () => {
    expect(isEndedMessage('{"event":"onStateChange","info":1}')).toBe(false)
    expect(isEndedMessage('{"event":"onStateChange","info":2}')).toBe(false)
    expect(isEndedMessage('{"event":"infoDelivery","info":{"currentTime":3}}')).toBe(false)
    expect(isEndedMessage('not json')).toBe(false)
    expect(isEndedMessage(null)).toBe(false)
  })
})

describe('isPlayerOrigin', () => {
  it('trusts only YouTube players', () => {
    expect(isPlayerOrigin('https://www.youtube-nocookie.com')).toBe(true)
    expect(isPlayerOrigin('https://www.youtube.com')).toBe(true)
    expect(isPlayerOrigin('https://evil.example')).toBe(false)
    expect(isPlayerOrigin('null')).toBe(false)
  })
})
