import * as React from 'react'

import { useThemeClassName } from '@fluentui/react-components'
import { clamp, getIntrinsicElementProps, mergeCallbacks, slot, useControllableState } from '@fluentui/react-utilities'
import { TinyColor } from '@ctrl/tinycolor'

import type { HsvColor } from '@/utilities/common/types/HsvColor'
import { DefaultSmartColorPickerValue } from '../../utils/DefaultSmartColorPickerValue'
import { getTokenCssValue } from '../../utils/getTokenCssValue'
import { getColorState } from '../../utils/getColorState'
import { SmartColorPickerProps, SmartColorPickerState, SmartColorPickerValue, SmartColorPickerValueInput } from './SmartColorPicker.types'

const STORAGE_KEY = 'colorpicker-styles'

const toHex = (color: HsvColor) => (color.a < 1 ? new TinyColor(color).toHex8String() : new TinyColor(color).toHexString())

const cloneGradient = (gradient: SmartColorPickerValue['gradient']) => ({ ...gradient, colors: gradient.colors.map((c) => ({ ...c })) })

export const useSmartColorPicker = (props: SmartColorPickerProps, ref: React.Ref<HTMLDivElement>): SmartColorPickerState => {
    const {
        value: controlledValue,
        defaultValue,
        onChange,
        type: forceType,
        disabled,
        showThemeColorPicker = true,
        showCopyPaste = true,
        ...rootProps
    } = props

    const themeClassName = useThemeClassName()
    const [pasteAvailable, setPasteAvailable] = React.useState(false)

    const [value, setValueState] = useControllableState<SmartColorPickerValue>({
        state: controlledValue ? getColorState(controlledValue, DefaultSmartColorPickerValue, themeClassName, forceType) : undefined,
        defaultState: defaultValue ? getColorState(defaultValue, DefaultSmartColorPickerValue, themeClassName, forceType) : undefined,
        initialState: DefaultSmartColorPickerValue,
    })

    const setValue = (input: SmartColorPickerValueInput, ev?: React.SyntheticEvent | Event) => {
        const next = getColorState(input, value, themeClassName)
        setValueState(next)
        onChange?.(ev, { value: next })
    }

    const isSolid = value.type === 'solid'
    const active = isSolid ? value.solid : value.gradient.colors[value.gradient.activeIndex]
    const currentColor = active?.color ?? DefaultSmartColorPickerValue.solid.color
    const currentTokenName = active?.token || undefined

    const currentGradient = React.useMemo(
        () => (value.type === 'gradient' ? value.gradient.colors.map((item) => ({ color: item.color, stop: item.stop, data: { token: item.token } })) : []),
        [value.gradient.colors, value.type],
    )

    /** Sets the color (and token) of the solid color or of the active gradient stop */
    const setActiveColor = (ev: React.SyntheticEvent | Event, color: HsvColor, token: string) => {
        if (isSolid) {
            setValue({ solid: { color, token }, type: 'solid' }, ev)
        } else {
            const gradient = cloneGradient(value.gradient)
            gradient.colors[gradient.activeIndex] = { ...gradient.colors[gradient.activeIndex], color, token }
            setValue({ gradient, type: 'gradient' }, ev)
        }
    }

    const onColorChange: SmartColorPickerState['onColorChange'] = (ev, color) => {
        ev.stopPropagation?.()
        setActiveColor(ev, { ...color, a: Number((color.a ?? 1).toFixed(2)) }, '')
    }

    const onHexChange: SmartColorPickerState['onHexChange'] = (ev, hex) => onColorChange(ev, new TinyColor(hex).toHsv())

    const onTokenChange: SmartColorPickerState['onTokenChange'] = (ev, data) => {
        setActiveColor(ev, new TinyColor(getTokenCssValue(themeClassName, data.value)).toHsv(), data.value)
    }

    const onGradientChange: SmartColorPickerState['onGradientChange'] = (ev, data) => {
        setValue({
            gradient: {
                angle: value.gradient.angle,
                colors: data.value.map((item) => ({ color: item.color, stop: item.stop, token: item.data?.token || '' })),
                activeIndex: data.activeIndex ?? value.gradient.activeIndex,
            },
            type: 'gradient',
        }, ev)
    }

    /** Removes the active color stop; only inner stops (not the first or last) can be removed */
    const canRemoveStop = value.type === 'gradient' && value.gradient.activeIndex > 0 && value.gradient.activeIndex < value.gradient.colors.length - 1
    const removeStop = (ev: React.SyntheticEvent) => {
        if (!canRemoveStop) return
        const gradient = cloneGradient(value.gradient)
        gradient.colors.splice(gradient.activeIndex, 1)
        gradient.activeIndex = Math.max(0, gradient.activeIndex - 1)
        setValue({ gradient, type: 'gradient' }, ev)
    }

    const onAngleChange: SmartColorPickerState['onAngleChange'] = (ev, data) => {
        setValue({ gradient: { ...value.gradient, angle: Math.trunc(data.value) }, type: 'gradient' }, ev)
    }

    const copy = () => {
        let css: string
        if (isSolid) {
            css = `s-${value.solid.token ? `var(${value.solid.token})` : toHex(value.solid.color)}`
        } else {
            const stops = value.gradient.colors.map((item) => `${item.token ? `var(${item.token})` : toHex(item.color)} ${item.stop}%`).join(', ')
            css = `g-linear-gradient(${value.gradient.angle}deg, ${stops})`
        }
        sessionStorage.setItem(STORAGE_KEY, css)
        setPasteAvailable(true)
    }

    const paste = (ev: React.SyntheticEvent) => {
        const copied = sessionStorage.getItem(STORAGE_KEY)
        if (!copied) return
        const text = copied.slice(2)
        const readColor = (part: string) => (part.startsWith('var(') ? new TinyColor(getTokenCssValue(themeClassName, part)) : new TinyColor(part))
        const readToken = (part: string) => (part.startsWith('var(') ? part.slice(4, part.lastIndexOf(')')) : '')

        if (copied.startsWith('s-')) {
            const color = readColor(text)
            if (color.isValid) setValue({ solid: { color: color.toHsv(), token: readToken(text) }, type: 'solid' }, ev)
        } else {
            const match = text.match(/linear-gradient\((\d+)deg,\s*(.+)\)/i)
            if (match) {
                const colors = match[2].split(',').map((stop) => {
                    const [part, position] = stop.trim().split(' ')
                    const color = readColor(part)
                    return { color: color.isValid ? color.toHsv() : { h: 0, s: 0, v: 0, a: 1 }, stop: position ? parseFloat(position) : 0, token: readToken(part) }
                })
                setValue({ gradient: { angle: parseInt(match[1], 10), colors, activeIndex: clamp(value.gradient.activeIndex, 0, colors.length - 1) }, type: 'gradient' }, ev)
            }
        }
        sessionStorage.removeItem(STORAGE_KEY)
        setPasteAvailable(false)
    }

    /** Paste is only offered when the copied value fits the allowed type */
    const onMouseEnter = (_ev: React.MouseEvent<HTMLDivElement>) => {
        const text = sessionStorage.getItem(STORAGE_KEY)
        const fits = !!text && !(forceType === 'solid' && !text.startsWith('s-')) && !(forceType === 'gradient' && !text.startsWith('g-'))
        setPasteAvailable(fits)
    }

    const root = slot.always(getIntrinsicElementProps('div', { ref, ...rootProps }), { elementType: 'div' })
    root.onMouseEnter = mergeCallbacks(onMouseEnter, root.onMouseEnter)

    return {
        components: { root: 'div' },
        root,
        value,
        type: forceType,
        disabled,
        showThemeColorPicker,
        showCopyPaste,
        currentColor,
        currentTokenName,
        currentTokenTitle: currentTokenName ? currentTokenName.replace('colorPalette', '').replace('color', '') : '',
        currentGradient,
        pasteAvailable,
        setValue,
        onColorChange,
        onHexChange,
        onGradientChange,
        canRemoveStop,
        removeStop,
        onTokenChange,
        onAngleChange,
        copy,
        paste,
    }
}
