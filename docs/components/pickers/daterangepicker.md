# DateRangePicker

Start and end date in one field with a two-month calendar. Can also be shown as an inline calendar (`mode="calendar"`).

```tsx
import { DateRangePicker } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/pickers-daterangepicker--default)

## Examples

### Default


![DateRangePicker: Default](../../images/pickers/daterangepicker/default.png)

```tsx
const [value, setValue] = React.useState({
    startDate: undefined,
    endDate: undefined
  })

<DateRangePicker
  placeholder="Select a range"
  value={value}
  onChange={(ev, data) => setValue(data.value)}
/>
```

### With Value


![DateRangePicker: With Value](../../images/pickers/daterangepicker/with-value.png)

```tsx
const [value, setValue] = React.useState({ startDate: new Date(2026, 11, 7), endDate: new Date(2026, 11, 18) })

<DateRangePicker value={value} onChange={(ev, data) => setValue(data.value)} />
```

### Sizes


![DateRangePicker: Sizes](../../images/pickers/daterangepicker/sizes.png)

```tsx
const [value, setValue] = React.useState({ startDate: new Date(2026, 11, 7), endDate: new Date(2026, 11, 18) })

<>
  {['small', 'medium', 'large'].map((size) => (
    <DateRangePicker
      key={size}
      size={size}
      value={value}
      onChange={(ev, data) => setValue(data.value)}
    />
  ))}
</>
```

### Appearance


![DateRangePicker: Appearance](../../images/pickers/daterangepicker/appearance.png)

```tsx
const [value, setValue] = React.useState({ startDate: new Date(2026, 11, 7), endDate: new Date(2026, 11, 18) })

<>
  {['outline', 'underline', 'filled-darker', 'filled-lighter'].map((appearance) => (
    <DateRangePicker
      key={appearance}
      appearance={appearance}
      value={value}
      onChange={(ev, data) => setValue(data.value)}
    />
  ))}
</>
```

### Calendar mode


![DateRangePicker: Calendar mode](../../images/pickers/daterangepicker/calendar-mode.png)

```tsx
const [value, setValue] = React.useState({ startDate: new Date(2026, 11, 7), endDate: new Date(2026, 11, 18) })

<DateRangePicker
  mode="calendar"
  value={value}
  onChange={(ev, data) => setValue(data.value)}
/>
```

### Calendar mode, one month


![DateRangePicker: Calendar mode, one month](../../images/pickers/daterangepicker/calendar-mode-one-month.png)

```tsx
const [value, setValue] = React.useState({ startDate: new Date(2026, 11, 7), endDate: new Date(2026, 11, 18) })

<DateRangePicker
  mode="calendar"
  showOnlyLeftCalendar
  value={value}
  onChange={(ev, data) => setValue(data.value)}
/>
```

### Disabled


![DateRangePicker: Disabled](../../images/pickers/daterangepicker/disabled.png)

```tsx
const [value, setValue] = React.useState({ startDate: new Date(2026, 11, 7), endDate: new Date(2026, 11, 18) })

