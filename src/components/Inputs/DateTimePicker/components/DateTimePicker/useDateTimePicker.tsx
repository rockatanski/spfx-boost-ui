import * as React from 'react'

import { Button } from '@fluentui/react-components'
import { DatePicker, defaultDatePickerStrings } from '@fluentui/react-datepicker-compat'
import { DayOfWeek } from '@fluentui/react-calendar-compat'
import { slot, useControllableState } from '@fluentui/react-utilities'
import { CalendarLtrFilled, CalendarLtrRegular, DismissRegular, bundleIcon } from '@fluentui/react-icons'

import { isValidDate } from '@/utilities'
import { INIT_TIME_VALUES } from '@/utilities/Time/contants'
import { TimeValues } from '@/utilities/Time/types'

import { TimePicker } from '../../../TimePicker/components/TimePicker/TimePicker'
import { formatToLocalString } from '../../utils/formatToLocalString'
import { usePopupVisibility } from '../../utils/usePopupVisibility'
import { DateTimePickerProps, DateTimePickerState } from './DateTimePicker.types'
import { dateTimePickerClassNames } from './useDateTimePickerStyles.styles'
import boostUiStrings from 'BoostUiStrings'

const CalendarLtrIcon = bundleIcon(CalendarLtrFilled, CalendarLtrRegular)

export const useDateTimePicker = (props: DateTimePickerProps, ref: React.Ref<HTMLInputElement>): DateTimePickerState => {
    const {
        value: controlledValue,
        defaultValue,
        onChange,
        minDate,
        maxDate,
        type = 'dateTime',
        open: controlledOpen,
        defaultOpen,
        onOpenChange,
        required,
        disabled,
        appearance,
        size,
        placeholder,
        showMonthPickerAsOverlay,
        strings = { ...defaultDatePickerStrings, ...boostUiStrings.Calendar },
        root: _root,
        datePicker: _datePicker,
        timePicker: _timePicker,
        ...datePickerProps
    } = props

    const [value, setValue] = useControllableState<string | undefined>({ state: controlledValue, defaultState: defaultValue, initialState: undefined })
    const [open, setOpen] = usePopupVisibility({ open: controlledOpen, defaultOpen, onOpenChange })

    const selectedDate = value && isValidDate(value) ? new Date(value) : null

    const change = (ev: React.SyntheticEvent | Event | null, date: Date | null | undefined) => {
        const next = date ? date.toISOString() : undefined
        setValue(next)
        onChange?.(ev, { value: next })
    }

    /** New day, keeps the time */
    const onSelectDate = (date: Date | null | undefined) => {
        if (!date) return change(null, undefined)
        const next = new Date(date)
        if (selectedDate) next.setHours(selectedDate.getHours(), selectedDate.getMinutes(), selectedDate.getSeconds())
        change(null, next)
    }

    /** New time, keeps the day */
    const onTimeChange = (ev: React.SyntheticEvent | Event, time: TimeValues) => {
        if (!selectedDate) return
        const next = new Date(selectedDate)
        next.setHours(time.hours, time.minutes, time.seconds)
        change(ev, next)
    }

    const datePicker = slot.always(props.datePicker, {
        defaultProps: {
            ...(datePickerProps as object),
            ref,
            appearance,
            size,
            disabled,
            required,
            placeholder,
            strings,
            showMonthPickerAsOverlay,
            isMonthPickerVisible: true,
            highlightSelectedMonth: true,
            firstDayOfWeek: DayOfWeek.Monday,
            formatDate: (date?: Date) => (date ? formatToLocalString(date) : ''),
            minDate: isValidDate(minDate) ? new Date(minDate) : undefined,
            maxDate: isValidDate(maxDate) ? new Date(maxDate) : undefined,
        },
        elementType: DatePicker,
    })
    datePicker.value = selectedDate
    datePicker.open = open
    datePicker.onOpenChange = (next: boolean) => setOpen(next)
    datePicker.onSelectDate = onSelectDate
    datePicker.calendar = { className: dateTimePickerClassNames.calendar, ...datePicker.calendar }
    datePicker.contentAfter = datePicker.contentAfter ?? (
        <div className={dateTimePickerClassNames.contentAfter}>
            {!required && (
                <Button
                    style={{ visibility: selectedDate ? 'visible' : 'hidden' }}
                    disabled={disabled}
                    className={dateTimePickerClassNames.clearButton}
                    icon={<DismissRegular fontSize={20} />}
                    appearance="transparent"
                    size="small"
                    aria-label={boostUiStrings.DateTimePicker.clear}
                    onClick={(ev) => change(ev, undefined)}
                />
            )}
            <Button disabled={disabled} icon={<CalendarLtrIcon fontSize={20} />} appearance="transparent" size="small" aria-label={boostUiStrings.DateTimePicker.openCalendar} onClick={(ev) => setOpen(!open, ev)} />
        </div>
    )

    const timePicker = slot.optional(props.timePicker, {
        renderByDefault: type === 'dateTime',
        defaultProps: { appearance, size },
        elementType: TimePicker,
    })
    if (timePicker) {
        timePicker.value = selectedDate ? { hours: selectedDate.getHours(), minutes: selectedDate.getMinutes(), seconds: selectedDate.getSeconds() } : INIT_TIME_VALUES
        timePicker.disabled = disabled || !selectedDate
        timePicker.onChange = (ev, data) => onTimeChange(ev, data.value)
    }

    return {
        components: { root: 'div', datePicker: DatePicker, timePicker: TimePicker },
        root: slot.always(_root, { elementType: 'div' }) as DateTimePickerState['root'],
        datePicker,
        timePicker,
        selectedDate,
        required,
    }
}
