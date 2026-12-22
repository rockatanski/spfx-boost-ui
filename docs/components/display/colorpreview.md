# ColorPreview

Color swatch with title. Accepts solid colors and CSS gradients.

```tsx
import { ColorPreview } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/display-colorpreview--default)

## Examples

### Default


![ColorPreview: Default](../../images/display/colorpreview/default.png)

```tsx
<ColorPreview value="#0f6cbd" title="Brand" />
```

### Colors


![ColorPreview: Colors](../../images/display/colorpreview/colors.png)

```tsx
<>
  <ColorPreview value="#c50f1f" title="Red" />
  <ColorPreview value="rgba(15,108,189,0.4)" title="40 %" />
  <ColorPreview value="#107c10" title="Green" />
</>
```

### With hex input


![ColorPreview: With hex input](../../images/display/colorpreview/with-hex-input.png)

```tsx
<ColorPreview defaultValue="#0f6cbd" />
```

### Gradient


![ColorPreview: Gradient](../../images/display/colorpreview/gradient.png)

```tsx
<ColorPreview value="linear-gradient(90deg, #0f6cbd, rgba(15,108,189,0))" />
```

### Disabled


![ColorPreview: Disabled](../../images/display/colorpreview/disabled.png)

```tsx
<ColorPreview value="#0f6cbd" title="Brand" disabled />
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `Slot` |  | Text next to the swatch (title, or the color when disabled) |
| `swatch` | `Slot` |  | The color square (with checkerboard behind transparent colors) |
| `hexInput` | `Omit<ComponentProps<Partial<ColorHexInputSlots>>, "defaultValue" \| ...` |  | Hex input next to the swatch (when there is no title and it is not disabled) |
| `value` | `string` |  | CSS color or gradient, controlled |
| `defaultValue` | `string` |  | Start color, uncontrolled |
| `onChange` | `(ev: SyntheticEvent<Element, Event>, data: ColorPreviewOnChangeData...` |  | Called when the color is changed in the hex input |
| `title` | `string` |  | Text instead of the hex input |
| `disabled` | `boolean` |  |  |

`*` required. Fluent UI v9 props of the underlying component are passed through.
