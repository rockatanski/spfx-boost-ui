import { makeStyles, mergeClasses } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { SpUrlSlots, SpUrlState } from './SpUrl.types'

export const spUrlClassNames: SlotClassNames<SpUrlSlots> = {
  root: 'fui-SpUrl',
}

const useStyles = makeStyles({
  root: { wordBreak: 'break-word' },
})

/**
 * Apply styling to the SpUrl slots based on the state
 */
export const useSpUrlStyles = (state: SpUrlState): SpUrlState => {
  const styles = useStyles()
  state.root.className = mergeClasses(spUrlClassNames.root, styles.root, state.root.className)
  return state
}
