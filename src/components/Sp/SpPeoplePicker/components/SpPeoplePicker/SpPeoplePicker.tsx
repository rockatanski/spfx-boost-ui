/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { Avatar, Spinner, TagPicker, TagPickerGroup, TagPickerOption, Text } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'

import { SpPeopleTag } from '../SpPeopleTag/SpPeopleTag'

import type { SpPeoplePickerProps, SpPeoplePickerSlots } from './SpPeoplePicker.types'
import { useSpPeoplePicker } from './useSpPeoplePicker'
import { useSpPeoplePickerInnerStyles, useSpPeoplePickerStyles } from './useSpPeoplePickerStyles.styles'
import boostUiStrings from 'BoostUiStrings'

/**
 * People picker for SharePoint users and groups (ClientPeoplePickerSearchUser) with suggestions.
 * Built on the Fluent UI v9 TagPicker.
 */
export const SpPeoplePicker: ForwardRefComponent<SpPeoplePickerProps> = React.forwardRef((props, ref) => {
  const state = useSpPeoplePicker(props, ref as React.Ref<HTMLDivElement>)
  useSpPeoplePickerStyles(state)
  const classes = useSpPeoplePickerInnerStyles()
  assertSlots<SpPeoplePickerSlots>(state)

  return (
    <TagPicker {...state.tagPickerProps}>
      <state.root>
        <TagPickerGroup aria-label={boostUiStrings.SpPeoplePicker.selectedLabel}>
          {state.selectedOptions.map(item => (
            <SpPeopleTag key={String(item.id ?? item.sip)} {...item} disabled={state.tagPickerProps.disabled} className={classes.tag} />
          ))}
        </TagPickerGroup>
        <state.input />
      </state.root>
      <state.list>
        {!state.options
          ? <Spinner size="extra-small" className={classes.noResults} />
          : state.options.length > 0
            ? state.options.map(item => (
                <TagPickerOption
                  key={item.sip}
                  value={String(item.sip)}
                  text={item.title}
                  secondaryContent={item.department}
                  media={<Avatar size={24} color="colorful" name={item.title} image={item.picture ? { src: item.picture } : undefined} initials={item.sip?.startsWith('@') ? '' : undefined} aria-hidden />}
                >
                  {item.title}
                </TagPickerOption>
              ))
            : state.emptyText ? <Text className={classes.noResults}>{state.emptyText}</Text> : null}
      </state.list>
    </TagPicker>
  )
})

SpPeoplePicker.displayName = 'SpPeoplePicker'
