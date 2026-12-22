import { TinyColor } from "@ctrl/tinycolor"

import { SmartColorPickerValue, SmartColorPickerValueInput } from "../components/SmartColorPicker/SmartColorPicker.types"
import { getTokenCssValue } from "./getTokenCssValue"

export const getColorState = (value: SmartColorPickerValueInput, colorState: SmartColorPickerValue, themeClassName: string, forceType?: 'solid' | 'gradient'): SmartColorPickerValue => {

    const newColors: SmartColorPickerValue = {
        solid: value?.solid ? {
                color: (value.solid.token && !value.solid.color && new TinyColor(getTokenCssValue(themeClassName, value.solid.token) || '').isValid) ? 
                    new TinyColor(getTokenCssValue(themeClassName, value.solid.token) || '').toHsv()
                    : 
                    value?.solid?.color ?? colorState?.solid?.color,
                token: value?.solid?.token ?? colorState?.solid?.token
            }
            : 
            colorState.solid,
        gradient: {
            colors: (value?.gradient?.colors || colorState.gradient?.colors)?.map((item, index) => ({
                color: (item.token && !item.color && new TinyColor(getTokenCssValue(themeClassName, item.token) || '').isValid) ? 
                    new TinyColor(getTokenCssValue(themeClassName, item.token) || '').toHsv()
                    : 
                    item.color,
                stop: item.stop,
                token: item.token || ''
            })),
            angle: value?.gradient?.angle ?? colorState.gradient.angle,
            activeIndex: value?.gradient?.activeIndex ?? colorState.gradient.activeIndex
        },
        type: forceType ??value?.type ?? colorState.type
    }

    return newColors
}