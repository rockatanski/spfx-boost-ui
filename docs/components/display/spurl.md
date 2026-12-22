# SpUrl

Value of a SharePoint Hyperlink column as a Fluent UI v9 `Link` (read only). Shows the description, or the URL when there is none, and opens in a new tab.

```tsx
import { SpUrl } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/display-spurl--default)

## Examples

### Default


![SpUrl: Default](../../images/display/spurl/default.png)

```tsx
<SpUrl
  value={{ Url: 'https://contoso.sharepoint.com/sites/demo', Description: 'Demo site' }}
/>
```

### Variants


![SpUrl: Variants](../../images/display/spurl/variants.png)

```tsx
<>
  <SpUrl
    value={{
      Url: 'https://contoso.sharepoint.com/sites/demo',
      Description: 'Demo site',
    }}
  />
  <SpUrl
    value={{
      Url: 'https://contoso.sharepoint.com/sites/demo',
    }}
  />
  <SpUrl
    appearance="subtle"
    value={{
      Url: 'https://contoso.sharepoint.com',
      Description: 'Contoso',
    }}
  />
</>
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `inline` | `boolean` | `false` | If true, changes styling when the link is being used alongside other text content. |
| `disabled` | `boolean` | `false` | Whether the link is disabled. |
| `appearance` | `"default" \| "subtle"` | `'default'` | A link can appear either with its default style or subtle. If not specified, the link appears with its default styling. |
| `disabledFocusable` | `boolean` | `false` | When set, allows the link to be focusable even when it has been disabled. This is used in scenarios where it is important to keep a consistent tab order for screen reader and keyboard users. |
| `value` | `SpUrlType \| ((string \| number \| readonly string[]) & SpUrlType)` |  | Hyperlink. Shows the description, or the URL when there is none. Renders nothing without a URL |

`*` required. Fluent UI v9 props of the underlying component are passed through.
