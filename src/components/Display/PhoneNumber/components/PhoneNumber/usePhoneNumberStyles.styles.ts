import { makeStyles, mergeClasses } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { PhoneNumberSlots, PhoneNumberState } from './PhoneNumber.types'

export const phoneNumberClassNames: SlotClassNames<PhoneNumberSlots> = {
  root: 'fui-PhoneNumber',
  flag: 'fui-PhoneNumber__flag',
  text: 'fui-PhoneNumber__text',
}

const useStyles = makeStyles({
  root: {
    display: 'flex',
    alignItems: 'center',
    gap: '2px',
  },
  text: {
    overflowWrap: 'anywhere',
    whiteSpace: 'break-spaces',
  },
})

/**
 * Apply styling to the PhoneNumber slots based on the state
 */
export const usePhoneNumberStyles = (state: PhoneNumberState): PhoneNumberState => {
  const classes = useStyles()
  state.root.className = mergeClasses(phoneNumberClassNames.root, classes.root, state.root.className)
  if (state.flag) state.flag.className = mergeClasses(phoneNumberClassNames.flag, state.flag.className)
  state.text.className = mergeClasses(phoneNumberClassNames.text, classes.text, state.text.className)
  return state
}
