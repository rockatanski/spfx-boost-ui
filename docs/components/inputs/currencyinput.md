# CurrencyInput

Amount with currency, based on the Fluent UI v9 `Input`. The currency symbol stands where the locale writes it (`Intl.NumberFormat.formatToParts`), as `contentBefore` or `contentAfter`; `symbolPosition` overrides it. `format` takes `Intl.NumberFormat` options (decimals, `currencyDisplay`, grouping). While typing the field shows the plain number, on leaving it the formatted amount. ArrowUp/ArrowDown change the amount by `step`. Value is a `number` (or `null` when empty). Locale defaults to the regional settings of the SharePoint site.

```tsx
import { CurrencyInput } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/inputs-currencyinput--default)

## Examples

### Default


![CurrencyInput: Default](../../images/inputs/currencyinput/default.png)

```tsx
<CurrencyInput locale="de-DE" defaultValue={1234.5} />
```

### Empty


![CurrencyInput: Empty](../../images/inputs/currencyinput/empty.png)

```tsx
<CurrencyInput locale="de-DE" placeholder="0,00" />
```

### Currencies


![CurrencyInput: Currencies](../../images/inputs/currencyinput/currencies.png)

```tsx
<>
  <CurrencyInput locale="de-DE" currency="EUR" defaultValue={1234.5} />
  <CurrencyInput locale="pl-PL" currency="PLN" defaultValue={1234.5} />
  <CurrencyInput locale="de-CH" currency="CHF" defaultValue={1234.5} />
  <CurrencyInput locale="en-US" currency="USD" defaultValue={1234.5} />
  <CurrencyInput locale="en-US" currency="EUR" defaultValue={1234.5} />
</>
```

### Symbol position


![CurrencyInput: Symbol position](../../images/inputs/currencyinput/symbol-position.png)

```tsx
<>
  <CurrencyInput locale="de-DE" defaultValue={1234.5} />
  <CurrencyInput locale="de-DE" symbolPosition="before" defaultValue={1234.5} />
  <CurrencyInput
    locale="en-US"
    currency="USD"
    symbolPosition="after"
    defaultValue={1234.5}
  />
</>
```

### Formats


![CurrencyInput: Formats](../../images/inputs/currencyinput/formats.png)

```tsx
<>
  <CurrencyInput
    locale="de-DE"
    format={{
      currencyDisplay: 'code',
    }}
    defaultValue={1234.5}
  />
  <CurrencyInput
    locale="de-DE"
    format={{
      currencyDisplay: 'name',
    }}
    defaultValue={1234.5}
  />
  <CurrencyInput
    locale="de-DE"
    format={{
      minimumFractionDigits: 0,
      maximumFractionDigits: 4,
    }}
    defaultValue={1234.5678}
  />
  <CurrencyInput
    locale="de-DE"
    format={{
      useGrouping: false,
    }}
    defaultValue={1234567.5}
  />
</>
```

### Controlled


![CurrencyInput: Controlled](../../images/inputs/currencyinput/controlled.png)

```tsx
const [value, setValue] = React.useState(1234.5)

<CurrencyInput
  locale="de-DE"
  value={value}
  onChange={(ev, data) => setValue(data.value)}
/>
```

### Min and max


![CurrencyInput: Min and max](../../images/inputs/currencyinput/min-and-max.png)

```tsx
<CurrencyInput locale="de-DE" defaultValue={50} min={0} max={100} step={10} />
```

### No decimals


![CurrencyInput: No decimals](../../images/inputs/currencyinput/no-decimals.png)

```tsx
<CurrencyInput
  locale="de-DE"
  format={{ maximumFractionDigits: 0 }}
  defaultValue={1200}
/>
```

### Sizes


![CurrencyInput: Sizes](../../images/inputs/currencyinput/sizes.png)

```tsx
<>
  {['small', 'medium', 'large'].map((size) => (
    <CurrencyInput key={size} locale="de-DE" size={size} defaultValue={99.9} />
  ))}
</>
```

### Appearance


![CurrencyInput: Appearance](../../images/inputs/currencyinput/appearance.png)

```tsx
<>
  {['outline', 'underline', 'filled-darker', 'filled-lighter'].map((appearance) => (
    <CurrencyInput
      key={appearance}
      locale="de-DE"
      appearance={appearance}
      defaultValue={99.9}
    />
  ))}
</>
```

### Disabled


![CurrencyInput: Disabled](../../images/inputs/currencyinput/disabled.png)

```tsx
<CurrencyInput locale="de-DE" disabled defaultValue={1234.5} />
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `root` | `Slot` |  | Wrapper element which visually appears to be the input and is used for borders, focus styling, etc. (A wrapper is needed to properly position `contentBefore` and `contentAfter` relative to `input`.) The root slot receives the `className` and `style` specified directly on the `<Input>`. All other top-level native props will be applied to the primary slot, `input`. |
| `input` | `Slot` |  | The actual `<input>` element. `type="text"` will be automatically applied unless overridden. This is the "primary" slot, so native props specified directly on the `<Input>` will go here (except `className` and `style`, which go to the `root` slot). The top-level `ref` will also go here. |
| `size` | `"small" \| "medium" \| "large"` | `'medium'` | Size of the input (changes the font size and spacing). |
| `appearance` | `enum` | `'outline'` | Controls the colors and borders of the input. |
| `value` | `number` |  | Amount, controlled |
| `defaultValue` | `number` |  | Amount, uncontrolled |
| `onChange` | `(ev: CurrencyInputChangeEvent, data: CurrencyInputOnChangeData) => ...` |  | Called on leaving the field, on Enter and on ArrowUp/ArrowDown when the amount changed |
| `currency` | `string` | `'EUR'` | ISO 4217 currency code |
| `locale` | `string` |  | Locale for formatting and typing (e.g. "de-DE"). Defaults to the regional settings of the SharePoint site, then the browser language |
| `format` | `CurrencyFormatOptions` |  | Intl.NumberFormat options, e.g. `{ minimumFractionDigits: 0, maximumFractionDigits: 2 }`, `{ currencyDisplay: 'code' }` ("EUR"), `{ currencyDisplay: 'name' }` ("Euro"), `{ useGrouping: false }`, `{ currencySign: 'accounting' }`. Decimals default to the currency (2 for EUR, 0 for JPY); the value is rounded to `maximumFractionDigits`. |
| `symbolPosition` | `CurrencySymbolPosition` | `'auto'` | Position of the currency symbol, `auto` follows the locale |
| `min` | `number` |  | Smallest amount |
| `max` | `number` |  | Largest amount |
| `step` | `number` | `1` | Step for ArrowUp/ArrowDown (with Shift: ×10) |

`*` required. Fluent UI v9 props of the underlying component are passed through.
