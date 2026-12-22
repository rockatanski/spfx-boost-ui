import * as React from 'react'

import { Button, MenuPopover } from '@fluentui/react-components'
import { slot, useControllableState } from '@fluentui/react-utilities'
import { GlobeSearchRegular } from '@fluentui/react-icons'
import { CountryCode, getCountryCallingCode } from 'libphonenumber-js/min'


import { CountryFlag } from '../CountryFlag/CountryFlag'
import { CountryPickerProps, CountryPickerState } from './CountryPicker.types'
import boostUiStrings from 'BoostUiStrings'

export const useCountryPicker = (props: CountryPickerProps, ref: React.Ref<HTMLButtonElement | HTMLAnchorElement>): CountryPickerState => {
    const {
        selectedOptions: controlledSelected,
        defaultSelectedOptions,
        onOptionSelect,
        open: controlledOpen,
        defaultOpen,
        onOpenChange,
        popover: _popover,
        labelType = 'nameAndCallingCode',
        ...buttonProps
    } = props

    const [selectedOptions, setSelectedOptions] = useControllableState<string[]>({ state: controlledSelected, defaultState: defaultSelectedOptions, initialState: [] })
    const [open, setOpenState] = useControllableState<boolean>({ state: controlledOpen, defaultState: defaultOpen, initialState: false })

    const selectedCountry = selectedOptions[0] || undefined

    const setOpen = (ev: React.SyntheticEvent | Event, next: boolean) => {
        setOpenState(next)
        onOpenChange?.(ev, { open: next })
    }

    const select = (ev: React.SyntheticEvent, country: string) => {
        setSelectedOptions([country])
        onOptionSelect?.(ev, { optionValue: country, selectedOptions: [country] })
    }

    const root = slot.always<CountryPickerState['root']>(
        {
            ref,
            'aria-label': boostUiStrings.CountryPicker.selectCountry,
            title: selectedCountry
                ? (labelType === 'name' ? boostUiStrings.Phone[selectedCountry as CountryCode] : `+${getCountryCallingCode(selectedCountry as CountryCode)}`)
                : boostUiStrings.CountryPicker.selectCountry,
            icon: selectedCountry
                ? <CountryFlag title={boostUiStrings.Phone[selectedCountry as CountryCode]} countryCode={selectedCountry} />
                : <GlobeSearchRegular fontSize={24} />,
            ...(buttonProps as object),
        } as CountryPickerState['root'],
        { elementType: Button },
    )

    return {
        components: { root: Button, popover: MenuPopover },
        root,
        popover: slot.always(props.popover, { elementType: MenuPopover }),
        selectedCountry,
        labelType,
        open,
        setOpen,
        select,
    }
}
