/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { Spinner, Tag, TagPicker, TagPickerGroup, TagPickerOption, Text, Tooltip } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'

import { getSpListRowId, SpListItemType } from '@/utilities'

import type { SpListItemPickerProps, SpListItemPickerSlots } from './SpListItemPicker.types'
import { useSpListItemPicker } from './useSpListItemPicker'
import { useSpListItemPickerInnerStyles, useSpListItemPickerStyles } from './useSpListItemPickerStyles.styles'
import boostUiStrings from 'BoostUiStrings'

const getItemLabel = (item: SpListItemType) => {
  const id = String(getSpListRowId(item))
  const title = (item as { Title?: string })?.Title
  return title ? `${id} – ${title}` : id
}

/**
 * Picker for items of a SharePoint list, searches by ID or Title.
 */
export const SpListItemPicker: ForwardRefComponent<SpListItemPickerProps> = React.forwardRef((props, ref) => {
  const state = useSpListItemPicker(props, ref as React.Ref<HTMLDivElement>)
  useSpListItemPickerStyles(state)
  const classes = useSpListItemPickerInnerStyles()
  assertSlots<SpListItemPickerSlots>(state)

  state.input.value = state.query
  state.input.onChange = state.onQueryChange

  return (
    <TagPicker {...state.tagPickerProps}>
      <state.root>
        <TagPickerGroup aria-label={boostUiStrings.SpListItemPicker.selectedLabel}>
          {state.selectedItems.map(item => {
            const id = String(getSpListRowId(item))
            const hasError = state.errorIds.indexOf(id) >= 0
            return (
              <Tooltip key={id} content={boostUiStrings.SpListItemPicker.itemNotFound} relationship="label" visible={hasError ? undefined : false}>
                <Tag shape="rounded" media={null} className={hasError ? classes.tagError : undefined} value={id}>
                  {getItemLabel(item)}
                </Tag>
              </Tooltip>
            )
          })}
        </TagPickerGroup>
        <state.input />
      </state.root>
      <state.list>
        {!state.options
          ? <Spinner size="extra-small" className={classes.spinner} />
          : state.options.length > 0
            ? state.options.map(option => {
                const id = String(getSpListRowId(option))
                return (
                  <TagPickerOption key={id} media={null} value={id} text={getItemLabel(option)}>
                    {getItemLabel(option)}
                  </TagPickerOption>
                )
              })
            : <Text size={200} className={classes.noResults}>{boostUiStrings.SpListItemPicker.noItems}</Text>}
      </state.list>
    </TagPicker>
  )
})

SpListItemPicker.displayName = 'SpListItemPicker'
