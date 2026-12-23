import { makeStyles, mergeClasses } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { SpListViewSelectSlots, SpListViewSelectState } from './SpListViewSelect.types'

export const spListViewSelectClassNames: SlotClassNames<SpListViewSelectSlots> = {
  root: 'fui-SpListViewSelect',
}

const useInnerStyles = makeStyles({
  listbox: {
    // in a low iframe (Copilot) only a few pixels would be left
    maxHeight: 'max(40vh, 240px)',
  },
  option: {
    wordBreak: 'break-word',
  },
})

/** Styles of the listbox and options (not slots) */
export const useSpListViewSelectInnerStyles = useInnerStyles

/**
 * Apply styling to the SpListViewSelect slots based on the state
 */
export const useSpListViewSelectStyles = (state: SpListViewSelectState): SpListViewSelectState => {
  state.root.className = mergeClasses(spListViewSelectClassNames.root, state.root.className)
  return state
}
