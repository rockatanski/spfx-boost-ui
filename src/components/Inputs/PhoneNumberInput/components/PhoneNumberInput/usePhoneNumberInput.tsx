import * as React from 'react'

import { Input } from '@fluentui/react-components'
import { slot, useControllableState } from '@fluentui/react-utilities'
import { AsYouType, CountryCode, formatIncompletePhoneNumber, getCountryCallingCode } from 'libphonenumber-js/min'

import { CountryPicker } from '../../../CountryPicker'
import { PhoneNumberInputProps, PhoneNumberInputState } from './PhoneNumberInput.types'

export const usePhoneNumberInput = (props: PhoneNumberInputProps, ref: React.Ref<HTMLInputElement>): PhoneNumberInputState => {
    const {
        value: controlledValue,
        defaultValue,
        onChange,
        defaultCountry,
        appearance,
        size,
        disabled,
        root: _root,
        countryPicker: _countryPicker,
        input: _input,
        ...inputProps
    } = props

    const [value, setValue] = useControllableState<string>({ state: controlledValue, defaultState: defaultValue, initialState: '' })

    const asYouType = new AsYouType()
    asYouType.input(value || '')
    const detectedCountry = asYouType.getCountry()

    const [country, setCountry] = React.useState<string>(detectedCountry ?? defaultCountry ?? '')

    React.useEffect(() => {
        if (detectedCountry) setCountry(detectedCountry)
        else if (!value) setCountry(defaultCountry ?? '')
        else if (country && !value.startsWith(`+${getCountryCallingCode(country as CountryCode)}`)) setCountry('')
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value])

    const change = (ev: React.SyntheticEvent, next: string) => {
        setValue(next)
        onChange?.(ev, { value: next })
    }

    const countryPicker = slot.always(props.countryPicker, { defaultProps: { disabled, size }, elementType: CountryPicker })
    countryPicker.selectedOptions = country ? [country] : []
    countryPicker.onOptionSelect = (ev, data) => {
        setCountry(data.optionValue)
        change(ev, `+${getCountryCallingCode(data.optionValue as CountryCode)}`)
    }

    const input = slot.always(props.input, {
        defaultProps: {
            ...(inputProps as object),
            ref,
            appearance,
            size,
            disabled,
            type: 'tel',
            value: formatIncompletePhoneNumber(value || ''),
            onChange: (ev: React.ChangeEvent<HTMLInputElement>, data: { value: string }) => change(ev, data.value.replace(/[^+0-9]/g, '')),
        } as any,
        elementType: Input,
    })

    return {
        components: { root: 'div', countryPicker: CountryPicker, input: Input },
        root: slot.always(props.root, { elementType: 'div' }) as PhoneNumberInputState['root'],
        countryPicker,
        input,
    }
}
