/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'

import type { CurrencyInputProps, CurrencyInputSlots } from './CurrencyInput.types'
import { useCurrencyInput } from './useCurrencyInput'
import { useCurrencyInputStyles } from './useCurrencyInputStyles.styles'

/**
 * Amount with currency (Fluent UI v9 Input). The currency symbol stands where the locale writes it (contentBefore or contentAfter), the field shows the formatted amount and the plain number while typing.
 */
export const CurrencyInput: ForwardRefComponent<CurrencyInputProps> = React.forwardRef((props, ref) => {
  const state = useCurrencyInput(props, ref as React.Ref<HTMLInputElement>)
  useCurrencyInputStyles(state)
  assertSlots<CurrencyInputSlots>(state)

  return <state.root />
})

CurrencyInput.displayName = 'CurrencyInput'
