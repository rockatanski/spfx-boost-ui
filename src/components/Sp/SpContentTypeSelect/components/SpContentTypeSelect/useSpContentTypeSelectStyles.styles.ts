import { makeStyles, mergeClasses } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { SpContentTypeSelectSlots, SpContentTypeSelectState } from './SpContentTypeSelect.types'

export const spContentTypeSelectClassNames: SlotClassNames<SpContentTypeSelectSlots> = {
  root: 'fui-SpContentTypeSelect',
}

const useInnerStyles = makeStyles({
  listbox: {
    // in a low iframe (Copilot) only a few pixels would be left
    maxHeight: 'max(40vh, 240px)',
  },
})

/** Style of the listbox (not a slot) */
export const useSpContentTypeSelectInnerStyles = useInnerStyles

/**
 * Apply styling to the SpContentTypeSelect slots based on the state
 */
export const useSpContentTypeSelectStyles = (state: SpContentTypeSelectState): SpContentTypeSelectState => {
  state.root.className = mergeClasses(spContentTypeSelectClassNames.root, state.root.className)
  return state
}
