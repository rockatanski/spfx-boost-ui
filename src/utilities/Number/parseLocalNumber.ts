import { removeNonNumericChars } from './removeNonNumericChars'

/**
 * Reads a typed number in the format of the locale ("1.234,5 €" in de-DE, "$1,234.5" in en-US).
 * Returns null for an empty text and NaN when the text is not a number.
 */
export const parseLocalNumber = (text: string, locale: string): number | null => {
  const clean = removeNonNumericChars(text ?? '', locale)
  if (clean.trim() === '') return null
  return Number(clean)
}
