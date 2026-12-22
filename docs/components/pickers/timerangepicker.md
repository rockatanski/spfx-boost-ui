# TimeRangePicker

Start and end time, e.g. for opening hours or meetings. End time can never be before the start time.

```tsx
import { TimeRangePicker } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/pickers-timerangepicker--default)

## Examples

### Default


![TimeRangePicker: Default](../../images/pickers/timerangepicker/default.png)

```tsx
<TimeRangePicker
  defaultValue={{
    startDate: '2026-12-19T09:00:00.000Z',
    endDate: '2026-12-19T17:30:00.000Z',
  }}
/>
```

### Vertical


![TimeRangePicker: Vertical](../../images/pickers/timerangepicker/vertical.png)

```tsx
<TimeRangePicker
  defaultValue={{
    startDate: '2026-12-19T09:00:00.000Z',
    endDate: '2026-12-19T17:30:00.000Z',
  }}
  direction="vertical"
/>
```

### 12-hour clock


![TimeRangePicker: 12-hour clock](../../images/pickers/timerangepicker/12-hour-clock.png)

```tsx
<TimeRangePicker
  defaultValue={{
    startDate: '2026-12-19T09:00:00.000Z',
    endDate: '2026-12-19T17:30:00.000Z',
  }}
  use12Hours
/>
```

### Disabled


![TimeRangePicker: Disabled](../../images/pickers/timerangepicker/disabled.png)

```tsx
<TimeRangePicker
  defaultValue={{
    startDate: '2026-12-19T09:00:00.000Z',
    endDate: '2026-12-19T17:30:00.000Z',
  }}
  disabled
/>
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `startTimePicker` | `NonNullable<Omit<ComponentProps<Partial<TimePickerSlots>>, "default...` |  |  |
| `endTimePicker` | `NonNullable<Omit<ComponentProps<Partial<TimePickerSlots>>, "default...` |  |  |
| `use12Hours` | `boolean` | `true` | Use 12 hours format |
| `views` | `TimeView[]` |  |  |
| `value` | `TimeRangePickerValue` |  | Start and end, controlled |
| `defaultValue` | `TimeRangePickerValue` |  | Start and end, uncontrolled |
| `onChange` | `(ev: Event \| SyntheticEvent<Element, Event>, data: TimeRangePickerO...` |  |  |
| `direction` | `"horizontal" \| "vertical"` | `'horizontal'` |  |

`*` required. Fluent UI v9 props of the underlying component are passed through.
