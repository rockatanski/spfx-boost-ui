import { makeStyles, mergeClasses } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { SpContentTypeSelectSlots, SpContentTypeSelectState } from './SpContentTypeSelect.types'

export const spContentTypeSelectClassNames: SlotClassNames<SpContentTypeSelectSlots> = {
  root: 'fui-SpContentTypeSelect',
}

const useInnerStyles = makeStyles({
  listbox: {
    maxHeight: '40vh',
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
