# EyeDropper

Button that picks a color from the screen (browser EyeDropper API, Chrome and Edge). `onChange(ev, { value })` returns the hex color. Renders nothing where the API is not available.

```tsx
import { EyeDropper } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/utilities-eyedropper--default)

## Examples

### Default


![EyeDropper: Default](../../images/utilities/eyedropper/default.png)

```tsx
<EyeDropper />
```

### Appearance


![EyeDropper: Appearance](../../images/utilities/eyedropper/appearance.png)

```tsx
<>
  <EyeDropper appearance={appearance} />
</>
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"small" \| "medium" \| "large"` | `'medium'` | A button supports different sizes. |
| `icon` | `Slot` |  | Icon that renders either before or after the `children` as specified by the `iconPosition` prop. |
| `appearance` | `"transparent" \| "outline" \| "secondary" \| "primary" \| "subtle"` | `'secondary'` | A button can have its content and borders styled for greater emphasis or to be subtle. - 'secondary' (default): Gives emphasis to the button in such a way that it indicates a secondary action. - 'primary': Emphasizes the button as a primary action. - 'outline': Removes background styling. - 'subtle': Minimizes emphasis to blend into the background until hovered or focused. - 'transparent': Removes background and border styling. |
| `disabledFocusable` | `boolean` | `false` | When set, allows the button to be focusable even when it has been disabled. This is used in scenarios where it is important to keep a consistent tab order for screen reader and keyboard users. The primary example of this pattern is when the disabled button is in a menu or a commandbar and is seldom used for standalone buttons. When set, allows the button to be focusable even when it has been disabled. This is used in scenarios where it is important to keep a consistent tab order for screen reader and keyboard users. The primary example of this pattern is when the disabled button is in a menu or a commandbar and is seldom used for standalone buttons. |
| `iconPosition` | `"after" \| "before"` | `'before'` | A button can format its icon to appear before or after its content. |
| `shape` | `"square" \| "rounded" \| "circular"` | `'rounded'` | A button can be rounded, circular, or square. |
| `onChange` | `(ev: MouseEvent<HTMLAnchorElement \| HTMLButtonElement, MouseEvent>,...` |  | Called with the color picked from the screen |

`*` required. Fluent UI v9 props of the underlying component are passed through.
