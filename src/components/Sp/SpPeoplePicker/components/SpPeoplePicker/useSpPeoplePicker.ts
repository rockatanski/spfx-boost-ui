import * as React from 'react'

import { PrincipalSource, PrincipalType, spfi, SPFx } from '@pnp/sp'
import '@pnp/sp/webs'
import '@pnp/sp/site-users/web'
import '@pnp/sp/sites'
import '@pnp/sp/sputilities'

import { SpPeoplePickerProps, SpPeoplePickerState } from './SpPeoplePicker.types'

import { SpUserType } from '@/utilities'
import { useSpComponentContext } from '@/services'
import boostUiStrings from 'BoostUiStrings'

import { searchResultsToSPUser } from '../../utils/searchResultsToSPUser'
import { tokenSuggestions } from '../../utils/tokenSuggestions'
import { managerToSPUser } from '../../utils/managerToSPUser'
import { getMyManager } from '@/api'
import { searchSpUsers } from '@/api/Sp/searchSpUsers'
import { getSpUserId } from '@/api/Sp/getSpUserId'
import { getSpTagPickerControlProps, useSpTagPicker } from '../../../SpPickers/utils/useSpTagPicker'

/** Key of a selected user: id, or sip while the id is resolved */
const keyOf = (user: SpUserType) => String(user.id ?? user.sip)

/**
 * Create the state required to render SpPeoplePicker.
 */
export const useSpPeoplePicker = (props: SpPeoplePickerProps, ref: React.Ref<HTMLDivElement>): SpPeoplePickerState => {
  const { principalType, principalSource, suggestionsType } = props

  const spContext = useSpComponentContext(props)
  const sp = React.useMemo(() => spfi(spContext.web.url).using(SPFx(spContext.context)), [spContext.web.url, spContext.context])

  const [suggestions, setSuggestions] = React.useState<SpUserType[]>()
  const [results, setResults] = React.useState<{ query: string; users: SpUserType[] }>()

  /** Options of the popup, by sip */
  const known = React.useRef<Record<string, SpUserType>>({})
  const remember = (users: SpUserType[]) => users.forEach(user => { known.current[String(user.sip)] = user })

  const base = useSpTagPicker<SpUserType>(props, getSpTagPickerControlProps(props, ['principalType', 'principalSource', 'suggestionsType']), ref, {
    keyOf,
    findOption: value => known.current[value],
    inputLabel: boostUiStrings.SpPeoplePicker.searchLabel,
  })
  const { open, query, debouncedQuery, selectedOptions } = base

  // suggestions are loaded when the popup opens the first time
  React.useEffect(() => {
    if (!open || suggestions) return
    const load = async (): Promise<SpUserType[]> => {
      if (suggestionsType === 'none') return []
      if (suggestionsType === 'tokens') return tokenSuggestions
      const manager = await getMyManager(spContext.context)
      const currentUser = { ...spContext.web.user, picture: undefined, department: boostUiStrings.SpPickers.me, sip: spContext.web.user.sip.toLowerCase() }
      return manager ? [currentUser, managerToSPUser(manager)] : [currentUser]
    }
    load().then(users => { remember(users); setSuggestions(users) }).catch(() => setSuggestions([]))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  React.useEffect(() => {
    if (debouncedQuery.length <= 2) return
    let current = true
    searchSpUsers(sp, debouncedQuery, {
      MaximumEntitySuggestions: 25,
      PrincipalType: principalType ?? PrincipalType.User,
      PrincipalSource: principalSource ?? PrincipalSource.All,
    }).then(spUsers => {
      if (!current) return
      const users = spUsers.map(item => searchResultsToSPUser(item))
      remember(users)
      setResults({ query: debouncedQuery, users })
    })
    return () => { current = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery])

  // users without SharePoint id (e.g. from the manager suggestion) are shown right away, the id is resolved afterwards
  const tagPickerProps = { ...base.tagPickerProps }
  const onOptionSelect = tagPickerProps.onOptionSelect
  tagPickerProps.onOptionSelect = (ev, data) => {
    const value = String(data.value)
    const user = known.current[value]
    const isSelected = selectedOptions.some(item => keyOf(item) === value)
    if (isSelected || !user || (user.id !== null && user.id !== undefined)) {
      onOptionSelect?.(ev, data)
      return
    }
    const add = (item: SpUserType) => (props.multiselect ? [...selectedOptions, item] : [item])
    base.setSelectedOptions(add(user))
    const resolve = async () => {
      const withId = { ...user, id: user.sip || user.email ? await getSpUserId(sp, user.sip || user.email) : user.id }
      base.select(ev, keyOf(withId), add(withId))
    }
    resolve().catch(error => console.error(error))
    onOptionSelect?.(ev, { ...data, value: '' })
  }

  const selectedEmails = selectedOptions.map(item => item.email?.toLowerCase()).filter(Boolean)
  const withoutSelected = (users?: SpUserType[]) =>
    users?.filter(user => !selectedOptions.some(item => keyOf(item) === keyOf(user)) && selectedEmails.indexOf(user.email?.toLowerCase()) < 0)

  let options: SpUserType[] | undefined
  let emptyText = ''
  if (!query) {
    options = withoutSelected(suggestions)
  } else if (query.length <= 2) {
    options = []
    emptyText = boostUiStrings.SpPickers.shortText
  } else {
    options = results && results.query === query ? withoutSelected(results.users) : undefined
    emptyText = boostUiStrings.SpPickers.noResults.replace('{searchValue}', query)
  }

  return { ...base, tagPickerProps, options, emptyText }
}
