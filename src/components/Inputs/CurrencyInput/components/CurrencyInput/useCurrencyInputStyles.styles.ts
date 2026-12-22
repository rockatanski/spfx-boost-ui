import { makeStyles, mergeClasses } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { CurrencyInputSlots, CurrencyInputState } from './CurrencyInput.types'

export const currencyInputClassNames: SlotClassNames<CurrencyInputSlots> = {
  root: 'fui-CurrencyInput',
}

const useStyles = makeStyles({
  input: {
    fontVariantNumeric: 'tabular-nums',
  },
})

/**
 * Apply styling to the CurrencyInput slots based on the state
 */
export const useCurrencyInputStyles = (state: CurrencyInputState): CurrencyInputState => {
  const classes = useStyles()
  state.root.className = mergeClasses(currencyInputClassNames.root, state.root.className)
  state.root.input = { ...(state.root.input as object), className: mergeClasses(classes.input, (state.root.input as { className?: string } | undefined)?.className) }
  return state
}
