/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'

import type { CurrencyProps, CurrencySlots } from './Currency.types'
import { useCurrency } from './useCurrency'
import { useCurrencyStyles } from './useCurrencyStyles.styles'

/**
 * Amount formatted as currency (read only), e.g. "1.234,50 €".
 */
export const Currency: ForwardRefComponent<CurrencyProps> = React.forwardRef((props, ref) => {
  const state = useCurrency(props, ref as React.Ref<HTMLSpanElement>)
  useCurrencyStyles(state)
  assertSlots<CurrencySlots>(state)

  return <state.root />
})

Currency.displayName = 'Currency'
