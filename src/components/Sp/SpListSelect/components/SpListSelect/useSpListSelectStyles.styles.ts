import { makeStyles, mergeClasses } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { SpListSelectSlots, SpListSelectState } from './SpListSelect.types'

export const spListSelectClassNames: SlotClassNames<SpListSelectSlots> = {
  root: 'fui-SpListSelect',
}

const useInnerStyles = makeStyles({
  listbox: {
    // in a low iframe (Copilot) only a few pixels would be left
    maxHeight: 'max(40vh, 240px)',
  },
  option: {
    wordBreak: 'break-word',
  },
  badge: {
    flexShrink: 0,
  },
})

/** Styles of the listbox, options and badges (not slots) */
export const useSpListSelectInnerStyles = useInnerStyles

/**
 * Apply styling to the SpListSelect slots based on the state
 */
export const useSpListSelectStyles = (state: SpListSelectState): SpListSelectState => {
  state.root.className = mergeClasses(spListSelectClassNames.root, state.root.className)
  return state
}
