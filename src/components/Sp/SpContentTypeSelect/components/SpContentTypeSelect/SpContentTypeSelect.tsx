/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { mergeClasses, Option } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'

import { ListboxSpinner } from '../../../../Surfaces/Listbox/components/ListboxSpinner/ListboxSpinner'

import type { SpContentTypeSelectProps, SpContentTypeSelectSlots } from './SpContentTypeSelect.types'
import { useSpContentTypeSelect } from './useSpContentTypeSelect'
import { useSpContentTypeSelectInnerStyles, useSpContentTypeSelectStyles } from './useSpContentTypeSelectStyles.styles'

/**
 * Combobox with the content types of a list or of the current web.
 */
export const SpContentTypeSelect: ForwardRefComponent<SpContentTypeSelectProps> = React.forwardRef((props, ref) => {
  const state = useSpContentTypeSelect(props, ref as React.Ref<HTMLInputElement>)
  useSpContentTypeSelectStyles(state)
  const classes = useSpContentTypeSelectInnerStyles()
  assertSlots<SpContentTypeSelectSlots>(state)

  const listbox = (state.root.listbox ?? {}) as { className?: string }
  state.root.listbox = { ...listbox, className: mergeClasses(classes.listbox, listbox.className) }

  return (
    <state.root>
      {state.options
        ? state.options.map(option => (
            <Option key={option.id} value={option.id} text={option.title}>
              {option.title}
            </Option>
          ))
        : <ListboxSpinner />}
    </state.root>
  )
})

SpContentTypeSelect.displayName = 'SpContentTypeSelect'
