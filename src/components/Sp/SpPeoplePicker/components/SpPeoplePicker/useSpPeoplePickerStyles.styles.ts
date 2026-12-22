import { makeStyles, mergeClasses, tokens } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { SpPeoplePickerSlots, SpPeoplePickerState } from './SpPeoplePicker.types'

export const spPeoplePickerClassNames: SlotClassNames<SpPeoplePickerSlots> = {
  root: 'fui-SpPeoplePicker',
  input: 'fui-SpPeoplePicker__input',
  list: 'fui-SpPeoplePicker__list',
}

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
export const useSpPeoplePickerInnerStyles = useInnerStyles

/**
 * Apply styling to the SpPeoplePicker slots based on the state
 */
export const useSpPeoplePickerStyles = (state: SpPeoplePickerState): SpPeoplePickerState => {
  state.root.className = mergeClasses(spPeoplePickerClassNames.root, state.root.className)
  state.input.className = mergeClasses(spPeoplePickerClassNames.input, state.input.className)
  state.list.className = mergeClasses(spPeoplePickerClassNames.list, state.list.className)
  return state
}
