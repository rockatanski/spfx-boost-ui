# GraphPersona

Persona with photo and presence from Microsoft Graph. Shows the GraphPersonaCard on hover. Reads the SPFx context from the `SpContextProvider` or from the `context` prop. Accepts all Fluent UI v9 `Persona` props.

```tsx
import { GraphPersona } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/display-graphpersona--default)

## Examples

### With object id

Microsoft Entra ID object id (GUID) of the user.
![GraphPersona: With object id](../../images/display/graphpersona/with-object-id.png)

```tsx
<GraphPersona
  userId="8c1d4e7a-2b95-4f63-a0d8-5e2f9b3c7a16"
  name="Piotr Nowak"
  secondaryText="SharePoint Developer"
/>
```

### With UPN

The user principal name (UPN). Usually the sign-in e-mail address.
![GraphPersona: With UPN](../../images/display/graphpersona/with-upn.png)

```tsx
<GraphPersona
  userId="piotr.nowak@contoso.com"
  name="Piotr Nowak"
  secondaryText="SharePoint Developer"
/>
```

### Sizes


![GraphPersona: Sizes](../../images/display/graphpersona/sizes.png)

```tsx
<>
  <GraphPersona
    userId="anna.schneider@contoso.com"
    name="Anna Schneider"
    secondaryText="Marketing Manager"
    size={size}
  />
</>
```

### Without SpContextProvider

Pass the SPFx context as `context`. Photo and profile card use it, no provider is needed.
![GraphPersona: Without SpContextProvider](../../images/display/graphpersona/without-spcontextprovider.png)

```tsx
<GraphPersona
  context={this.context}
  userId="lucia.rossi@contoso.com"
  name="Lucia Rossi"
  secondaryText="Account Executive"
/>
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `popover` | `Slot` |  |  |
| `graphPersonaCard` | `Slot` |  |  |
| `size` | `"small" \| "medium" \| "large" \| "extra-large" \| "extra-small" \| "huge"` | `medium` | The size of a Persona and its text. |
| `name` | `string` |  | The name of the person or entity represented by the Persona. When `primaryText` is not provided, this will be used as the default value for `primaryText`. |
| `avatar` | `Slot` |  | Avatar to display. If a PresenceBadge and an Avatar are provided, the Avatar will display the PresenceBadge as its presence. |
| `presence` | `Slot` |  | PresenceBadge to display. If `presenceOnly` is true, the PresenceBadge will be displayed instead of the Avatar. |
| `primaryText` | `Slot` |  | The first line of text in the Persona, larger than the rest of the lines. `primaryText` defaults to the `name` prop. We recomend to only use `name`, use `primaryText` when the text is  different than the `name` prop. |
| `secondaryText` | `Slot` |  | The second line of text in the Persona. |
| `tertiaryText` | `Slot` |  | The third line of text in the Persona. |
| `quaternaryText` | `Slot` |  | The fourth line of text in the Persona. |
| `presenceOnly` | `boolean` | `false` | Whether to display only the presence. |
| `textPosition` | `"after" \| "before" \| "below"` | `after` | The position of the text relative to the avatar/presence. |
| `textAlignment` | `"center" \| "start"` | `start` | The vertical alignment of the text relative to the avatar/presence. |
| `context` | `SpWebContext` | `context of the SpContextProvider` | SPFx context (this.context of the web part or extension). |
| `userId` | `string` |  | Microsoft Entra ID object id (GUID, e.g. `3f2b9c1e-6a47-4d2e-9b8a-1c5e7f0a2d41`) or user principal name (UPN, e.g. `anna.schneider@contoso.com`). Shows the profile card on hover |

`*` required. Fluent UI v9 props of the underlying component are passed through.
