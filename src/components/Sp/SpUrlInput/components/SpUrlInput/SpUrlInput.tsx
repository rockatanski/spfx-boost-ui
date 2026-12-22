/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'

import type { SpUrlInputProps, SpUrlInputSlots } from './SpUrlInput.types'
import { useSpUrlInput } from './useSpUrlInput'
import { useSpUrlInputStyles } from './useSpUrlInputStyles.styles'

/**
 * Value of a SharePoint Hyperlink column: address and display text (Fluent UI v9 Inputs).
 * The ref points to the address field.
 */
export const SpUrlInput: ForwardRefComponent<SpUrlInputProps> = React.forwardRef((props, ref) => {
  const state = useSpUrlInput(props, ref as React.Ref<HTMLInputElement>)
  useSpUrlInputStyles(state)
  assertSlots<SpUrlInputSlots>(state)

  return (
    <state.root>
      <state.url />
      {state.description && <state.description />}
    </state.root>
  )
})

SpUrlInput.displayName = 'SpUrlInput'
