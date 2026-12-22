# FluentIconsPicker

Searchable picker over all Fluent UI icons. Returns the icon name, which `FluentIconRenderer` can render.

```tsx
import { FluentIconsPicker } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/pickers-fluenticonspicker--default)

## Examples

### Default


![FluentIconsPicker: Default](../../images/pickers/fluenticonspicker/default.png)

```tsx
<FluentIconsPicker />
```

### With Value


![FluentIconsPicker: With Value](../../images/pickers/fluenticonspicker/with-value.png)

```tsx
<FluentIconsPicker defaultSelectedOptions={['CalendarRegular']} />
```

### Search


![FluentIconsPicker: Search](../../images/pickers/fluenticonspicker/search.png)

```tsx
<FluentIconsPicker />
```

### Only filled icons (iconTypes)


![FluentIconsPicker: Only filled icons (iconTypes)](../../images/pickers/fluenticonspicker/only-filled-icons-icontypes.png)

```tsx
<FluentIconsPicker iconTypes={['filled']} />
```

### With color icons


![FluentIconsPicker: With color icons](../../images/pickers/fluenticonspicker/with-color-icons.png)

```tsx
<FluentIconsPicker iconTypes={['regular', 'filled', 'color']} />
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `input` | `NonNullable<Omit<ComponentProps<Partial<TagPickerInputSlots>>, "chi...` |  |  |
| `list` | `Slot` |  | Popup with the icon grid |
| `expandIcon` | `Slot` |  | The dropdown arrow icon |
| `secondaryAction` | `Slot` |  | A secondary action should be a button-like element to be rendered right after the trigger responsible for opening/closing the tag picker popover. |
| `inline` | `boolean` | `false` | TagPickers are rendered out of DOM order on `document.body` by default, use this to render the popover in DOM order |
| `positioning` | `PositioningShorthand` |  | Configure the positioning of the combobox dropdown. Please refer to the [positioning documentation](https://react.fluentui.dev/?path=/docs/concepts-developer-positioning-components--default#anchor-to-target) for more details. |
| `appearance` | `"underline" \| "filled-darker" \| "filled-lighter" \| "outline"` | `'outline'` | Controls the colors and borders of the combobox trigger. |
| `selectedOptions` | `string[]` |  | Selected icon names (one entry), controlled |
| `defaultSelectedOptions` | `string[]` |  | Selected icon names (one entry), uncontrolled |
| `onOptionSelect` | `(ev: Event \| SyntheticEvent<Element, Event>, data: FluentIconsPicke...` |  |  |
| `open` | `boolean` |  |  |
| `defaultOpen` | `boolean` |  |  |
| `onOpenChange` | `(ev: Event \| SyntheticEvent<Element, Event>, data: { open: boolean;...` |  |  |
| `iconTypes` | `FluentIconType[]` | `['regular', 'filled']` | Icon styles that can be picked, e.g. `['regular', 'filled']` Color icons are hidden by default; add 'color' to show them |

`*` required. Fluent UI v9 props of the underlying component are passed through.
