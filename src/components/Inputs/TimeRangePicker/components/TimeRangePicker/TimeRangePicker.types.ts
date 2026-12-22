import { ComponentProps, ComponentState, Slot } from '@fluentui/react-components'

import { TimePicker } from '../../../TimePicker/components/TimePicker/TimePicker'
import { TimePickerProps } from '../../../TimePicker/components/TimePicker/TimePicker.types'

export type TimeRangePickerSlots = {
    root: NonNullable<Slot<'div'>>;
    startTimePicker: NonNullable<Slot<typeof TimePicker>>;
    endTimePicker: NonNullable<Slot<typeof TimePicker>>;
}

export type TimeRangePickerProps = Omit<ComponentProps<Partial<TimeRangePickerSlots>>, 'value' | 'defaultValue' | 'onChange'> & Pick<TimePickerProps, 'use12Hours' | 'disabled' | 'views' | 'required'> & {
    /** Start and end, controlled */
    value?: TimeRangePickerValue;
    /** Start and end, uncontrolled */
    defaultValue?: TimeRangePickerValue;
    onChange?: (ev: React.SyntheticEvent | Event, data: TimeRangePickerOnChangeData) => void;
    /**
     * @default 'horizontal'
     */
    direction?: 'horizontal' | 'vertical';
}

export type TimeRangePickerValue = {
    startDate: Date | undefined;
    endDate: Date | undefined;
}

export type TimeRangePickerOnChangeData = {
    value: TimeRangePickerValue;
    /** Which parts changed ("startDate", "endDate"; the end moves along when the start passes it) */
    changedValues: ('startDate' | 'endDate')[];
}

export type TimeRangePickerState = ComponentState<TimeRangePickerSlots> & Pick<TimeRangePickerProps, 'direction'>