import { SpComponentContextProps } from '@/services'
import * as React from 'react'
import { TagPickerControl, TagPickerInput, TagPickerList } from '@fluentui/react-components'
import type { ComponentProps, ComponentState, Slot, TagPickerProps } from '@fluentui/react-components'
import { slot, useControllableState } from '@fluentui/react-utilities'

import { OpenChangeHandler, OptionSelectHandler } from '@/utilities'

/** Slots of all SharePoint pickers built on the Fluent UI v9 TagPicker */
export type SpTagPickerSlots = {
  /** The field with the tags and the input (TagPickerControl) */
  root: NonNullable<Slot<typeof TagPickerControl>>;
  /** Search input */
  input: NonNullable<Slot<typeof TagPickerInput>>;
  /** Popup with the options */
  list: NonNullable<Slot<typeof TagPickerList>>;
}

/** Props shared by the SharePoint pickers built on the TagPicker */
export type SpTagPickerProps<TOption> = Omit<ComponentProps<Partial<SpTagPickerSlots>>, 'onSelect'> &
  Pick<TagPickerProps, 'appearance' | 'size' | 'disabled' | 'positioning' | 'inline'> & SpComponentContextProps & {
  /** Allow more than one selected option */
  multiselect?: boolean;
  /** Multiselect only: max. number of selected options, the input is read only when it is reached */
  maxCount?: number;
  /** Selected options, controlled */
  selectedOptions?: TOption[];
  /** Selected options, uncontrolled */
  defaultSelectedOptions?: TOption[];
  /** Called when an option is added or removed */
  onOptionSelect?: OptionSelectHandler<TOption>;
  /** Popup open state, controlled */
  open?: boolean;
  /** Popup open state, uncontrolled */
  defaultOpen?: boolean;
  onOpenChange?: OpenChangeHandler;
  /** Input placeholder, shown when nothing is selected */
  placeholder?: string;
}

export type SpTagPickerState<TOption> = ComponentState<SpTagPickerSlots> & {
  /** Props of the surrounding TagPicker */
  tagPickerProps: Omit<TagPickerProps, 'children'>;
  selectedOptions: TOption[];
  /** Typed text */
  query: string;
  /** Typed text, updated after the debounce time (use it for requests) */
  debouncedQuery: string;
  open: boolean;
}

type SpTagPickerConfig<TOption> = {
  /** Key of an option, used as Tag and TagPickerOption value */
  keyOf: (option: TOption) => string;
  /** Finds the option for a clicked TagPickerOption value */
  findOption: (value: string) => TOption | undefined;
  /** Debounce time of `debouncedQuery` in ms. @default 300 */
  debounce?: number;
  /** aria-label of the input */
  inputLabel: string;
  /** Default placeholder */
  placeholder?: string;
}

/** Props that belong to the TagPicker base and must not be spread on the control */
export const spTagPickerPropNames = [
  'multiselect', 'maxCount', 'selectedOptions', 'defaultSelectedOptions', 'onOptionSelect', 'open', 'defaultOpen',
  'onOpenChange', 'placeholder', 'appearance', 'size', 'disabled', 'positioning', 'inline', 'input', 'list',
  'context', 'web',
] as const

/**
 * Shared state of the SharePoint pickers built on the Fluent UI v9 TagPicker:
 * selection (selectedOptions / defaultSelectedOptions / onOptionSelect), open state, typed text and slots.
 * `controlProps` are the remaining props of the component, spread on the root (TagPickerControl).
 */
export const useSpTagPicker = <TOption>(
  props: SpTagPickerProps<TOption>,
  controlProps: Record<string, unknown>,
  ref: React.Ref<HTMLDivElement>,
  config: SpTagPickerConfig<TOption>
): SpTagPickerState<TOption> & {
  /** Sets the selection and calls onOptionSelect */
  select: (ev: React.SyntheticEvent | Event | null, optionValue: string | undefined, next: TOption[]) => void;
  /** Sets the selection without calling onOptionSelect (e.g. while an option is resolved) */
  setSelectedOptions: (next: TOption[]) => void;
} => {
  const { keyOf, findOption, debounce = 300, inputLabel } = config
  const { multiselect, maxCount, appearance, size, disabled, positioning, inline } = props

  const [selectedOptions, setSelectedOptions] = useControllableState<TOption[]>({
    state: props.selectedOptions,
    defaultState: props.defaultSelectedOptions,
    initialState: [],
  })
  const [open, setOpen] = useControllableState<boolean>({ state: props.open, defaultState: props.defaultOpen, initialState: false })
  const [query, setQuery] = React.useState('')
  const [debouncedQuery, setDebouncedQuery] = React.useState('')

  React.useEffect(() => {
    if (!query) {
      setDebouncedQuery('')
      return
    }
    const timeout = setTimeout(() => setDebouncedQuery(query), debounce)
    return () => clearTimeout(timeout)
  }, [query, debounce])

  const selected = selectedOptions ?? []
  const selectedKeys = selected.map(keyOf)
  const isFull = !!multiselect && !!maxCount && selected.length >= maxCount

  const changeOpen = (ev: React.SyntheticEvent | Event | null, next: boolean) => {
    if (next === open) return
    setOpen(next)
    props.onOpenChange?.(ev, { open: next })
  }

  const select = (ev: React.SyntheticEvent | Event | null, optionValue: string | undefined, next: TOption[]) => {
    setSelectedOptions(next)
    props.onOptionSelect?.(ev, { optionValue, selectedOptions: next })
  }

  const tagPickerProps: Omit<TagPickerProps, 'children'> = {
    appearance,
    size,
    disabled,
    positioning,
    inline,
    open: open && !isFull,
    selectedOptions: selectedKeys,
    onOpenChange: (ev, data) => changeOpen(ev, data.open),
    onOptionSelect: (ev, data) => {
      const value = String(data.value)
      setQuery('')
      // a dismissed tag (or a selected option) is removed
      if (selectedKeys.indexOf(value) >= 0) {
        select(ev, value, selected.filter(option => keyOf(option) !== value))
        return
      }
      const option = findOption(value)
      if (!option) return
      const next = multiselect ? [...selected, option] : [option]
      select(ev, value, next)
      if (!multiselect || (maxCount && next.length >= maxCount)) changeOpen(null, false)
    },
  }

  const input = slot.always(props.input, {
    defaultProps: {
      'aria-label': inputLabel,
      placeholder: selected.length ? undefined : props.placeholder ?? config.placeholder,
      readOnly: isFull,
    },
    elementType: TagPickerInput,
  })
  input.value = query
  const onInputChange = input.onChange
  input.onChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(ev.target.value)
    onInputChange?.(ev)
  }

  return {
    components: { root: TagPickerControl, input: TagPickerInput, list: TagPickerList },
    root: slot.always({ ref, ...controlProps } as SpTagPickerSlots['root'], { elementType: TagPickerControl }),
    input,
    list: slot.always(props.list, { elementType: TagPickerList }),
    tagPickerProps,
    selectedOptions: selected,
    query,
    debouncedQuery,
    open,
    select,
    setSelectedOptions,
  }
}

/** Removes the props of the TagPicker base, the rest goes to the root (TagPickerControl) */
export const getSpTagPickerControlProps = (props: Record<string, unknown>, ownProps: readonly string[] = []) => {
  const rest: Record<string, unknown> = {}
  Object.keys(props).forEach(key => {
    if ((spTagPickerPropNames as readonly string[]).indexOf(key) < 0 && ownProps.indexOf(key) < 0) rest[key] = props[key]
  })
  return rest
}
