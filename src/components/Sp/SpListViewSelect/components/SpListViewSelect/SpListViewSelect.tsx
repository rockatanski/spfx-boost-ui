/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { mergeClasses, Option } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'

import { ListboxSpinner } from '../../../../Surfaces/Listbox/components/ListboxSpinner/ListboxSpinner'

import type { SpListViewSelectProps, SpListViewSelectSlots } from './SpListViewSelect.types'
import { useSpListViewSelect } from './useSpListViewSelect'
import { useSpListViewSelectInnerStyles, useSpListViewSelectStyles } from './useSpListViewSelectStyles.styles'

/**
 * Combobox with the views of a SharePoint list, loaded on the first open.
 */
export const SpListViewSelect: ForwardRefComponent<SpListViewSelectProps> = React.forwardRef((props, ref) => {
  const state = useSpListViewSelect(props, ref as React.Ref<HTMLInputElement>)
  useSpListViewSelectStyles(state)
  const classes = useSpListViewSelectInnerStyles()
  assertSlots<SpListViewSelectSlots>(state)

  const listbox = (state.root.listbox ?? {}) as { className?: string }
  state.root.listbox = { ...listbox, className: mergeClasses(classes.listbox, listbox.className) }

  return (
    <state.root>
      {state.options
        ? state.options.map(option => (
            <Option key={option.id} value={option.id} text={option.title} className={classes.option}>
              {option.title}
            </Option>
          ))
        : <ListboxSpinner />}
    </state.root>
  )
})

SpListViewSelect.displayName = 'SpListViewSelect'
