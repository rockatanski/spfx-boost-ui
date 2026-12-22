# FluentEditor

Rich text editor in Fluent UI v9 style (bold, lists, links, colors), returns HTML. Fits SharePoint "Multiple lines of text" fields.

```tsx
import { FluentEditor } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/inputs-fluenteditor--default)

## Examples

### Default


![FluentEditor: Default](../../images/inputs/fluenteditor/default.png)

```tsx
<FluentEditor
  defaultValue="<p><strong>Kick-off</strong> on Monday.</p><ul><li>Agenda</li><li>Budget</li></ul>"
  focusOnInit
/>
```

### Ribbon Bottom


![FluentEditor: Ribbon Bottom](../../images/inputs/fluenteditor/ribbon-bottom.png)

```tsx
<FluentEditor
  defaultValue="<p><strong>Kick-off</strong> on Monday.</p><ul><li>Agenda</li><li>Budget</li></ul>"
  ribbonPosition="bottom"
/>
```

### Ribbon Inline


![FluentEditor: Ribbon Inline](../../images/inputs/fluenteditor/ribbon-inline.png)

```tsx
<FluentEditor
  defaultValue="<p><strong>Kick-off</strong> on Monday.</p><ul><li>Agenda</li><li>Budget</li></ul>"
  ribbonInline
/>
```

### No Ribbon


![FluentEditor: No Ribbon](../../images/inputs/fluenteditor/no-ribbon.png)

```tsx
<FluentEditor
  defaultValue="<p><strong>Kick-off</strong> on Monday.</p><ul><li>Agenda</li><li>Budget</li></ul>"
  showRibbon={false}
/>
```

### Sizes


![FluentEditor: Sizes](../../images/inputs/fluenteditor/sizes.png)

```tsx
<>
  {['small', 'medium', 'large'].map((size) => (
    <FluentEditor key={size} size={size} defaultValue={HTML} />
  ))}
</>
```

### Disabled


![FluentEditor: Disabled](../../images/inputs/fluenteditor/disabled.png)

```tsx
<FluentEditor
  defaultValue="<p><strong>Kick-off</strong> on Monday.</p><ul><li>Agenda</li><li>Budget</li></ul>"
  disabled
/>
```

### Controlled


![FluentEditor: Controlled](../../images/inputs/fluenteditor/controlled.png)

```tsx
{
  const [value, setValue] = React.useState(HTML)
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      <FluentEditor
        ribbonInline
        value={value}
        onChange={(_, data) => setValue(data.value)}
      />
      <code
        style={{
          fontSize: 12,
        }}
      >
        {value}
      </code>
    </div>
  )
}
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `root` | `Slot` |  | Outer frame with border, ribbon and editor |
| `editor` | `Slot` |  | The contentEditable area. Gets the native props (id, aria-*, placeholder, …) |
| `value` | `string` |  | HTML content, controlled |
| `defaultValue` | `string` |  | HTML content, uncontrolled (initial content) |
| `onChange` | `(ev: Event \| SyntheticEvent<Element, Event>, data: FluentEditorOnCh...` |  | Called when the content changes (on blur, on focus and after ribbon actions). `ev` is null for ribbon actions |
| `disabled` | `boolean` |  |  |
| `readOnly` | `boolean` |  |  |
| `focusOnInit` | `boolean` |  | Focus the editor on mount |
| `ribbonInline` | `boolean` |  | Show the ribbon inside the frame instead of as a popup under the editor |
| `ribbonPosition` | `"bottom" \| "top"` |  | Ribbon position when `ribbonInline` is set |
| `showRibbon` | `boolean` |  | Show the formatting ribbon (hidden when disabled or read-only) |
| `size` | `FluentEditorSize` | `'medium'` | Font size, padding and minimum height, like the Fluent UI v9 Input (12, 14 and 16px). |

`*` required. Fluent UI v9 props of the underlying component are passed through.
