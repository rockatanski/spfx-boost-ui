import type { ComponentProps, ComponentState, Slot } from '@fluentui/react-components'
import type { HsvColor } from '@/utilities/common/types/HsvColor'

export type SmartColorPickerColor = {
    color: HsvColor;
    /** Theme token, e.g. "colorBrandBackground" (empty for custom colors) */
    token?: string;
}

type ColorStop<T> = T & {
    /** Position in percent */
    stop: number;
}

export type SmartColorPickerGradient = {
    angle: number;
    colors: ColorStop<SmartColorPickerColor>[];
    /** Color stop that is edited */
    activeIndex: number;
}

/** The complete value (what onChange returns) */
export type SmartColorPickerValue = {
    solid: SmartColorPickerColor;
    gradient: SmartColorPickerGradient;
    type: 'solid' | 'gradient';
}

/** A value to set: every part is optional, missing parts keep the current (or default) value */
export type SmartColorPickerValueInput = Partial<{
    solid: Partial<SmartColorPickerColor>;
    gradient: Partial<SmartColorPickerGradient>;
    type: 'solid' | 'gradient';
}>

export type SmartColorPickerSlots = {
    root: NonNullable<Slot<'div'>>;
}

export type SmartColorPickerOnChangeData = { value: SmartColorPickerValue }

export type SmartColorPickerProps = Omit<ComponentProps<SmartColorPickerSlots>, 'value' | 'defaultValue' | 'onChange'> & {
    /** Controlled value */
    value?: SmartColorPickerValueInput;
    /** Start value, uncontrolled */
    defaultValue?: SmartColorPickerValueInput;
    onChange?: (ev: React.SyntheticEvent | Event | undefined, data: SmartColorPickerOnChangeData) => void;
    disabled?: boolean;
    /** Only offer this type (hides the tabs of the other type) */
    type?: 'solid' | 'gradient';
    /** Theme color swatches ("Presets"). @default true */
    showThemeColorPicker?: boolean;
    /** Copy and paste buttons. @default true */
    showCopyPaste?: boolean;
}

export type SmartColorPickerState = ComponentState<SmartColorPickerSlots> &
    Required<Pick<SmartColorPickerProps, 'showThemeColorPicker' | 'showCopyPaste'>> & Pick<SmartColorPickerProps, 'type' | 'disabled'> & {
    value: SmartColorPickerValue;
    currentColor: HsvColor;
    currentTokenName: string | undefined;
    currentTokenTitle: string;
    currentGradient: { color: HsvColor; stop: number; data: { token?: string } }[];
    pasteAvailable: boolean;
    setValue: (value: SmartColorPickerValueInput, ev?: React.SyntheticEvent | Event) => void;
    onColorChange: (ev: React.SyntheticEvent | Event, color: HsvColor) => void;
    onHexChange: (ev: React.SyntheticEvent | Event, hex: string) => void;
    /** True when the active gradient stop is an inner stop (not the first or last) */
    canRemoveStop: boolean;
    /** Removes the active inner gradient stop */
    removeStop: (ev: React.SyntheticEvent) => void;
    onGradientChange: (ev: React.SyntheticEvent | Event, data: { value: { color: HsvColor; stop: number; data?: any }[]; activeIndex: number | null }) => void;
    onTokenChange: (ev: React.SyntheticEvent | Event, data: { value: string }) => void;
    onAngleChange: (ev: React.SyntheticEvent | Event, data: { value: number }) => void;
    copy: () => void;
    paste: (ev: React.SyntheticEvent) => void;
}
