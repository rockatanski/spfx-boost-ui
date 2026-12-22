/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */

import * as React from 'react'

import { ForwardRefComponent } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'

import { DateTimePickerProps, DateTimePickerSlots } from './DateTimePicker.types'
import { useDateTimePicker } from './useDateTimePicker'
import { useDateTimePickerStyles } from './useDateTimePickerStyles.styles'

/** Date and time in one field. The value is an ISO string. Built on the Fluent UI v9 DatePicker and the TimePicker. */
export const DateTimePicker: ForwardRefComponent<DateTimePickerProps> = React.forwardRef((props, ref) => {
    const state = useDateTimePicker(props, ref)
    useDateTimePickerStyles(state)

    assertSlots<DateTimePickerSlots>(state)

    return (
        <state.root>
            <state.datePicker />
            {state.timePicker && <state.timePicker />}
        </state.root>
    )
})

DateTimePicker.displayName = 'DateTimePicker'
