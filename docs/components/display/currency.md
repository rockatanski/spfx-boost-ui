# Currency

Amount formatted as currency (read only), e.g. in a form in display mode. Fluent UI v9 `Text`.

```tsx
import { Currency } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/display-currency--default)

## Examples

### Default


![Currency: Default](../../images/display/currency/default.png)

```tsx
<Currency value={1234.5} locale="de-DE" />
```

### Currencies


![Currency: Currencies](../../images/display/currency/currencies.png)

```tsx
<>
  <Currency value={1234.5} locale="de-DE" currency="EUR" />
  <Currency value={1234.5} locale="pl-PL" currency="PLN" />
  <Currency value={1234.5} locale="de-CH" currency="CHF" />
  <Currency value={-1234.5} locale="en-US" currency="USD" />
</>
```

### Formats


![Currency: Formats](../../images/display/currency/formats.png)

```tsx
<>
  <Currency value={1234.5} locale="de-DE" symbolPosition="before" />
  <Currency
    value={1234.5}
    locale="de-DE"
    format={{
      currencyDisplay: 'code',
    }}
  />
  <Currency
    value={1234.5}
    locale="de-DE"
    format={{
      maximumFractionDigits: 0,
    }}
  />
  <Currency
    value={-1234.5}
    locale="en-US"
    currency="USD"
    format={{
      currencySign: 'accounting',
    }}
  />
</>
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `block` | `boolean` | `false` | Applies a block display for the content. |
| `wrap` | `boolean` | `true` | Wraps the text content on white spaces. |
| `size` | `100 \| 200 \| 300 \| 400 \| 500 \| 600 \| 700 \| 800 \| 900 \| 1000` | `300` | Applies font size and line height based on the theme typography tokens. |
| `italic` | `boolean` | `false` | Applies the italic font style to the content. |
| `weight` | `"bold" \| "medium" \| "regular" \| "semibold"` | `regular` | Applies font weight to the content. |
| `underline` | `boolean` | `false` | Applies the underline text decoration to the content. |
| `align` | `"center" \| "end" \| "start" \| "justify"` | `start` | Aligns text based on the parent container. |
| `font` | `"base" \| "monospace" \| "numeric"` | `base` | Applies the font family to the content. |
| `strikethrough` | `boolean` | `false` | Applies the strikethrough text decoration to the content. |
| `truncate` | `boolean` | `false` | Truncate overflowing text for block displays. |
| `value` * | `number` |  | Amount |
| `currency` | `string` | `'EUR'` | ISO 4217 currency code |
| `locale` | `string` |  | Locale (e.g. "de-DE"). Defaults to the regional settings of the SharePoint site, then the browser language |
| `format` | `CurrencyFormatOptions` |  | Intl.NumberFormat options, e.g. `{ maximumFractionDigits: 0 }`, `{ currencyDisplay: 'code' }`, `{ useGrouping: false }`. Decimals default to the currency (2 for EUR, 0 for JPY) |
| `symbolPosition` | `CurrencySymbolPosition` | `'auto'` | Position of the currency symbol, `auto` follows the locale |

`*` required. Fluent UI v9 props of the underlying component are passed through.
