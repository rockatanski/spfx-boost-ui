# SpTaxonomyPicker

Managed metadata picker with term tree and search (Microsoft Graph term store).

```tsx
import { SpTaxonomyPicker } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/pickers-sptaxonomypicker--default)

## Examples

### Default


![SpTaxonomyPicker: Default](../../images/pickers/sptaxonomypicker/default.png)

```tsx
<SpTaxonomyPicker termsetId="termset-1" onOptionSelect={undefined} />
```

### With Value


![SpTaxonomyPicker: With Value](../../images/pickers/sptaxonomypicker/with-value.png)

```tsx
<SpTaxonomyPicker
  termsetId="termset-1"
  onOptionSelect={undefined}
  defaultSelectedOptions={[{ id: 'term-1', label: 'Germany' }]}
/>
```

### Multi Select


![SpTaxonomyPicker: Multi Select](../../images/pickers/sptaxonomypicker/multi-select.png)

```tsx
<SpTaxonomyPicker
  termsetId="termset-1"
  onOptionSelect={undefined}
  multiselect
  defaultSelectedOptions={[
    { id: 'term-1', label: 'Germany' },
    { id: 'term-4', label: 'Poland' },
  ]}
/>
```

### Disabled


![SpTaxonomyPicker: Disabled](../../images/pickers/sptaxonomypicker/disabled.png)

```tsx
<SpTaxonomyPicker
  termsetId="termset-1"
  onOptionSelect={undefined}
  disabled
  defaultSelectedOptions={[{ id: 'term-1', label: 'Germany' }]}
/>
```

### Open term tree


![SpTaxonomyPicker: Open term tree](../../images/pickers/sptaxonomypicker/open-term-tree.png)

```tsx
<SpTaxonomyPicker termsetId="termset-1" onOptionSelect={undefined} multiselect />
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `input` | `NonNullable<Omit<ComponentProps<Partial<TagPickerInputSlots>>, "chi...` |  |  |
| `list` | `Slot` |  | Popup with the term tree |
| `expandIcon` | `Slot` |  | The dropdown arrow icon |
| `secondaryAction` | `Slot` |  | A secondary action should be a button-like element to be rendered right after the trigger responsible for opening/closing the tag picker popover. |
| `inline` | `boolean` | `false` | TagPickers are rendered out of DOM order on `document.body` by default, use this to render the popover in DOM order |
| `positioning` | `PositioningShorthand` |  | Configure the positioning of the combobox dropdown. Please refer to the [positioning documentation](https://react.fluentui.dev/?path=/docs/concepts-developer-positioning-components--default#anchor-to-target) for more details. |
| `appearance` | `"underline" \| "filled-darker" \| "filled-lighter" \| "outline"` | `'outline'` | Controls the colors and borders of the combobox trigger. |
| `context` | `SpWebContext` | `context of the SpContextProvider` | SPFx context (this.context of the web part or extension). |
| `web` | `string` | `web of the SpContextProvider, else the current web of `context`` | Absolute url of the web the component reads from. |
| `termsetId` * | `string` |  | Id of the term set |
| `language` | `string` |  | Label language, e.g. 'de-DE'. Defaults to the default label |
| `multiselect` | `boolean` |  |  |
| `required` | `boolean` |  | At least one term must stay selected |
| `tag` | `Pick<TagProps, "size" \| "appearance" \| "shape">` |  | Props of the selected tags |
| `selectedOptions` | `TaxonomyPickerValue[]` |  | Selected terms, controlled |
| `defaultSelectedOptions` | `TaxonomyPickerValue[]` |  | Selected terms, uncontrolled |
| `onOptionSelect` | `OptionSelectHandler<TaxonomyPickerValue>` |  | Called when a term is checked or removed. `optionValue` is the term id |
| `open` | `boolean` |  | Popup open state, controlled |
| `defaultOpen` | `boolean` |  | Popup open state, uncontrolled |
| `onOpenChange` | `OpenChangeHandler` |  |  |

`*` required. Fluent UI v9 props of the underlying component are passed through.
