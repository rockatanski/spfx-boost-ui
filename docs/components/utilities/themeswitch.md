# ThemeSwitch

Fluent `Switch` for light and dark theme, with sun and moon in the thumb. Like Switch: `checked` / `defaultChecked` + `onChange(ev, { checked })`, `checked` means dark.

```tsx
import { ThemeSwitch } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/utilities-themeswitch--default)

## Examples

### Default


![ThemeSwitch: Default](../../images/utilities/themeswitch/default.png)

```tsx
<ThemeSwitch label="Dark mode" />
```

### States


![ThemeSwitch: States](../../images/utilities/themeswitch/states.png)

```tsx
<>
  <ThemeSwitch label="Dark mode" />
  <ThemeSwitch defaultChecked label="Dark mode" />
</>
```

### Controlled


![ThemeSwitch: Controlled](../../images/utilities/themeswitch/controlled.png)

```tsx
{
  const [dark, setDark] = React.useState(false)
  return (
    <ThemeSwitch
      checked={dark}
      onChange={(_, data) => setDark(data.checked)}
      label={dark ? 'Dark' : 'Light'}
    />
  )
}
```

### Disabled


![ThemeSwitch: Disabled](../../images/utilities/themeswitch/disabled.png)

```tsx
<ThemeSwitch label="Dark mode" disabled />
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `root` | `Slot` |  | The root element of the Switch. The root slot receives the `className` and `style` specified directly on the `<Switch>` tag. All other native props will be applied to the primary slot: `input`. |
| `input` | `Slot` |  | Hidden input that handles the Switch's functionality. This is the PRIMARY slot: all native properties specified directly on the `<Switch>` tag will be applied to this slot, except `className` and `style`, which remain on the root slot. |
| `label` | `Slot` |  | The Switch's label. |
| `indicator` | `Slot` |  | The track and the thumb sliding over it indicating the on and off status of the Switch. |
| `checked` | `boolean` | `false` | Defines the controlled checked state of the Switch. If passed, Switch ignores the `defaultChecked` property. This should only be used if the checked state is to be controlled at a higher level and there is a plan to pass the correct value based on handling `onChange` events and re-rendering. |
| `disabledFocusable` | `boolean` | `false` | When set, allows the Switch to be focusable even when it has been disabled. This is used in scenarios where it is important to keep a consistent tab order for screen reader and keyboard users. |
| `defaultChecked` | `boolean` | `false` | Defines whether the Switch is initially in a checked state or not when rendered. |
| `labelPosition` | `"after" \| "before" \| "above"` | `after` | The position of the label relative to the Switch. |
| `size` | `"small" \| "medium"` | `'medium'` | The size of the Switch. |
| `onChange` | `(ev: ChangeEvent<HTMLInputElement>, data: SwitchOnChangeData) => void` |  | Callback to be called when the checked state value changes. |

`*` required. Fluent UI v9 props of the underlying component are passed through.
