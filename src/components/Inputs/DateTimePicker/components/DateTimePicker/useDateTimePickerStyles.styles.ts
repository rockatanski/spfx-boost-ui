import { makeStyles, mergeClasses, SlotClassNames } from '@fluentui/react-components'

import { DateTimePickerSlots, DateTimePickerState } from './DateTimePicker.types'

export const dateTimePickerClassNames: SlotClassNames<DateTimePickerSlots> & { calendar: string; contentAfter: string; clearButton: string } = {
    root: 'fui-DateTimePicker',
    datePicker: 'fui-DateTimePicker__datePicker',
    timePicker: 'fui-DateTimePicker__timePicker',
    calendar: 'fui-DateTimePicker__calendar',
    contentAfter: 'fui-DateTimePicker__contentAfter',
    clearButton: 'fui-DateTimePicker__clearButton',
}

const useStyles = makeStyles({
    root: {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        overflow: 'hidden',
        '& .fui-DateTimePicker__contentAfter': { display: 'flex', alignItems: 'center' },
        '& .fui-DateTimePicker__clearButton': { marginRight: '6px' },
    },
    calendar: {
        '& .fui-CalendarDayGrid__daySingleSelected > button': { border: '0px' },
    },
    timePicker: {
        alignSelf: 'flex-start',
        marginTop: '8px',
    },
})

/** Apply styling to the DateTimePicker slots based on the state */
export const useDateTimePickerStyles = (state: DateTimePickerState): DateTimePickerState => {
    const classes = useStyles()
    state.root.className = mergeClasses(dateTimePickerClassNames.root, classes.root, state.root.className)
    state.datePicker.className = mergeClasses(dateTimePickerClassNames.datePicker, state.datePicker.className)
    if (state.datePicker.calendar && typeof state.datePicker.calendar === 'object') {
        (state.datePicker.calendar as { className?: string }).className = mergeClasses(dateTimePickerClassNames.calendar, classes.calendar, (state.datePicker.calendar as { className?: string }).className)
    }
    if (state.timePicker) state.timePicker.className = mergeClasses(dateTimePickerClassNames.timePicker, classes.timePicker, state.timePicker.className)
    return state
}
