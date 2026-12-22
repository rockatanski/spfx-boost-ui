import * as React from 'react'
import { TagPickerControl, TagPickerInput, TagPickerList, TagPickerProps } from '@fluentui/react-components'
import { slot, useControllableState } from '@fluentui/react-utilities'
import { IListItem } from '@microsoft/sp-listview-extensibility'

import { getSpListRowId, SpListItemType } from '@/utilities'
import { useSpComponentContext } from '@/services'

import { spfi, SPFx } from '@pnp/sp'
import '@pnp/sp/webs'
import '@pnp/sp/lists'
import '@pnp/sp/items'

import { SpListItemPickerProps, SpListItemPickerState } from './SpListItemPicker.types'
import boostUiStrings from 'BoostUiStrings'

/** Max. number of items returned per search request */
const SEARCH_TOP = 50
/** Debounce time for search requests (ms) */
const SEARCH_DEBOUNCE = 300

const escapeODataString = (value: string) => value.replace(/'/g, "''")
const idOf = (item: SpListItemType) => String(getSpListRowId(item))

/**
 * Create the state required to render SpListItemPicker.
 */
export const useSpListItemPicker = (props: SpListItemPickerProps, ref: React.Ref<HTMLDivElement>): SpListItemPickerState => {
  const {
    context: _context,
    web: _web,
    listId,
    multiselect,
    selectedOptions: controlledSelected,
    defaultSelectedOptions,
    onOptionSelect,
    open: controlledOpen,
    defaultOpen,
    onOpenChange,
    placeholder = boostUiStrings.SpListItemPicker.placeholder,
    appearance,
    size,
    disabled,
    positioning,
    inline,
    input: _input,
    list: _list,
    ...controlProps
  } = props

  const { context, web } = useSpComponentContext(props)

  const [selectedOptions, setSelectedOptions] = useControllableState<SpListItemType[]>({ state: controlledSelected, defaultState: defaultSelectedOptions, initialState: [] })
  const [open, setOpen] = useControllableState<boolean>({ state: controlledOpen, defaultState: defaultOpen, initialState: false })
  const [options, setOptions] = React.useState<SpListItemType[] | undefined>(undefined)
  const [query, setQuery] = React.useState('')
  /** Items loaded from the list (by id), to show the Title of selected items */
  const [known, setKnown] = React.useState<Record<string, SpListItemType>>({})
  /** Ids that do not exist in the list */
  const [missing, setMissing] = React.useState<string[]>([])

  /** Used to ignore responses of outdated search requests */
  const requestCounter = React.useRef(0)

  const list = React.useMemo(() => {
    if (!listId || !web?.url) return undefined
    return spfi(web.url).using(SPFx(context)).web.lists.getById(listId)
  }, [web?.url, context, listId])

  const selected = selectedOptions ?? []
  const selectedIds = selected.map(idOf)

  // load Title of selected items that are not known yet and mark missing ones
  const unresolved = selectedIds.filter(id => !known[id] && missing.indexOf(id) < 0 && !isNaN(Number(id)))
  React.useEffect(() => {
    if (!list || !unresolved.length) return
    const ids = unresolved.map(Number)
    list.items
      .select('ID', 'Title')
      .filter<IListItem>(f => f.number('ID').in(...ids))()
      .then((items: SpListItemType[]) => {
        setKnown(prev => items.reduce((acc, item) => ({ ...acc, [idOf(item)]: item }), prev))
        const found = items.map(idOf)
        setMissing(prev => [...prev, ...unresolved.filter(id => found.indexOf(id) < 0)])
      })
      .catch(error => console.error(error))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [list, unresolved.join(',')])

  /**
   * Searches the list server side:
   * - empty query: newest items
   * - numeric query: exact ID match or title contains the query
   * - text query: title contains the query
   */
  const searchItems = async (searchText: string): Promise<SpListItemType[]> => {
    if (!list) return []

    const text = searchText.trim()
    const numericId = /^\d+$/.test(text) ? Number(text) : undefined
    const baseQuery = () => list.items.select('ID', 'Title').orderBy('ID', false).top(SEARCH_TOP)

    if (!text) return baseQuery()()

    const titleFilter = `substringof('${escapeODataString(text)}', Title)`
    try {
      return await baseQuery().filter(numericId !== undefined ? `(ID eq ${numericId}) or ${titleFilter}` : titleFilter)()
    } catch (error) {
      // e.g. list view threshold on large lists with a non indexed Title column -> fallback to ID only
      if (numericId !== undefined) return baseQuery().filter(`ID eq ${numericId}`)()
      throw error
    }
  }

  React.useEffect(() => {
    if (!open) return

    const requestId = ++requestCounter.current
    setOptions(undefined)

    const timeout = setTimeout(async () => {
      let items: SpListItemType[] = []
      try {
        items = await searchItems(query)
      } catch (error) {
        console.error(error)
      }
      if (requestId === requestCounter.current) {
        setOptions(items)
        setKnown(prev => items.reduce((acc, item) => ({ ...acc, [idOf(item)]: item }), prev))
      }
    }, query ? SEARCH_DEBOUNCE : 0)

    return () => clearTimeout(timeout)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, open, list])

  const findItem = (id: string): SpListItemType =>
    known[id] ?? selected.find(item => idOf(item) === id) ?? { ID: id }

  const tagPickerProps: Omit<TagPickerProps, 'children'> = {
    appearance,
    size,
    disabled,
    positioning,
    inline,
    open,
    selectedOptions: selectedIds,
    onOpenChange: (ev, data) => {
      setOpen(data.open)
      onOpenChange?.(ev, { open: data.open })
    },
    onOptionSelect: (ev, data) => {
      const value = String(data.value)
      // single select: an option replaces the selection, a dismissed tag clears it
      const ids = multiselect ? data.selectedOptions ?? [] : (data.selectedOptions?.indexOf(value) >= 0 ? [value] : [])
      const next = ids.map(findItem)
      setSelectedOptions(next)
      setQuery('')
      onOptionSelect?.(ev, { optionValue: value, selectedOptions: next })
    },
  }

  const input = slot.always(props.input, {
    defaultProps: {
      'aria-label': boostUiStrings.SpListItemPicker.placeholder,
      placeholder: selectedIds.length ? undefined : placeholder,
    },
    elementType: TagPickerInput,
  })

  return {
    components: { root: TagPickerControl, input: TagPickerInput, list: TagPickerList },
    root: slot.always({ ref, ...controlProps } as SpListItemPickerState['root'], { elementType: TagPickerControl }),
    input,
    list: slot.always(props.list, { elementType: TagPickerList }),
    tagPickerProps,
    selectedItems: selectedIds.map(findItem),
    errorIds: missing.filter(id => selectedIds.indexOf(id) >= 0),
    options: options?.filter(option => selectedIds.indexOf(idOf(option)) < 0),
    query,
    onQueryChange: (ev) => setQuery(ev.target.value),
  }
}
