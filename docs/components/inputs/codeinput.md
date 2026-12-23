# CodeInput

Code editor (CodeMirror 6) with syntax highlighting, for JSON, JavaScript, CSS, HTML and more.

```tsx
import { CodeInput } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/inputs-codeinput--json)

## Examples

### Json


![CodeInput: Json](../../images/inputs/codeinput/json.png)

```tsx
<CodeInput
  defaultValue={`{
  "elmType": "div",
  "txtContent": "@currentField",
  "style": {
    "color": "=if(@currentField == 'Done', 'green', 'inherit')"
  }
}`}
  defaultLanguage="json"
  height="180px"
/>
```

### Java Script


![CodeInput: Java Script](../../images/inputs/codeinput/java-script.png)

```tsx
<CodeInput
  defaultValue={`const total = items
  .filter((i) => i.Status === "Done")
  .reduce((sum, i) => sum + i.Budget, 0);`}
  defaultLanguage="javascript"
  height="120px"
/>
```

### Read Only


![CodeInput: Read Only](../../images/inputs/codeinput/read-only.png)

```tsx
<CodeInput
  defaultValue={`{
  "elmType": "div",
  "txtContent": "@currentField",
  "style": {
    "color": "=if(@currentField == 'Done', 'green', 'inherit')"
  }
}`}
  defaultLanguage="json"
  readOnly
  height="180px"
/>
```

### Disabled


![CodeInput: Disabled](../../images/inputs/codeinput/disabled.png)

```tsx
<CodeInput
  defaultValue={`{
  "elmType": "div",
  "txtContent": "@currentField",
  "style": {
    "color": "=if(@currentField == 'Done', 'green', 'inherit')"
  }
}`}
  defaultLanguage="json"
  disabled
  height="180px"
/>
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `clearButton` | `Slot` |  | "Delete" button in the header |
| `languageDropdown` | `Slot` |  | Language selector in the header |
| `value` | `string` |  | Code, controlled |
| `defaultValue` | `string` |  | Code, uncontrolled |
| `onChange` | `(ev: SyntheticEvent<Element, Event>, data: CodeInputOnChangeData) =...` |  | ev is null for edits in the editor (CodeMirror has no React event) |
| `language` | `CodeInputLanguage` |  | Syntax highlighting, controlled |
| `defaultLanguage` | `CodeInputLanguage` | `'json'` | Syntax highlighting, uncontrolled. |
| `onLanguageChange` | `(ev: SyntheticEvent<Element, Event>, data: CodeInputOnLanguageChang...` |  |  |
| `height` | `string` | `'200px'` | Editor height. |
| `disabled` | `boolean` |  |  |
| `readOnly` | `boolean` |  | Read only, without header |
| `theme` | `"none" \| "dark" \| "light" \| Extension` | `light or dark` | CodeMirror theme, follows the Fluent theme when not set |

`*` required. Fluent UI v9 props of the underlying component are passed through.
