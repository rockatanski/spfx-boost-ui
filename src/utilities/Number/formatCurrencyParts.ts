/** Where the currency symbol stands. `auto` follows the locale (e.g. "1.234,50 €" in de-DE, "€1,234.50" in en-US) */
export type CurrencySymbolPosition = 'before' | 'after' | 'auto'

/** Intl.NumberFormat options for currencies, e.g. `minimumFractionDigits`, `maximumFractionDigits`, `currencyDisplay`, `useGrouping`, `currencySign` */
export type CurrencyFormatOptions = Omit<Intl.NumberFormatOptions, 'style' | 'currency'>

export type CurrencyPartsOptions = {
  /** ISO 4217 currency code, default "EUR" */
  currency?: string;
  /** Intl.NumberFormat options */
  format?: CurrencyFormatOptions;
  /** Overrides the position of the symbol, default `auto` */
  symbolPosition?: CurrencySymbolPosition;
}

export type CurrencyParts = {
  /** The currency symbol, code or name (depending on `currencyDisplay`), e.g. "€", "EUR", "Euro" */
  symbol: string;
  /** The formatted amount without the symbol, e.g. "1.234,50", "-1.234,50", "(1,234.50)" */
  number: string;
  /** Position of the symbol, resolved from the locale when `auto` */
  position: 'before' | 'after';
  /** Space between symbol and amount ('' when they are written together, e.g. "$1") */
  separator: string;
  /** The complete text, e.g. "1.234,50 €" */
  text: string;
}

const isSpace = (s: string) => s.trim() === ''

const getFormatter = (locale: string, options: CurrencyPartsOptions) =>
  new Intl.NumberFormat(locale, {
    ...options.format,
    style: 'currency',
    currency: options.currency || 'EUR',
  })

/**
 * Splits a formatted currency amount into symbol and number with Intl.NumberFormat.formatToParts,
 * so the symbol can be placed where the locale expects it (or where `symbolPosition` says).
 * For `value` null/undefined/NaN the number is '' and the position comes from the locale.
 */
export const formatCurrencyParts = (value: number | null | undefined, locale: string, options: CurrencyPartsOptions = {}): CurrencyParts => {
  const empty = value === null || value === undefined || isNaN(value)
  const parts = getFormatter(locale, options).formatToParts(empty ? 1 : value)

  const symbolIndex = parts.findIndex((p) => p.type === 'currency')
  const firstNumberIndex = parts.findIndex((p) => p.type === 'integer' || p.type === 'nan' || p.type === 'infinity')
  const symbol = symbolIndex === -1 ? '' : parts[symbolIndex].value
  const localePosition: 'before' | 'after' = symbolIndex !== -1 && symbolIndex > firstNumberIndex ? 'after' : 'before'

  // spaces directly next to the symbol belong to the symbol
  let separator = ''
  const skip = new Set<number>([symbolIndex])
  for (const i of [symbolIndex - 1, symbolIndex + 1]) {
    if (symbolIndex !== -1 && parts[i]?.type === 'literal' && isSpace(parts[i].value)) {
      separator = parts[i].value
      skip.add(i)
    }
  }

  const number = empty ? '' : parts.filter((_, i) => !skip.has(i)).map((p) => p.value).join('').trim()

  const requested = options.symbolPosition ?? 'auto'
  const position = requested === 'auto' ? localePosition : requested
  if (position !== localePosition && separator === '') {
    // "$" written together with the amount in front, but placed behind it: add a space
    separator = position === 'after' ? '\u00a0' : ''
  }

  // same position as the locale: keep the exact Intl text (e.g. accounting "($5.00)")
  const text = empty ? '' : !symbol || position === localePosition ? parts.map((p) => p.value).join('') : position === 'before' ? `${symbol}${separator}${number}` : `${number}${separator}${symbol}`

  return { symbol, number, position, separator, text }
}

/**
 * Formats a number as currency. Returns '' for null, undefined or NaN.
 * @example formatCurrency(1234.5, 'de-DE') // "1.234,50 €"
 * @example formatCurrency(1234.5, 'de-DE', { symbolPosition: 'before' }) // "€ 1.234,50"
 */
export const formatCurrency = (value: number | null | undefined, locale: string, options: CurrencyPartsOptions = {}): string =>
  formatCurrencyParts(value, locale, options).text

/** Max. decimals of the format (e.g. 2 for EUR, 0 for JPY, or `format.maximumFractionDigits`) */
export const getCurrencyFractionDigits = (locale: string, options: CurrencyPartsOptions = {}): number =>
  getFormatter(locale, options).resolvedOptions().maximumFractionDigits ?? 2

/** Number without grouping in the format of the locale, for editing (e.g. "1234,5" in de-DE). '' for null */
export const formatEditableNumber = (value: number | null | undefined, locale: string): string => {
  if (value === null || value === undefined || isNaN(value)) return ''
  return new Intl.NumberFormat(locale, { useGrouping: false, maximumFractionDigits: 20 }).format(value)
}
