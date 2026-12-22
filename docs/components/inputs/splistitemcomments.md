# SpListItemComments

The comments of a list item (like the comment pane in SharePoint lists): read, add, edit and delete, with @mentions.

```tsx
import { SpListItemComments } from 'spfx-boost-ui';
```

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/inputs-splistitemcomments--list-layout)

## Mentions

Type `@` and the first letters of a name. The suggestions come from the users of the site (people picker search). The selected person is shown in bold and saved the SharePoint way: the text gets a placeholder `@mention{n}` and the person goes into `mentions`. SharePoint then sends the mentioned person the usual notification e-mail.

```json
{
  "text": "Budget is approved. @mention{0} can you set up the site?",
  "mentions": [
    { "email": "piotr.nowak@contoso.com", "name": "Piotr Nowak" }
  ]
}
```

Comments that come back from SharePoint have the braces html encoded (`@mention&#123;0&#125;`), the component reads that format.

## Permissions

`commentActions` decides what the user can do: `canAdd`, `canEdit` (own comments), `canRemoveOwn` and `canRemoveOther`. Set all to `false` for a read-only list of comments.

## Examples

### List Layout


![SpListItemComments: List Layout](../../images/inputs/splistitemcomments/list-layout.png)

```tsx
<SpListItemComments
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  itemId={1}
  style={{ width: 420 }}
  layout="list"
/>
```

### Chat Layout


![SpListItemComments: Chat Layout](../../images/inputs/splistitemcomments/chat-layout.png)

```tsx
<SpListItemComments
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  itemId={1}
  style={{ width: 420 }}
  layout="chat"
/>
```

### Read Only


![SpListItemComments: Read Only](../../images/inputs/splistitemcomments/read-only.png)

```tsx
<SpListItemComments
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  itemId={1}
  style={{ width: 420 }}
  commentActions={{
    canAdd: false,
    canEdit: false,
    canRemoveOwn: false,
    canRemoveOther: false,
  }}
/>
```

### Disabled


![SpListItemComments: Disabled](../../images/inputs/splistitemcomments/disabled.png)

```tsx
<SpListItemComments
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  itemId={1}
  style={{ width: 420 }}
  disabled
/>
```

### Mentions

Type `@` and a name to mention a person. The suggestions come from the site users; the comment is saved with SharePoint `@mention{n}` placeholders, so the mentioned person gets the SharePoint notification. Mentions show in bold.
![SpListItemComments: Mentions](../../images/inputs/splistitemcomments/mentions.png)

```tsx
<SpListItemComments
  listId="a1b2c3d4-0001-4000-8000-000000000001"
  itemId={1}
  style={{ width: 420 }}
  layout="list"
/>
```

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `scrollArea` | `Slot` |  | Scroll area with the comments |
| `context` | `SpWebContext` | `context of the SpContextProvider` | SPFx context (this.context of the web part or extension). |
| `web` | `string` | `web of the SpContextProvider, else the current web of `context`` | Absolute url of the web the component reads from. |
| `listId` * | `string` |  | Id of the list |
| `itemId` * | `number` |  | Id of the list item |
| `disabled` | `boolean` |  |  |
| `layout` | `"list" \| "chat"` | `'list'` | 'chat': own comments on the right, 'list': all comments on the left |
| `commentActions` | `SpListItemCommentsCommentActions` |  | What the user may do (all true by default) |
| `header` | `{ action: ReactNode; }` |  | Extra action in the header |

`*` required. Fluent UI v9 props of the underlying component are passed through.
