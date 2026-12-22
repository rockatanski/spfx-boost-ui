import type { ComponentProps, ComponentState, Slot } from '@fluentui/react-components'
import type { DatePicker, DatePickerProps } from '@fluentui/react-datepicker-compat'

import type { TimePicker } from '../../../TimePicker/components/TimePicker/TimePicker'
import type { OpenChangeHandler } from '@/utilities/common/types/OpenChange'

export type DateTimePickerSlots = {
    root: NonNullable<Slot<'div'>>;
    datePicker: NonNullable<Slot<typeof DatePicker>>;
    /** Time below the date (type "dateTime") */
    timePicker?: Slot<typeof TimePicker>;
}

export type DateTimePickerOnChangeData = {
    /** ISO string, undefined when cleared */
    value: string | undefined;
}

export type DateTimePickerProps = Omit<ComponentProps<Partial<DateTimePickerSlots>, 'datePicker'>, 'value' | 'defaultValue' | 'onChange' | 'minDate' | 'maxDate' | 'type'> &
    Pick<DatePickerProps, 'appearance' | 'size' | 'disabled' | 'required' | 'placeholder' | 'strings' | 'showMonthPickerAsOverlay'> & {
    /** ISO date string, controlled */
    value?: string;
    /** ISO date string, uncontrolled */
    defaultValue?: string;
    onChange?: (ev: React.SyntheticEvent | Event | null, data: DateTimePickerOnChangeData) => void;
    minDate?: string | Date;
    maxDate?: string | Date;
    /** Date only, or date and time. @default 'dateTime' */
    type?: 'date' | 'dateTime';
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: OpenChangeHandler;
}

export type DateTimePickerState = ComponentState<DateTimePickerSlots> & {
    selectedDate: Date | null;
    required?: boolean;
}
