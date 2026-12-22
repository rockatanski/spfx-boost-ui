import type { ComponentProps, ComponentState, Input, Slot } from '@fluentui/react-components'

export type AnglePickerSlots = {
    root: NonNullable<Slot<'div'>>;
    /** The round dial (ARIA slider) */
    dial: NonNullable<Slot<'div'>>;
    /** Number input next to the dial */
    input?: Slot<typeof Input>;
}

export type AnglePickerOnChangeData = { value: number }

export type AnglePickerProps = Omit<ComponentProps<Partial<AnglePickerSlots>>, 'value' | 'defaultValue' | 'onChange'> & {
    /** Angle in degrees (0 to 359), controlled */
    value?: number;
    /** Start angle, uncontrolled. @default 0 */
    defaultValue?: number;
    onChange?: (ev: React.SyntheticEvent | Event, data: AnglePickerOnChangeData) => void;
    /** Diameter in px. @default 220 */
    size?: number;
    /** @default 1 */
    step?: number;
    /** Show the number input. @default true */
    showInput?: boolean;
    /** @default 18 */
    thumbSize?: number;
    /** Angles with a label. @default [0, 90, 180, 270] */
    marks?: number[];
    disabled?: boolean;
    /** @default true */
    showLabels?: boolean;
    /** @default true */
    showTicks?: boolean;
    /** Degrees between minor ticks. @default 5 */
    minorTickStep?: number;
    /** Degrees between major ticks. @default 30 */
    majorTickEvery?: number;
    /** Line from the center to the thumb. @default true */
    showThumbLine?: boolean;
}

export type AnglePickerState = ComponentState<AnglePickerSlots> &
    Required<Pick<AnglePickerProps, 'size' | 'thumbSize' | 'marks' | 'showLabels' | 'showTicks' | 'minorTickStep' | 'majorTickEvery' | 'showThumbLine' | 'disabled'>> & {
    value: number;
}
