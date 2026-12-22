/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */

import React from 'react'

import { ForwardRefComponent } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'
import { Portal } from '@fluentui/react-portal'

import { useDateRangePicker } from './useDateRangePicker'
import { DateRangePickerProps, DateRangePickerSlots } from './DateRangePicker.types'
import { useDateRangePickerStyles } from './useDateRangePickerStyles.styles'

export const DateRangePicker: ForwardRefComponent<DateRangePickerProps> = React.forwardRef((props, ref)  => {

  const state = useDateRangePicker(props, ref)
  useDateRangePickerStyles(state)
  
  assertSlots<DateRangePickerSlots>(state)
  
  return (
    <>
        {state.mode === 'input' ?
            <>
                <state.root/>
                {state.popupSurface &&
                    (props.inlinePopup ? (
                    <state.popupSurface>
                        <state.calendarWrapper>
                            <state.calendarLeft />
                            {!state.showOnlyLeftCalendar && <state.calendarRight />}
                        </state.calendarWrapper>
                        {state.showGoToToday && <state.goToToday/>}
                    </state.popupSurface>
                    ) : (
                    <Portal mountNode={props.mountNode}>
                        <state.popupSurface>
                            <state.calendarWrapper>
                                <state.calendarLeft />
                                {!state.showOnlyLeftCalendar && <state.calendarRight />}
                            </state.calendarWrapper>
                            {state.showGoToToday && <state.goToToday/>}
                        </state.popupSurface>
                    </Portal>
                ))}
            </>
            :
            <>
                <state.calendarWrapper>
                    <state.calendarLeft />
                    {!state.showOnlyLeftCalendar && <state.calendarRight />}
                </state.calendarWrapper>
                {state.showGoToToday && <state.goToToday/>}
            </>
        }
    </>
  )
})
DateRangePicker.displayName = 'DateRangePicker'
