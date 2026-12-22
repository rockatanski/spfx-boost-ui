import { makeStyles, mergeClasses, SlotClassNames } from '@fluentui/react-components'
import { usePopupSurfaceClassName } from '../../../DateTimePicker/utils/usePopupSurfaceClassName'

import { TimePickerSlots, TimePickerState } from './TimePicker.types'

export const timePickerClassNames: SlotClassNames<TimePickerSlots> = {
    root: 'fui-TimePicker',
    digitalClock: 'fui-TimePicker__digitalClock',
    popupSurface: 'fui-TimePicker__popupSurface',
}

const useStyles = makeStyles({
    base: {
        position: 'relative',
        cursor: 'pointer',
        '& input': {
        cursor: 'pointer',
        },
    },
    disabled: {
        cursor: 'default',
        '& input': {
        cursor: 'default',
        }
    },
    digitalClock: {}
})


/**
 * Apply styling to the TimePicker slots based on the state
 */
export const useTimePickerStyles = (state: TimePickerState): TimePickerState => {
    const classes = useStyles()
    const popupSurfaceClassName = usePopupSurfaceClassName()
    const { disabled } = state

    state.root.className = mergeClasses(
        timePickerClassNames.root,
        classes.base,
        disabled && classes.disabled,
        state.root.className,
    )

    if (state.popupSurface) {
        state.popupSurface.className = mergeClasses(
            timePickerClassNames.popupSurface,
            popupSurfaceClassName,
            state.popupSurface.className,
        )
    }

    state.digitalClock.className = mergeClasses(
        timePickerClassNames.digitalClock, 
        classes.digitalClock,
        state.digitalClock.className
    )

    return state
}
