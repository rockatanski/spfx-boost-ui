/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { Badge, mergeClasses, Option } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'

import { ListboxSpinner } from '../../../../Surfaces/Listbox/components/ListboxSpinner/ListboxSpinner'

import type { SpListSelectProps, SpListSelectSlots } from './SpListSelect.types'
import { useSpListSelect } from './useSpListSelect'
import { useSpListSelectInnerStyles, useSpListSelectStyles } from './useSpListSelectStyles.styles'

/**
 * Combobox with the lists of a SharePoint web, loaded on the first open.
 */
export const SpListSelect: ForwardRefComponent<SpListSelectProps> = React.forwardRef((props, ref) => {
  const state = useSpListSelect(props, ref as React.Ref<HTMLInputElement>)
  useSpListSelectStyles(state)
  const classes = useSpListSelectInnerStyles()
  assertSlots<SpListSelectSlots>(state)

  const listbox = (state.root.listbox ?? {}) as { className?: string }
  state.root.listbox = { ...listbox, className: mergeClasses(classes.listbox, listbox.className) }

  return (
    <state.root>
      {state.options
        ? state.options.map(option => (
            <Option key={option.id} value={option.id} text={option.title} className={classes.option}>
              {option.title}
              {option.hidden && <Badge appearance="tint" shape="rounded" color="informative" className={classes.badge}>hidden</Badge>}
            </Option>
          ))
        : <ListboxSpinner />}
    </state.root>
  )
})

SpListSelect.displayName = 'SpListSelect'
