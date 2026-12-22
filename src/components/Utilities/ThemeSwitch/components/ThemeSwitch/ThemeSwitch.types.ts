import type { ComponentState, Slot, Switch, SwitchProps } from '@fluentui/react-components'

export type ThemeSwitchSlots = {
  /** The Switch */
  root: NonNullable<Slot<typeof Switch>>;
}

/**
 * Like Fluent Switch: `checked` means dark theme.
 */
export type ThemeSwitchProps = SwitchProps

export type ThemeSwitchState = ComponentState<ThemeSwitchSlots>
