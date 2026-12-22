/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { Avatar, Spinner, Tag, TagPicker, TagPickerGroup, TagPickerOption } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'

import type { SpTeamPickerProps, SpTeamPickerSlots } from './SpTeamPicker.types'
import { useSpTeamPicker } from './useSpTeamPicker'
import { useSpTeamAvatarColor, useSpTeamPickerInnerStyles, useSpTeamPickerStyles } from './useSpTeamPickerStyles.styles'
import boostUiStrings from 'BoostUiStrings'

/**
 * Picker for Microsoft Teams / Microsoft 365 groups (Microsoft Graph search). Built on the Fluent UI v9 TagPicker.
 */
export const SpTeamPicker: ForwardRefComponent<SpTeamPickerProps> = React.forwardRef((props, ref) => {
  const state = useSpTeamPicker(props, ref as React.Ref<HTMLDivElement>)
  useSpTeamPickerStyles(state)
  const classes = useSpTeamPickerInnerStyles()
  const avatarColor = useSpTeamAvatarColor()
  // the smallest tag has a 16px avatar with one letter, 20px fills the tag and shows both initials
  const tagAvatarSize = (state.tagPickerProps.size ?? 'medium') === 'medium' ? 20 : undefined
  assertSlots<SpTeamPickerSlots>(state)

  return (
    <TagPicker {...state.tagPickerProps}>
      <state.root>
        <TagPickerGroup aria-label={boostUiStrings.SpTeamPicker.selectedLabel}>
          {state.selectedOptions.map(item => (
            <Tag
              key={item.id}
              shape="rounded"
              media={<Avatar shape="square" size={tagAvatarSize} aria-hidden name={item.displayName} initials={{ className: avatarColor(item) }} />}
              value={item.id}
              className={classes.tag}
            >
              <span className={classes.name}>{item.displayName}</span>
            </Tag>
          ))}
        </TagPickerGroup>
        <state.input />
      </state.root>
      <state.list>
        {!state.options
          ? <Spinner size="extra-small" className={classes.noOptions} />
          : state.options.length > 0
          ? state.options.map(item => (
              <TagPickerOption
                key={item.id}
                value={item.id}
                text={item.displayName}
                media={<Avatar shape="square" aria-hidden name={item.displayName} initials={{ className: avatarColor(item) }} />}
                className={classes.option}
              >
                <span className={classes.name}>{item.displayName}</span>
              </TagPickerOption>
            ))
          : <div className={classes.noOptions}>{boostUiStrings.SpPickers.noOptions}</div>}
      </state.list>
    </TagPicker>
  )
})

SpTeamPicker.displayName = 'SpTeamPicker'
