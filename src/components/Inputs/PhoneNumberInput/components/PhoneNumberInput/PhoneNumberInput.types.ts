import type { ComponentProps, ComponentState, Input, InputProps, Slot } from '@fluentui/react-components'
import type { CountryPicker } from '../../../CountryPicker'

export type PhoneNumberInputSlots = {
    root: NonNullable<Slot<'div'>>;
    countryPicker: NonNullable<Slot<typeof CountryPicker>>;
    /** The text field (primary slot: native input props go here) */
    input: NonNullable<Slot<typeof Input>>;
}

export type PhoneNumberInputOnChangeData = {
    /** Number in international form without spaces, e.g. "+49301234567" */
    value: string;
}

export type PhoneNumberInputProps = Omit<ComponentProps<Partial<PhoneNumberInputSlots>, 'input'>, 'value' | 'defaultValue' | 'onChange' | 'size'> &
    Pick<InputProps, 'appearance' | 'size' | 'disabled' | 'placeholder'> & {
    /** Phone number, controlled */
    value?: string;
    /** Phone number, uncontrolled */
    defaultValue?: string;
    onChange?: (ev: React.SyntheticEvent, data: PhoneNumberInputOnChangeData) => void;
    /** Country shown while the number has no country code (ISO code, e.g. "DE") */
    defaultCountry?: string;
}

export type PhoneNumberInputState = ComponentState<PhoneNumberInputSlots>
