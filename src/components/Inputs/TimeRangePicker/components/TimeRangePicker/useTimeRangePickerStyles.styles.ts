import { makeStyles, mergeClasses, SlotClassNames, tokens } from '@fluentui/react-components'

import { TimeRangePickerSlots } from './TimeRangePicker.types'


export const timeRangePickerClassNames: SlotClassNames<TimeRangePickerSlots> = {
    root: 'fui-TimeRangePicker',
    startTimePicker: 'fui-TimeRangePicker__startTimePicker',
    endTimePicker: 'fui-TimRangeePicker__endTimePicker',
}

const useStyles = makeStyles({
    root: {
        display: 'flex',
        gap: tokens.spacingVerticalSNudge
    },
    rootVertical: {
        flexDirection: 'column',
    },
    timePicker: {
        minWidth: '130px',
        flexGrow: 1
    }
})

export const useTimeRangePickerStyles = (state) => {
    const classes = useStyles()

    state.root.className = mergeClasses(
        timeRangePickerClassNames.root,
        classes.root,
        state.direction === 'vertical' && classes.rootVertical,
        state.root.className,
    )

    state.startTimePicker.className = mergeClasses(
        timeRangePickerClassNames.startTimePicker,
        classes.timePicker,
        state.startTimePicker.className,
    )

    state.endTimePicker.className = mergeClasses(
        timeRangePickerClassNames.endTimePicker,
        classes.timePicker,
        state.endTimePicker.className,
    )

    return state
}