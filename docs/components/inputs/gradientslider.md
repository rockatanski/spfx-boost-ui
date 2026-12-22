# GradientSlider

Slider with draggable color stops for gradients. Click on the rail to add a stop.

```tsx
import { GradientSlider } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/inputs-gradientslider--default)

## Examples

### Default


![GradientSlider: Default](../../images/inputs/gradientslider/default.png)

```tsx
const [value, setValue] = React.useState([
  { color: { h: 210, s: 0.9, v: 0.85 }, stop: 0 },
  { color: { h: 280, s: 0.7, v: 0.8 }, stop: 60 },
  { color: { h: 340, s: 0.8, v: 0.95 }, stop: 100 },
])

<GradientSlider value={value} onChange={(ev, data) => setValue(data.value)} />
```

### Transparency


![GradientSlider: Transparency](../../images/inputs/gradientslider/transparency.png)

```tsx
const [value, setValue] = React.useState([
  { color: { h: 210, s: 0.9, v: 0.85 }, stop: 0 },
  { color: { h: 280, s: 0.7, v: 0.8 }, stop: 60 },
  { color: { h: 340, s: 0.8, v: 0.95 }, stop: 100 },
])

<GradientSlider
  transparency
  value={value}
  onChange={(ev, data) => setValue(data.value)}
/>
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `pointer` | `Slot` |  |  |
| `rail` | `Slot` |  |  |
| `vertical` | `boolean` | ``false`` | Render the Slider in a vertical orientation, smallest value on the bottom. |
| `shape` | `"square" \| "rounded"` |  | ColorPicker shape |
| `value` | `ColorStop[]` |  |  |
| `onChange` | `(ev: PointerEvent<HTMLDivElement> \| KeyboardEvent<HTMLDivElement> \|...` |  |  |
| `transparency` | `boolean` |  | The `transparency` property determines how the alpha channel is interpreted. - When `false`, the alpha channel represents the opacity of the color. - When `true`, the alpha channel represents the transparency of the color. For example, a 30% transparent color has 70% opacity. |
| `activeIndex` | `number` |  |  |
| `defaultActiveIndex` | `number` |  |  |

`*` required. Fluent UI v9 props of the underlying component are passed through.
