# Getting started

Add Boost UI to a SharePoint Framework (SPFx) solution: install the package, register the texts, wrap your app once and use the first component.

## Requirements

| | |
|---|---|
| SPFx | 1.21 or newer |
| React | 17 (SPFx up to 1.23) or 18 (SPFx 1.24) |
| UI library | [Fluent UI v9](https://react.fluentui.dev) (`@fluentui/react-components`) |

New to SPFx? [Set up your development environment](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/set-up-your-development-environment) and create a web part with React first.

## 1. Install

Run this in the folder of your SPFx solution:

```bash
npm install spfx-boost-ui @fluentui/react-components
```

## 2. Register the texts

The components bring their texts in English, German, Polish, Italian, Spanish and French, and SharePoint loads the language of the site. SPFx has to know where the files are. Add `BoostUiStrings` to `localizedResources` in `config/config.json` and keep your own entries:

```json
{
  "localizedResources": {
    "BoostUiStrings": "node_modules/spfx-boost-ui/lib/i18n/boostUi/{locale}.js"
  }
}
```

Without this entry the web part does not load, because the module `BoostUiStrings` is missing.

## 3. Wrap your app

Put the two providers around your app in the web part, form customizer or command set:

```tsx
import * as React from 'react'
import * as ReactDom from 'react-dom'
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base'
import { SpContextProvider, SpFluentProvider } from 'spfx-boost-ui'

import { Projects } from './components/Projects'

export default class ProjectsWebPart extends BaseClientSideWebPart<{}> {
  public render(): void {
    ReactDom.render(
      <SpFluentProvider id={this.instanceId}>
        <SpContextProvider context={this.context} web={this.context.pageContext.web.absoluteUrl}>
          <Projects />
        </SpContextProvider>
      </SpFluentProvider>,
      this.domElement
    )
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement)
  }
}
```

The file needs the extension `.tsx`. With React 18 you can use `createRoot(this.domElement)` instead of `ReactDom.render`.

Both providers are optional:

- [SpFluentProvider](spfluentprovider.md) is the Fluent UI provider made for SharePoint pages. A plain `FluentProvider` works too.
- [SpContextProvider](spcontextprovider.md) gives all components the SPFx context and the site. Without it, pass `context` and `web` as props to each SharePoint component.

## 4. Use a component

```tsx
import * as React from 'react'
import { Field } from '@fluentui/react-components'
import { SpPeoplePicker, SpUserType } from 'spfx-boost-ui'

export const Projects: React.FC = () => {
  const [owner, setOwner] = React.useState<SpUserType[]>([])

  return (
    <Field label="Project owner">
      <SpPeoplePicker
        placeholder="Search people"
        selectedOptions={owner}
        onOptionSelect={(ev, data) => setOwner(data.selectedOptions)}
      />
    </Field>
  )
}
```

All components follow the same rules as Fluent UI v9:

| Kind | Value | Event |
|---|---|---|
| Inputs | `value` or `defaultValue` | `onChange(ev, { value })` |
| Pickers and selects | `selectedOptions` or `defaultSelectedOptions`, always an array | `onOptionSelect(ev, { optionValue, selectedOptions })` |
| Popups | `open` or `defaultOpen` | `onOpenChange(ev, { open })` |

[SpFormatter](../formatting/spformatter.md) also needs its stylesheet, import it once:

```tsx
import 'spfx-boost-ui/styles/sp-formatter.css'
```

## 5. Microsoft Graph permissions

These components read from Microsoft Graph and need a permission (delegated):

| Component | Permission | Used for |
|---|---|---|
| [SpPeoplePicker](../pickers/sppeoplepicker.md) | `User.Read.All` | Suggestion "My manager". Without it, only "Me" is suggested |
| [GraphPersona](../display/graphpersona.md) | `User.ReadBasic.All` | Photos. Without it, initials are shown |
| [GraphPersonaCard](../display/graphpersonacard.md), [GraphPersonaPopover](../display/graphpersonapopover.md) | `User.Read.All`, `Presence.Read.All` | Profile, manager and direct reports, presence |
| [SpListItemComments](../inputs/splistitemcomments.md) | `User.ReadBasic.All` | Photos of the authors. Without it, initials are shown |
| [SpSitePicker](../pickers/spsitepicker.md) | `Sites.Read.All` | Site search and followed sites |
| [SpTeamPicker](../pickers/spteampicker.md) | `GroupMember.Read.All` | Team search |
| [SpContextProvider](spcontextprovider.md) with `getJoinedTeamsIds` | `Team.ReadBasic.All` | Teams of the current user |
| [SpContextProvider](spcontextprovider.md) | `User.Read.All` | Manager of the current user (`web.manager`). Optional, stays empty without it |

All other SharePoint pickers and selects only use the SharePoint REST API with the rights of the current user and need **no** Graph permission: SpLookupPicker, SpTaxonomyPicker, SpListItemPicker, SpFilePicker, SpListSelect, SpListViewSelect, SpColumnSelect, SpContentTypeSelect and SpSiteGroupSelect. The same goes for SpFormatter, the inputs and the color pickers.

[SpLocationPicker](../pickers/splocationpicker.md) is a special case: it searches with the Outlook service (`https://outlook.office365.com`), not with Microsoft Graph.

Add them to `config/package-solution.json`. This is the full list, delete what you do not use (`User.Read.All` already includes `User.ReadBasic.All`):

```json
{
  "solution": {
    "webApiPermissionRequests": [
      { "resource": "Microsoft Graph", "scope": "User.ReadBasic.All" },
      { "resource": "Microsoft Graph", "scope": "User.Read.All" },
      { "resource": "Microsoft Graph", "scope": "Presence.Read.All" },
      { "resource": "Microsoft Graph", "scope": "Sites.Read.All" },
      { "resource": "Microsoft Graph", "scope": "GroupMember.Read.All" },
      { "resource": "Microsoft Graph", "scope": "Team.ReadBasic.All" }
    ]
  }
}
```

After you upload the package to the app catalog, an administrator approves the requests in the SharePoint admin center under **Advanced > API access**.

## Troubleshooting

| Problem | Solution |
|---|---|
| The web part does not load, the console mentions `BoostUiStrings` | The entry in `config/config.json` is missing (step 2). Restart the local server after the change |
| Components have no colors or spacing | There is no `SpFluentProvider` or `FluentProvider` around them (step 3) |
| A SharePoint picker finds nothing | `SpContextProvider` is missing, or pass `context` and `web` as props |
| The profile card stays empty | The Graph permissions are not approved yet (step 5) |
