# SpFluentProvider

Fluent UI v9 `FluentProvider` made for SharePoint: own id prefix per web part (no id clashes when a page has several web parts), portal compatibility with Fluent v8 (dropdowns and dialogs above the SharePoint chrome), a fix for the Tabster instance of the SharePoint page, and the theme of the site via `sharePointToFluentV9Theme`.

```tsx
import { SpFluentProvider } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/setup-spfluentprovider--light-and-dark)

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

## Examples

### Light and dark


![SpFluentProvider: Light and dark](../../images/setup/spfluentprovider/light-and-dark.png)

```tsx
<SpFluentProvider id={this.instanceId} isDarkTheme={this._isDarkTheme}>
  <MyWebPart />
</SpFluentProvider>
```

### Theme of the SharePoint site

`sharePointToFluentV9Theme` turns the palette of the site theme (from `ThemeProvider` / `onThemeChanged` in SPFx) into a Fluent v9 theme, light or dark.
![SpFluentProvider: Theme of the SharePoint site](../../images/setup/spfluentprovider/theme-of-the-sharepoint-site.png)

```tsx
protected onThemeChanged(theme: IReadonlyTheme): void {
  this._fluentTheme = sharePointToFluentV9Theme(theme.palette, { isInverted: theme.isInverted })
  this.render()
}

<SpFluentProvider id={this.instanceId} theme={this._fluentTheme}>
  <MyWebPart />
</SpFluentProvider>
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` |  |  |
| `isDarkTheme` | `boolean` |  |  |
| `style` | `CSSProperties` |  |  |
| `className` | `string` |  |  |
| `theme` | `Partial<Theme>` |  |  |

`*` required. Fluent UI v9 props of the underlying component are passed through.
