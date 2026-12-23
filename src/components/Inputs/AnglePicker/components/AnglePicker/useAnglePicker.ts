import * as React from 'react'

import { Input, useFluent } from '@fluentui/react-components'
import { getIntrinsicElementProps, slot, useControllableState, useEventCallback, useMergedRefs } from '@fluentui/react-utilities'

import { AnglePickerProps, AnglePickerState } from './AnglePicker.types'
import boostUiStrings from 'BoostUiStrings'

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))
const norm = (angle: number) => {
    const a = angle % 360
    return a < 0 ? a + 360 : a
}

export const useAnglePicker = (props: AnglePickerProps, ref: React.Ref<HTMLDivElement>): AnglePickerState => {
    const {
        value: controlledValue,
        defaultValue,
        onChange,
        size = 220,
        step = 1,
        showInput = true,
        thumbSize = 18,
        marks = [0, 90, 180, 270],
        disabled = false,
        showLabels = true,
        showTicks = true,
        minorTickStep = 5,
        majorTickEvery = 30,
        showThumbLine = true,
        ...rootProps
    } = props

    const [value, setValue] = useControllableState<number>({ state: controlledValue, defaultState: defaultValue, initialState: 0 })
    const { targetDocument } = useFluent()
    const dialRef = React.useRef<HTMLDivElement>(null)
    /** pointer (finger) that drags the thumb, others are ignored */
    const pointerIdRef = React.useRef<number>()
    /** text of the input while typing, so it can be emptied */
    const [draft, setDraft] = React.useState<string>()

    const change = (ev: React.SyntheticEvent | Event, next: number) => {
        if (next === value) return
        setValue(next)
        onChange?.(ev, { value: next })
    }

    const onPointerMove = useEventCallback((ev: PointerEvent) => {
        if (ev.pointerId !== pointerIdRef.current) return
        ev.preventDefault()
        const rect = dialRef.current?.getBoundingClientRect()
        if (!rect) return
        const deg = norm((Math.atan2(ev.clientY - (rect.top + rect.height / 2), ev.clientX - (rect.left + rect.width / 2)) * 180) / Math.PI + 90)
        change(ev, clamp(Math.round(deg / step) * step, 0, 359))
    })

    const stopDragging = React.useCallback(() => {
        pointerIdRef.current = undefined
        targetDocument?.removeEventListener('pointermove', onPointerMove)
        targetDocument?.removeEventListener('pointerup', onPointerUp)
        targetDocument?.removeEventListener('pointercancel', onPointerUp)
    }, [targetDocument])

    // pointercancel: the browser took over the touch (e.g. a system gesture), there is no pointerup then
    const onPointerUp = useEventCallback((ev: PointerEvent) => {
        if (ev.pointerId === pointerIdRef.current) stopDragging()
    })

    React.useEffect(() => stopDragging, [stopDragging])

    const onDialPointerDown = (ev: React.PointerEvent<HTMLDivElement>) => {
        ev.stopPropagation()
        ev.preventDefault()
        if (disabled || pointerIdRef.current !== undefined) return
        pointerIdRef.current = ev.pointerId
        setDraft(undefined)
        onPointerMove(ev.nativeEvent)
        targetDocument?.addEventListener('pointermove', onPointerMove)
        targetDocument?.addEventListener('pointerup', onPointerUp)
        targetDocument?.addEventListener('pointercancel', onPointerUp)
    }

    const onDialKeyDown = (ev: React.KeyboardEvent<HTMLDivElement>) => {
        if (disabled) return
        const deltas: Record<string, number> = { ArrowUp: step, ArrowRight: step, ArrowDown: -step, ArrowLeft: -step, PageUp: 15, PageDown: -15 }
        if (ev.key in deltas) {
            ev.preventDefault()
            change(ev, norm(value + deltas[ev.key]))
        } else if (ev.key === 'Home' || ev.key === 'End') {
            ev.preventDefault()
            change(ev, ev.key === 'Home' ? 0 : 359)
        }
    }

    const dial = slot.always(props.dial, {
        defaultProps: {
            role: 'slider',
            'aria-label': boostUiStrings.AnglePicker.angle,
            'aria-valuemin': 0,
            'aria-valuemax': 359,
            'aria-valuenow': Math.round(value),
            'aria-disabled': disabled || undefined,
            tabIndex: disabled ? -1 : 0,
        },
        elementType: 'div',
    })
    dial.ref = useMergedRefs(dial.ref, dialRef)
    dial.onPointerDown = onDialPointerDown
    dial.onKeyDown = onDialKeyDown
    dial.style = {
        width: size,
        height: size,
        ['--fui-AnglePicker__thumb--size' as string]: `${thumbSize}px`,
        ['--fui-AnglePicker__thumb--angle' as string]: `${value}deg`,
        ...dial.style,
    }

    const input = slot.optional(props.input, {
        renderByDefault: showInput,
        defaultProps: {
            value: draft ?? `${Math.round(value)}`,
            inputMode: 'numeric',
            contentAfter: '°',
            disabled,
            'aria-label': boostUiStrings.AnglePicker.angleInDegrees,
            onChange: (ev: React.ChangeEvent<HTMLInputElement>, data: { value: string }) => {
                const parsed = parseInt(data.value)
                setDraft(data.value.trim() === '' ? '' : undefined)
                if (!isNaN(parsed)) change(ev, clamp(parsed, 0, 359))
            },
            onBlur: () => setDraft(undefined),
        },
        elementType: Input,
    })

    return {
        components: { root: 'div', dial: 'div', input: Input },
        root: slot.always(getIntrinsicElementProps('div', { ref, ...rootProps }), { elementType: 'div' }),
        dial,
        input,
        value,
        size,
        thumbSize,
        marks,
        disabled,
        showLabels,
        showTicks,
        minorTickStep,
        majorTickEvery,
        showThumbLine,
    }
}
