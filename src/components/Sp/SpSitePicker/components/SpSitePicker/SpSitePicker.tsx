/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { Spinner, TagPicker, TagPickerGroup, Text } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'

import { SpSiteOption } from '../SpSiteOption/SpSiteOption'
import { SpSiteTag } from '../SpSiteTag/SpSiteTag'
import { UNIQUE_ID } from '../../utils/contants'

import type { SpSitePickerProps, SpSitePickerSlots } from './SpSitePicker.types'
import { useSpSitePicker } from './useSpSitePicker'
import { useSpSitePickerInnerStyles, useSpSitePickerStyles } from './useSpSitePickerStyles.styles'
import boostUiStrings from 'BoostUiStrings'

/**
 * Picker for SharePoint sites: suggests the current and followed sites, searches all sites.
 * Built on the Fluent UI v9 TagPicker.
 */
export const SpSitePicker: ForwardRefComponent<SpSitePickerProps> = React.forwardRef((props, ref) => {
  const state = useSpSitePicker(props, ref as React.Ref<HTMLDivElement>)
  useSpSitePickerStyles(state)
  const classes = useSpSitePickerInnerStyles()
  assertSlots<SpSitePickerSlots>(state)

  return (
    <TagPicker {...state.tagPickerProps}>
      <state.root>
        <TagPickerGroup aria-label={boostUiStrings.SpSitePicker.selectedLabel}>
          {state.selectedOptions.map(item => <SpSiteTag key={item[UNIQUE_ID]} {...item} className={classes.tag} />)}
        </TagPickerGroup>
        <state.input />
      </state.root>
      <state.list>
        {!state.options
          ? <Spinner size="extra-small" className={classes.noResults} />
          : state.options.length > 0
            ? state.options.map(item => <SpSiteOption key={item[UNIQUE_ID]} {...item} />)
            : state.emptyText ? <Text className={classes.noResults}>{state.emptyText}</Text> : null}
      </state.list>
    </TagPicker>
  )
})

SpSitePicker.displayName = 'SpSitePicker'
