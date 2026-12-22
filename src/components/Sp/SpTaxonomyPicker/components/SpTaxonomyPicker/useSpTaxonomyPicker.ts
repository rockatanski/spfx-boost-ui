import * as React from 'react'
import { useSpComponentContext } from '@/services'
import { TagPickerControl, TagPickerInput, TagPickerList, TagPickerProps, TreeProps } from '@fluentui/react-components'
import { slot, useControllableState, useMergedRefs } from '@fluentui/react-utilities'

import { findPathToTerms } from '../../utils/findPathToTerms'
import { getTermLabel } from '../../utils/getTermLabel'
import SpTaxonomyService from '../../service/SpTaxonomyService'

import { SpTaxonomyPickerProps, SpTaxonomyPickerState, TaxonomyPickerValue, TermInfo } from './SpTaxonomyPicker.types'

const findTerm = (items: TermInfo[], id: string): TermInfo | null => {
  for (const current of items) {
    if (current.id === id) return current
    if (current.children) {
      const result = findTerm(current.children, id)
      if (result) return result
    }
  }
  return null
}

/** Flat list of all terms whose label contains the search text */
const getFilteredTerms = (terms: TermInfo[], value: string, language: string | undefined): TermInfo[] => {
  const filteredTerms: TermInfo[] = []
  const searchValue = value.toLowerCase()

  for (const term of terms) {
    const label = term.labels.find(item => item.languageTag === language) || term.labels.find(item => item.isDefault)
    if (label?.name?.toLowerCase().includes(searchValue)) {
      const { children: _children, childrenCount: _count, ...termProps } = term
      filteredTerms.push(termProps as TermInfo)
    }
    if (term.children) filteredTerms.push(...getFilteredTerms(term.children, value, language))
  }

  return filteredTerms
}

/**
 * Create the state required to render SpTaxonomyPicker.
 * https://bamboosolutions.com/blog/sharepoint-term-store-3/
 */
export const useSpTaxonomyPicker = (props: SpTaxonomyPickerProps, ref: React.Ref<HTMLDivElement>): SpTaxonomyPickerState => {
  const { context } = useSpComponentContext(props)
  const {
    context: _context,
    web: _web,
    termsetId,
    multiselect,
    language,
    required,
    tag,
    selectedOptions: controlledSelected,
    defaultSelectedOptions,
    onOptionSelect,
    open: controlledOpen,
    defaultOpen,
    onOpenChange,
    appearance,
    size,
    disabled,
    positioning,
    inline,
    input: _input,
    list: _list,
    ...controlProps
  } = props

  const taxonomyService = React.useMemo(() => new SpTaxonomyService(context), [context])
  const inputRef = React.useRef<HTMLInputElement>(null)

  const [selectedOptions, setSelectedOptions] = useControllableState<TaxonomyPickerValue[]>({ state: controlledSelected, defaultState: defaultSelectedOptions, initialState: [] })
  const [open, setOpen] = useControllableState<boolean>({ state: controlledOpen, defaultState: defaultOpen, initialState: false })
  const [mode, setMode] = React.useState<SpTaxonomyPickerState['mode']>('init')
  const [terms, setTerms] = React.useState<TermInfo[]>([])
  const [openItems, setOpenItems] = React.useState<TreeProps['openItems']>([])
  const [inputValue, setInputValue] = React.useState('')

  const selected = selectedOptions ?? []
  const checkedItems = selected.map(term => term.id)

  React.useEffect(() => {
    if (!open || mode !== 'init') return
    setMode('loading')
    taxonomyService.getAllTerms(context, termsetId.toString()).then((all: TermInfo[]) => {
      setTerms(all)
      setOpenItems(findPathToTerms(all, checkedItems))
      setMode('loaded')
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const select = (ev: React.SyntheticEvent | Event | null, termId: string, checked: boolean) => {
    let next: TaxonomyPickerValue[]
    if (checked) {
      const term = findTerm(terms, termId)
      if (!term) return
      const value = { id: term.id, label: getTermLabel(term, language) }
      next = multiselect ? [...selected, value] : [value]
    } else {
      next = selected.filter(term => term.id !== termId)
    }
    setSelectedOptions(next)
    onOptionSelect?.(ev, { optionValue: termId, selectedOptions: next })
  }

  const onCheckedChange: TreeProps['onCheckedChange'] = (ev, data) => select(ev, String(data.value), data.checked === true)

  const onTreeOpenChange: TreeProps['onOpenChange'] = (_ev, data) => setOpenItems(data.openItems || [])

  const tagPickerProps: Omit<TagPickerProps, 'children'> = {
    appearance,
    size,
    disabled,
    positioning,
    inline,
    open,
    selectedOptions: checkedItems,
    onOpenChange: (ev, data) => {
      // keep the popup open while the user works in the tree
      const target = ev as unknown as { relatedTarget?: { role?: string }, target?: { role?: string } }
      const next = target?.relatedTarget?.role === 'treeitem' || target?.target?.role === 'treeinput' ? true : data.open
      if (!next) setInputValue('')
      setOpen(next)
      if (next !== open) onOpenChange?.(ev, { open: next })
    },
    // only tags call this (the tree has its own checkboxes): remove the term
    onOptionSelect: (ev, data) => {
      ev.stopPropagation()
      ev.preventDefault()
      select(ev, String(data.value), false)
      inputRef.current?.focus()
    },
  }

  const input = slot.always(props.input, { elementType: TagPickerInput })
  input.ref = useMergedRefs(input.ref, inputRef)
  input.value = inputValue
  input.onChange = (ev: React.ChangeEvent<HTMLInputElement>) => setInputValue(ev.target.value)

  return {
    components: { root: TagPickerControl, input: TagPickerInput, list: TagPickerList },
    root: slot.always({ ref, ...controlProps } as SpTaxonomyPickerState['root'], { elementType: TagPickerControl }),
    input,
    list: slot.always(props.list, { elementType: TagPickerList }),
    tagPickerProps,
    selectedOptions: selected,
    mode,
    dismissible: selected.length > 1 || !required,
    tag,
    language,
    inputRef,
    terms: inputValue ? getFilteredTerms(terms, inputValue, language) : terms,
    termsetId,
    multiselect,
    checkedItems,
    onCheckedChange,
    openItems,
    onTreeOpenChange,
  }
}
