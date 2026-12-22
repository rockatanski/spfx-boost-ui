import { ComponentProps, ComponentState, Input, PortalProps, PositioningProps, Slot } from '@fluentui/react-components'
import { DigitalClock } from '../../../DigitalClock/components/DigitalClock/DigitalClock'
import { TimeView } from '../../../DigitalClock/components/DigitalClock/DigitalClock.types'
import { TimeValues } from '@/utilities/Time/types';
import type { OpenChangeHandler } from '@/utilities/common/types/OpenChange';

export type TimePickerOnChangeData = { value: TimeValues }

export type TimePickerSlots = {
    root: NonNullable<Slot<typeof Input>>;
    digitalClock: NonNullable<Slot<typeof DigitalClock>>;
    popupSurface?: Slot<'div'>;
}

export type TimePickerProps = Omit<ComponentProps<Partial<TimePickerSlots>>, 'defaultValue' | 'value' | 'onChange' | 'min' | 'max'> & Pick<PortalProps, 'mountNode'> & {
   /**
     * Use 12 hours format
     * @default true
    */
    use12Hours?: boolean;
    /** Time, controlled */
    value?: TimeValues;
    /** Start time, uncontrolled */
    defaultValue?: TimeValues;
    min?: TimeValues;
    max?: TimeValues;
    views?: TimeView[];
    /**
     * Configure the positioning of the DatePicker dialog
     *
     * @default below
     */
    positioning?: PositioningProps;
    /**
     * Whether the DigitalClock should render the popup as inline or in a portal
     *
     * @default false
     */
    inlinePopup?: boolean;
    open?: boolean;
    defaultOpen?: boolean;
    /**
     * Whether the popup should open when the input is clicked
     * @default true
     */
    openOnClick?: boolean;
    onOpenChange?: OpenChangeHandler;
    onChange?: (ev: React.SyntheticEvent | Event, data: TimePickerOnChangeData) => void;
}

export type TimePickerState = ComponentState<TimePickerSlots> & Pick<TimePickerProps, 'use12Hours' | 'disabled'> & {}

export type TimePickerEvents = React.MouseEvent<HTMLElement> | React.KeyboardEvent<HTMLElement> | React.ChangeEvent<HTMLElement> | React.MouseEvent<HTMLElement, MouseEvent>