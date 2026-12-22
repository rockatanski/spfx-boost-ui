import boostUiStrings from 'BoostUiStrings'

/** Formats a comment date; returns '' for a missing or invalid date instead of throwing */
export const formatCommentDate = (value: string | Date | undefined, options: Intl.DateTimeFormatOptions): string => {
  if (!value) return ''
  const date = new Date(value)
  return isNaN(date.getTime()) ? '' : boostUiStrings.Common.formatDateTime(options).format(date)
}
