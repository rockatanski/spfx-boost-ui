import { makeStyles, mergeClasses } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { CurrencySlots, CurrencyState } from './Currency.types'

export const currencyClassNames: SlotClassNames<CurrencySlots> = {
  root: 'fui-Currency',
}

const useStyles = makeStyles({
  root: {
    overflowWrap: 'anywhere',
  },
})

/**
 * Apply styling to the Currency slots based on the state
 */
export const useCurrencyStyles = (state: CurrencyState): CurrencyState => {
  const classes = useStyles()
  state.root.className = mergeClasses(currencyClassNames.root, classes.root, state.root.className)
  return state
}
