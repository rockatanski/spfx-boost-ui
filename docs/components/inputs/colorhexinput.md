# ColorHexInput

Text field for a hex color with live validation.

```tsx
import { ColorHexInput } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/inputs-colorhexinput--default)

## Examples

### Default


![ColorHexInput: Default](../../images/inputs/colorhexinput/default.png)

```tsx
<ColorHexInput defaultValue="#0f6cbd" />
```

### Sizes


![ColorHexInput: Sizes](../../images/inputs/colorhexinput/sizes.png)

```tsx
<>
  {['small', 'medium', 'large'].map((size) => (
    <ColorHexInput key={size} size={size} defaultValue="#0f6cbd" />
  ))}
</>
```

### Appearance


![ColorHexInput: Appearance](../../images/inputs/colorhexinput/appearance.png)

```tsx
<>
  {['outline', 'underline', 'filled-darker', 'filled-lighter'].map((appearance) => (
    <ColorHexInput key={appearance} appearance={appearance} defaultValue="#0f6cbd" />
  ))}
</>
```

### Disabled


![ColorHexInput: Disabled](../../images/inputs/colorhexinput/disabled.png)

```tsx
<ColorHexInput defaultValue="#0f6cbd" disabled />
```

### Controlled


![ColorHexInput: Controlled](../../images/inputs/colorhexinput/controlled.png)

```tsx
const [value, setValue] = React.useState('#0f6cbd80')

<ColorHexInput value={value} onChange={(ev, data) => setValue(data.value)} />
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `root` | `Slot` |  | Wrapper element which visually appears to be the input and is used for borders, focus styling, etc. (A wrapper is needed to properly position `contentBefore` and `contentAfter` relative to `input`.) The root slot receives the `className` and `style` specified directly on the `<Input>`. All other top-level native props will be applied to the primary slot, `input`. |
| `input` | `Slot` |  | The actual `<input>` element. `type="text"` will be automatically applied unless overridden. This is the "primary" slot, so native props specified directly on the `<Input>` will go here (except `className` and `style`, which go to the `root` slot). The top-level `ref` will also go here. |
| `size` | `"small" \| "medium" \| "large"` | `'medium'` | Size of the input (changes the font size and spacing). |
| `type` | `enum` | `'text'` | An input can have different text-based [types](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/Input#input_types) based on the type of value the user will enter. Note that no custom styling is currently applied for alternative types, and some types may activate browser-default styling which does not match the Fluent design language. (For non-text-based types such as `button` or `checkbox`, use the appropriate component or an `<input>` element instead.) |
| `appearance` | `"underline" \| "filled-darker" \| "filled-lighter" \| "outline"` | `'outline'` | Controls the colors and borders of the input. |
| `contentBefore` | `Slot` |  | Element before the input text, within the input border |
| `contentAfter` | `Slot` |  | Element after the input text, within the input border |
| `value` | `string` |  | Any CSS color (shown as hex), controlled |
| `defaultValue` | `string` |  | Start color, uncontrolled |
| `onChange` | `(ev: SyntheticEvent<Element, Event>, data: ColorHexInputOnChangeDat...` |  | Called with a complete hex code (on typing 6/8 digits, on Enter and on blur) |

`*` required. Fluent UI v9 props of the underlying component are passed through.
