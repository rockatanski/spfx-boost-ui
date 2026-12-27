# SpListSelect

Fluent UI v9 `Combobox` with the lists of a SharePoint web, loaded on the first open. Value is `ListSelectOption[]` (`selectedOptions` / `onOptionSelect`).

```tsx
import { SpListSelect } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/selects-splistselect--default)

## Examples

### Default


![SpListSelect: Default](../../images/selects/splistselect/default.png)

```tsx
<SpListSelect placeholder="Select a list" />
```

### With Value


![SpListSelect: With Value](../../images/selects/splistselect/with-value.png)

```tsx
<SpListSelect
  defaultSelectedOptions={[
    { id: 'a1b2c3d4-0001-4000-8000-000000000001', title: 'Projects' },
  ]}
/>
```

### Multi Select


![SpListSelect: Multi Select](../../images/selects/splistselect/multi-select.png)

```tsx
<SpListSelect multiselect placeholder="Select lists" />
```

### Sizes


![SpListSelect: Sizes](../../images/selects/splistselect/sizes.png)

```tsx
<>
  {['small', 'medium', 'large'].map((size) => (
    <SpListSelect key={size} {...base} size={size} placeholder="Select a list" />
  ))}
</>
```

### Appearance


![SpListSelect: Appearance](../../images/selects/splistselect/appearance.png)

```tsx
<>
  {['outline', 'underline', 'filled-darker', 'filled-lighter'].map((appearance) => (
    <SpListSelect
      key={appearance}
      {...base}
      appearance={appearance}
      placeholder="Select a list"
    />
  ))}
</>
```

### Disabled


![SpListSelect: Disabled](../../images/selects/splistselect/disabled.png)

```tsx
<SpListSelect
  disabled
  defaultSelectedOptions={[
    { id: 'a1b2c3d4-0001-4000-8000-000000000001', title: 'Projects' },
  ]}
/>
```

### Open


![SpListSelect: Open](../../images/selects/splistselect/open.png)

```tsx
<SpListSelect placeholder="Select a list" />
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
| `selectedOptions` | `ListSelectOption[]` |  | Selected options, controlled |
| `defaultSelectedOptions` | `ListSelectOption[]` |  | Selected options, uncontrolled |
| `onOptionSelect` | `OptionSelectHandler<ListSelectOption>` |  | Called when an option is selected or deselected. `optionValue` is the option id |
| `open` | `boolean` |  | Listbox open state, controlled |
| `defaultOpen` | `boolean` |  | Listbox open state, uncontrolled |
| `onOpenChange` | `OpenChangeHandler` |  |  |
| `select` | `string[]` |  | Additional select properties. 'Id', 'Title', 'RootFolder/ServerRelativeUrl', 'ParentWeb/ServerRelativeUrl', 'BaseTemplate', 'BaseType', 'Hidden' are always fetched |
| `filter` | `string` |  | OData filter |
| `customFilter` | `(item: SpListInfo) => boolean` |  | Custom filter function on the raw list info: `IListInfo` of PnPjs (add the properties it reads to `select`) |

`*` required. Fluent UI v9 props of the underlying component are passed through.
