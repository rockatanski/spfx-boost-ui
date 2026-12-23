import { makeStyles, mergeClasses, SlotClassNames, tokens } from '@fluentui/react-components'
import { usePopupSurfaceClassName } from '../../../DateTimePicker/utils/usePopupSurfaceClassName'
import { DateRangePickerSlots, DateRangePickerState } from './DateRangePicker.types'

export const dateRangePickerClassNames: SlotClassNames<DateRangePickerSlots> = {
    root: 'fui-DatePicker',
    calendarWrapper: 'fui-DatePicker__calendarWrapper',
    calendarLeft: 'fui-DatePicker__calendar__left',
    calendarRight: 'fui-DatePicker__calendar__right',
    popupSurface: 'fui-DatePicker__popupSurface',
    goToToday: 'fui-Calendar__goToToday'
}

export const selectedDaysClassNames = {
    boundaryDay: 'fui-CalendarDayGrid__boundaryDay',
    betweenDay: 'fui-CalendarDayGrid__betweenDay'
}

const useStyles = makeStyles({
    root: {
        position: 'relative',
        cursor: 'pointer',
        '& input': {
            cursor: 'pointer',
        },
        '& .fui-DatePicker__contentAfter': {
            display: 'flex', 
            alignItems: 'center'
        },
        '& .fui-DatePicker__clearButton': {
            marginRight: '6px'
        }
    },
    disabled: {
        cursor: 'default',
        '& input': {
        cursor: 'default',
        },
    },
    calendarWrapper: {
        display: 'inline-flex', 
        flexDirection: 'row'
    },
    calendar: {
        [`& .${selectedDaysClassNames.betweenDay}:not(.fui-CalendarDayGrid__dayOutsideNavigatedMonth)`]: {
            backgroundColor: tokens.colorBrandBackground2
        },
        [`& .${selectedDaysClassNames.boundaryDay}:not(.fui-CalendarDayGrid__dayOutsideNavigatedMonth)`]: {
            // cell and button: the calendar colors its own selected day light with dark text, also in a dark theme
            '&, & > button': {
                color: tokens.colorNeutralForeground1,
                backgroundColor: tokens.colorBrandBackground2Hover
            }
        },
        '& .fui-CalendarDayGrid__daySingleSelected.fui-CalendarDayGrid__dayOutsideNavigatedMonth': {
            backgroundColor: tokens.colorTransparentBackground
        },
        '& .fui-CalendarDayGrid__daySingleSelected > button': {
            border: '0px'
        }
    },
    calendarRight: {
        '& .fui-CalendarDay__monthComponents:nth-child(-n+2)': {
            display: 'none'
        }
    },
    goToToday: {
        fontWeight: 400,
        height: '30px'
    }
})

/**
 * Apply styling to the DatePicker slots based on the state
 */
export const useDateRangePickerStyles = (state: DateRangePickerState) => {
    const classes = useStyles()
    const popupSurfaceClassName = usePopupSurfaceClassName()
    const { disabled } = state

    state.root.className = mergeClasses(
        dateRangePickerClassNames.root,
        classes.root,
        disabled && classes.disabled,
        state.root.className,
    )

    if (state.popupSurface) {
        state.popupSurface.className = mergeClasses(
            dateRangePickerClassNames.popupSurface,
            popupSurfaceClassName,
            state.popupSurface.className,
        )
    }

    state.calendarWrapper.className = mergeClasses(
        dateRangePickerClassNames.calendarWrapper, 
        classes.calendarWrapper,
        state.calendarWrapper.className
    )

    state.calendarLeft.className = mergeClasses(
        dateRangePickerClassNames.calendarLeft, 
        classes.calendar, 
        state.calendarLeft.className
    )

    if (state.calendarRight) {
        state.calendarRight.className = mergeClasses(
            dateRangePickerClassNames.calendarRight, 
            classes.calendar, 
            classes.calendarRight, 
            state.calendarRight.className
        )
    }

    state.goToToday.className = mergeClasses(
        dateRangePickerClassNames.goToToday,
        classes.goToToday,
        state.goToToday.className
    )

    return state
}
