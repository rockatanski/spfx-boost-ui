import * as React from 'react'
import { Switch } from '@fluentui/react-components'
import { slot, useControllableState } from '@fluentui/react-utilities'
import { WeatherMoonFilled, WeatherSunnyFilled } from '@fluentui/react-icons'

import { ThemeSwitchProps, ThemeSwitchState } from './ThemeSwitch.types'

/**
 * Create the state required to render ThemeSwitch.
 */
export const useThemeSwitch = (props: ThemeSwitchProps, ref: React.Ref<HTMLInputElement>): ThemeSwitchState => {
  const { checked: controlledChecked, defaultChecked, onChange, indicator, ...rest } = props

  const [checked, setChecked] = useControllableState<boolean>({ state: controlledChecked, defaultState: defaultChecked, initialState: false })

  return {
    components: { root: Switch },
    root: slot.always(
      {
        ref,
        ...rest,
        checked,
        indicator: indicator ?? { children: <div>{checked ? <WeatherMoonFilled /> : <WeatherSunnyFilled />}</div> },
        onChange: (ev, data) => {
          setChecked(data.checked)
          onChange?.(ev, data)
        },
      } as ThemeSwitchState['root'],
      { elementType: Switch }
    ),
  }
}
