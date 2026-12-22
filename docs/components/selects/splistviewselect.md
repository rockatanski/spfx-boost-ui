# SpListViewSelect

Fluent UI v9 `Combobox` with the views of a SharePoint list, loaded on the first open. Value is `ListViewSelectOption[]` (`selectedOptions` / `onOptionSelect`).

```tsx
import { SpListViewSelect } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/selects-splistviewselect--default)

## Examples

### Default


![SpListViewSelect: Default](../../images/selects/splistviewselect/default.png)

```tsx
<SpListViewSelect
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  placeholder="Select a view"
/>
```

### With Value


![SpListViewSelect: With Value](../../images/selects/splistviewselect/with-value.png)

```tsx
<SpListViewSelect
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  defaultSelectedOptions={[{ id: 'v1', title: 'All items' }]}
/>
```

### Sizes


![SpListViewSelect: Sizes](../../images/selects/splistviewselect/sizes.png)

```tsx
<>
  {['small', 'medium', 'large'].map((size) => (
    <SpListViewSelect key={size} {...base} size={size} placeholder="Select a view" />
  ))}
</>
```

### Disabled


![SpListViewSelect: Disabled](../../images/selects/splistviewselect/disabled.png)

```tsx
<SpListViewSelect
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  disabled
  placeholder="Select a view"
/>
```

### Open


![SpListViewSelect: Open](../../images/selects/splistviewselect/open.png)

```tsx
<SpListViewSelect
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  placeholder="Select a view"
/>
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `root` | `Slot` |  | The root combobox slot |
| `input` | `Slot` |  | The primary slot, an input with role="combobox" |
| `expandIcon` | `Slot` |  | The dropdown arrow icon |
| `listbox` | `Slot` |  | The dropdown listbox slot |
| `size` | `"small" \| "medium" \| "large"` | `'medium'` | Controls the size of the combobox faceplate |
| `clearIcon` | `Slot` |  | The dropdown clear icon |
| `mountNode` | `HTMLElement \| { element?: HTMLElement; className?: string; }` | `a new element on document.body without any styling` | Where the portal children are mounted on DOM |
| `positioning` | `PositioningShorthand` |  | Configure the positioning of the combobox dropdown. Please refer to the [positioning documentation](https://react.fluentui.dev/?path=/docs/concepts-developer-positioning-components--default#anchor-to-target) for more details. |
| `disableAutoFocus` | `boolean` | `false` | Disable auto-focusing on the first item when mounting. |
| `appearance` | `"underline" \| "filled-darker" \| "filled-lighter" \| "outline"` | `'outline'` | Controls the colors and borders of the combobox trigger. |
| `clearable` | `boolean` |  | If set, the combobox will show an icon to clear the current value. |
| `inlinePopup` | `boolean` |  | Render the combobox's popup inline in the DOM. This has accessibility benefits, particularly for touch screen readers. |
| `multiselect` | `boolean` | `false` | Sets the selection type to multiselect. Set this to true for multiselect, even if fully controlling selection state. This enables styles and accessibility properties to be set. |
| `onActiveOptionChange` | `EventHandler<ActiveOptionChangeData>` |  |  |
| `freeform` | `boolean` |  |  |
| `context` | `SpWebContext` | `context of the SpContextProvider` | SPFx context (this.context of the web part or extension). |
| `web` | `string` | `web of the SpContextProvider, else the current web of `context`` | Absolute url of the web the component reads from. |
| `selectedOptions` | `ListViewSelectOption[]` |  | Selected options, controlled |
| `defaultSelectedOptions` | `ListViewSelectOption[]` |  | Selected options, uncontrolled |
| `onOptionSelect` | `OptionSelectHandler<ListViewSelectOption>` |  | Called when an option is selected or deselected. `optionValue` is the option id |
| `open` | `boolean` |  | Listbox open state, controlled |
| `defaultOpen` | `boolean` |  | Listbox open state, uncontrolled |
| `onOpenChange` | `OpenChangeHandler` |  |  |
| `listId` * | `string` |  | Id of the list |
| `filter` | `string` |  | OData filter |
| `select` | `string[]` |  | Additional select properties. 'Id', 'Title' are always fetched |

`*` required. Fluent UI v9 props of the underlying component are passed through.
