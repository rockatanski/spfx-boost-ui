import type { ComponentProps, ComponentState, Slot } from '@fluentui/react-components'
import type { ColorHexInput } from '../../../ColorHexInput'

export type ColorPreviewSlots = {
    root: NonNullable<Slot<'div'>>;
    /** The color square (with checkerboard behind transparent colors) */
    swatch: NonNullable<Slot<'div'>>;
    /** Text next to the swatch (title, or the color when disabled) */
    label?: Slot<'span'>;
    /** Hex input next to the swatch (when there is no title and it is not disabled) */
    hexInput?: Slot<typeof ColorHexInput>;
}

export type ColorPreviewOnChangeData = { value: string }

export type ColorPreviewProps = Omit<ComponentProps<Partial<ColorPreviewSlots>>, 'value' | 'defaultValue' | 'onChange' | 'color' | 'title'> & {
    /** CSS color or gradient, controlled */
    value?: string;
    /** Start color, uncontrolled */
    defaultValue?: string;
    /** Called when the color is changed in the hex input */
    onChange?: (ev: React.SyntheticEvent, data: ColorPreviewOnChangeData) => void;
    /** Text instead of the hex input */
    title?: string;
    disabled?: boolean;
}

export type ColorPreviewState = ComponentState<ColorPreviewSlots> & {
    value: string;
    hasColor: boolean;
}
