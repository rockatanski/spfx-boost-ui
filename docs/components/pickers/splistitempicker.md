# SpListItemPicker

Picks items of any list by title (Fluent UI v9 `TagPicker`).

```tsx
import { SpListItemPicker } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/pickers-splistitempicker--default)

## Examples

### Default


![SpListItemPicker: Default](../../images/pickers/splistitempicker/default.png)

```tsx
<SpListItemPicker listId="a1b2c3d4-0001-4000-8000-000000000001" />
```

### With Value


![SpListItemPicker: With Value](../../images/pickers/splistitempicker/with-value.png)

```tsx
<SpListItemPicker
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  defaultSelectedOptions={[{ ID: 2, Title: 'Teams rollout' }]}
/>
```

### Multi Select


![SpListItemPicker: Multi Select](../../images/pickers/splistitempicker/multi-select.png)

```tsx
<SpListItemPicker
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  multiselect
  defaultSelectedOptions={[
    { ID: 2, Title: 'Teams rollout' },
    { ID: 4, Title: 'Copilot pilot' },
  ]}
/>
```

### Disabled


![SpListItemPicker: Disabled](../../images/pickers/splistitempicker/disabled.png)

```tsx
<SpListItemPicker
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  disabled
  defaultSelectedOptions={[{ ID: 2, Title: 'Teams rollout' }]}
/>
```

### Open


![SpListItemPicker: Open](../../images/pickers/splistitempicker/open.png)

```tsx
<SpListItemPicker listId="a1b2c3d4-0001-4000-8000-000000000001" />
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `input` | `NonNullable<Omit<ComponentProps<Partial<TagPickerInputSlots>>, "chi...` |  |  |
| `list` | `Slot` |  | Popup with the search results |
| `expandIcon` | `Slot` |  | The dropdown arrow icon |
| `secondaryAction` | `Slot` |  | A secondary action should be a button-like element to be rendered right after the trigger responsible for opening/closing the tag picker popover. |
| `inline` | `boolean` | `false` | TagPickers are rendered out of DOM order on `document.body` by default, use this to render the popover in DOM order |
| `positioning` | `PositioningShorthand` |  | Configure the positioning of the combobox dropdown. Please refer to the [positioning documentation](https://react.fluentui.dev/?path=/docs/concepts-developer-positioning-components--default#anchor-to-target) for more details. |
| `appearance` | `"underline" \| "filled-darker" \| "filled-lighter" \| "outline"` | `'outline'` | Controls the colors and borders of the combobox trigger. |
| `context` | `SpWebContext` | `context of the SpContextProvider` | SPFx context (this.context of the web part or extension). |
| `web` | `string` | `web of the SpContextProvider, else the current web of `context`` | Absolute url of the web the component reads from. |
| `listId` * | `string` |  | Id of the list to search |
| `multiselect` | `boolean` |  | Allow more than one item |
| `selectedOptions` | `SpListItemType[]` |  | Selected items (at least `ID`), controlled |
| `defaultSelectedOptions` | `SpListItemType[]` |  | Selected items (at least `ID`), uncontrolled |
| `onOptionSelect` | `OptionSelectHandler<SpListItemType>` |  | Called when an item is added or removed. `optionValue` is the item id |
| `open` | `boolean` |  | Popup open state, controlled |
| `defaultOpen` | `boolean` |  | Popup open state, uncontrolled |
| `onOpenChange` | `OpenChangeHandler` |  |  |

`*` required. Fluent UI v9 props of the underlying component are passed through.
