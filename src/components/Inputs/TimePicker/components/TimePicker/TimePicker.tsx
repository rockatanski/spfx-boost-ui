/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */

import React from 'react'

import { ForwardRefComponent, Portal } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'

import { TimePickerProps, TimePickerSlots } from './TimePicker.types'
import { useTimePicker } from './useTimePicker'
import { useTimePickerStyles } from './useTimePickerStyles.styles'

export const TimePicker: ForwardRefComponent<TimePickerProps> = React.forwardRef((props, ref) => {

  const state = useTimePicker(props, ref)
  useTimePickerStyles(state)
  
  assertSlots<TimePickerSlots>(state)

  return (
    <>
      <state.root/>
      {state.popupSurface &&
        (props.inlinePopup ? (
        <state.popupSurface>
            <state.digitalClock/>
        </state.popupSurface>
        ) : (
        <Portal mountNode={props.mountNode}>
            <state.popupSurface>
              <state.digitalClock/>
            </state.popupSurface>
        </Portal>
      ))}
    </>
  )
})
TimePicker.displayName = 'TimePicker'
