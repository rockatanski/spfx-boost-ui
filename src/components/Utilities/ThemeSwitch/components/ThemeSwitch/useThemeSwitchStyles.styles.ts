import { mergeClasses } from '@fluentui/react-components'
import type { SlotClassNames } from '@fluentui/react-components'

import type { ThemeSwitchSlots, ThemeSwitchState } from './ThemeSwitch.types'

export const themeSwitchClassNames: SlotClassNames<ThemeSwitchSlots> = {
  root: 'fui-ThemeSwitch',
}

/**
 * Apply styling to the ThemeSwitch slots based on the state
 */
export const useThemeSwitchStyles = (state: ThemeSwitchState): ThemeSwitchState => {
  state.root.className = mergeClasses(themeSwitchClassNames.root, state.root.className)
  return state
}
