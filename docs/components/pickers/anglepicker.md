# AnglePicker

Round dial for an angle in degrees, e.g. the direction of a gradient.

```tsx
import { AnglePicker } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/pickers-anglepicker--default)

## Examples

### Default


![AnglePicker: Default](../../images/pickers/anglepicker/default.png)

```tsx
<AnglePicker defaultValue={45} />
```

### With Input


![AnglePicker: With Input](../../images/pickers/anglepicker/with-input.png)

```tsx
<AnglePicker defaultValue={90} showInput />
```

### Marks and ticks


![AnglePicker: Marks and ticks](../../images/pickers/anglepicker/marks-and-ticks.png)

```tsx
<AnglePicker defaultValue={135} marks={[0, 90, 180, 270]} showLabels showTicks />
```

### Sizes


![AnglePicker: Sizes](../../images/pickers/anglepicker/sizes.png)

```tsx
<>
  {[48, 80, 120].map((size) => (
    <AnglePicker key={size} size={size} defaultValue={60} />
  ))}
</>
```

### Disabled


![AnglePicker: Disabled](../../images/pickers/anglepicker/disabled.png)

```tsx
<AnglePicker defaultValue={45} disabled />
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `input` | `Omit<ComponentProps<Partial<InputSlots>, "input">, "children" \| "de...` |  | Number input next to the dial |
| `dial` | `Slot` |  | The round dial (ARIA slider) |
| `value` | `number` |  | Angle in degrees (0 to 359), controlled |
| `defaultValue` | `number` | `0` | Start angle, uncontrolled. |
| `onChange` | `(ev: Event \| SyntheticEvent<Element, Event>, data: AnglePickerOnCha...` |  |  |
| `size` | `number` | `220` | Diameter in px. |
| `step` | `number` | `1` |  |
| `showInput` | `boolean` | `true` | Show the number input. |
| `thumbSize` | `number` | `18` |  |
| `marks` | `number[]` | `[0, 90, 180, 270]` | Angles with a label. |
| `disabled` | `boolean` |  |  |
| `showLabels` | `boolean` | `true` |  |
| `showTicks` | `boolean` | `true` |  |
| `minorTickStep` | `number` | `5` | Degrees between minor ticks. |
| `majorTickEvery` | `number` | `30` | Degrees between major ticks. |
| `showThumbLine` | `boolean` | `true` | Line from the center to the thumb. |

`*` required. Fluent UI v9 props of the underlying component are passed through.
