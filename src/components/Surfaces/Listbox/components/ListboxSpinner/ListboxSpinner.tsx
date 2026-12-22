/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'

import type { ListboxSpinnerProps, ListboxSpinnerSlots } from './ListboxSpinner.types'
import { useListboxSpinner } from './useListboxSpinner'
import { useListboxSpinnerStyles } from './useListboxSpinnerStyles.styles'

/**
 * Loading row for picker and combobox dropdowns.
 */
export const ListboxSpinner: ForwardRefComponent<ListboxSpinnerProps> = React.forwardRef((props, ref) => {
  const state = useListboxSpinner(props, ref as React.Ref<HTMLDivElement>)
  useListboxSpinnerStyles(state)
  assertSlots<ListboxSpinnerSlots>(state)

  return <state.root />
})

ListboxSpinner.displayName = 'ListboxSpinner'
