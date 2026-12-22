# GraphPersonaCard

Profile card from Microsoft Graph: photo, presence, job title, contact details, manager and direct reports. Use it on its own (e.g. in a panel) or through GraphPersona / GraphPersonaPopover.

```tsx
import { GraphPersonaCard } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/display-graphpersonacard--default)

## Examples

### With object id

Microsoft Entra ID object id (GUID) of the user.
![GraphPersonaCard: With object id](../../images/display/graphpersonacard/with-object-id.png)

```tsx
<GraphPersonaCard userId="3f2b9c1e-6a47-4d2e-9b8a-1c5e7f0a2d41" />
```

### With UPN

The user principal name (UPN). Usually the sign-in e-mail address.
![GraphPersonaCard: With UPN](../../images/display/graphpersonacard/with-upn.png)

```tsx
<GraphPersonaCard userId="anna.schneider@contoso.com" />
```

### With manager

Manager and direct reports are shown by default. `showDirectReports={false}` leaves only the manager.
![GraphPersonaCard: With manager](../../images/display/graphpersonacard/with-manager.png)

```tsx
<GraphPersonaCard userId="anna.schneider@contoso.com" showDirectReports={false} />
```

### With direct reports

`showManager={false}` leaves only the direct reports.
![GraphPersonaCard: With direct reports](../../images/display/graphpersonacard/with-direct-reports.png)

```tsx
<GraphPersonaCard userId="anna.schneider@contoso.com" showManager={false} />
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `context` | `SpWebContext` | `context of the SpContextProvider` | SPFx context (this.context of the web part or extension). |
| `web` | `string` | `web of the SpContextProvider, else the current web of `context`` | Absolute url of the web the component reads from. |
| `userId` * | `string` |  | Microsoft Entra ID object id (GUID, e.g. `3f2b9c1e-6a47-4d2e-9b8a-1c5e7f0a2d41`) or user principal name (UPN, e.g. `anna.schneider@contoso.com`) |
| `showManager` | `boolean` | `true` | Show manager section. |
| `showDirectReports` | `boolean` | `true` | Show direct reports section. |

`*` required. Fluent UI v9 props of the underlying component are passed through.
