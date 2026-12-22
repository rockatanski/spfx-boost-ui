# DateTimePicker

Date and time in one field. Value is an ISO string. Built on Fluent UI v9 `DatePicker` plus the `TimePicker`.

```tsx
import { DateTimePicker } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/pickers-datetimepicker--default)

## Examples

### Default


![DateTimePicker: Default](../../images/pickers/datetimepicker/default.png)

```tsx
const [value, setValue] = React.useState('')

<DateTimePicker
  placeholder="Select date and time"
  value={value}
  onChange={(ev, data) => setValue(data.value)}
/>
```

### With Value


![DateTimePicker: With Value](../../images/pickers/datetimepicker/with-value.png)

```tsx
const [value, setValue] = React.useState('2026-12-19T09:30:00.000Z')

<DateTimePicker value={value} onChange={(ev, data) => setValue(data.value)} />
```

### Date Only


![DateTimePicker: Date Only](../../images/pickers/datetimepicker/date-only.png)

```tsx
const [value, setValue] = React.useState('2026-12-19T09:30:00.000Z')

<DateTimePicker
  type="date"
  value={value}
  onChange={(ev, data) => setValue(data.value)}
/>
```

### Appearance


![DateTimePicker: Appearance](../../images/pickers/datetimepicker/appearance.png)

```tsx
const [value, setValue] = React.useState('2026-12-19T09:30:00.000Z')

<>
  {['outline', 'underline', 'filled-darker', 'filled-lighter'].map((appearance) => (
    <DateTimePicker
      key={appearance}
      appearance={appearance}
      value={value}
      onChange={(ev, data) => setValue(data.value)}
    />
  ))}
</>
```

### Min and max date


![DateTimePicker: Min and max date](../../images/pickers/datetimepicker/min-and-max-date.png)

```tsx
const [value, setValue] = React.useState('2026-12-19T09:30:00.000Z')

<DateTimePicker
  minDate="2026-12-01"
  maxDate="2026-12-31"
  value={value}
  onChange={(ev, data) => setValue(data.value)}
/>
```

### Disabled


![DateTimePicker: Disabled](../../images/pickers/datetimepicker/disabled.png)

```tsx
const [value, setValue] = React.useState('2026-12-19T09:30:00.000Z')

<DateTimePicker disabled value={value} onChange={(ev, data) => setValue(data.value)} />
```

### Open


![DateTimePicker: Open](../../images/pickers/datetimepicker/open.png)

```tsx
const [value, setValue] = React.useState('2026-12-19T09:30:00.000Z')

