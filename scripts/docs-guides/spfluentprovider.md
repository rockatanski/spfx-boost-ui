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
| `style`, `className` | | Styles of the provider element |

Put it outside of `SpContextProvider`, see [SpContextProvider](spcontextprovider.md).
