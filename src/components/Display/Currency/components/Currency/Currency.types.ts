import type { ComponentProps, ComponentState, Slot, Text } from '@fluentui/react-components'

import type { CurrencyFormatOptions, CurrencySymbolPosition } from '@/utilities/Number/formatCurrencyParts'

export type CurrencySlots = {
  /** The formatted amount */
  root: NonNullable<Slot<typeof Text>>;
}

export type CurrencyProps = ComponentProps<Partial<CurrencySlots>> & {
  /** Amount */
  value: number | null | undefined;
  /**
   * ISO 4217 currency code
   * @default 'EUR'
   */
  currency?: string;
  /** Locale (e.g. "de-DE"). Defaults to the regional settings of the SharePoint site, then the browser language */
  locale?: string;
  /**
   * Intl.NumberFormat options, e.g. `{ maximumFractionDigits: 0 }`, `{ currencyDisplay: 'code' }`, `{ useGrouping: false }`.
   * Decimals default to the currency (2 for EUR, 0 for JPY)
   */
  format?: CurrencyFormatOptions;
  /**
   * Position of the currency symbol, `auto` follows the locale
   * @default 'auto'
   */
  symbolPosition?: CurrencySymbolPosition;
}

export type CurrencyState = ComponentState<CurrencySlots>
