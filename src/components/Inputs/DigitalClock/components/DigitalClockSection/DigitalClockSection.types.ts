import { ComponentProps, Slot } from '@fluentui/react-components'

import { TimeOption, TimeView12Hours } from '../DigitalClock/DigitalClock.types';

export type DigitalClockSectionSlots = {
    root: NonNullable<Slot<'div'>>;
}

export type DigitalClockSectionProps = ComponentProps<DigitalClockSectionSlots> & {
    // type: typeof TIME_TYPE[keyof typeof TIME_TYPE];
    type: TimeView12Hours;
    showLabel?: boolean;
    options: TimeOption[];
}