<DateRangePicker disabled value={value} onChange={(ev, data) => setValue(data.value)} />
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `root` | `Slot` |  | Wrapper element which visually appears to be the input and is used for borders, focus styling, etc. (A wrapper is needed to properly position `contentBefore` and `contentAfter` relative to `input`.) The root slot receives the `className` and `style` specified directly on the `<Input>`. All other top-level native props will be applied to the primary slot, `input`. |
| `input` | `{ as?: "input"; } & Omit<Omit<DetailedHTMLProps<InputHTMLAttributes...` |  | The actual `<input>` element. `type="text"` will be automatically applied unless overridden. This is the "primary" slot, so native props specified directly on the `<Input>` will go here (except `className` and `style`, which go to the `root` slot). The top-level `ref` will also go here. |
| `size` | `"small" \| "medium" \| "large"` | `'medium'` | Size of the input (changes the font size and spacing). |
| `type` | `enum` | `'text'` | An input can have different text-based [types](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/Input#input_types) based on the type of value the user will enter. Note that no custom styling is currently applied for alternative types, and some types may activate browser-default styling which does not match the Fluent design language. (For non-text-based types such as `button` or `checkbox`, use the appropriate component or an `<input>` element instead.) |
| `appearance` | `enum` | `'outline'` | Controls the colors and borders of the input. |
| `contentBefore` | `Slot` |  | Element before the input text, within the input border |
| `contentAfter` | `Slot` |  | Element after the input text, within the input border |
| `popupSurface` | `Slot` |  |  |
| `calendarWrapper` | `Slot` |  |  |
| `calendarLeft` | `Partial<CalendarProps>` |  |  |
| `calendarRight` | `Partial<CalendarProps>` |  |  |
| `goToToday` | `Slot` |  |  |
| `open` | `boolean` | `false` | Whether the DatePicker is open or not |
| `mountNode` | `HTMLElement \| { element?: HTMLElement; className?: string; }` | `a new element on document.body without any styling` | Where the portal children are mounted on DOM |
| `positioning` | `PositioningProps` | `below` | Configure the positioning of the DatePicker dialog |
| `defaultOpen` | `boolean` | `false` | Whether the DatePicker should be open by default |
| `disableAutoFocus` | `boolean` | `true` | Whether the DatePicker should open automatically when the control is focused WARNING: setting this to false creates an accessibility violation and is not recommended |
| `inlinePopup` | `boolean` | `false` | Whether the DatePicker should render the popup as inline or in a portal |
| `openOnClick` | `boolean` | `true` | Whether the DatePicker should open when the input is clicked |
| `strings` | `CalendarStrings` |  | Localized strings to use in the Calendar |
| `underlined` | `boolean` | `false` | Whether or not the Input of the DatePicker is underlined. |
| `isMonthPickerVisible` | `boolean` | `true` | Whether the month picker is shown beside the day picker or hidden. |
| `showMonthPickerAsOverlay` | `boolean` | `false` | Show month picker on top of date picker when visible. |
| `onValidationResult` | `(data: DatePickerValidationResultData) => void` |  | Callback to run after the DatePicker's input has been validated |
| `today` | `Date` |  | Value of today. If unspecified, current time in client machine will be used. |
| `parseDateFromString` | `(dateStr: string) => Date` | `new Date(Date.parse(dateStr))` | Optional method to parse the text input value to date, it is only useful when allowTextInput is set to true |
| `firstDayOfWeek` | `DayOfWeek` | `DayOfWeek.Sunday` | The first day of the week for your locale. |
| `highlightCurrentMonth` | `boolean` | `false` | Whether the month picker should highlight the current month |
| `highlightSelectedMonth` | `boolean` | `false` | Whether the month picker should highlight the selected month |
| `showWeekNumbers` | `boolean` | `false` | Whether the calendar should show the week number (weeks 1 to 53) before each week row |
| `firstWeekOfYear` | `FirstWeekOfYear` | `FirstWeekOfYear.FirstFullWeek` | Defines when the first week of the year should start, FirstWeekOfYear.FirstDay, FirstWeekOfYear.FirstFullWeek or FirstWeekOfYear.FirstFourDayWeek are the possible values |
| `showGoToToday` | `boolean` |  | Whether the "Go to today" link should be shown or not |
| `borderless` | `boolean` | `false` | Determines if the DatePicker has a border. |
| `dateTimeFormatter` | `DateFormatting` |  | Apply additional formatting to dates, for example localized date formatting. |
| `minDate` | `Date` |  | The minimum allowable date. |
| `maxDate` | `Date` |  | The maximum allowable date. |
| `initialPickerDate` | `Date` |  | The initially highlighted date. |
| `allFocusable` | `boolean` | `false` | Allows all elements to be focused, including disabled ones |
| `showCloseButton` | `boolean` |  | Whether the CalendarDay close button should be shown or not. |
| `value` | `DateRangeValue` |  | Selected range, controlled. The end is exclusive (00:00 of the day after the last day). |
| `defaultValue` | `DateRangeValue` |  | Selected range, uncontrolled |
| `onChange` | `(ev: Event \| SyntheticEvent<Element, Event>, data: DateRangePickerO...` |  | Called after each click in the calendar (start, end) and when cleared |
| `onOpenChange` | `OpenChangeHandler` |  |  |
| `mode` | `"input" \| "calendar"` | `'input'` | Show input or calendar popup |
| `showOnlyLeftCalendar` | `boolean` | `false` | Show only left calendar The right calendar will be hidden |
| `formatDates` | `(startDate: Date, endDate: Date) => string` |  | Format dates callback |
| `closeOnSelect` | `boolean` | `true` | Close popup after select date range |

`*` required. Fluent UI v9 props of the underlying component are passed through.
