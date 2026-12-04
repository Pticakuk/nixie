import { describe, expect, it } from 'vitest'
import { isSlowPress, pickVoice, spokenText } from '../app/utils/speech'

const v = (name: string, lang = 'en-US') => ({ name, lang })

describe('spokenText', () => {
  it('drops syllable hyphens', () => {
    expect(spokenText('ap-ple')).toBe('apple')
    expect(spokenText('ted-dy bear')).toBe('teddy bear')
    expect(spokenText('wa-ter-mel-on')).toBe('watermelon')
  })
})

describe('isSlowPress', () => {
  it('normal, slow, normal, slow… like Google Translate', () => {
    expect([0, 1, 2, 3].map(isSlowPress)).toEqual([false, true, false, true])
  })
})

describe('pickVoice', () => {
  it('prefers Samantha', () => {
    expect(pickVoice([v('Daniel', 'en-GB'), v('Samantha'), v('Google US English')])?.name).toBe('Samantha')
  })

  it('falls back to another good voice, never a joke voice', () => {
    expect(pickVoice([v('Bubbles'), v('Google US English')])?.name).toBe('Google US English')
    expect(pickVoice([v('Bad News'), v('Wobble'), v('Fred')])?.name).toBe('Fred')
    expect(pickVoice([v('Flo (English (United States))'), v('Bells')])?.name).toBe('Flo (English (United States))')
  })

  it('ignores non-English voices', () => {
    expect(pickVoice([v('Lesya', 'uk-UA')])).toBeUndefined()
  })
})
