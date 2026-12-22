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
