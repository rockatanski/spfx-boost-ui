/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */

import * as React from 'react'

import { ForwardRefComponent } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'

import { PhoneNumberInputProps, PhoneNumberInputSlots } from './PhoneNumberInput.types'
import { usePhoneNumberInput } from './usePhoneNumberInput'
import { usePhoneNumberInputStyles } from './usePhoneNumberInputStyles.styles'

/** Phone number with country selector and international formatting (libphonenumber) */
export const PhoneNumberInput: ForwardRefComponent<PhoneNumberInputProps> = React.forwardRef((props, ref) => {
    const state = usePhoneNumberInput(props, ref)
    usePhoneNumberInputStyles(state)

    assertSlots<PhoneNumberInputSlots>(state)

    return (
        <state.root>
            <state.countryPicker />
            <state.input />
        </state.root>
    )
})

PhoneNumberInput.displayName = 'PhoneNumberInput'
