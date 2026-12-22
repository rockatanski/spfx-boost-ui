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
