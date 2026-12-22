import { makeStyles, mergeClasses, tokens } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { SpLocationPickerSlots, SpLocationPickerState } from './SpLocationPicker.types'

export const spLocationPickerClassNames: SlotClassNames<SpLocationPickerSlots> = {
  root: 'fui-SpLocationPicker',
  input: 'fui-SpLocationPicker__input',
  list: 'fui-SpLocationPicker__list',
}

const useInnerStyles = makeStyles({
  noResults: {
    display: 'flex',
    justifyContent: 'center',
    padding: tokens.spacingVerticalS,
  },
})

/** Style of the "no results" text (not a slot) */
export const useSpLocationPickerInnerStyles = useInnerStyles

/**
 * Apply styling to the SpLocationPicker slots based on the state
 */
export const useSpLocationPickerStyles = (state: SpLocationPickerState): SpLocationPickerState => {
  state.root.className = mergeClasses(spLocationPickerClassNames.root, state.root.className)
  state.input.className = mergeClasses(spLocationPickerClassNames.input, state.input.className)
  state.list.className = mergeClasses(spLocationPickerClassNames.list, state.list.className)
  return state
}
