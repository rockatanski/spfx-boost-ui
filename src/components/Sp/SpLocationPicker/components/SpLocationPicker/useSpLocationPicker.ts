import * as React from 'react'

import { useSpComponentContext } from '@/services'
import { SpMeetingLocationType } from '@/utilities/Sp/Types/SpMeetingLocation.types'

import { getOutlookHttpToken } from '../../utils/getOutlookHttpToken'
import { getLocations } from '../../utils/getLocations'
import { createCustomLocation } from '../../utils/createCustomLocation'
import boostUiStrings from 'BoostUiStrings'

import { SpLocationPickerProps, SpLocationPickerState } from './SpLocationPicker.types'
import { getSpTagPickerControlProps, useSpTagPicker } from '../../../SpPickers/utils/useSpTagPicker'

const keyOf = (location: SpMeetingLocationType) => location.LocationUri

/**
 * Create the state required to render SpLocationPicker.
 */
export const useSpLocationPicker = (props: SpLocationPickerProps, ref: React.Ref<HTMLDivElement>): SpLocationPickerState => {
  const { context } = useSpComponentContext(props)

  const [token, setToken] = React.useState<string | undefined>(undefined)
  const [results, setResults] = React.useState<{ query: string; locations: SpMeetingLocationType[] }>()

  const base = useSpTagPicker<SpMeetingLocationType>({ ...props, multiselect: false }, getSpTagPickerControlProps(props), ref, {
    keyOf,
    findOption: value => {
      const option = results?.locations.find(item => keyOf(item) === value)
      return option && value === 'custom' ? createCustomLocation(option.DisplayName, null) : option
    },
    inputLabel: boostUiStrings.SpLocationPicker.searchLabel,
  })
  const { open, query, debouncedQuery } = base

  React.useEffect(() => {
    if (!open || token !== undefined) return
    getOutlookHttpToken(context).then(res => setToken(res ?? '')).catch(() => setToken(''))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  React.useEffect(() => {
    if (debouncedQuery.length <= 2 || token === undefined) return
    let current = true
    getLocations(context, token, debouncedQuery)
      .catch(error => {
        // rooms and places not available: only the typed text as custom location
        console.warn('SpLocationPicker: failed to load locations', error)
        return [] as SpMeetingLocationType[]
      })
      .then(items => {
        if (current) setResults({ query: debouncedQuery, locations: [...items, createCustomLocation(debouncedQuery)] })
      })
    return () => { current = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery, token])

  let options: SpMeetingLocationType[] | undefined
  let emptyText = ''
  if (query.length <= 2) {
    options = []
    emptyText = boostUiStrings.SpPickers.shortText
  } else {
    options = results && results.query === query ? results.locations : undefined
    emptyText = boostUiStrings.SpPickers.noResults.replace('{searchValue}', query)
  }

  return { ...base, options, emptyText }
}
