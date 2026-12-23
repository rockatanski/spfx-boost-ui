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
