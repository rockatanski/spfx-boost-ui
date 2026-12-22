# SpLocationPicker

Meeting locations and addresses, like the SharePoint location column.

```tsx
import { SpLocationPicker } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/pickers-splocationpicker--default)

## Examples

### Default


![SpLocationPicker: Default](../../images/pickers/splocationpicker/default.png)

```tsx
<SpLocationPicker placeholder="Search a location" />
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `input` | `NonNullable<Omit<ComponentProps<Partial<TagPickerInputSlots>>, "chi...` |  | Search input |
| `list` | `Slot` |  | Popup with the options |
| `expandIcon` | `Slot` |  | The dropdown arrow icon |
| `secondaryAction` | `Slot` |  | A secondary action should be a button-like element to be rendered right after the trigger responsible for opening/closing the tag picker popover. |
| `inline` | `boolean` | `false` | TagPickers are rendered out of DOM order on `document.body` by default, use this to render the popover in DOM order |
| `open` | `boolean` |  | Popup open state, controlled |
| `positioning` | `PositioningShorthand` |  | Configure the positioning of the combobox dropdown. Please refer to the [positioning documentation](https://react.fluentui.dev/?path=/docs/concepts-developer-positioning-components--default#anchor-to-target) for more details. |
| `defaultOpen` | `boolean` |  | Popup open state, uncontrolled |
| `selectedOptions` | `SpMeetingLocationType[]` |  | Selected options, controlled |
| `defaultSelectedOptions` | `SpMeetingLocationType[]` |  | Selected options, uncontrolled |
| `appearance` | `"underline" \| "filled-darker" \| "filled-lighter" \| "outline"` | `'outline'` | Controls the colors and borders of the combobox trigger. |
| `context` | `SpWebContext` | `context of the SpContextProvider` | SPFx context (this.context of the web part or extension). |
| `web` | `string` | `web of the SpContextProvider, else the current web of `context`` | Absolute url of the web the component reads from. |
| `onOptionSelect` | `OptionSelectHandler<SpMeetingLocationType>` |  | Called when an option is added or removed |
| `onOpenChange` | `OpenChangeHandler` |  |  |

`*` required. Fluent UI v9 props of the underlying component are passed through.
