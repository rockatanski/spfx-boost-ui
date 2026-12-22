import type { ComponentProps, ComponentState, Slot, TagPickerControl, TagPickerInput, TagPickerList, TagPickerProps } from '@fluentui/react-components'

export type FluentIconsPickerSlots = {
    /** The field (TagPickerControl) */
    root: NonNullable<Slot<typeof TagPickerControl>>;
    input: NonNullable<Slot<typeof TagPickerInput>>;
    /** Popup with the icon grid */
    list: NonNullable<Slot<typeof TagPickerList>>;
}

export type FluentIconsPickerOnOptionSelectData = {
    /** The clicked icon name, e.g. "CalendarRegular" */
    optionValue: string | undefined;
    /** The new selection (one icon name, or empty) */
    selectedOptions: string[];
}

/** Style of a Fluent icon, from the end of its name (CalendarRegular, CalendarFilled, CalendarColor) */
export type FluentIconType = 'regular' | 'filled' | 'color'

export type FluentIconsPickerProps = Omit<ComponentProps<Partial<FluentIconsPickerSlots>>, 'onSelect'> &
    Pick<TagPickerProps, 'appearance' | 'size' | 'disabled' | 'positioning' | 'inline'> & {
    /** Selected icon names (one entry), controlled */
    selectedOptions?: string[];
    /** Selected icon names (one entry), uncontrolled */
    defaultSelectedOptions?: string[];
    onOptionSelect?: (ev: React.SyntheticEvent | Event, data: FluentIconsPickerOnOptionSelectData) => void;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (ev: React.SyntheticEvent | Event, data: { open: boolean }) => void;
    /**
     * Icon styles that can be picked, e.g. `['regular', 'filled']`
     * Color icons are hidden by default; add 'color' to show them
     * @default ['regular', 'filled']
     */
    iconTypes?: FluentIconType[];
}

export type FluentIconsPickerState = ComponentState<FluentIconsPickerSlots> & {
    tagPickerProps: Omit<TagPickerProps, 'children'>;
    selectedIcon: string | undefined;
    open: boolean;
    query: string;
    iconTypes: FluentIconType[];
}
