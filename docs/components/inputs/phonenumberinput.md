# PhoneNumberInput

Phone number with country selector and international formatting (libphonenumber).

```tsx
import { PhoneNumberInput } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/inputs-phonenumberinput--default)

## Examples

### Default


![PhoneNumberInput: Default](../../images/inputs/phonenumberinput/default.png)

```tsx
const [value, setValue] = React.useState('')

<PhoneNumberInput
  defaultCountry="DE"
  value={value}
  onChange={(ev, data) => setValue(data.value)}
/>
```

### With Value


![PhoneNumberInput: With Value](../../images/inputs/phonenumberinput/with-value.png)

```tsx
const [value, setValue] = React.useState('+49 30 1234567')

<PhoneNumberInput value={value} onChange={(ev, data) => setValue(data.value)} />
```

### Poland


![PhoneNumberInput: Poland](../../images/inputs/phonenumberinput/poland.png)

```tsx
const [value, setValue] = React.useState('+48 22 123 45 67')

<PhoneNumberInput value={value} onChange={(ev, data) => setValue(data.value)} />
```

### Sizes


![PhoneNumberInput: Sizes](../../images/inputs/phonenumberinput/sizes.png)

```tsx
const [value, setValue] = React.useState('+49 30 1234567')

<>
  {['small', 'medium', 'large'].map((size) => (
    <PhoneNumberInput
      key={size}
      size={size}
      value={value}
      onChange={(ev, data) => setValue(data.value)}
    />
  ))}
</>
```

### Appearance


![PhoneNumberInput: Appearance](../../images/inputs/phonenumberinput/appearance.png)

```tsx
const [value, setValue] = React.useState('+49 30 1234567')

<>
  {['outline', 'underline', 'filled-darker', 'filled-lighter'].map((appearance) => (
    <PhoneNumberInput
      key={appearance}
      appearance={appearance}
      value={value}
      onChange={(ev, data) => setValue(data.value)}
    />
  ))}
</>
```

### Disabled


![PhoneNumberInput: Disabled](../../images/inputs/phonenumberinput/disabled.png)

```tsx
const [value, setValue] = React.useState('+49 30 1234567')

<PhoneNumberInput disabled value={value} onChange={(ev, data) => setValue(data.value)} />
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `root` | `Slot` |  | Wrapper element which visually appears to be the input and is used for borders, focus styling, etc. (A wrapper is needed to properly position `contentBefore` and `contentAfter` relative to `input`.) The root slot receives the `className` and `style` specified directly on the `<Input>`. All other top-level native props will be applied to the primary slot, `input`. |
| `input` | `Omit<ComponentProps<Partial<InputSlots>, "input">, "children" \| "de...` |  | The text field (primary slot: native input props go here) The actual `<input>` element. `type="text"` will be automatically applied unless overridden. This is the "primary" slot, so native props specified directly on the `<Input>` will go here (except `className` and `style`, which go to the `root` slot). The top-level `ref` will also go here. |
| `type` | `enum` | `'text'` | An input can have different text-based [types](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/Input#input_types) based on the type of value the user will enter. Note that no custom styling is currently applied for alternative types, and some types may activate browser-default styling which does not match the Fluent design language. (For non-text-based types such as `button` or `checkbox`, use the appropriate component or an `<input>` element instead.) |
| `appearance` | `enum` | `'outline'` | Controls the colors and borders of the input. |
| `countryPicker` | `Slot` |  |  |
| `contentBefore` | `Slot` |  | Element before the input text, within the input border |
| `contentAfter` | `Slot` |  | Element after the input text, within the input border |
| `size` | `"small" \| "medium" \| "large"` | `'medium'` | Size of the input (changes the font size and spacing). |
| `value` | `string` |  | Phone number, controlled |
| `defaultValue` | `string` |  | Phone number, uncontrolled |
| `onChange` | `(ev: SyntheticEvent<Element, Event>, data: PhoneNumberInputOnChange...` |  |  |
| `defaultCountry` | `string` |  | Country shown while the number has no country code (ISO code, e.g. "DE") |

`*` required. Fluent UI v9 props of the underlying component are passed through.
