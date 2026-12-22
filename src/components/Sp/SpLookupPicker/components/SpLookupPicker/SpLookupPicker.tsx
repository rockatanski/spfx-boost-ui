/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { Spinner, Tag, TagPicker, TagPickerGroup, TagPickerOption, Text } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'

import boostUiStrings from 'BoostUiStrings'

import type { SpLookupPickerProps, SpLookupPickerSlots } from './SpLookupPicker.types'
import { useSpLookupPicker } from './useSpLookupPicker'
import { useSpLookupPickerInnerStyles, useSpLookupPickerStyles } from './useSpLookupPickerStyles.styles'

const textOf = (value: unknown) => value?.toString() ?? '(Empty)'

/**
 * Picker for lookup values from another SharePoint list. Built on the Fluent UI v9 TagPicker.
 */
export const SpLookupPicker: ForwardRefComponent<SpLookupPickerProps> = React.forwardRef((props, ref) => {
  const state = useSpLookupPicker(props, ref as React.Ref<HTMLDivElement>)
  useSpLookupPickerStyles(state)
  const classes = useSpLookupPickerInnerStyles()
  assertSlots<SpLookupPickerSlots>(state)

  return (
    <TagPicker {...state.tagPickerProps}>
      <state.root>
        <TagPickerGroup aria-label={boostUiStrings.SpLookupPicker.selectedLabel}>
          {state.selectedOptions.map(item => (
            <Tag key={item.lookupId} value={String(item.lookupId)} shape="rounded" dismissible={!state.tagPickerProps.disabled}>
              {textOf(item.lookupValue)}
            </Tag>
          ))}
        </TagPickerGroup>
        <state.input />
      </state.root>
      <state.list>
        {!state.options
          ? <Spinner size="extra-small" className={classes.noResults} />
          : state.options.length > 0
            ? state.options.map(item => (
                <TagPickerOption key={item.lookupId} value={String(item.lookupId)} text={textOf(item.lookupValue)} media={null}>
                  {textOf(item.lookupValue)}
                </TagPickerOption>
              ))
            : <Text className={classes.noResults}>{boostUiStrings.SpPickers.noResults.replace('{searchValue}', state.query)}</Text>}
      </state.list>
    </TagPicker>
  )
})

SpLookupPicker.displayName = 'SpLookupPicker'
