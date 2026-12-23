## Why not FluentProvider?

A plain `FluentProvider` works on a SharePoint page, but with some problems that `SpFluentProvider` solves:

- **Unique ids per web part.** Fluent v9 generates ids like `fui-r1`. Two web parts on one page generate the same ids, labels and popups then point to the wrong element. `id` adds a prefix (use `this.instanceId`).
- **Popups above SharePoint.** Dropdowns, dialogs and menus render in a portal. `PortalCompatProvider` keeps them working next to the Fluent v8 UI of SharePoint (property pane, panels).
- **Tabster fix.** SharePoint creates an older Tabster (focus management) instance. Fluent v9 popovers crash on it (`attrHandlers` missing). The provider patches it.
- **Transparent background**, so the web part takes the section background of the page.

## Props

| Name | Type | Description |
|---|---|---|
| `id` | `string` | Prefix for generated ids, e.g. `this.instanceId` |
| `isDarkTheme` | `boolean` | `webDarkTheme` instead of `webLightTheme` when no `theme` is given |
| `theme` | `Partial<Theme>` | Own Fluent v9 theme, e.g. from `sharePointToFluentV9Theme` |
| `openLink` | `(url: string) => void` | Opens every link inside of the provider instead of a new browser tab |
| `fitPopups` | `boolean` | Makes the page higher while a popup is open that would not fit. For iframes that are as high as their content. Default `false` |
| `style`, `className` | | Styles of the provider element |

A dark `theme` also switches native links, scrollbars and the code editor to dark, no matter if it comes from `isDarkTheme` or `theme`.

## Copilot UX components

A Copilot UX component (`BaseCopilotComponent`, SPFx 1.24) runs in an iframe inside of the chat. Three things differ from a web part:

```tsx
import { BaseCopilotComponent } from '@microsoft/sp-copilot-component'
import { SpContextProvider, SpFluentProvider } from 'spfx-boost-ui'

// in render() of your component
<SpFluentProvider
  id={this.context.instanceId}
  isDarkTheme={this.hostContext.theme === 'dark'}
  fitPopups={this.hostContext.displayMode !== 'fullscreen'}
  openLink={(url) => void this.context.copilotBridge.openLinkAsync(url)}
>
  <SpContextProvider context={this.context} web={siteUrl}>
    <ProjectForm />
  </SpContextProvider>
</SpFluentProvider>
```

- **Links.** `openLink` gets all links of the components: the file of `SpFilePicker`, links in the text editor, mail and phone on the persona card. In your own components use `useOpenLink()`.
- **Popups.** The iframe is as high as its content, and popups do not count as content. `fitPopups` reserves the missing height while a calendar, a list or a dialog is open and gives it back afterwards. Leave it off in fullscreen mode and on SharePoint pages.
- **Dark theme.** Copilot has its own light and dark setting, take it from `hostContext.theme`.

Put it outside of `SpContextProvider`, see [SpContextProvider](spcontextprovider.md).
