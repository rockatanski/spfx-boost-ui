import type { Button, ComponentProps, ComponentState, MenuPopover, Slot } from '@fluentui/react-components'

export type CountryPickerSlots = {
    /** The button with the flag */
    root: NonNullable<Slot<typeof Button>>;
    /** Popup with the country list */
    popover: NonNullable<Slot<typeof MenuPopover>>;
}

export type CountryPickerOnOptionSelectData = {
    /** The clicked country (ISO 3166 code, e.g. "DE") */
    optionValue: string;
    /** The new selection (one country) */
    selectedOptions: string[];
}

/** Text of a country in the list: name only, or name plus calling code, e.g. "Germany (+49)" */
export type CountryPickerLabelType = 'name' | 'nameAndCallingCode'

export type CountryPickerOpenChangeData = { open: boolean }

export type CountryPickerProps = Omit<ComponentProps<Partial<CountryPickerSlots>>, 'onSelect'> & {
    /** Selected country codes (one entry), controlled */
    selectedOptions?: string[];
    /** Selected country codes (one entry), uncontrolled */
    defaultSelectedOptions?: string[];
    onOptionSelect?: (ev: React.SyntheticEvent, data: CountryPickerOnOptionSelectData) => void;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (ev: React.SyntheticEvent | Event, data: CountryPickerOpenChangeData) => void;
    appearance?: 'secondary' | 'primary' | 'outline' | 'subtle' | 'transparent';
    size?: 'small' | 'medium' | 'large';
    disabled?: boolean;
    /**
     * Text of the countries in the list: `'nameAndCallingCode'` ("Germany (+49)") or `'name'` ("Germany")
     * @default 'nameAndCallingCode'
     */
    labelType?: CountryPickerLabelType;
}

export type CountryPickerState = ComponentState<CountryPickerSlots> & {
    selectedCountry: string | undefined;
    labelType: CountryPickerLabelType;
    open: boolean;
    setOpen: (ev: React.SyntheticEvent | Event, open: boolean) => void;
    select: (ev: React.SyntheticEvent, country: string) => void;
}
