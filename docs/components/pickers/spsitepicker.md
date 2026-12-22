# SpSitePicker

Search and select SharePoint sites (followed sites and Microsoft Graph search).

```tsx
import { SpSitePicker } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/pickers-spsitepicker--default)

## Examples

### Default


![SpSitePicker: Default](../../images/pickers/spsitepicker/default.png)

```tsx
<SpSitePicker placeholder="Search sites" />
```

### With value


![SpSitePicker: With value](../../images/pickers/spsitepicker/with-value.png)

```tsx
<SpSitePicker
  defaultSelectedOptions={[
    {
      Title: 'HR Portal',
      Path: 'https://contoso.sharepoint.com/sites/hr',
      SiteId: 's2',
    },
  ]}
/>
```

### Search


![SpSitePicker: Search](../../images/pickers/spsitepicker/search.png)

```tsx
<SpSitePicker placeholder="Search sites" />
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
| `selectedOptions` | `SpSitePickerItem[]` |  | Selected options, controlled |
| `defaultSelectedOptions` | `SpSitePickerItem[]` |  | Selected options, uncontrolled |
| `onOptionSelect` | `OptionSelectHandler<SpSitePickerItem>` |  | Called when an option is added or removed |
| `open` | `boolean` |  | Popup open state, controlled |
| `defaultOpen` | `boolean` |  | Popup open state, uncontrolled |
| `onOpenChange` | `OpenChangeHandler` |  |  |

`*` required. Fluent UI v9 props of the underlying component are passed through.
