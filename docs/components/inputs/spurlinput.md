# SpUrlInput

Value of a SharePoint Hyperlink column: address and display text in two Fluent UI v9 `Input`s. Value is `{ Url, Description }` (or `null` when both are empty), the display text is enabled once there is an address.

```tsx
import { SpUrlInput } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/inputs-spurlinput--default)

## Examples

### Default


![SpUrlInput: Default](../../images/inputs/spurlinput/default.png)

```tsx
<SpUrlInput />
```

### With value


![SpUrlInput: With value](../../images/inputs/spurlinput/with-value.png)

```tsx
<SpUrlInput
  defaultValue={{
    Url: 'https://contoso.sharepoint.com/sites/demo',
    Description: 'Demo site',
  }}
/>
```

### Controlled


![SpUrlInput: Controlled](../../images/inputs/spurlinput/controlled.png)

```tsx
const [value, setValue] = React.useState({ Url: 'https://contoso.sharepoint.com/sites/demo', Description: 'Demo site' })

<SpUrlInput value={value} onChange={(ev, data) => setValue(data.value)} />
```

### Without description


![SpUrlInput: Without description](../../images/inputs/spurlinput/without-description.png)

```tsx
<SpUrlInput
  showDescription={false}
  defaultValue={{ Url: 'https://contoso.sharepoint.com/sites/demo' }}
/>
```

### Placeholders


![SpUrlInput: Placeholders](../../images/inputs/spurlinput/placeholders.png)

```tsx
<SpUrlInput
  url={{ placeholder: 'https://…' }}
  description={{ placeholder: 'Name of the site' }}
/>
```

### Sizes


![SpUrlInput: Sizes](../../images/inputs/spurlinput/sizes.png)

```tsx
<>
  {['small', 'medium', 'large'].map((size) => (
    <SpUrlInput key={size} size={size} defaultValue={link} />
  ))}
</>
```

### Appearance


![SpUrlInput: Appearance](../../images/inputs/spurlinput/appearance.png)

```tsx
<>
  {['outline', 'underline', 'filled-darker', 'filled-lighter'].map((appearance) => (
    <SpUrlInput key={appearance} appearance={appearance} defaultValue={link} />
  ))}
</>
```

### Disabled


![SpUrlInput: Disabled](../../images/inputs/spurlinput/disabled.png)

```tsx
<SpUrlInput
  disabled
  defaultValue={{
    Url: 'https://contoso.sharepoint.com/sites/demo',
    Description: 'Demo site',
  }}
/>
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `url` | `NonNullable<Omit<ComponentProps<Partial<InputSlots>, "input">, "chi...` |  | Field for the address |
| `description` | `Omit<ComponentProps<Partial<InputSlots>, "input">, "children" \| "de...` |  | Field for the display text (hidden with showDescription={false}) |
| `value` | `SpUrlType` |  | Hyperlink, controlled |
| `defaultValue` | `SpUrlType` |  | Hyperlink, uncontrolled |
| `onChange` | `(ev: ChangeEvent<HTMLInputElement>, data: SpUrlInputOnChangeData) =...` |  |  |
| `showDescription` | `boolean` | `true` | Show the field for the display text |
| `size` | `"small" \| "medium" \| "large"` |  | Size of both fields |
| `appearance` | `enum` |  | Appearance of both fields |
| `disabled` | `boolean` |  |  |
| `required` | `boolean` |  |  |

`*` required. Fluent UI v9 props of the underlying component are passed through.
