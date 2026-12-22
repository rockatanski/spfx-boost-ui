/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { ListItem, Spinner } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'

import type { SpSiteGroupSelectProps, SpSiteGroupSelectSlots } from './SpSiteGroupSelect.types'
import { useSpSiteGroupSelect } from './useSpSiteGroupSelect'
import { useSpSiteGroupSelectInnerStyles, useSpSiteGroupSelectStyles } from './useSpSiteGroupSelectStyles.styles'

/**
 * Selectable list of the SharePoint groups of the current site.
 */
export const SpSiteGroupSelect: ForwardRefComponent<SpSiteGroupSelectProps> = React.forwardRef((props, ref) => {
  const state = useSpSiteGroupSelect(props, ref as React.Ref<HTMLDivElement>)
  useSpSiteGroupSelectStyles(state)
  const classes = useSpSiteGroupSelectInnerStyles()
  assertSlots<SpSiteGroupSelectSlots>(state)

  if (state.groups === undefined) return <Spinner size="extra-small" className={classes.spinner} />

  return (
    <state.root>
      {state.groups.map(item => (
        <ListItem key={item.Id} value={item.Id} aria-label={item.Title} checkmark={{ 'aria-label': item.Title }}>
          <span className={classes.title}>{item.Title}</span>
        </ListItem>
      ))}
    </state.root>
  )
})

SpSiteGroupSelect.displayName = 'SpSiteGroupSelect'
