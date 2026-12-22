import * as React from 'react'
import { List, ListProps } from '@fluentui/react-components'
import { slot, useControllableState } from '@fluentui/react-utilities'

import { useSpComponentContext } from '@/services'

import { spfi, SPFx } from '@pnp/sp'
import '@pnp/sp/webs'
import '@pnp/sp/site-groups/web'
import '@pnp/sp/security'

import { SpSiteGroupSelectProps, SpSiteGroupSelectState, SpSiteGroupType } from './SpSiteGroupSelect.types'
import boostUiStrings from 'BoostUiStrings'

/**
 * Create the state required to render SpSiteGroupSelect.
 */
export const useSpSiteGroupSelect = (props: SpSiteGroupSelectProps, ref: React.Ref<HTMLDivElement>): SpSiteGroupSelectState => {
  const { context: _context, web: _web, selectedOptions: controlledSelected, defaultSelectedOptions, onOptionSelect, multiselect = true, ...listProps } = props

  const spContext = useSpComponentContext(props)
  const [groups, setGroups] = React.useState<SpSiteGroupType[] | undefined>(undefined)
  const [selectedOptions, setSelectedOptions] = useControllableState<SpSiteGroupType[]>({ state: controlledSelected, defaultState: defaultSelectedOptions, initialState: [] })
  const selected = selectedOptions ?? []

  React.useEffect(() => {
    const sp = spfi().using(SPFx(spContext?.context))
    // groups of users, without the system groups
    sp.web.siteGroups.filter("OwnerTitle ne 'System Account'")()
      .then(siteGroups => setGroups(siteGroups))
      .catch(error => {
        console.error(error)
        setGroups([])
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onSelectionChange: ListProps['onSelectionChange'] = (ev, data) => {
    const ids = data.selectedItems as number[]
    const previous = selected.map(item => item.Id)
    const changed = ids.find(id => previous.indexOf(id) < 0) ?? previous.find(id => ids.indexOf(id) < 0)
    const next = (groups ?? []).filter(group => ids.indexOf(group.Id) >= 0).map(item => ({ Id: item.Id, Title: item.Title }))
    setSelectedOptions(next)
    onOptionSelect?.(ev, { optionValue: changed === undefined ? undefined : String(changed), selectedOptions: next })
  }

  return {
    components: { root: List },
    root: slot.always(
      {
        ref,
        'aria-label': boostUiStrings.SpSiteGroupSelect.label,
        ...listProps,
        selectionMode: multiselect ? 'multiselect' : 'single',
        selectedItems: selected.map(item => item.Id),
        onSelectionChange,
      } as SpSiteGroupSelectState['root'],
      { elementType: List }
    ),
    groups,
  }
}
