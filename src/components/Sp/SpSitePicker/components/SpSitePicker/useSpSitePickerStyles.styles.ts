import { makeStyles, mergeClasses, tokens } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { SpSitePickerSlots, SpSitePickerState } from './SpSitePicker.types'

export const spSitePickerClassNames: SlotClassNames<SpSitePickerSlots> = {
  root: 'fui-SpSitePicker',
  input: 'fui-SpSitePicker__input',
  list: 'fui-SpSitePicker__list',
}

const useListStyles = makeStyles({
  list: {
    // in a low iframe (Copilot) only a few pixels would be left
    maxHeight: 'max(40vh, 240px)',
  },
})

const useInnerStyles = makeStyles({
  tag: {
    ':hover .fui-Tag__dismissIcon': {
      color: tokens.colorCompoundBrandForeground1Hover,
    },
    cursor: 'pointer',
  },
  noResults: {
    display: 'flex',
    justifyContent: 'center',
    padding: tokens.spacingVerticalS,
  },
})

/** Styles of the tags and the "no results" text (not slots) */
export const useSpSitePickerInnerStyles = useInnerStyles

/**
 * Apply styling to the SpSitePicker slots based on the state
 */
export const useSpSitePickerStyles = (state: SpSitePickerState): SpSitePickerState => {
  const listClasses = useListStyles()
  state.root.className = mergeClasses(spSitePickerClassNames.root, state.root.className)
  state.input.className = mergeClasses(spSitePickerClassNames.input, state.input.className)
  state.list.className = mergeClasses(spSitePickerClassNames.list, listClasses.list, state.list.className)
  return state
}
