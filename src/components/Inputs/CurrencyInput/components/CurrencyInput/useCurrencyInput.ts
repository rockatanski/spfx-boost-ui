import * as React from 'react'
import { Input } from '@fluentui/react-components'
import type { InputProps } from '@fluentui/react-components'
import { mergeCallbacks, slot, useControllableState } from '@fluentui/react-utilities'

import { formatCurrencyParts, formatEditableNumber, getCurrencyFractionDigits } from '@/utilities/Number/formatCurrencyParts'
import { parseLocalNumber } from '@/utilities/Number/parseLocalNumber'
import { getSiteLanguage } from '@/utilities/window/getSiteLanguage'

import type { CurrencyInputChangeEvent, CurrencyInputProps, CurrencyInputState } from './CurrencyInput.types'

const clamp = (value: number, min?: number, max?: number) => {
  if (min !== undefined && value < min) return min
  if (max !== undefined && value > max) return max
  return value
}

/**
 * Create the state required to render CurrencyInput.
 */
export const useCurrencyInput = (props: CurrencyInputProps, ref: React.Ref<HTMLInputElement>): CurrencyInputState => {
  const {
    value: controlledValue,
    defaultValue,
    onChange,
    currency = 'EUR',
    locale: localeProp,
    format,
    symbolPosition = 'auto',
    min,
    max,
    step = 1,
    onFocus,
    onBlur,
    onKeyDown,
    ...rest
  } = props

  const locale = localeProp || getSiteLanguage()

  const [value, setValue] = useControllableState<number | null>({ state: controlledValue, defaultState: defaultValue, initialState: null })
  const current = value === undefined || value === null || isNaN(value) ? null : value

  // text while the field has focus, null when not editing
  const [editText, setEditText] = React.useState<string | null>(null)

  const options = { currency, format, symbolPosition }
  const parts = formatCurrencyParts(current, locale, options)
  const fractionDigits = getCurrencyFractionDigits(locale, options)

  const commit = (ev: CurrencyInputChangeEvent, next: number | null) => {
    if (next !== null) next = clamp(Number(next.toFixed(fractionDigits)), min, max)
    if (next === current) return current
    setValue(next)
    onChange?.(ev, { value: next })
    return next
  }

  const commitText = (ev: CurrencyInputChangeEvent, text: string) => {
    const typed = parseLocalNumber(text, locale)
    return commit(ev, typed === null ? null : isNaN(typed) ? current : typed)
  }

  const handleFocus = (ev: React.FocusEvent<HTMLInputElement>) => {
    setEditText(formatEditableNumber(current, locale))
  }

  const handleBlur = (ev: React.FocusEvent<HTMLInputElement>) => {
    if (editText !== null) commitText(ev, editText)
    setEditText(null)
  }

  const handleKeyDown = (ev: React.KeyboardEvent<HTMLInputElement>) => {
    if (ev.key === 'Enter') {
      const next = commitText(ev, editText ?? '')
      setEditText(formatEditableNumber(next, locale))
    } else if (ev.key === 'ArrowUp' || ev.key === 'ArrowDown') {
      ev.preventDefault()
      const typed = editText === null ? current : parseLocalNumber(editText, locale)
      const base = typed === null || isNaN(typed) ? 0 : typed
      const delta = (ev.shiftKey ? step * 10 : step) * (ev.key === 'ArrowUp' ? 1 : -1)
      const next = commit(ev, base + delta)
      setEditText(formatEditableNumber(next, locale))
    } else if (ev.key === 'Escape' && editText !== null) {
      setEditText(formatEditableNumber(current, locale))
    }
  }

  const handleChange: InputProps['onChange'] = (_ev, data) => setEditText(data.value)

  const symbol = parts.symbol || undefined

  return {
    components: { root: Input },
    root: slot.always(
      {
        ref,
        inputMode: fractionDigits > 0 ? 'decimal' : 'numeric',
        'aria-valuemin': min,
        'aria-valuemax': max,
        'aria-valuenow': current ?? undefined,
        ...rest,
        type: 'text',
        value: editText ?? parts.number,
        contentBefore: parts.position === 'before' ? symbol : undefined,
        contentAfter: parts.position === 'after' ? symbol : undefined,
        onChange: handleChange,
        onFocus: mergeCallbacks(handleFocus, onFocus),
        onBlur: mergeCallbacks(handleBlur, onBlur),
        onKeyDown: mergeCallbacks(handleKeyDown, onKeyDown),
      } as CurrencyInputState['root'],
      { elementType: Input }
    ),
  }
}
