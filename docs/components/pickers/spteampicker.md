# SpTeamPicker

Search and select Microsoft Teams (Microsoft Graph), single or multiple.

```tsx
import { SpTeamPicker } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/pickers-spteampicker--default)

## Examples

### Default


![SpTeamPicker: Default](../../images/pickers/spteampicker/default.png)

```tsx
<SpTeamPicker />
```

### Multiselect


![SpTeamPicker: Multiselect](../../images/pickers/spteampicker/multiselect.png)

```tsx
<SpTeamPicker
  multiselect
  defaultSelectedOptions={[
    {
      id: 't1',
      displayName: 'Project Alpha',
    },
    {
      id: 't2',
      displayName: 'Sales DACH',
    },
  ]}
/>
```

### Sizes


![SpTeamPicker: Sizes](../../images/pickers/spteampicker/sizes.png)

```tsx
<div
  style={{
    display: 'grid',
    gap: 12,
  }}
>
  {(['medium', 'large', 'extra-large'] as const).map((size) => (
    <SpTeamPicker
      key={size}
      size={size}
      multiselect
      defaultSelectedOptions={[
        {
          id: 't1',
          displayName: 'Project Alpha',
        },
        {
          id: 't4',
          displayName: 'People & Culture',
        },
      ]}
    />
  ))}
</div>
```

### Open


![SpTeamPicker: Open](../../images/pickers/spteampicker/open.png)

```tsx
<SpTeamPicker multiselect />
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
| `selectedOptions` | `SpTeamPickerItem[]` |  | Selected options, controlled |
| `defaultSelectedOptions` | `SpTeamPickerItem[]` |  | Selected options, uncontrolled |
| `onOptionSelect` | `OptionSelectHandler<SpTeamPickerItem>` |  | Called when an option is added or removed |
| `open` | `boolean` |  | Popup open state, controlled |
| `defaultOpen` | `boolean` |  | Popup open state, uncontrolled |
| `onOpenChange` | `OpenChangeHandler` |  |  |

`*` required. Fluent UI v9 props of the underlying component are passed through.
