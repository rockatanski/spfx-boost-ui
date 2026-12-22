import { Button, ComponentProps, ComponentState, Divider, Slot } from '@fluentui/react-components'
import { TimeValues } from '@/utilities/Time/types';

import { DigitalClockContextValues } from '../../context/DigitalClockContext';

export type DigitalClockSlots = {
    root: NonNullable<Slot<'div'>>;
    sections: NonNullable<Slot<'div'>>;
    divider: Slot<typeof Divider>;
    nowButton: Slot<typeof Button>;
    clearButton: Slot<typeof Button>;
}

export type DigitalClockOnChangeData = { value: TimeValues }

export type TimeView = 'hours' | 'minutes' | 'seconds'

export type DigitalClockProps = Omit<ComponentProps<Partial<DigitalClockSlots>>, 'value' | 'defaultValue' | 'onChange' | 'min' | 'max'> & {
    /**
     * Use 12 hours format
     * @default true
     */
    use12Hours?: boolean;
    /**
     * If true, the clock will be split into multiple sections
     * @default true
     */
    isMultiSection?: boolean;
    timeSteps?: Partial<{
        hours: number;
        minutes: number;
        seconds: number;
    }>
    views?: TimeView[];
    /** Time, controlled */
    value?: TimeValues;
    /** Start time, uncontrolled */
    defaultValue?: TimeValues;
    min?: TimeValues;
    max?: TimeValues;
    strings?: BoostUiStringsProps['Time'];
    /**
     * If true, the time labels will be shown
     */
    showTimeLabels?: boolean;
    /**
     * If true, the now button will be shown
     * @default true
     */
    showNowButton?: boolean;
    /**
     * @default true
     * If true, the now button will be shown
     */
    showClearButton?: boolean;
    onChange?: (ev: React.SyntheticEvent | Event, data: DigitalClockOnChangeData) => void;
}


/**
 * Only for internal use
 */
export type TimeView12Hours = TimeView | 'ampm'

export type TimeOption = {
    key: string;
    text: string;
}

export type TimeViewOptions = {
    hours: TimeOption[];
    minutes: TimeOption[];
    seconds: TimeOption[];
}

export type DigitalClockState = ComponentState<DigitalClockSlots> & Pick<DigitalClockProps, 'showNowButton' | 'showClearButton'> & {
    contextValues: DigitalClockContextValues;
}