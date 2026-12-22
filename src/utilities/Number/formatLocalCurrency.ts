/**
 * Formats a number as currency (Intl.NumberFormat). Returns '' for null, undefined, NaN or without locale.
 * @param value - The amount
 * @param locale - e.g. "de-DE"
 * @param options - Intl options, `currency` defaults to "USD"
 */
export const formatLocalCurrency = (value: number | null | undefined, locale: string, options: Intl.NumberFormatOptions = {}): string => {
  if (value === null || value === undefined || isNaN(value) || !locale) {
    return ''
  }

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    ...options,
    currency: options.currency || 'USD',
  }).format(value)
}
