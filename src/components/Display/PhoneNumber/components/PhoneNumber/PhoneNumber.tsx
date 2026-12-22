/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'

import type { PhoneNumberProps, PhoneNumberSlots } from './PhoneNumber.types'
import { usePhoneNumber } from './usePhoneNumber'
import { usePhoneNumberStyles } from './usePhoneNumberStyles.styles'

/**
 * Phone number with the flag of its country.
 */
export const PhoneNumber: ForwardRefComponent<PhoneNumberProps> = React.forwardRef((props, ref) => {
  const state = usePhoneNumber(props, ref as React.Ref<HTMLDivElement>)
  usePhoneNumberStyles(state)
  assertSlots<PhoneNumberSlots>(state)

  return (
    <state.root>
      {state.flag && <state.flag />}
      <state.text />
    </state.root>
  )
})

PhoneNumber.displayName = 'PhoneNumber'
