import * as React from 'react'
import { Text } from '@fluentui/react-components'
import { slot } from '@fluentui/react-utilities'

import { formatCurrency } from '@/utilities/Number/formatCurrencyParts'
import { getSiteLanguage } from '@/utilities/window/getSiteLanguage'

import { CurrencyProps, CurrencyState } from './Currency.types'

/**
 * Create the state required to render Currency.
 */
export const useCurrency = (props: CurrencyProps, ref: React.Ref<HTMLSpanElement>): CurrencyState => {
  const { value, currency = 'EUR', locale, format, symbolPosition = 'auto', ...rest } = props

  const text = formatCurrency(value, locale || getSiteLanguage(), { currency, format, symbolPosition })

  return {
    components: { root: Text },
    root: slot.always({ ref, children: text, ...rest } as CurrencyState['root'], { elementType: Text }),
  }
}
