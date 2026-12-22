/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { Spinner, TagPicker, TagPickerGroup, Text } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'

import { SpLocationTag } from '../SpLocationTag/SpLocationTag'
import { SpLocationOption } from '../SpLocationOption/SpLocationOption'

import type { SpLocationPickerProps, SpLocationPickerSlots } from './SpLocationPicker.types'
import { useSpLocationPicker } from './useSpLocationPicker'
import { useSpLocationPickerInnerStyles, useSpLocationPickerStyles } from './useSpLocationPickerStyles.styles'
import boostUiStrings from 'BoostUiStrings'

/**
 * Picker for meeting locations (Outlook rooms and places) with free text as custom location.
 * Built on the Fluent UI v9 TagPicker.
 */
export const SpLocationPicker: ForwardRefComponent<SpLocationPickerProps> = React.forwardRef((props, ref) => {
  const state = useSpLocationPicker(props, ref as React.Ref<HTMLDivElement>)
  useSpLocationPickerStyles(state)
  const classes = useSpLocationPickerInnerStyles()
  assertSlots<SpLocationPickerSlots>(state)

  return (
    <TagPicker {...state.tagPickerProps}>
      <state.root>
        <TagPickerGroup aria-label={boostUiStrings.SpLocationPicker.selectedLabel}>
          {state.selectedOptions.map(item => <SpLocationTag key={item.LocationUri} {...item} />)}
        </TagPickerGroup>
        <state.input />
      </state.root>
      <state.list>
        {!state.options
          ? <Spinner size="extra-small" className={classes.noResults} />
          : state.options.length > 0
            ? state.options.map(item => <SpLocationOption key={item.LocationUri} {...item} />)
            : <Text className={classes.noResults}>{state.emptyText}</Text>}
      </state.list>
    </TagPicker>
  )
})

SpLocationPicker.displayName = 'SpLocationPicker'
