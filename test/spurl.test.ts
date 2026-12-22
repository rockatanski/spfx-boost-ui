import { describe, expect, it } from 'vitest'
import { updateSpUrlValue } from '../src/components/Sp/SpUrlInput/utils/updateSpUrlValue'

describe('updateSpUrlValue', () => {
  it('creates a value from an empty one', () => {
    expect(updateSpUrlValue(null, 'Url', 'https://a.b')).toEqual({ Url: 'https://a.b', Description: '' })
  })
  it('keeps the other part', () => {
    expect(updateSpUrlValue({ Url: 'https://a.b', Description: 'A' }, 'Description', 'B')).toEqual({ Url: 'https://a.b', Description: 'B' })
  })
  it('returns null when both parts are empty', () => {
    expect(updateSpUrlValue({ Url: 'https://a.b' }, 'Url', '')).toBeNull()
    expect(updateSpUrlValue({ Url: '', Description: 'A' }, 'Description', '')).toBeNull()
  })
  it('keeps the description when the URL is cleared', () => {
    expect(updateSpUrlValue({ Url: 'https://a.b', Description: 'A' }, 'Url', '')).toEqual({ Url: '', Description: 'A' })
  })
})
