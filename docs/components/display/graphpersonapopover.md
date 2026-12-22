# GraphPersonaPopover

Shows the GraphPersonaCard when hovering over any element, e.g. a name in a table or a mention in text.

```tsx
import { GraphPersonaPopover } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/display-graphpersonapopover--default)

## Examples

### With object id

Microsoft Entra ID object id (GUID) of the user.
![GraphPersonaPopover: With object id](../../images/display/graphpersonapopover/with-object-id.png)

```tsx
<GraphPersonaPopover
  userId="b6e0a3f2-9c14-4d8b-8e57-2a1f6c9d0b83"
  userName="Lucia Rossi"
>
  <Button appearance="transparent">Lucia Rossi</Button>
</GraphPersonaPopover>
```

### With UPN

The user principal name (UPN). Usually the sign-in e-mail address.
![GraphPersonaPopover: With UPN](../../images/display/graphpersonapopover/with-upn.png)

```tsx
<GraphPersonaPopover userId="lucia.rossi@contoso.com" userName="Lucia Rossi">
  <Button appearance="transparent">Lucia Rossi</Button>
</GraphPersonaPopover>
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `PopoverSize` | `medium` | Determines popover padding and arrow size |
| `inline` | `boolean` | `false` | Popovers are rendered out of DOM order on `document.body` by default, use this to render the popover in DOM order |
| `open` | `boolean` | `false` | Controls the opening of the Popover Popover open state, controlled (like Fluent Popover) |
| `mountNode` | `HTMLElement \| { element?: HTMLElement; className?: string; }` | `a new element on document.body without any styling` | Where the portal children are mounted on DOM |
| `defaultOpen` | `boolean` | `false` | Used to set the initial open state of the Popover in uncontrolled mode Popover open state, uncontrolled |
| `appearance` | `"brand" \| "inverted"` |  | A popover can appear styled with brand or inverted. When not specified, the default style is used. |
| `onOpenChange` | `((e: OpenPopoverEvents, data: OnOpenChangeData) => void) & OpenChan...` |  | Call back when the component requests to change value The `open` value is used as a hint when directly controlling the component |
| `popover` | `Slot` |  |  |
| `popoverTrigger` | `Slot` |  |  |
| `popoverSurface` | `Slot` |  |  |
| `persona` | `Slot` |  |  |
| `surfaceMotion` | `PresenceMotionSlotProps` |  | Slot for the surface motion animation. For more information refer to the [Motion docs page](https://react.fluentui.dev/?path=/docs/motion-motion-slot--docs). |
| `closeOnScroll` | `boolean` | `false` | Close when scroll outside of it |
| `mouseLeaveDelay` | `number` |  | Sets the delay for closing popover on mouse leave |
| `withArrow` | `boolean` | `false` | Display an arrow pointing to the target. |
| `openOnContext` | `boolean` | `false` | Flag to open the Popover as a context menu. Disables all other interactions |
| `openOnHover` | `boolean` | `false` | Flag to open the Popover by hovering the trigger |
| `closeOnIframeFocus` | `boolean` | `true` | Flag to close the Popover when an iframe outside a PopoverSurface is focused |
| `trapFocus` | `boolean` | `false` | Should trap focus |
| `legacyTrapFocus` | `boolean` |  | Must be used with the `trapFocus` prop Enables older Fluent UI focus trap behavior where the user cannot tab into the window outside of the document. This is now non-standard behavior according to the [HTML dialog spec](https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement/showModal) where the focus trap involves setting outside elements inert. |
| `inertTrapFocus` | `boolean` | `false` | Enables standard behavior according to the [HTML dialog spec](https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement/showModal) where the focus trap involves setting outside elements inert, making navigation leak from the trapped area back to the browser toolbar and vice-versa. |
| `unstable_disableAutoFocus` | `boolean` | `false` | By default Popover focuses the first focusable element in PopoverSurface on open. Specify `disableAutoFocus` to prevent this behavior. |
| `context` | `SpWebContext` | `context of the SpContextProvider` | SPFx context (this.context of the web part or extension). |
| `positioning` | `PositioningProps` |  |  |
| `userId` | `string` |  | Microsoft Entra ID object id (GUID, e.g. `3f2b9c1e-6a47-4d2e-9b8a-1c5e7f0a2d41`) or user principal name (UPN, e.g. `anna.schneider@contoso.com`) |
| `userName` | `string` |  | Name shown in the bubble |

`*` required. Fluent UI v9 props of the underlying component are passed through.
