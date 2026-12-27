# SpColumnSelect

Fluent UI v9 `Combobox` with the columns of a SharePoint list (optionally only those of a view), with column type icons. Value is `ColumnSelectOption[]` (`selectedOptions` / `onOptionSelect`).

```tsx
import { SpColumnSelect } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/selects-spcolumnselect--default)

## Examples

### Default


![SpColumnSelect: Default](../../images/selects/spcolumnselect/default.png)

```tsx
<SpColumnSelect
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  placeholder="Select a column"
/>
```

### With Value


![SpColumnSelect: With Value](../../images/selects/spcolumnselect/with-value.png)

```tsx
<SpColumnSelect
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  defaultSelectedOptions={[{ id: 'f2', name: 'Status', type: 'Choice', title: 'Status' }]}
/>
```

### Multi Select


![SpColumnSelect: Multi Select](../../images/selects/spcolumnselect/multi-select.png)

```tsx
<SpColumnSelect
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  multiselect
  placeholder="Select columns"
/>
```

### Sizes


![SpColumnSelect: Sizes](../../images/selects/spcolumnselect/sizes.png)

```tsx
<>
  {['small', 'medium', 'large'].map((size) => (
    <SpColumnSelect key={size} {...base} size={size} placeholder="Select a column" />
  ))}
</>
```

### Disabled


![SpColumnSelect: Disabled](../../images/selects/spcolumnselect/disabled.png)

```tsx
<SpColumnSelect
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  disabled
  placeholder="Select a column"
/>
```

### Open


![SpColumnSelect: Open](../../images/selects/spcolumnselect/open.png)

```tsx
<SpColumnSelect
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  multiselect
  placeholder="Select columns"
/>
```

### Filter


![SpColumnSelect: Filter](../../images/selects/spcolumnselect/filter.png)

```tsx
<SpColumnSelect
  listId={'a1b2c3d4-0001-4000-8000-000000000001'}
  filter="Hidden eq false"
  select={['Choices']}
  customFilter={(item) => !!item.Choices?.length}
  placeholder="Select a choice column"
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
| `selectedOptions` | `ColumnSelectOption[]` |  | Selected options, controlled |
| `defaultSelectedOptions` | `ColumnSelectOption[]` |  | Selected options, uncontrolled |
| `onOptionSelect` | `OptionSelectHandler<ColumnSelectOption>` |  | Called when an option is selected or deselected. `optionValue` is the option id |
| `open` | `boolean` |  | Listbox open state, controlled |
| `defaultOpen` | `boolean` |  | Listbox open state, uncontrolled |
| `onOpenChange` | `OpenChangeHandler` |  |  |
| `listId` * | `string` |  | Id of the list |
| `viewId` | `string` |  | Only columns of this view |
| `select` | `string[]` |  | Additional select properties. 'Id', 'Title', 'InternalName', 'TypeAsString' are always fetched |
| `filter` | `string` |  | OData filter |
| `customFilter` | `(item: SpColumnInfo) => boolean` |  | Custom filter function on the raw field info: `IFieldInfo` of PnPjs plus the properties of single column types, e.g. LookupList, TermSetId (add them to `select`) |

`*` required. Fluent UI v9 props of the underlying component are passed through.
