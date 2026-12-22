# TimePicker

Time input with a scrollable digital clock (hours, minutes, seconds, optional 12-hour mode). Built on Fluent UI v9 `Input`.

```tsx
import { TimePicker } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/pickers-timepicker--default)

## Clock popup (`digitalClock`)

The popup is the `digitalClock` slot. Pass an object to change the clock; `value`, `views`, `use12Hours`, `min` and `max` of the TimePicker are handed to the clock automatically.

```tsx
<TimePicker
  views={['hours', 'minutes']}
  defaultValue={{ hours: 10, minutes: 45, seconds: 0 }}
  digitalClock={{
    timeSteps: { minutes: 15 },
    showNowButton: false,
    showClearButton: false,
  }}
/>
```

| Name | Type | Default | Description |
|---|---|---|---|
| `timeSteps` | `{ hours?: number; minutes?: number; seconds?: number }` | `1` each | Step per column, e.g. `{ minutes: 15 }` shows 00, 15, 30, 45 |
| `showNowButton` | `boolean` | `true` | "Now" button below the clock (disabled when `min` or `max` is set) |
| `showClearButton` | `boolean` | `true` (`false` when `required`) | "Clear" button below the clock |
| `showTimeLabels` | `boolean` | | Column labels (hours, minutes, seconds) above the columns |
| `nowButton`, `clearButton`, `sections`, `divider` | `Slot` | | Fluent slots to change these parts, e.g. `nowButton={{ children: 'Jetzt' }}` |

Columns: `views` decides which columns are shown (`'hours' | 'minutes' | 'seconds'`); with `use12Hours` an AM/PM column is added. `min` and `max` disable the times outside the range.

## Examples

### Default


![TimePicker: Default](../../images/pickers/timepicker/default.png)

```tsx
<TimePicker placeholder="Select a time" views={['hours', 'minutes']} />
```

### With Value


![TimePicker: With Value](../../images/pickers/timepicker/with-value.png)

```tsx
<TimePicker views={['hours', 'minutes']} defaultValue={{ hours: 9, minutes: 30 }} />
```

### Sizes


![TimePicker: Sizes](../../images/pickers/timepicker/sizes.png)

```tsx
<>
  {['small', 'medium', 'large'].map((size) => (
    <TimePicker
      key={size}
      views={['hours', 'minutes']}
      size={size}
      defaultValue={{
        hours: 14,
        minutes: 15,
      }}
    />
  ))}
</>
```

### Appearance


![TimePicker: Appearance](../../images/pickers/timepicker/appearance.png)

```tsx
<>
  {['outline', 'underline', 'filled-darker', 'filled-lighter'].map((appearance) => (
    <TimePicker
      key={appearance}
      views={['hours', 'minutes']}
      appearance={appearance}
      defaultValue={{
        hours: 8,
        minutes: 0,
      }}
    />
  ))}
</>
```

### 12-hour clock


![TimePicker: 12-hour clock](../../images/pickers/timepicker/12-hour-clock.png)

```tsx
<TimePicker
  views={['hours', 'minutes']}
  use12Hours
  defaultValue={{ hours: 17, minutes: 45 }}
/>
```

### With Seconds


![TimePicker: With Seconds](../../images/pickers/timepicker/with-seconds.png)

```tsx
<TimePicker
  views={['hours', 'minutes', 'seconds']}
  defaultValue={{ hours: 10, minutes: 5, seconds: 30 }}
/>
```

### Open


![TimePicker: Open](../../images/pickers/timepicker/open.png)

```tsx
<TimePicker views={['hours', 'minutes']} defaultValue={{ hours: 9, minutes: 30 }} />
```

### Disabled


![TimePicker: Disabled](../../images/pickers/timepicker/disabled.png)

```tsx
<TimePicker
  views={['hours', 'minutes']}
  disabled
  defaultValue={{ hours: 9, minutes: 30 }}
/>
```

### Clock options (15-minute steps, no buttons)


![TimePicker: Clock options (15-minute steps, no buttons)](../../images/pickers/timepicker/clock-options-15-minute-steps-no-buttons.png)

```tsx
<TimePicker
  views={['hours', 'minutes']}
  defaultValue={{ hours: 10, minutes: 45 }}
  digitalClock={{
    timeSteps: { minutes: 15 },
    showNowButton: false,
    showClearButton: false,
  }}
/>
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `root` | `Slot` |  | Wrapper element which visually appears to be the input and is used for borders, focus styling, etc. (A wrapper is needed to properly position `contentBefore` and `contentAfter` relative to `input`.) The root slot receives the `className` and `style` specified directly on the `<Input>`. All other top-level native props will be applied to the primary slot, `input`. |
| `input` | `Slot` |  | The actual `<input>` element. `type="text"` will be automatically applied unless overridden. This is the "primary" slot, so native props specified directly on the `<Input>` will go here (except `className` and `style`, which go to the `root` slot). The top-level `ref` will also go here. |
| `size` | `"small" \| "medium" \| "large"` | `'medium'` | Size of the input (changes the font size and spacing). |
| `type` | `enum` | `'text'` | An input can have different text-based [types](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/Input#input_types) based on the type of value the user will enter. Note that no custom styling is currently applied for alternative types, and some types may activate browser-default styling which does not match the Fluent design language. (For non-text-based types such as `button` or `checkbox`, use the appropriate component or an `<input>` element instead.) |
| `appearance` | `enum` | `'outline'` | Controls the colors and borders of the input. |
| `contentBefore` | `Slot` |  | Element before the input text, within the input border |
| `contentAfter` | `Slot` |  | Element after the input text, within the input border |
| `digitalClock` | `Slot` |  |  |
| `popupSurface` | `Slot` |  |  |
| `mountNode` | `HTMLElement \| { element?: HTMLElement; className?: string; }` | `a new element on document.body without any styling` | Where the portal children are mounted on DOM |
| `use12Hours` | `boolean` | `true` | Use 12 hours format |
| `value` | `TimeValues` |  | Time, controlled |
| `defaultValue` | `TimeValues` |  | Start time, uncontrolled |
| `min` | `TimeValues` |  |  |
| `max` | `TimeValues` |  |  |
| `views` | `TimeView[]` |  |  |
| `positioning` | `PositioningProps` | `below` | Configure the positioning of the DatePicker dialog |
| `inlinePopup` | `boolean` | `false` | Whether the DigitalClock should render the popup as inline or in a portal |
| `open` | `boolean` |  |  |
| `defaultOpen` | `boolean` |  |  |
| `openOnClick` | `boolean` | `true` | Whether the popup should open when the input is clicked |
| `onOpenChange` | `OpenChangeHandler` |  |  |
| `onChange` | `(ev: Event \| SyntheticEvent<Element, Event>, data: TimePickerOnChan...` |  |  |

`*` required. Fluent UI v9 props of the underlying component are passed through.
