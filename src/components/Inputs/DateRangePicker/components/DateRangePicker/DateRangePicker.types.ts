import type { OpenChangeHandler } from '@/utilities/common/types/OpenChange'
import { Button, ComponentProps, ComponentState, Input, PopoverSurface, Slot } from '@fluentui/react-components'
import { DatePickerProps } from '@fluentui/react-datepicker-compat'
import { CalendarProps } from '@fluentui/react-calendar-compat'

export type DateRangePickerSlots = {
    root: NonNullable<Slot<typeof Input>>;
    calendarWrapper: NonNullable<Slot<'div'>>;
    calendarLeft: NonNullable<Slot<Partial<CalendarProps>>>;
    calendarRight: NonNullable<Slot<Partial<CalendarProps>>>;
    popupSurface?: Slot<typeof PopoverSurface>;
    goToToday?: Slot<typeof Button>;
}

export type DateRangePickerProps = Omit<ComponentProps<Partial<DateRangePickerSlots>>, 'defaultValue' | 'value' | 'onChange'> & Omit<DatePickerProps, 'root' | 'calendar' | 'popupSurface' | 'onSelectDate' | 'allowTextInput' | 'value' | 'formatDate' | 'onOpenChange' | 'defaultValue' | 'onChange'> & {
    /** Selected range, controlled. The end is exclusive (00:00 of the day after the last day). */
    value?: DateRangeValue;
    /** Selected range, uncontrolled */
    defaultValue?: DateRangeValue;
    /** Called after each click in the calendar (start, end) and when cleared */
    onChange?: (ev: React.SyntheticEvent | Event | null, data: DateRangePickerOnChangeData) => void;
    onOpenChange?: OpenChangeHandler;
    /**
     * Show input or calendar popup
     * @default 'input'
     */
    mode?: 'input' | 'calendar';
    /**
     * Show only left calendar
     * The right calendar will be hidden
     * @default false
     */
    showOnlyLeftCalendar?: boolean;
    /**
     * Format dates callback
     */
    formatDates?: (startDate: Date | undefined, endDate: Date | undefined) => string;
    /**
     * Close popup after select date range
     * @default true
     */
    closeOnSelect?: boolean;
}

export type DateRangeValue = {
    startDate: Date | undefined; 
    endDate: Date | undefined;
}

export type DateRangePickerOnChangeData = {
    value: DateRangeValue;
    /** What was selected: the start day, the end day, or nothing (cleared) */
    type: 'start' | 'end' | 'clear';
}

export type DateRangePickerState = ComponentState<DateRangePickerSlots> &
  Pick<DateRangePickerProps, 'mountNode' | 'showGoToToday' | 'showOnlyLeftCalendar' | 'disabled' | 'inlinePopup' | 'mode' >