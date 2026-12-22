# ThemeColorPicker

Swatches of the Fluent UI theme colors. The value is the token name, so the color follows light and dark theme.

```tsx
import { ThemeColorPicker } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/pickers-themecolorpicker--default)

## Examples

### Default


![ThemeColorPicker: Default](../../images/pickers/themecolorpicker/default.png)

```tsx
<ThemeColorPicker />
```

### Selected


![ThemeColorPicker: Selected](../../images/pickers/themecolorpicker/selected.png)

```tsx
<ThemeColorPicker defaultValue="colorPaletteGreenBackground2" />
```

### Custom colors


![ThemeColorPicker: Custom colors](../../images/pickers/themecolorpicker/custom-colors.png)

```tsx
<ThemeColorPicker
  colors={[
    'colorBrandBackground',
    'colorPaletteRedBackground3',
    'colorPaletteGreenBackground3',
    'colorPaletteYellowBackground3',
  ]}
/>
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` |  | Selected token name, controlled |
| `defaultValue` | `string` |  | Selected token name, uncontrolled |
| `onChange` | `(ev: MouseEvent<HTMLButtonElement, MouseEvent>, data: ThemeColorPic...` |  |  |
| `colors` | `string[]` |  | Token names to offer. Default: brand and palette colors |

`*` required. Fluent UI v9 props of the underlying component are passed through.
