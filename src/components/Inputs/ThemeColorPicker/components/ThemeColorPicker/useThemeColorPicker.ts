import * as React from 'react'

import { getIntrinsicElementProps, slot, useControllableState } from '@fluentui/react-utilities'

import { DEFAULT_COLOR_THEMES } from '../../utils/DEFAULT_COLOR_THEMES'
import { ThemeColorPickerProps, ThemeColorPickerState } from './ThemeColorPicker.types'
import boostUiStrings from 'BoostUiStrings'

export const useThemeColorPicker = (props: ThemeColorPickerProps, ref: React.Ref<HTMLDivElement>): ThemeColorPickerState => {
    const { value: controlledValue, defaultValue, onChange, colors = DEFAULT_COLOR_THEMES, ...rootProps } = props

    const [value, setValue] = useControllableState<string | undefined>({ state: controlledValue, defaultState: defaultValue, initialState: undefined })

    const select = (ev: React.MouseEvent<HTMLButtonElement>, color: string) => {
        setValue(color)
        onChange?.(ev, { value: color })
    }

    return {
        components: { root: 'div' },
        root: slot.always(getIntrinsicElementProps('div', { ref, role: 'listbox', 'aria-label': boostUiStrings.ThemeColorPicker.label, ...rootProps }), { elementType: 'div' }),
        value,
        colors,
        select,
    }
}
