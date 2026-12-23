import { makeStyles, mergeClasses, tokens } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { SpTaxonomyPickerSlots, SpTaxonomyPickerState } from './SpTaxonomyPicker.types'

export const spTaxonomyPickerClassNames: SlotClassNames<SpTaxonomyPickerSlots> = {
  root: 'fui-SpTaxonomyPicker',
  input: 'fui-SpTaxonomyPicker__input',
  list: 'fui-SpTaxonomyPicker__list',
}

const useStyles = makeStyles({
  list: {
    // in a low iframe (Copilot) only a few pixels would be left
    maxHeight: 'max(50vh, 240px)',
  },
})

const useInnerStyles = makeStyles({
  spinner: {
    padding: tokens.spacingHorizontalS,
  },
})

/** Style of the loading spinner (not a slot) */
export const useSpTaxonomyPickerInnerStyles = useInnerStyles

/**
 * Apply styling to the SpTaxonomyPicker slots based on the state
 */
export const useSpTaxonomyPickerStyles = (state: SpTaxonomyPickerState): SpTaxonomyPickerState => {
  const classes = useStyles()
  state.root.className = mergeClasses(spTaxonomyPickerClassNames.root, state.root.className)
  state.input.className = mergeClasses(spTaxonomyPickerClassNames.input, state.input.className)
  state.list.className = mergeClasses(spTaxonomyPickerClassNames.list, classes.list, state.list.className)
  return state
}
