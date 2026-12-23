# SpContextProvider

Gives every Boost UI component the SPFx context and the current web (url, title, user, time zone, regional settings). Put it once around your web part, extension or form customizer, then SharePoint components like `SpListSelect`, `SpPeoplePicker` or `SpFilePicker` need no `context` prop. Without a provider, pass `context` (and `web`) to the component directly. Props on the component always win over the provider.

```tsx
import { SpContextProvider } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/setup-spcontextprovider--context-value)

## Provider or props

Every SharePoint component (`Sp*`, `GraphPersona*`) gets the SPFx context and the web in one of two ways. You choose:

| | How | When |
|---|---|---|
| Provider | `<SpContextProvider context={this.context} web={...}>` once around your app | Recommended. One place, components without extra props, web data (user, time zone, groups) loaded once and cached |
| Props | `context` and `web` on the component | A single component, a quick test, or a component that reads from another site |

`SpFormatter` reads the current user, web, time zone and language from the provider too (`@me`, `@currentWeb`, dates).

Props on a component always win over the provider. `web` alone switches only the site, the context still comes from the provider.

## Setup in SPFx

```tsx
import { SpContextProvider, SpFluentProvider } from 'spfx-boost-ui'

export default class ProjectsWebPart extends BaseClientSideWebPart<IProps> {
  public render(): void {
    ReactDom.render(
      <SpFluentProvider id={this.instanceId} isDarkTheme={this._isDarkTheme}>
        <SpContextProvider context={this.context} web={this.context.pageContext.web.absoluteUrl}>
          <Projects />
        </SpContextProvider>
      </SpFluentProvider>,
      this.domElement
    )
  }
}
```

It works the same in list view command sets and form customizers (`ListViewCommandSetContext`, `FormCustomizerContext`).

## Props

| Name | Type | Description |
|---|---|---|
| `context` | `BaseComponentContext` | SPFx context (`this.context`) of a web part, form customizer, command set or Copilot UX component |
| `web` | `string` | Absolute url of the web the components read from. Usually `context.pageContext.web.absoluteUrl` |
| `getUserGroups` | `boolean` | Also load the SharePoint groups of the current user (`web.userGroups`). Default `false` |
| `getJoinedTeamsIds` | `boolean` | Also load the ids of the user's teams (`web.joinedTeamsId`). Default `false` |
| `fallback` | `ReactNode` | Shown while the web data loads |
| `showFallback` | `boolean` | Show `fallback` even after loading, e.g. while your own data loads |

## useSPContext

Your own components read the same values with `useSPContext()`:

```tsx
const { context, web, loading } = useSPContext()

const sp = spfi(web.url).using(SPFx(context))
```

`web` has `url`, `origin`, `id`, `title`, `serverRelativeUrl`, `timeZone` (IANA, e.g. `Europe/Berlin`), `timeZoneId`, `user` and, when requested, `userGroups` and `joinedTeamsId`.

In your own Boost UI style components use `useSpComponentContext(props)` instead: it takes `context` / `web` from the props first and the provider second.

## Examples

### What the components get

`useSPContext()` returns `{ context, web, loading }`. The values below come from the Storybook mock of a SharePoint site.
![SpContextProvider: What the components get](../../images/setup/spcontextprovider/what-the-components-get.png)

```tsx
const { context, web } = useSPContext()

web.url          // https://contoso.sharepoint.com/sites/demo
web.title        // Demo
web.timeZone     // Europe/Berlin (IANA, from the regional settings of the web)
web.user         // current user (id, title, email, sip)
```

### Components without context prop

Inside the provider the SharePoint components load from the current web. `web` on a component reads from another site, `context` on a component replaces the provider for that component.
![SpContextProvider: Components without context prop](../../images/setup/spcontextprovider/components-without-context-prop.png)

```tsx
<SpContextProvider context={context} web={context.pageContext.web.absoluteUrl}>
  <SpListSelect placeholder="Select a list" onOptionSelect={(ev, { optionValue }) => setList(optionValue)} />
  <SpListViewSelect listId={list} placeholder="Select a view" />
  <SpPeoplePicker placeholder="Search people" />

  {/* another site */}
  <SpListSelect web="https://contoso.sharepoint.com/sites/hr" />
</SpContextProvider>

// or without a provider: everything on the component
<SpListSelect context={this.context} web="https://contoso.sharepoint.com/sites/hr" />
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `context` * | `SpWebContext` |  |  |
| `web` | `string` |  |  |
| `getUserGroups` | `boolean` | `false` | Should fetch user groups |
| `getJoinedTeamsIds` | `boolean` | `false` | Should fetch user groups |
| `fallback` | `ReactNode` |  |  |
| `showFallback` | `boolean` |  |  |

`*` required. Fluent UI v9 props of the underlying component are passed through.
