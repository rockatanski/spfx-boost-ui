import { makeStyles, mergeClasses, tokens } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { SpLookupPickerSlots, SpLookupPickerState } from './SpLookupPicker.types'

export const spLookupPickerClassNames: SlotClassNames<SpLookupPickerSlots> = {
  root: 'fui-SpLookupPicker',
  input: 'fui-SpLookupPicker__input',
  list: 'fui-SpLookupPicker__list',
}

const useInnerStyles = makeStyles({
  noResults: {
    display: 'flex',
    justifyContent: 'center',
    padding: tokens.spacingVerticalS,
  },
})

/** Style of the "no results" text (not a slot) */
export const useSpLookupPickerInnerStyles = useInnerStyles

/**
 * Apply styling to the SpLookupPicker slots based on the state
 */
export const useSpLookupPickerStyles = (state: SpLookupPickerState): SpLookupPickerState => {
  state.root.className = mergeClasses(spLookupPickerClassNames.root, state.root.className)
  state.input.className = mergeClasses(spLookupPickerClassNames.input, state.input.className)
  state.list.className = mergeClasses(spLookupPickerClassNames.list, state.list.className)
  return state
}
