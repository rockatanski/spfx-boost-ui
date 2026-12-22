/** @jsxRuntime automatic */
/** @jsxImportSource @fluentui/react-jsx-runtime */

import * as React from 'react'

import { ForwardRefComponent, mergeClasses, tokens, Tooltip } from '@fluentui/react-components'
import { assertSlots } from '@fluentui/react-utilities'

import { ThemeColorPickerProps, ThemeColorPickerSlots } from './ThemeColorPicker.types'
import { useThemeColorPicker } from './useThemeColorPicker'
import { themeColorPickerSwatchClassName, useThemeColorPickerStyles, useThemeColorPickerSwatchStyles } from './useThemeColorPickerStyles.styles'

/** Swatches of the Fluent UI theme colors. The value is the token name, so the color follows light and dark theme. */
export const ThemeColorPicker: ForwardRefComponent<ThemeColorPickerProps> = React.forwardRef((props, ref) => {
    const state = useThemeColorPicker(props, ref)
    useThemeColorPickerStyles(state)
    const classes = useThemeColorPickerSwatchStyles()

    assertSlots<ThemeColorPickerSlots>(state)

    return (
        <state.root>
            {state.colors.map((colorName) => {
                const label = colorName.replace('colorPalette', '').replace('color', '')
                return (
                    <Tooltip key={colorName} content={label} relationship="label" hideDelay={0}>
                        <button
                            type="button"
                            role="option"
                            aria-selected={state.value === colorName}
                            data-selected={state.value === colorName ? 'true' : 'false'}
                            className={mergeClasses(themeColorPickerSwatchClassName, classes.button)}
                            style={{ backgroundColor: (tokens as Record<string, string>)[colorName] }}
                            onClick={(ev) => state.select(ev, colorName)}
                        />
                    </Tooltip>
                )
            })}
        </state.root>
    )
})

ThemeColorPicker.displayName = 'ThemeColorPicker'
