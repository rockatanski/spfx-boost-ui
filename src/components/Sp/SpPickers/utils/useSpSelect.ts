import { SpComponentContextProps } from '@/services'
import * as React from 'react'
import { Combobox, ComboboxProps } from '@fluentui/react-components'
import { slot, useControllableState } from '@fluentui/react-utilities'

import { OpenChangeHandler, OptionSelectHandler } from '@/utilities'

/** Minimal shape of an option of the SharePoint selects */
export type SpSelectOption = {
  id: string;
  title: string;
}

/**
 * Props shared by the SharePoint selects (SpListSelect, SpListViewSelect, SpColumnSelect, SpContentTypeSelect).
 * Like Fluent Combobox, but the selected options are objects.
 */
export type SpSelectProps<TOption extends SpSelectOption> = Omit<ComboboxProps, 'onOptionSelect' | 'selectedOptions' | 'defaultSelectedOptions' | 'open' | 'defaultOpen' | 'onOpenChange' | 'children'> & SpComponentContextProps & {
  /** Selected options, controlled */
  selectedOptions?: TOption[];
  /** Selected options, uncontrolled */
  defaultSelectedOptions?: TOption[];
  /** Called when an option is selected or deselected. `optionValue` is the option id */
  onOptionSelect?: OptionSelectHandler<TOption>;
  /** Listbox open state, controlled */
  open?: boolean;
  /** Listbox open state, uncontrolled */
  defaultOpen?: boolean;
  onOpenChange?: OpenChangeHandler;
}

export type SpSelectState<TOption extends SpSelectOption> = {
  /** Props for the Combobox root slot */
  root: NonNullable<ComboboxProps>;
  /** Loaded options filtered by the typed text, undefined while loading */
  options: TOption[] | undefined;
  selectedOptions: TOption[];
}

type UseSpSelectOptions<TOption> = {
  /** Options can be loaded (web, list, ... are set) */
  enabled: boolean;
  /** Loads the options, called on the first open and when `reloadKey` changes after that */
  load: () => Promise<TOption[]>;
  /** Changes when the source changes (web, list, filter, ...) */
  reloadKey: string;
}

/**
 * State of a Combobox that loads its options from SharePoint on the first open.
 */
export const useSpSelect = <TOption extends SpSelectOption>(
  props: SpSelectProps<TOption>,
  ref: React.Ref<HTMLInputElement>,
  { enabled, load, reloadKey }: UseSpSelectOptions<TOption>
): SpSelectState<TOption> => {
  const {
    context: _context,
    web: _web,
    selectedOptions: controlledSelected,
    defaultSelectedOptions,
    onOptionSelect,
    open: controlledOpen,
    defaultOpen,
    onOpenChange,
    onChange,
    value: controlledValue,
    ...comboboxProps
  } = props

  const [selectedOptions, setSelectedOptions] = useControllableState<TOption[]>({ state: controlledSelected, defaultState: defaultSelectedOptions, initialState: [] })
  const [open, setOpen] = useControllableState<boolean>({ state: controlledOpen, defaultState: defaultOpen, initialState: false })
  const [options, setOptions] = React.useState<TOption[] | undefined>(undefined)
  const [loadRequested, setLoadRequested] = React.useState(!!defaultOpen || !!controlledOpen)
  /** Text typed by the user; undefined shows the selected titles */
  const [query, setQuery] = React.useState<string | undefined>(undefined)

  const selected = selectedOptions ?? []

  if (open && !loadRequested) setLoadRequested(true)

  React.useEffect(() => {
    setOptions(undefined)
    if (!enabled || !loadRequested) return

    let canceled = false
    load()
      .then(result => !canceled && setOptions(result))
      .catch(error => {
        console.error(error)
        if (!canceled) setOptions([])
      })
    return () => { canceled = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, loadRequested, reloadKey])

  const findOption = (id: string): TOption | undefined =>
    options?.find(option => option.id === id) ?? selected.find(option => option.id === id)

  const handleOpenChange: ComboboxProps['onOpenChange'] = (ev, data) => {
    const next = enabled && data.open
    if (!next) setQuery(undefined)
    setOpen(next)
    if (next !== open) onOpenChange?.(ev, { open: next })
  }

  const handleOptionSelect: ComboboxProps['onOptionSelect'] = (ev, data) => {
    const next = data.selectedOptions.map(findOption).filter((option): option is TOption => !!option)
    setSelectedOptions(next)
    setQuery(undefined)
    onOptionSelect?.(ev, { optionValue: data.optionValue, selectedOptions: next })
  }

  const handleChange: ComboboxProps['onChange'] = (ev) => {
    setQuery(ev.target.value)
    onChange?.(ev)
  }

  const search = query?.trim().toLowerCase()
  const visibleOptions = search ? options?.filter(option => option.title.toLowerCase().includes(search)) : options

  return {
    root: slot.always(
      {
        ref,
        positioning: { autoSize: 'width' },
        ...comboboxProps,
        open: enabled && open,
        onOpenChange: handleOpenChange,
        selectedOptions: selected.map(option => option.id),
        onOptionSelect: handleOptionSelect,
        value: controlledValue ?? query ?? selected.map(option => option.title).join(', '),
        onChange: handleChange,
      } as ComboboxProps,
      { elementType: Combobox }
    ),
    options: visibleOptions,
    selectedOptions: selected,
  }
}
