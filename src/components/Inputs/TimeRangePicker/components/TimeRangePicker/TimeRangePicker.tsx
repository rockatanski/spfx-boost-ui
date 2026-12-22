/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */

import React from 'react'

import { ForwardRefComponent} from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'

import { TimeRangePickerProps, TimeRangePickerSlots } from './TimeRangePicker.types'
import { useTimeRangePickerStyles } from './useTimeRangePickerStyles.styles'
import { useTimeRangePicker } from './useTimeRangePicker'

export const TimeRangePicker: ForwardRefComponent<TimeRangePickerProps> = React.forwardRef((props, ref) => {

  const state = useTimeRangePicker(props, ref)
  useTimeRangePickerStyles(state)
  
  assertSlots<TimeRangePickerSlots>(state)

  return (
    <state.root>
        <state.startTimePicker/>
        <state.endTimePicker/>
    </state.root>
  )
})
TimeRangePicker.displayName = 'TimeRangePicker'
