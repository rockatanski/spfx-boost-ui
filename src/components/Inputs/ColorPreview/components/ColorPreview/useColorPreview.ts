import * as React from 'react'

import { getIntrinsicElementProps, slot, useControllableState } from '@fluentui/react-utilities'

import { ColorHexInput } from '../../../ColorHexInput'
import { TRANSPARENT_PATTERN_URL } from '../../../../../styles/transparentPattern'
import { ColorPreviewProps, ColorPreviewState } from './ColorPreview.types'
import boostUiStrings from 'BoostUiStrings'

export const useColorPreview = (props: ColorPreviewProps, ref: React.Ref<HTMLDivElement>): ColorPreviewState => {
    const { value: controlledValue, defaultValue, onChange, title, disabled, ...rootProps } = props

    const [value, setValue] = useControllableState<string>({ state: controlledValue, defaultState: defaultValue, initialState: '' })
    const hasColor = !!value && value.trim() !== ''
    const showText = !!title || !!disabled

    const text = title
        || (hasColor && value.startsWith('linear') && boostUiStrings.ColorPreview.linearGradient)
        || (hasColor && value.startsWith('radial') && boostUiStrings.ColorPreview.radialGradient)
        || value

    const swatch = slot.always(props.swatch, { elementType: 'div' })
    if (hasColor) {
        // the color on top of a checkerboard, so transparency is visible
        const layer = /gradient\(/.test(value) ? value : `linear-gradient(${value}, ${value})`
        swatch.style = { backgroundImage: `${layer}, url("${TRANSPARENT_PATTERN_URL}")`, ...swatch.style }
    }

    return {
        components: { root: 'div', swatch: 'div', label: 'span', hexInput: ColorHexInput },
        root: slot.always(getIntrinsicElementProps('div', { ref, ...rootProps }), { elementType: 'div' }),
        swatch,
        label: slot.optional(props.label, { renderByDefault: showText, defaultProps: { children: text, title: text }, elementType: 'span' }),
        hexInput: slot.optional(props.hexInput, {
            renderByDefault: !showText,
            defaultProps: {
                value,
                onChange: (ev: React.SyntheticEvent, data: { value: string }) => {
                    setValue(data.value)
                    onChange?.(ev, data)
                },
            },
            elementType: ColorHexInput,
        }),
        value,
        hasColor,
    }
}
