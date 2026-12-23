import { makeStyles, mergeClasses, tokens } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { SpTeamPickerItem, SpTeamPickerSlots, SpTeamPickerState } from './SpTeamPicker.types'

export const spTeamPickerClassNames: SlotClassNames<SpTeamPickerSlots> = {
  root: 'fui-SpTeamPicker',
  input: 'fui-SpTeamPicker__input',
  list: 'fui-SpTeamPicker__list',
}

const useStyles = makeStyles({
  list: {
    // in a low iframe (Copilot) only a few pixels would be left
    maxHeight: 'max(40vh, 240px)',
  },
})

const useInnerStyles = makeStyles({
  tag: {
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    ':focus': {
      outline: 'none',
    },
  },
  /** Room around the avatar, which is taller than the text */
  option: {
    columnGap: tokens.spacingHorizontalS,
    paddingTop: tokens.spacingVerticalXS,
    paddingBottom: tokens.spacingVerticalXS,
  },
  /** Team name next to the avatar, bold like the channel header in Microsoft Teams */
  name: {
    fontWeight: tokens.fontWeightSemibold,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  noOptions: {
    display: 'flex',
    padding: '10px',
  },
})

/**
 * Solid team colors with white initials, like the default team pictures in Microsoft Teams.
 * Fixed values, as they stay the same in light and dark themes (contrast to white is at least 4.5:1).
 */
const useAvatarColorStyles = makeStyles({
  purple: { color: '#ffffff', backgroundColor: '#7B4DFF' },
  blue: { color: '#ffffff', backgroundColor: '#0F6CBD' },
  green: { color: '#ffffff', backgroundColor: '#0E7A0B' },
  magenta: { color: '#ffffff', backgroundColor: '#C239B3' },
  red: { color: '#ffffff', backgroundColor: '#C4314B' },
  orange: { color: '#ffffff', backgroundColor: '#B5500B' },
  teal: { color: '#ffffff', backgroundColor: '#037679' },
  indigo: { color: '#ffffff', backgroundColor: '#4A5FD9' },
})

/** Color class of a team's initials; the same team always gets the same color */
export const useSpTeamAvatarColor = (): ((team: SpTeamPickerItem) => string) => {
  const classes = useAvatarColorStyles()
  const colors = Object.values(classes)
  return team => {
    let hash = 0
    for (const char of team.id || team.displayName) hash = (hash * 31 + char.charCodeAt(0)) >>> 0
    return colors[hash % colors.length]
  }
}

/** Styles of tags, options and the "no options" text (not slots) */
export const useSpTeamPickerInnerStyles = useInnerStyles

/**
 * Apply styling to the SpTeamPicker slots based on the state
 */
export const useSpTeamPickerStyles = (state: SpTeamPickerState): SpTeamPickerState => {
  const classes = useStyles()
  state.root.className = mergeClasses(spTeamPickerClassNames.root, state.root.className)
  state.input.className = mergeClasses(spTeamPickerClassNames.input, state.input.className)
  state.list.className = mergeClasses(spTeamPickerClassNames.list, classes.list, state.list.className)
  return state
}
