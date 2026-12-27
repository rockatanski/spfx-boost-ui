# SpContentTypeSelect

Fluent UI v9 `Combobox` with the content types of a list, or of the current web when `listId` is not set. Value is `ContentTypeSelectOption[]` (`selectedOptions` / `onOptionSelect`).

```tsx
import { SpContentTypeSelect } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/selects-spcontenttypeselect--default)

## Examples

### Default


![SpContentTypeSelect: Default](../../images/selects/spcontenttypeselect/default.png)

```tsx
<SpContentTypeSelect
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  placeholder="Select a content type"
/>
```

### With Value


![SpContentTypeSelect: With Value](../../images/selects/spcontenttypeselect/with-value.png)

```tsx
<SpContentTypeSelect
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  defaultSelectedOptions={[{ id: '0x0100A1', title: 'Project' }]}
/>
```

### Sizes


![SpContentTypeSelect: Sizes](../../images/selects/spcontenttypeselect/sizes.png)

```tsx
<>
  {['small', 'medium', 'large'].map((size) => (
    <SpContentTypeSelect
      key={size}
      listId={'a1b2c3d4-0001-4000-8000-000000000001'}
      size={size}
      placeholder="Select a content type"
    />
  ))}
</>
```

### Disabled


![SpContentTypeSelect: Disabled](../../images/selects/spcontenttypeselect/disabled.png)

```tsx
<SpContentTypeSelect
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  disabled
  placeholder="Select a content type"
/>
```

### Open


![SpContentTypeSelect: Open](../../images/selects/spcontenttypeselect/open.png)

```tsx
<SpContentTypeSelect
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  placeholder="Select a content type"
/>
```

### Filter


![SpContentTypeSelect: Filter](../../images/selects/spcontenttypeselect/filter.png)

```tsx
<SpContentTypeSelect
  listId={'a1b2c3d4-0001-4000-8000-000000000001'}
  filter="Sealed eq false"
  select={['Description']}
  customFilter={(item) => !!item.Description?.includes('project')}
  placeholder="Select a content type"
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
| `selectedOptions` | `ContentTypeSelectOption[]` |  | Selected options, controlled |
| `defaultSelectedOptions` | `ContentTypeSelectOption[]` |  | Selected options, uncontrolled |
| `onOptionSelect` | `OptionSelectHandler<ContentTypeSelectOption>` |  | Called when an option is selected or deselected. `optionValue` is the option id |
| `open` | `boolean` |  | Listbox open state, controlled |
| `defaultOpen` | `boolean` |  | Listbox open state, uncontrolled |
| `onOpenChange` | `OpenChangeHandler` |  |  |
| `listId` | `string` |  | Content types of this list. If not set, the content types of the current web are loaded |
| `select` | `string[]` |  | Additional select properties. 'StringId', 'Name' are always fetched |
| `filter` | `string` |  | OData filter, e.g. 'Sealed eq false' to leave out sealed content types like Folder |
| `customFilter` | `(item: SpContentTypeInfo) => boolean` |  | Custom filter function on the raw content type info: `IContentTypeInfo` of PnPjs (add the properties it reads to `select`) |

`*` required. Fluent UI v9 props of the underlying component are passed through.
