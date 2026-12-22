/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */

import * as React from 'react'

import { ForwardRefComponent, Menu, MenuTrigger } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'

import { CountryPickerList } from '../CountryPickerList/CountryPickerList'
import { CountryPickerProps, CountryPickerSlots } from './CountryPicker.types'
import { useCountryPicker } from './useCountryPicker'
import { useCountryPickerStyles } from './useCountryPickerStyles.styles'

/** Button with a flag that opens a list of all countries with their calling codes */
export const CountryPicker: ForwardRefComponent<CountryPickerProps> = React.forwardRef((props, ref) => {
    const state = useCountryPicker(props, ref)
    useCountryPickerStyles(state)

    assertSlots<CountryPickerSlots>(state)

    return (
        <Menu open={state.open} onOpenChange={(ev, data) => state.setOpen(ev, data.open)}>
            <MenuTrigger disableButtonEnhancement>
                <state.root />
            </MenuTrigger>
            <state.popover>
                <CountryPickerList selectedCountry={state.selectedCountry} labelType={state.labelType} onSelect={state.select} />
            </state.popover>
        </Menu>
    )
})

CountryPicker.displayName = 'CountryPicker'
