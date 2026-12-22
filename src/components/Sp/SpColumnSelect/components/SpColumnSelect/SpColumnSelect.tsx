/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { mergeClasses, Option } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'

import { SpColumnIcons } from '@/utilities'
import { ListboxSpinner } from '../../../../Surfaces/Listbox/components/ListboxSpinner/ListboxSpinner'

import type { SpColumnSelectProps, SpColumnSelectSlots } from './SpColumnSelect.types'
import { useSpColumnSelect } from './useSpColumnSelect'
import { useSpColumnSelectInnerStyles, useSpColumnSelectStyles } from './useSpColumnSelectStyles.styles'

/**
 * Combobox with the columns of a SharePoint list (optionally of one view), loaded on the first open.
 */
export const SpColumnSelect: ForwardRefComponent<SpColumnSelectProps> = React.forwardRef((props, ref) => {
  const state = useSpColumnSelect(props, ref as React.Ref<HTMLInputElement>)
  useSpColumnSelectStyles(state)
  const classes = useSpColumnSelectInnerStyles()
  assertSlots<SpColumnSelectSlots>(state)

  const listbox = (state.root.listbox ?? {}) as { className?: string }
  state.root.listbox = { ...listbox, className: mergeClasses(classes.listbox, listbox.className) }

  return (
    <state.root>
      {state.options
        ? state.options.map(option => {
            const Icon = SpColumnIcons[option.type]
            return (
              <Option key={option.id} value={option.id} text={option.title} className={classes.option}>
                {Icon ? <Icon /> : null}
                <span>{option.title}</span>
              </Option>
            )
          })
        : <ListboxSpinner />}
    </state.root>
  )
})

SpColumnSelect.displayName = 'SpColumnSelect'