<DateTimePicker value={value} onChange={(ev, data) => setValue(data.value)} />
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `root` | `Slot` |  | Wrapper element which visually appears to be the input and is used for borders, focus styling, etc. (A wrapper is needed to properly position `contentBefore` and `contentAfter` relative to `input`.) The root slot receives the `className` and `style` specified directly on the `<Input>`. All other top-level native props will be applied to the primary slot, `input`. |
| `input` | `Slot` |  | The actual `<input>` element. `type="text"` will be automatically applied unless overridden. This is the "primary" slot, so native props specified directly on the `<Input>` will go here (except `className` and `style`, which go to the `root` slot). The top-level `ref` will also go here. |
| `size` | `"small" \| "medium" \| "large"` | `'medium'` | Size of the input (changes the font size and spacing). |
| `open` | `boolean` | `false` | Whether the DatePicker is open or not |
| `mountNode` | `HTMLElement \| { element?: HTMLElement; className?: string; }` | `a new element on document.body without any styling` | Where the portal children are mounted on DOM |
| `positioning` | `PositioningProps` | `below` | Configure the positioning of the DatePicker dialog |
| `defaultOpen` | `boolean` | `false` | Whether the DatePicker should be open by default |
| `disableAutoFocus` | `boolean` | `true` | Whether the DatePicker should open automatically when the control is focused WARNING: setting this to false creates an accessibility violation and is not recommended |
| `appearance` | `enum` | `'outline'` | Controls the colors and borders of the input. |
| `inlinePopup` | `boolean` | `false` | Whether the DatePicker should render the popup as inline or in a portal |
| `onOpenChange` | `((open: boolean) => void) & OpenChangeHandler` |  | Callback to run when the DatePicker's open state changes |
| `contentBefore` | `Slot` |  | Element before the input text, within the input border |
| `contentAfter` | `Slot` |  | Element after the input text, within the input border |
| `popupSurface` | `Slot` |  |  |
| `openOnClick` | `boolean` | `true` | Whether the DatePicker should open when the input is clicked |
| `strings` | `CalendarStrings` |  | Localized strings to use in the Calendar |
| `datePicker` | `NonNullable<Omit<ComponentProps<Partial<DatePickerSlots>>, "default...` |  |  |
| `timePicker` | `Omit<ComponentProps<Partial<TimePickerSlots>>, "defaultValue" \| "on...` |  | Time below the date (type "dateTime") |
| `calendar` | `Partial<CalendarProps>` |  |  |
| `onSelectDate` | `(date: Date) => void` |  | Callback issued when a date is selected |
| `underlined` | `boolean` | `false` | Whether or not the Input of the DatePicker is underlined. |
| `isMonthPickerVisible` | `boolean` | `true` | Whether the month picker is shown beside the day picker or hidden. |
| `showMonthPickerAsOverlay` | `boolean` | `false` | Show month picker on top of date picker when visible. |
| `allowTextInput` | `boolean` | `false` | Whether the DatePicker allows input a date string directly or not |
| `onValidationResult` | `(data: DatePickerValidationResultData) => void` |  | Callback to run after the DatePicker's input has been validated |
| `today` | `Date` |  | Value of today. If unspecified, current time in client machine will be used. |
| `formatDate` | `(date?: Date) => string` | `date.toString()` | Optional method to format the chosen date to a string to display in the DatePicker |
| `parseDateFromString` | `(dateStr: string) => Date` | `new Date(Date.parse(dateStr))` | Optional method to parse the text input value to date, it is only useful when allowTextInput is set to true |
| `firstDayOfWeek` | `DayOfWeek` | `DayOfWeek.Sunday` | The first day of the week for your locale. |
| `highlightCurrentMonth` | `boolean` | `false` | Whether the month picker should highlight the current month |
| `highlightSelectedMonth` | `boolean` | `false` | Whether the month picker should highlight the selected month |
| `showWeekNumbers` | `boolean` | `false` | Whether the calendar should show the week number (weeks 1 to 53) before each week row |
| `firstWeekOfYear` | `FirstWeekOfYear` | `FirstWeekOfYear.FirstFullWeek` | Defines when the first week of the year should start, FirstWeekOfYear.FirstDay, FirstWeekOfYear.FirstFullWeek or FirstWeekOfYear.FirstFourDayWeek are the possible values |
| `showGoToToday` | `boolean` |  | Whether the "Go to today" link should be shown or not |
| `borderless` | `boolean` | `false` | Determines if the DatePicker has a border. |
| `dateTimeFormatter` | `DateFormatting` |  | Apply additional formatting to dates, for example localized date formatting. |
| `initialPickerDate` | `Date` |  | The initially highlighted date. |
| `allFocusable` | `boolean` | `false` | Allows all elements to be focused, including disabled ones |
| `showCloseButton` | `boolean` |  | Whether the CalendarDay close button should be shown or not. |
| `value` | `string` |  | ISO date string, controlled |
| `defaultValue` | `string` |  | ISO date string, uncontrolled |
| `onChange` | `(ev: Event \| SyntheticEvent<Element, Event>, data: DateTimePickerOn...` |  |  |
| `minDate` | `string \| Date` |  |  |
| `maxDate` | `string \| Date` |  |  |
| `type` | `"date" \| "dateTime"` | `'dateTime'` | Date only, or date and time. |

`*` required. Fluent UI v9 props of the underlying component are passed through.
