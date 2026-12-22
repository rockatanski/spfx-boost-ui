import { makeStyles, mergeClasses, tokens } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { SpUrlInputSlots, SpUrlInputState } from './SpUrlInput.types'

export const spUrlInputClassNames: SlotClassNames<SpUrlInputSlots> = {
  root: 'fui-SpUrlInput',
  url: 'fui-SpUrlInput__url',
  description: 'fui-SpUrlInput__description',
}

const useStyles = makeStyles({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacingVerticalS,
  },
})

/**
 * Apply styling to the SpUrlInput slots based on the state
 */
export const useSpUrlInputStyles = (state: SpUrlInputState): SpUrlInputState => {
  const styles = useStyles()
  state.root.className = mergeClasses(spUrlInputClassNames.root, styles.root, state.root.className)
  state.url.className = mergeClasses(spUrlInputClassNames.url, state.url.className)
  if (state.description) state.description.className = mergeClasses(spUrlInputClassNames.description, state.description.className)
  return state
}
