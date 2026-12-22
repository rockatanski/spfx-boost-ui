import * as React from 'react'

import { Input } from '@fluentui/react-components'
import { mergeCallbacks, slot, useControllableState } from '@fluentui/react-utilities'
import { TinyColor } from '@ctrl/tinycolor'

import { ColorHexInputProps, ColorHexInputState } from './ColorHexInput.types'

const COMPLETE_HEX = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{4}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/
const FULL_HEX = /^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$/
const PARTIAL_HEX = /^#[0-9A-Fa-f]{0,8}$/

/** #RRGGBB, or #RRGGBBAA when the color is transparent */
const toHex = (color: string | undefined): string => {
    if (!color) return ''
    const tc = new TinyColor(color)
    if (!tc.isValid) return ''
    return (tc.getAlpha() < 1 ? tc.toHex8String() : tc.toHexString()).toUpperCase()
}

export const useColorHexInput = (props: ColorHexInputProps, ref: React.Ref<HTMLInputElement>): ColorHexInputState => {
    const { value: controlledValue, defaultValue, onChange, onBlur, onKeyDown, ...inputProps } = props

    const [value, setValue] = useControllableState<string>({ state: controlledValue, defaultState: defaultValue, initialState: '' })
    /** Text while typing (may be incomplete) */
    const [draft, setDraft] = React.useState<string>()

    React.useEffect(() => setDraft(undefined), [value])

    const commit = (ev: React.SyntheticEvent, hex: string) => {
        const next = toHex(hex)
        setDraft(undefined)
        if (next === toHex(value)) return
        setValue(next)
        onChange?.(ev, { value: next })
    }

    const root = slot.always<ColorHexInputState['root']>(
        {
            ref,
            placeholder: '#RRGGBBAA',
            ...inputProps,
            value: draft ?? toHex(value),
            onChange: (ev: React.ChangeEvent<HTMLInputElement>, data: { value: string }) => {
                if (!PARTIAL_HEX.test(data.value) && data.value !== '') return
                if (FULL_HEX.test(data.value)) commit(ev, data.value)
                else setDraft(data.value)
            },
            onBlur: mergeCallbacks((ev: React.FocusEvent<HTMLInputElement>) => {
                if (draft !== undefined && COMPLETE_HEX.test(draft)) commit(ev, draft)
                else setDraft(undefined)
            }, onBlur),
            onKeyDown: mergeCallbacks((ev: React.KeyboardEvent<HTMLInputElement>) => {
                if (ev.key === 'Enter' && draft !== undefined && COMPLETE_HEX.test(draft)) commit(ev, draft)
                if (ev.key === 'Escape') setDraft(undefined)
            }, onKeyDown),
        },
        { elementType: Input },
    )

    return { components: { root: Input }, root }
}
