import type { ComponentProps, ComponentState, Input, Slot } from '@fluentui/react-components'

export type ColorHexInputSlots = {
    root: NonNullable<Slot<typeof Input>>;
}

export type ColorHexInputOnChangeData = {
    /** Hex color, #RRGGBB or #RRGGBBAA (upper case) */
    value: string;
}

export type ColorHexInputProps = Omit<ComponentProps<Partial<ColorHexInputSlots>>, 'value' | 'defaultValue' | 'onChange' | 'color'> & {
    /** Any CSS color (shown as hex), controlled */
    value?: string;
    /** Start color, uncontrolled */
    defaultValue?: string;
    /** Called with a complete hex code (on typing 6/8 digits, on Enter and on blur) */
    onChange?: (ev: React.SyntheticEvent, data: ColorHexInputOnChangeData) => void;
    size?: 'small' | 'medium' | 'large';
    appearance?: 'outline' | 'underline' | 'filled-darker' | 'filled-lighter';
    disabled?: boolean;
}

export type ColorHexInputState = ComponentState<ColorHexInputSlots>
