# SpPeoplePicker

People picker for SharePoint (ClientPeoplePickerSearchUser) with suggestions, single or multi select, users and/or groups. Value is `SpUserType[]`.

```tsx
import { SpPeoplePicker } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/pickers-sppeoplepicker--default)

## Suggestions

When the user clicks into the picker, it shows suggestions before anything is typed. They are loaded once, the first time the popup opens. Typing 3 or more characters replaces them with search results from SharePoint (`ClientPeoplePickerSearchUser`). Users that are already selected are never suggested.

| `suggestionsType` | Suggestions |
|---|---|
| `'people'` (default) | The current user ("Me") and the user's manager ("My manager", Microsoft Graph `/me/manager`). Without a manager, only "Me". |
| `'tokens'` | Placeholders instead of real people: current user (`@me`), manager (`@manager`) and direct reports (`@directReports`). Resolve them later for the user who opens the form, e.g. for default values, approvers or rules. |
| `'none'` | No suggestions. The popup opens when the user types. |

```tsx
// "Me" and "My manager"
<SpPeoplePicker />

// tokens for templates and rules
<SpPeoplePicker suggestionsType="tokens" onOptionSelect={(ev, { selectedOptions }) => save(selectedOptions)} />

// search only
<SpPeoplePicker suggestionsType="none" />
```

The manager comes from Microsoft Graph through the SPFx context. If that call fails (no Graph access, no manager set in Entra ID), the picker quietly suggests only "Me".

## Examples

### Default


![SpPeoplePicker: Default](../../images/pickers/sppeoplepicker/default.png)

```tsx
<SpPeoplePicker placeholder="Search people" />
```

### With Value


![SpPeoplePicker: With Value](../../images/pickers/sppeoplepicker/with-value.png)

```tsx
<SpPeoplePicker
  defaultSelectedOptions={[
    {
      id: '7',
      title: 'Anna Schneider',
      email: 'anna.schneider@contoso.com',
      sip: 'anna.schneider@contoso.com',
      jobTitle: 'Marketing Manager',
      department: 'Marketing',
      picture: '',
    },
  ]}
/>
```

### Multi Select


![SpPeoplePicker: Multi Select](../../images/pickers/sppeoplepicker/multi-select.png)

```tsx
<SpPeoplePicker
  multiselect
  defaultSelectedOptions={[
    {
      id: '7',
      title: 'Anna Schneider',
      email: 'anna.schneider@contoso.com',
      sip: 'anna.schneider@contoso.com',
      jobTitle: 'Marketing Manager',
      department: 'Marketing',
      picture: '',
    },
    {
      id: '8',
      title: 'Piotr Nowak',
      email: 'piotr.nowak@contoso.com',
      sip: 'piotr.nowak@contoso.com',
      jobTitle: 'SharePoint Developer',
      department: 'IT',
      picture: '',
    },
    {
      id: '9',
      title: 'Lucia Rossi',
      email: 'lucia.rossi@contoso.com',
      sip: 'lucia.rossi@contoso.com',
      jobTitle: 'Account Executive',
      department: 'Sales',
      picture: '',
    },
  ]}
/>
```

### Sizes


![SpPeoplePicker: Sizes](../../images/pickers/sppeoplepicker/sizes.png)

```tsx
<>
  {['small', 'medium', 'large'].map((size) => (
    <SpPeoplePicker
      key={size}
      size={size}
      defaultSelectedOptions={demoUsers.slice(1, 2)}
    />
  ))}
</>
```

### Appearance


![SpPeoplePicker: Appearance](../../images/pickers/sppeoplepicker/appearance.png)

```tsx
<>
  {['outline', 'underline', 'filled-darker', 'filled-lighter'].map((appearance) => (
    <SpPeoplePicker
      key={appearance}
      appearance={appearance}
      defaultSelectedOptions={demoUsers.slice(2, 3)}
    />
  ))}
</>
```

### Suggestions

Before the user types, the popup shows suggestions. With the default `suggestionsType='people'` these are the current user ("Me") and the user's manager from Microsoft Graph (`/me/manager`). Typing 3 or more characters switches to search results.
![SpPeoplePicker: Suggestions](../../images/pickers/sppeoplepicker/suggestions.png)

```tsx
<SpPeoplePicker placeholder="Search people" />
```

### Token suggestions

`suggestionsType='tokens'` suggests placeholders instead of people: current user (`@me`), manager (`@manager`) and direct reports (`@directReports`) of the current user. Use it for templates, rules and default values that are resolved later for the user who opens the form.
![SpPeoplePicker: Token suggestions](../../images/pickers/sppeoplepicker/token-suggestions.png)

```tsx
<SpPeoplePicker suggestionsType="tokens" placeholder="Pick a token" />
```

### No suggestions

`suggestionsType='none'` opens no popup until the user types.
![SpPeoplePicker: No suggestions](../../images/pickers/sppeoplepicker/no-suggestions.png)

```tsx
<SpPeoplePicker suggestionsType="none" placeholder="Type a name" />
```

### Search results


![SpPeoplePicker: Search results](../../images/pickers/sppeoplepicker/search-results.png)

```tsx
<SpPeoplePicker multiselect />
```

### Disabled


![SpPeoplePicker: Disabled](../../images/pickers/sppeoplepicker/disabled.png)

```tsx
<SpPeoplePicker
  disabled
  defaultSelectedOptions={[
    {
      id: '7',
      title: 'Anna Schneider',
      email: 'anna.schneider@contoso.com',
      sip: 'anna.schneider@contoso.com',
      jobTitle: 'Marketing Manager',
      department: 'Marketing',
      picture: '',
    },
  ]}
/>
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
| `selectedOptions` | `SpUserType[]` |  | Selected options, controlled |
| `defaultSelectedOptions` | `SpUserType[]` |  | Selected options, uncontrolled |
| `onOptionSelect` | `OptionSelectHandler<SpUserType>` |  | Called when an option is added or removed |
| `open` | `boolean` |  | Popup open state, controlled |
| `defaultOpen` | `boolean` |  | Popup open state, uncontrolled |
| `onOpenChange` | `OpenChangeHandler` |  |  |
| `principalType` | `PrincipalType` | `PrincipalType.User` |  |
| `principalSource` | `PrincipalSource` | `PrincipalSource.All` |  |
| `suggestionsType` | `"none" \| "people" \| "siteGroups" \| "tokens"` | `'people'` | Suggestions shown before typing |

`*` required. Fluent UI v9 props of the underlying component are passed through.
