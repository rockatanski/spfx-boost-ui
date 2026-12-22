import React, { useMemo } from 'react'

import { MenuList, MenuItem, tokens } from '@fluentui/react-components'

import {
  getCountries,
  getCountryCallingCode
} from "libphonenumber-js/min";

import { CountryFlag } from '../CountryFlag/CountryFlag';

import boostUiStrings from 'BoostUiStrings'
import type { CountryPickerLabelType } from '../CountryPicker/CountryPicker.types'

type CountryPickerListProps = {
    selectedCountry?: string;
    onSelect?: (ev: React.SyntheticEvent, country: string) => void;
    labelType?: CountryPickerLabelType;
}

export const CountryPickerList = (props: CountryPickerListProps) => {

    const { selectedCountry, onSelect, labelType = 'nameAndCallingCode' } = props
    const countries = useMemo(() => getCountries().sort((a, b) => boostUiStrings.Phone[a].localeCompare(boostUiStrings.Phone[b])), [])

    return (
        <MenuList
            style={{
                height: '100%',
                // not wider than the popover, else its scrollbar is cut off
                width: '100%',
                boxSizing: 'border-box',
                position: 'relative',
                overflow: 'auto'
            }}
        >
            {countries.map((country) => {

                return (
                    <MenuItem
                        key={boostUiStrings.Phone[country]}
                        icon={<CountryFlag countryCode={country} />}
                        onClick={(ev) => onSelect?.(ev, country)}
                        aria-current={country === selectedCountry || undefined}
                        style={{
                            alignItems: 'center',
                            margin: tokens.spacingHorizontalXXS,
                        }}
                        content={labelType === 'name' ? boostUiStrings.Phone[country] : `${boostUiStrings.Phone[country]} (+${getCountryCallingCode(country)})`}
                    />
                )
            })}
        </MenuList>
    )
}