import { describe, expect, it } from 'vitest'
import { formatLocalCurrency } from '../src/utilities/Number/formatLocalCurrency'
import { parseLocalNumber } from '../src/utilities/Number/parseLocalNumber'

const nbsp = (s: string) => s.replace(/\u00a0|\u202f/g, ' ')

describe('formatLocalCurrency', () => {
  it('formats for the locale', () => {
    expect(nbsp(formatLocalCurrency(1234.5, 'de-DE', { currency: 'EUR', minimumFractionDigits: 2 }))).toBe('1.234,50 €')
    expect(formatLocalCurrency(1234.5, 'en-US', { currency: 'USD', minimumFractionDigits: 2 })).toBe('$1,234.50')
  })
  it('returns empty text without a value', () => {
    expect(formatLocalCurrency(null, 'de-DE')).toBe('')
    expect(formatLocalCurrency(undefined, 'de-DE')).toBe('')
    expect(formatLocalCurrency(NaN, 'de-DE')).toBe('')
  })
})

describe('parseLocalNumber', () => {
  it('reads typed numbers in the format of the locale', () => {
    expect(parseLocalNumber('1.234,5 €', 'de-DE')).toBe(1234.5)
    expect(parseLocalNumber('$1,234.5', 'en-US')).toBe(1234.5)
    expect(parseLocalNumber('-12,3', 'de-DE')).toBe(-12.3)
    expect(parseLocalNumber('42', 'pl-PL')).toBe(42)
  })
  it('returns null for empty text and NaN for text without a number', () => {
    expect(parseLocalNumber('', 'de-DE')).toBeNull()
    expect(parseLocalNumber('€', 'de-DE')).toBeNull()
    expect(Number.isNaN(parseLocalNumber('1,2,3', 'de-DE'))).toBe(true)
  })
})

import { formatCurrency, formatCurrencyParts, formatEditableNumber, getCurrencyFractionDigits } from '../src/utilities/Number/formatCurrencyParts'

describe('formatCurrencyParts', () => {
  it('places the symbol where the locale writes it', () => {
    const de = formatCurrencyParts(1234.5, 'de-DE', { currency: 'EUR' })
    expect(de.position).toBe('after')
    expect(de.symbol).toBe('€')
    expect(de.number).toBe('1.234,50')
    expect(nbsp(de.text)).toBe('1.234,50 €')

    const en = formatCurrencyParts(1234.5, 'en-US', { currency: 'EUR' })
    expect(en.position).toBe('before')
    expect(en.text).toBe('€1,234.50')

    expect(formatCurrencyParts(-1234.5, 'en-US', { currency: 'USD' }).number).toBe('-1,234.50')
    expect(nbsp(formatCurrency(1234.5, 'pl-PL', { currency: 'PLN' }))).toBe('1234,50 zł')
  })
  it('overrides the position', () => {
    expect(nbsp(formatCurrency(1234.5, 'de-DE', { symbolPosition: 'before' }))).toBe('€ 1.234,50')
    expect(nbsp(formatCurrency(1234.5, 'en-US', { currency: 'USD', symbolPosition: 'after' }))).toBe('1,234.50 $')
  })
  it('applies the format options', () => {
    expect(nbsp(formatCurrency(1234.5, 'de-DE', { format: { currencyDisplay: 'code' } }))).toBe('1.234,50 EUR')
    expect(nbsp(formatCurrency(1234.5, 'de-DE', { format: { useGrouping: false, maximumFractionDigits: 0 } }))).toBe('1235 €')
    expect(nbsp(formatCurrency(1234.5, 'de-DE', { format: { minimumFractionDigits: 0 } }))).toBe('1.234,5 €')
    expect(formatCurrency(-5, 'en-US', { currency: 'USD', format: { currencySign: 'accounting' } })).toBe('($5.00)')
  })
  it('returns empty number but the symbol for no value', () => {
    const p = formatCurrencyParts(null, 'de-DE')
    expect(p.number).toBe('')
    expect(p.text).toBe('')
    expect(p.symbol).toBe('€')
    expect(p.position).toBe('after')
  })
  it('helpers for the input', () => {
    expect(getCurrencyFractionDigits('de-DE', { currency: 'EUR' })).toBe(2)
    expect(getCurrencyFractionDigits('ja-JP', { currency: 'JPY' })).toBe(0)
    expect(formatEditableNumber(1234.5, 'de-DE')).toBe('1234,5')
    expect(formatEditableNumber(null, 'de-DE')).toBe('')
  })
})
