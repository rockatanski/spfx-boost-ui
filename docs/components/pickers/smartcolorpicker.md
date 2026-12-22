# SmartColorPicker

Color picker for solid colors and linear gradients (color stops, angle), with theme colors, hex input, eye dropper and copy/paste.

```tsx
import { SmartColorPicker } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/pickers-smartcolorpicker--default)

## Examples

### Solid and gradient


![SmartColorPicker: Solid and gradient](../../images/pickers/smartcolorpicker/solid-and-gradient.png)

```tsx
<SmartColorPicker />
```

### Gradient


![SmartColorPicker: Gradient](../../images/pickers/smartcolorpicker/gradient.png)

```tsx
<SmartColorPicker
  defaultValue={{
    type: 'gradient',
    gradient: {
      angle: 90,
      activeIndex: 0,
      colors: [
        { color: { h: 210, s: 0.9, v: 0.85, a: 1 }, token: '', stop: 0 },
        { color: { h: 300, s: 0.7, v: 0.8, a: 1 }, token: '', stop: 100 },
      ],
    },
  }}
/>
```

### Solid Only


![SmartColorPicker: Solid Only](../../images/pickers/smartcolorpicker/solid-only.png)

```tsx
<SmartColorPicker
  type="solid"
  defaultValue={{ type: 'solid', solid: { color: { h: 140, s: 0.8, v: 0.6, a: 1 } } }}
/>
```

### Gradient Only


![SmartColorPicker: Gradient Only](../../images/pickers/smartcolorpicker/gradient-only.png)

```tsx
<SmartColorPicker
  type="gradient"
  defaultValue={{
    type: 'gradient',
    gradient: {
      angle: 90,
      activeIndex: 0,
      colors: [
        { color: { h: 210, s: 0.9, v: 0.85, a: 1 }, token: '', stop: 0 },
        { color: { h: 300, s: 0.7, v: 0.8, a: 1 }, token: '', stop: 100 },
      ],
    },
  }}
/>
```

### Without Theme Colors


![SmartColorPicker: Without Theme Colors](../../images/pickers/smartcolorpicker/without-theme-colors.png)

```tsx
<SmartColorPicker showThemeColorPicker={false} showCopyPaste={false} />
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Partial<{ solid: Partial<SmartColorPickerColor>; gradient: Partial<...` |  | Controlled value |
| `defaultValue` | `Partial<{ solid: Partial<SmartColorPickerColor>; gradient: Partial<...` |  | Start value, uncontrolled |
| `onChange` | `(ev: Event \| SyntheticEvent<Element, Event>, data: SmartColorPicker...` |  |  |
| `disabled` | `boolean` |  |  |
| `type` | `"solid" \| "gradient"` |  | Only offer this type (hides the tabs of the other type) |
| `showThemeColorPicker` | `boolean` | `true` | Theme color swatches ("Presets"). |
| `showCopyPaste` | `boolean` | `true` | Copy and paste buttons. |

`*` required. Fluent UI v9 props of the underlying component are passed through.
