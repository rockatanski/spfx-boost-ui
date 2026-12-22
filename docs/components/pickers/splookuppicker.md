# SpLookupPicker

Picker for lookup values from another list. Searches the lookup list while typing. Value is `{ lookupId, lookupValue }[]`.

```tsx
import { SpLookupPicker } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/pickers-splookuppicker--default)

## Examples

### Default


![SpLookupPicker: Default](../../images/pickers/splookuppicker/default.png)

```tsx
<SpLookupPicker
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  fieldname="Title"
  placeholder="Search projects"
/>
```

### With Value


![SpLookupPicker: With Value](../../images/pickers/splookuppicker/with-value.png)

```tsx
<SpLookupPicker
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  fieldname="Title"
  defaultSelectedOptions={[{ lookupId: 3, lookupValue: 'InfoPath migration' }]}
/>
```

### Multi Select


![SpLookupPicker: Multi Select](../../images/pickers/splookuppicker/multi-select.png)

```tsx
<SpLookupPicker
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  fieldname="Title"
  multiselect
  defaultSelectedOptions={[
    { lookupId: 3, lookupValue: 'InfoPath migration' },
    { lookupId: 1, lookupValue: 'Intranet relaunch' },
  ]}
/>
```

### Sizes


![SpLookupPicker: Sizes](../../images/pickers/splookuppicker/sizes.png)

```tsx
<>
  {['small', 'medium', 'large'].map((size) => (
    <SpLookupPicker key={size} {...base} size={size} defaultSelectedOptions={selected} />
  ))}
</>
```

### Appearance


![SpLookupPicker: Appearance](../../images/pickers/splookuppicker/appearance.png)

```tsx
<>
  {['outline', 'underline', 'filled-darker', 'filled-lighter'].map((appearance) => (
    <SpLookupPicker
      key={appearance}
      {...base}
      appearance={appearance}
      defaultSelectedOptions={selected}
    />
  ))}
</>
```

### Disabled


![SpLookupPicker: Disabled](../../images/pickers/splookuppicker/disabled.png)

```tsx
<SpLookupPicker
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  fieldname="Title"
  disabled
  defaultSelectedOptions={[{ lookupId: 3, lookupValue: 'InfoPath migration' }]}
/>
```

### Search results


![SpLookupPicker: Search results](../../images/pickers/splookuppicker/search-results.png)

```tsx
<SpLookupPicker
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  fieldname="Title"
  multiselect
/>
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `input` | `NonNullable<Omit<ComponentProps<Partial<TagPickerInputSlots>>, "chi...` |  | Search input |
| `list` | `Slot` |  | Popup with the options |
| `expandIcon` | `Slot` |  | The dropdown arrow icon |
| `secondaryAction` | `Slot` |  | A secondary action should be a button-like element to be rendered right after the trigger responsible for opening/closing the tag picker popover. |
| `inline` | `boolean` | `false` | TagPickers are rendered out of DOM order on `document.body` by default, use this to render the popover in DOM order |
| `positioning` | `PositioningShorthand` |  | Configure the positioning of the combobox dropdown. Please refer to the [positioning documentation](https://react.fluentui.dev/?path=/docs/concepts-developer-positioning-components--default#anchor-to-target) for more details. |
| `appearance` | `"underline" \| "filled-darker" \| "filled-lighter" \| "outline"` | `'outline'` | Controls the colors and borders of the combobox trigger. |
| `context` | `SpWebContext` | `context of the SpContextProvider` | SPFx context (this.context of the web part or extension). |
| `web` | `string` | `web of the SpContextProvider, else the current web of `context`` | Absolute url of the web the component reads from. |
| `multiselect` | `boolean` |  | Allow more than one selected option |
| `maxCount` | `number` |  | Multiselect only: max. number of selected options, the input is read only when it is reached |
| `selectedOptions` | `SpLookupType[]` |  | Selected options, controlled |
| `defaultSelectedOptions` | `SpLookupType[]` |  | Selected options, uncontrolled |
| `onOptionSelect` | `OptionSelectHandler<SpLookupType>` |  | Called when an option is added or removed |
| `open` | `boolean` |  | Popup open state, controlled |
| `defaultOpen` | `boolean` |  | Popup open state, uncontrolled |
| `onOpenChange` | `OpenChangeHandler` |  |  |
| `listId` * | `string` |  | Id of the lookup list |
| `fieldname` | `string` | `"ID"` | Field shown as the lookup value |

`*` required. Fluent UI v9 props of the underlying component are passed through.
