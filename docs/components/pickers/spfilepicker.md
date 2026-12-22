# SpFilePicker

File dialog: browse sites, document libraries and folders, filter by file type.

```tsx
import { SpFilePicker } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/pickers-spfilepicker--default)

## Examples

### Default


![SpFilePicker: Default](../../images/pickers/spfilepicker/default.png)

```tsx
<SpFilePicker placeholder="Select a file" />
```

### With value


![SpFilePicker: With value](../../images/pickers/spfilepicker/with-value.png)

```tsx
<SpFilePicker defaultValue="https://contoso.sharepoint.com/sites/demo/Shared Documents/Budget 2027.xlsx" />
```

### Dialog


![SpFilePicker: Dialog](../../images/pickers/spfilepicker/dialog.png)

```tsx
<SpFilePicker placeholder="Select a file" />
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `accept` | `SpFilePickerAccept` |  | Allowed files, e.g. ['jpeg', 'jpg'] or ['image']; all files if empty |
| `context` | `SpWebContext` | `context of the SpContextProvider` | SPFx context (this.context of the web part or extension). |
| `web` | `string` | `web of the SpContextProvider, else the current web of `context`` | Absolute url of the web the component reads from. |
| `showNotAccepted` | `boolean` | `false` | Files that are not allowed are shown disabled instead of hidden |
| `value` | `string` |  | Absolute url of the selected file, controlled |
| `defaultValue` | `string` |  | Absolute url of the selected file, uncontrolled |
| `onChange` | `(ev: SyntheticEvent<Element, Event>, data: SpFilePickerOnChangeData...` |  | Called when a file is selected or removed |
| `open` | `boolean` |  | Dialog open state, controlled |
| `defaultOpen` | `boolean` |  | Dialog open state, uncontrolled |
| `onOpenChange` | `OpenChangeHandler` |  |  |
| `dialogTitle` | `string` |  | dialog title |
| `disabled` | `boolean` |  |  |
| `readOnly` | `boolean` |  |  |

`*` required. Fluent UI v9 props of the underlying component are passed through.
