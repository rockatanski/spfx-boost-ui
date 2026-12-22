import * as React from 'react'

import { graphfi, SPFx as graphSPFx } from '@pnp/graph'
import '@pnp/graph/users'
import '@pnp/graph/teams'
import '@pnp/graph/search'
import '@pnp/graph/groups'

import { useSpComponentContext } from '@/services'
import { getSpTagPickerControlProps, useSpTagPicker } from '../../../SpPickers/utils/useSpTagPicker'

import { SpTeamPickerItem, SpTeamPickerProps, SpTeamPickerState } from './SpTeamPicker.types'
import boostUiStrings from 'BoostUiStrings'

/**
 * Create the state required to render SpTeamPicker.
 */
export const useSpTeamPicker = (props: SpTeamPickerProps, ref: React.Ref<HTMLDivElement>): SpTeamPickerState => {
  const spContext = useSpComponentContext(props)
  const [results, setResults] = React.useState<{ query: string; teams: SpTeamPickerItem[] }>()

  const base = useSpTagPicker<SpTeamPickerItem>(props, { expandIcon: null, ...getSpTagPickerControlProps(props) }, ref, {
    keyOf: team => team.id,
    findOption: value => results?.teams.find(team => team.id === value),
    inputLabel: boostUiStrings.SpTeamPicker.searchLabel,
    debounce: 400,
  })
  const { query, debouncedQuery, selectedOptions } = base

  React.useEffect(() => {
    const text = debouncedQuery.trim()
    if (!text) return
    let current = true
    graphfi().using(graphSPFx(spContext?.context)).groups.filter("groupTypes/any(c:c eq 'Unified')").search(`"displayName:${text}"`)()
      .catch(error => {
        console.error(error)
        return []
      })
      .then(teams => {
        if (current) setResults({ query: debouncedQuery, teams: teams as SpTeamPickerItem[] })
      })
    return () => { current = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery])

  // the list is only shown while searching
  const tagPickerProps = { ...base.tagPickerProps, open: base.tagPickerProps.open && !!query.trim() }

  const options = results && results.query === query
    ? results.teams.filter(team => !selectedOptions.some(item => item.id === team.id))
    : undefined

  return { ...base, tagPickerProps, options }
}
