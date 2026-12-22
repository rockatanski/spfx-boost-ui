# CountryPicker

Button with flag that opens a searchable country list. Used by `PhoneNumberInput`.

```tsx
import { CountryPicker } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/pickers-countrypicker--default)

## Examples

### Default


![CountryPicker: Default](../../images/pickers/countrypicker/default.png)

```tsx
<CountryPicker defaultSelectedOptions={['DE']} />
```

### Appearance


![CountryPicker: Appearance](../../images/pickers/countrypicker/appearance.png)

```tsx
<>
  <CountryPicker appearance={appearance} defaultSelectedOptions={['PL']} />
</>
```

### Sizes


![CountryPicker: Sizes](../../images/pickers/countrypicker/sizes.png)

```tsx
<>
  <CountryPicker size={size} defaultSelectedOptions={['AT']} />
</>
```

### Disabled


![CountryPicker: Disabled](../../images/pickers/countrypicker/disabled.png)

```tsx
<CountryPicker defaultSelectedOptions={['CH']} disabled />
```

### Open


![CountryPicker: Open](../../images/pickers/countrypicker/open.png)

```tsx
<CountryPicker defaultSelectedOptions={['PL']} />
```

### Name only (labelType)


![CountryPicker: Name only (labelType)](../../images/pickers/countrypicker/name-only-labeltype.png)

```tsx
<CountryPicker defaultSelectedOptions={['PL']} labelType="name" />
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"small" \| "medium" \| "large"` | `'medium'` | A button supports different sizes. |
| `icon` | `Slot` |  | Icon that renders either before or after the `children` as specified by the `iconPosition` prop. |
| `appearance` | `"transparent" \| "outline" \| "secondary" \| "primary" \| "subtle"` | `'secondary'` | A button can have its content and borders styled for greater emphasis or to be subtle. - 'secondary' (default): Gives emphasis to the button in such a way that it indicates a secondary action. - 'primary': Emphasizes the button as a primary action. - 'outline': Removes background styling. - 'subtle': Minimizes emphasis to blend into the background until hovered or focused. - 'transparent': Removes background and border styling. |
| `popover` | `Slot` |  | Popup with the country list |
| `disabledFocusable` | `boolean` | `false` | When set, allows the button to be focusable even when it has been disabled. This is used in scenarios where it is important to keep a consistent tab order for screen reader and keyboard users. The primary example of this pattern is when the disabled button is in a menu or a commandbar and is seldom used for standalone buttons. When set, allows the button to be focusable even when it has been disabled. This is used in scenarios where it is important to keep a consistent tab order for screen reader and keyboard users. The primary example of this pattern is when the disabled button is in a menu or a commandbar and is seldom used for standalone buttons. |
| `iconPosition` | `"after" \| "before"` | `'before'` | A button can format its icon to appear before or after its content. |
| `shape` | `"square" \| "rounded" \| "circular"` | `'rounded'` | A button can be rounded, circular, or square. |
| `selectedOptions` | `string[]` |  | Selected country codes (one entry), controlled |
| `defaultSelectedOptions` | `string[]` |  | Selected country codes (one entry), uncontrolled |
| `onOptionSelect` | `(ev: SyntheticEvent<Element, Event>, data: CountryPickerOnOptionSel...` |  |  |
| `open` | `boolean` |  |  |
| `defaultOpen` | `boolean` |  |  |
| `onOpenChange` | `(ev: Event \| SyntheticEvent<Element, Event>, data: CountryPickerOpe...` |  |  |
| `labelType` | `CountryPickerLabelType` | `'nameAndCallingCode'` | Text of the countries in the list: `'nameAndCallingCode'` ("Germany (+49)") or `'name'` ("Germany") |

`*` required. Fluent UI v9 props of the underlying component are passed through.
