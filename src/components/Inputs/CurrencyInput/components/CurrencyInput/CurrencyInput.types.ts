import type * as React from 'react'
import type { ComponentState, Input, InputProps, Slot } from '@fluentui/react-components'

import type { CurrencyFormatOptions, CurrencySymbolPosition } from '@/utilities/Number/formatCurrencyParts'

export type CurrencyInputSlots = {
  /** The Fluent UI Input, the symbol is its `contentBefore` or `contentAfter` */
  root: NonNullable<Slot<typeof Input>>;
}

export type CurrencyInputChangeEvent = React.FocusEvent<HTMLInputElement> | React.KeyboardEvent<HTMLInputElement>

export type CurrencyInputOnChangeData = {
  /** The amount, null when the field is empty */
  value: number | null;
}

/**
 * Amount with currency, based on the Fluent UI v9 Input (accepts its props: size, appearance, placeholder, ...).
 * The currency symbol stands before or after the amount, as the locale writes it. While typing the field shows
 * the plain number ("1234,5"), on leaving it the formatted amount ("1.234,50"). `value` is always a number.
 */
export type CurrencyInputProps = Omit<InputProps, 'value' | 'defaultValue' | 'onChange' | 'type' | 'min' | 'max' | 'step' | 'contentBefore' | 'contentAfter'> & {
  /** Amount, controlled */
  value?: number | null;
  /** Amount, uncontrolled */
  defaultValue?: number | null;
  /** Called on leaving the field, on Enter and on ArrowUp/ArrowDown when the amount changed */
  onChange?: (ev: CurrencyInputChangeEvent, data: CurrencyInputOnChangeData) => void;
  /**
   * ISO 4217 currency code
   * @default 'EUR'
   */
  currency?: string;
  /**
   * Locale for formatting and typing (e.g. "de-DE"). Defaults to the regional settings of the SharePoint site, then the browser language
   */
  locale?: string;
  /**
   * Intl.NumberFormat options, e.g. `{ minimumFractionDigits: 0, maximumFractionDigits: 2 }`,
   * `{ currencyDisplay: 'code' }` ("EUR"), `{ currencyDisplay: 'name' }` ("Euro"), `{ useGrouping: false }`, `{ currencySign: 'accounting' }`.
   * Decimals default to the currency (2 for EUR, 0 for JPY); the value is rounded to `maximumFractionDigits`.
   */
  format?: CurrencyFormatOptions;
  /**
   * Position of the currency symbol, `auto` follows the locale
   * @default 'auto'
   */
  symbolPosition?: CurrencySymbolPosition;
  /** Smallest amount */
  min?: number;
  /** Largest amount */
  max?: number;
  /**
   * Step for ArrowUp/ArrowDown (with Shift: ×10)
   * @default 1
   */
  step?: number;
}

export type CurrencyInputState = ComponentState<CurrencyInputSlots>
