/** Data of onOptionSelect, like Fluent UI v9 Combobox / Dropdown / TagPicker */
export type OptionSelectData<TOption> = {
  /** Value (key) of the clicked option. undefined when the selection was cleared */
  optionValue: string | undefined
  /** The new selection */
  selectedOptions: TOption[]
}

/**
 * onOptionSelect(ev, { optionValue, selectedOptions }). ev is null when the selection changes without a user event.
 */
export type OptionSelectHandler<TOption> = (ev: React.SyntheticEvent | Event | null, data: OptionSelectData<TOption>) => void
