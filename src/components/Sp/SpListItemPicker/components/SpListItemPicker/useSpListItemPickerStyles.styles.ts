import { makeStyles, mergeClasses, shorthands, tokens } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { SpListItemPickerSlots, SpListItemPickerState } from './SpListItemPicker.types'

export const spListItemPickerClassNames: SlotClassNames<SpListItemPickerSlots> = {
  root: 'fui-SpListItemPicker',
  input: 'fui-SpListItemPicker__input',
  list: 'fui-SpListItemPicker__list',
}

const useInnerStyles = makeStyles({
  tagError: {
    ...shorthands.borderColor(tokens.colorStatusDangerBorder1),
    backgroundColor: tokens.colorStatusDangerBackground1,
  },
  spinner: {
    padding: '6px',
  },
  noResults: {
    display: 'block',
    padding: '6px',
    color: tokens.colorNeutralForeground3,
  },
})

/** Styles of tags, spinner and "no items" text (not slots) */
export const useSpListItemPickerInnerStyles = useInnerStyles

/**
 * Apply styling to the SpListItemPicker slots based on the state
 */
export const useSpListItemPickerStyles = (state: SpListItemPickerState): SpListItemPickerState => {
  state.root.className = mergeClasses(spListItemPickerClassNames.root, state.root.className)
  state.input.className = mergeClasses(spListItemPickerClassNames.input, state.input.className)
  state.list.className = mergeClasses(spListItemPickerClassNames.list, state.list.className)
  return state
}
