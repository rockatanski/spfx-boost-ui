# SpSiteGroupSelect

Selectable Fluent UI v9 `List` with the SharePoint groups of the current site. Value is `SpSiteGroupType[]` (`selectedOptions` / `onOptionSelect`).

```tsx
import { SpSiteGroupSelect } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/selects-spsitegroupselect--default)

## Examples

### Default


![SpSiteGroupSelect: Default](../../images/selects/spsitegroupselect/default.png)

```tsx
<SpSiteGroupSelect />
```

### With Value


![SpSiteGroupSelect: With Value](../../images/selects/spsitegroupselect/with-value.png)

```tsx
<SpSiteGroupSelect defaultSelectedOptions={[{ Id: 4, Title: 'Demo Members' }]} />
```

### Single Select


![SpSiteGroupSelect: Single Select](../../images/selects/spsitegroupselect/single-select.png)

```tsx
<SpSiteGroupSelect multiselect={false} />
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `navigationMode` | `ListNavigationMode` |  |  |
| `context` | `SpWebContext` | `context of the SpContextProvider` | SPFx context (this.context of the web part or extension). |
| `web` | `string` | `web of the SpContextProvider, else the current web of `context`` | Absolute url of the web the component reads from. |
| `selectedOptions` | `SpSiteGroupType[]` |  | Selected groups, controlled |
| `defaultSelectedOptions` | `SpSiteGroupType[]` |  | Selected groups, uncontrolled |
| `onOptionSelect` | `OptionSelectHandler<SpSiteGroupType>` |  | Called when a group is checked or unchecked. `optionValue` is the group id |
| `multiselect` | `boolean` | `true` | Allow more than one group |

`*` required. Fluent UI v9 props of the underlying component are passed through.
