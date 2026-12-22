import { makeStyles, mergeClasses } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { ListboxSpinnerSlots, ListboxSpinnerState } from './ListboxSpinner.types'

export const listboxSpinnerClassNames: SlotClassNames<ListboxSpinnerSlots> = {
  root: 'fui-ListboxSpinner',
}

const useStyles = makeStyles({
  root: {
    padding: '10px',
  },
})

/**
 * Apply styling to the ListboxSpinner slots based on the state
 */
export const useListboxSpinnerStyles = (state: ListboxSpinnerState): ListboxSpinnerState => {
  const classes = useStyles()
  state.root.className = mergeClasses(listboxSpinnerClassNames.root, classes.root, state.root.className)
  return state
}
