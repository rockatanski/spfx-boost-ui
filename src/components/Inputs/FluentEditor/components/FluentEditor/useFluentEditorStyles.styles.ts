import { makeStyles, mergeClasses, tokens } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import { FontSizeOption } from './FluentEditor.types'
import type { FluentEditorSlots, FluentEditorState } from './FluentEditor.types'

export const fluentEditorClassNames: SlotClassNames<FluentEditorSlots> = {
  root: 'fui-FluentEditor',
  editor: 'fui-FluentEditor__editor',
}

const useStyles = makeStyles({
  root: {
    display: 'flex',
    flexDirection: 'column',
    borderTop: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke1Pressed}`,
    borderLeft: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke1Pressed}`,
    borderRight: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke1Pressed}`,
    borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStrokeAccessiblePressed}`,
    borderRadius: tokens.borderRadiusMedium,
    ':after': {
      content: "''",
      borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke1}`,
      transform: 'scaleX(0)',
      transitionProperty: 'transform',
      transitionDuration: tokens.durationNormal,
      transitionDelay: tokens.curveDecelerateMid,
    },
  },
  focused: {
    ':after': {
      content: "''",
      borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorCompoundBrandStrokePressed}`,
      transform: 'scaleX(1)',
      transitionProperty: 'transform',
      transitionDuration: tokens.durationNormal,
      transitionDelay: tokens.curveDecelerateMid,
    },
  },
  invalid: {
    border: `${tokens.strokeWidthThin} solid ${tokens.colorPaletteRedBorder2}`,
  },

  editor: {
    display: 'block',
    position: 'relative',
    boxSizing: 'border-box',
    width: '100%',
    minWidth: '274px',
    borderRadius: tokens.borderRadiusMedium,
    border: '0px',
    backgroundColor: `${tokens.colorNeutralBackground1}!important`,
    color: `${tokens.colorNeutralForeground1}!important`,
    outline: '0px solid transparent',
  },
  small: {
    minHeight: '48px',
    padding: `${tokens.spacingVerticalXS} ${tokens.spacingHorizontalS}`,
    fontSize: FontSizeOption.small,
    lineHeight: tokens.lineHeightBase200,
  },
  medium: {
    minHeight: '64px',
    padding: `${tokens.spacingVerticalM} ${tokens.spacingHorizontalM}`,
    fontSize: FontSizeOption.medium,
    lineHeight: tokens.lineHeightBase300,
  },
  large: {
    minHeight: '100px',
    padding: `${tokens.spacingVerticalL} ${tokens.spacingHorizontalL}`,
    fontSize: FontSizeOption.large,
    lineHeight: tokens.lineHeightBase400,
  },
})

const useInnerStyles = makeStyles({
  top: {
    borderBottom: `${tokens.strokeWidthThin} solid ${tokens.colorNeutralStroke1}`,
    borderRadius: tokens.borderRadiusMedium,
    boxShadow: tokens.shadow2,
  },
  bottom: {
    borderRadius: tokens.borderRadiusMedium,
    boxShadow: tokens.shadow2,
  },
  popupSurface: {
    padding: 0,
    filter: `drop-shadow(0 0 2px ${tokens.colorNeutralShadowAmbient}) drop-shadow(0 2px 2px ${tokens.colorNeutralShadowKey})`,
  },
})

/** Styles of the ribbon wrapper and the ribbon popup (not slots) */
export const useFluentEditorInnerStyles = useInnerStyles

/**
 * Apply styling to the FluentEditor slots based on the state
 */
export const useFluentEditorStyles = (state: FluentEditorState): FluentEditorState => {
  const classes = useStyles()

  state.root.className = mergeClasses(
    fluentEditorClassNames.root,
    classes.root,
    state.hasFocus && classes.focused,
    state.invalid && !state.hasFocus && classes.invalid,
    state.root.className
  )
  state.editor.className = mergeClasses(
    fluentEditorClassNames.editor,
    classes.editor,
    classes[state.size],
    state.editor.className
  )

  return state
}
