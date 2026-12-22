import { makeStyles, mergeClasses } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { SpSiteGroupSelectSlots, SpSiteGroupSelectState } from './SpSiteGroupSelect.types'

export const spSiteGroupSelectClassNames: SlotClassNames<SpSiteGroupSelectSlots> = {
  root: 'fui-SpSiteGroupSelect',
}

const useStyles = makeStyles({
  root: {
    display: 'grid',
    gap: '6px',
    maxHeight: '200px',
    overflow: 'auto',
  },
})

const useInnerStyles = makeStyles({
  spinner: {
    padding: '10px',
  },
  title: {
    alignSelf: 'center',
  },
})

/** Styles of the spinner and item text (not slots) */
export const useSpSiteGroupSelectInnerStyles = useInnerStyles

/**
 * Apply styling to the SpSiteGroupSelect slots based on the state
 */
export const useSpSiteGroupSelectStyles = (state: SpSiteGroupSelectState): SpSiteGroupSelectState => {
  const classes = useStyles()
  state.root.className = mergeClasses(spSiteGroupSelectClassNames.root, classes.root, state.root.className)
  return state
}
