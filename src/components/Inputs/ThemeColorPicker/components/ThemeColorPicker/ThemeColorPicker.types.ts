import type { ComponentProps, ComponentState, Slot } from '@fluentui/react-components'

export type ThemeColorPickerSlots = {
    root: NonNullable<Slot<'div'>>;
}

export type ThemeColorPickerOnChangeData = {
    /** Token name, e.g. "colorPaletteGreenBackground2" */
    value: string;
}

export type ThemeColorPickerProps = Omit<ComponentProps<ThemeColorPickerSlots>, 'value' | 'defaultValue' | 'onChange'> & {
    /** Selected token name, controlled */
    value?: string;
    /** Selected token name, uncontrolled */
    defaultValue?: string;
    onChange?: (ev: React.MouseEvent<HTMLButtonElement>, data: ThemeColorPickerOnChangeData) => void;
    /** Token names to offer. Default: brand and palette colors */
    colors?: string[];
}

export type ThemeColorPickerState = ComponentState<ThemeColorPickerSlots> & {
    value: string | undefined;
    colors: string[];
    select: (ev: React.MouseEvent<HTMLButtonElement>, color: string) => void;
}
