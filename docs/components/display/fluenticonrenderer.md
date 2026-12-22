# FluentIconRenderer

Renders any Fluent UI icon by name (e.g. the value of `FluentIconsPicker`). The icons are loaded on demand in their own chunk. Accepts the props of a Fluent icon (`fontSize`, `primaryFill`, `className`, ...).

```tsx
import { FluentIconRenderer } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/display-fluenticonrenderer--default)

## Examples

### Default


![FluentIconRenderer: Default](../../images/display/fluenticonrenderer/default.png)

```tsx
<FluentIconRenderer iconName="CalendarRegular" fontSize={32} />
```

### Icons


![FluentIconRenderer: Icons](../../images/display/fluenticonrenderer/icons.png)

```tsx
<>
  {[
    'CalendarRegular',
    'PeopleFilled',
    'DocumentRegular',
    'MailRegular',
    'CheckmarkCircleFilled',
  ].map((n) => (
    <FluentIconRenderer key={n} iconName={n} fontSize={28} />
  ))}
</>
```

### Sizes


![FluentIconRenderer: Sizes](../../images/display/fluenticonrenderer/sizes.png)

```tsx
<>
  {[16, 20, 24, 32, 48].map((size) => (
    <FluentIconRenderer key={size} iconName="StarFilled" fontSize={size} />
  ))}
</>
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `primaryFill` | `string` |  |  |
| `title` | `string` |  |  |
| `filled` | `boolean` |  | Whether to render the filled version of the icon. NOTE: This prop is only applicable when using bundled icons created with `bundleIcon`. |
| `idPrefix` | `string` |  | Prefix applied to the locally-scoped SVG `id`s (gradients, clip paths, filters) of a `Color` icon variant, along with their matching `url(#…)` references. Use a unique value per rendered instance to avoid global DOM id collisions when the same color icon appears multiple times on a page. NOTE: This prop only applies to `Color` icon variants; it is ignored by mono-color icons. |
| `iconName` * | `string` |  | Icon name, e.g. "CalendarRegular" (sized names like "Calendar24Regular" also work) |

`*` required. Fluent UI v9 props of the underlying component are passed through.
