import { makeStyles, mergeClasses } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { SpColumnSelectSlots, SpColumnSelectState } from './SpColumnSelect.types'

export const spColumnSelectClassNames: SlotClassNames<SpColumnSelectSlots> = {
  root: 'fui-SpColumnSelect',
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
export const useSpColumnSelectInnerStyles = useInnerStyles

/**
 * Apply styling to the SpColumnSelect slots based on the state
 */
export const useSpColumnSelectStyles = (state: SpColumnSelectState): SpColumnSelectState => {
  state.root.className = mergeClasses(spColumnSelectClassNames.root, state.root.className)
  return state
}
