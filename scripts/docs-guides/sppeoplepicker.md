## Suggestions

When the user clicks into the picker, it shows suggestions before anything is typed. They are loaded once, the first time the popup opens. Typing 3 or more characters replaces them with search results from SharePoint (`ClientPeoplePickerSearchUser`). Users that are already selected are never suggested.

| `suggestionsType` | Suggestions |
|---|---|
| `'people'` (default) | The current user ("Me") and the user's manager ("My manager", Microsoft Graph `/me/manager`). Without a manager, only "Me". |
| `'tokens'` | Placeholders instead of real people: current user (`@me`), manager (`@manager`) and direct reports (`@directReports`). Resolve them later for the user who opens the form, e.g. for default values, approvers or rules. |
| `'none'` | No suggestions. The popup opens when the user types. |

```tsx
// "Me" and "My manager"
<SpPeoplePicker />

// tokens for templates and rules
<SpPeoplePicker suggestionsType="tokens" onOptionSelect={(ev, { selectedOptions }) => save(selectedOptions)} />

// search only
<SpPeoplePicker suggestionsType="none" />
```

The manager comes from Microsoft Graph through the SPFx context. If that call fails (no Graph access, no manager set in Entra ID), the picker quietly suggests only "Me".
