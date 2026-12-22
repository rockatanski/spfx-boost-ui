# FileIcon

Office file type icon for a file name or extension (`@fluentui/react-file-type-icons`). The images are loaded from the Microsoft CDN (`res.cdn.office.net`).

```tsx
import { FileIcon } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/display-fileicon--default)

## Examples

### Default


![FileIcon: Default](../../images/display/fileicon/default.png)

```tsx
<FileIcon fileName="report.docx" size={32} />
```

### File Types


![FileIcon: File Types](../../images/display/fileicon/file-types.png)

```tsx
<>
  {[
    'report.docx',
    'budget.xlsx',
    'pitch.pptx',
    'contract.pdf',
    'photo.png',
    'archive.zip',
  ].map((f) => (
    <FileIcon key={f} fileName={f} size={32} />
  ))}
</>
```

### Sizes


![FileIcon: Sizes](../../images/display/fileicon/sizes.png)

```tsx
<FileIcon fileName="report.docx" size={16} />
<FileIcon fileName="report.docx" size={32} />
<FileIcon fileName="report.docx" size={64} />
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `fileName` | `string` |  | File name or url, the icon is taken from its extension |
| `iconName` | `string \| FileIconType` |  | Extension ('docx') or FileIconType. Takes precedence over fileName |
| `size` | `FileTypeIconSize` | `16` | Icon size in px |

`*` required. Fluent UI v9 props of the underlying component are passed through.
