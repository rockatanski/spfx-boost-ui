/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */
import * as React from 'react'
import { assertSlots } from '@fluentui/react-utilities'
import type { ForwardRefComponent } from '@fluentui/react-utilities'

import type { ThemeSwitchProps, ThemeSwitchSlots } from './ThemeSwitch.types'
import { useThemeSwitch } from './useThemeSwitch'
import { useThemeSwitchStyles } from './useThemeSwitchStyles.styles'

/**
 * Switch between light and dark theme (sun / moon in the thumb). `checked` = dark.
 */
export const ThemeSwitch: ForwardRefComponent<ThemeSwitchProps> = React.forwardRef((props, ref) => {
  const state = useThemeSwitch(props, ref as React.Ref<HTMLInputElement>)
  useThemeSwitchStyles(state)
  assertSlots<ThemeSwitchSlots>(state)

  return <state.root />
})

ThemeSwitch.displayName = 'ThemeSwitch'
