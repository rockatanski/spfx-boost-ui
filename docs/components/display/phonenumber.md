# PhoneNumber

Phone number with the flag of its country (detected from the international prefix). Slots: `root`, `flag`, `text`.

```tsx
import { PhoneNumber } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/display-phonenumber--default)

## Examples

### Default


![PhoneNumber: Default](../../images/display/phonenumber/default.png)

```tsx
<PhoneNumber value="+493012345678" />
```

### Countries


![PhoneNumber: Countries](../../images/display/phonenumber/countries.png)

```tsx
<>
  <PhoneNumber value="+493012345678" />
  <PhoneNumber value="+48221234567" />
  <PhoneNumber value="+41441234567" />
</>
```

### Without Country


![PhoneNumber: Without Country](../../images/display/phonenumber/without-country.png)

```tsx
<PhoneNumber value="030 1234567" />
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `Slot` |  | The number |
| `flag` | `Slot` |  | Flag of the country of the number (not rendered when unknown) |
| `value` * | `string` |  | Phone number, ideally international (+49 …) |

`*` required. Fluent UI v9 props of the underlying component are passed through.
