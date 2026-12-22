import * as React from 'react'
import { Text } from '@fluentui/react-components'
import { getIntrinsicElementProps, slot } from '@fluentui/react-utilities'
import { AsYouType, CountryCode } from 'libphonenumber-js/min'

import boostUiStrings from 'BoostUiStrings'

import { CountryFlag } from '../../../../Inputs/CountryPicker'
import { PhoneNumberProps, PhoneNumberState } from './PhoneNumber.types'

/**
 * Create the state required to render PhoneNumber.
 */
export const usePhoneNumber = (props: PhoneNumberProps, ref: React.Ref<HTMLDivElement>): PhoneNumberState => {
  const { value = '', flag, text, ...rest } = props

  const asYouType = new AsYouType()
  asYouType.input(value)
  const country = asYouType.getCountry()

  return {
    components: { root: 'div', flag: CountryFlag, text: Text },
    root: slot.always(getIntrinsicElementProps('div', { ref, ...rest }), { elementType: 'div' }),
    flag: slot.optional(flag, {
      renderByDefault: !!country,
      defaultProps: { countryCode: country ?? '', title: country ? boostUiStrings.Phone[country as CountryCode] : undefined, size: 14 },
      elementType: CountryFlag,
    }),
    text: slot.always(text, { defaultProps: { children: value }, elementType: Text }),
  }
}
