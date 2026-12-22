import type { SpUrlType } from '@/utilities/Sp/Types/SpFields.types'

/**
 * Returns the new hyperlink value after one of its parts changed.
 * The value is null when both the URL and the description are empty.
 */
export const updateSpUrlValue = (value: SpUrlType | null | undefined, part: 'Url' | 'Description', text: string): SpUrlType | null => {
  const next = { Url: value?.Url ?? '', Description: value?.Description ?? '', [part]: text }
  if (!next.Url && !next.Description) return null
  return next
}
