# CustomPropertyPane

Any React component as a field in the SPFx web part property pane. The field gets `SpFluentProvider` and `SpContextProvider` automatically, so all Boost UI components work there without extra setup.

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/setup-custompropertypane--property-pane)

```tsx
import { CustomPropertyPane, CustomPropertyPaneComponent } from 'spfx-boost-ui'
```

## Why use it

The SPFx property pane only knows a few built-in field types: text field, toggle, dropdown, slider, checkbox, choice group and a few more (`PropertyPaneTextField`, `PropertyPaneDropdown`, ...). They are Fluent UI v8, they cannot load data on their own, and they cannot depend on each other without extra code in the web part.

Real web parts usually need more than that:

- Pick a **list**, then a **view** of that list, then **columns** of that list
- Pick **people**, **groups**, **sites**, **files** or **terms**
- Pick a **color**, an **icon**, a **date** or a **date range**
- Edit a **formatting JSON** or a small **table of settings**

Without a helper you write a class that implements `IPropertyPaneField`, render React into the element SPFx hands you with `ReactDOM.render`, unmount it again with `ReactDOM.unmountComponentAtNode`, wire `onPropertyChange` and set up a Fluent provider and your SharePoint context in the pane by hand. For every field type.

`CustomPropertyPane` does all of that in one call. You write a normal React component and every Boost UI component (and any other React component) can be used in the property pane:

| | Built-in fields | `CustomPropertyPane` |
|---|---|---|
| UI | Fluent UI v8 | Fluent UI v9, same look as your web part |
| SharePoint data (lists, people, sites, ...) | Load it yourself, then fill a dropdown | Boost UI pickers load it themselves |
| Fields that depend on each other | Rebuild the pane config in `onPropertyPaneFieldChanged` | Plain React: pass `listId` to the next select |
| Validation, conditional fields, layout | Limited | Anything React can do |
| Several properties in one field | One property per field | `onChange` per property |
| Theme | Pane theme only | `isDarkTheme` / `fluentTheme` |
| SharePoint context in the field | Pass it down yourself | `context` → `SpContextProvider` |

### When to use the built-in fields instead

For a simple text, a toggle or a fixed list of choices the built-in fields are enough. You can mix both in one group: built-in fields and `CustomPropertyPane` fields side by side.

## Example from a real app

The web part of Boost List uses a single `CustomPropertyPane` field for its whole configuration. "Title" and "Show in site navigation" at the top of the pane come from SharePoint, everything from "Views" down is one React component:

![Property pane of the Boost List web part, built with CustomPropertyPane](../../images/guides/custompropertypane-boost-list.png)

- **Views**: add, sort and delete views, with the settings of the selected view below
- **Source**: switch between SharePoint list, library and CSV / Excel
- **Site, list and view**: selects that depend on each other and load their data themselves
- **Toolbar**: toggles that show the result in the web part right away

## Quick start

```tsx
// ListSettings.tsx: a normal React component
const ListSettings: React.FC<CustomPropertyPaneComponent & { listId?: string }> = ({ listId, onChange }) => (
  <Field label="List">
    <SpListSelect
      defaultSelectedOptions={listId ? [{ id: listId }] : []}
      onOptionSelect={(ev, { optionValue }) => onChange('listId', optionValue)}
    />
  </Field>
)

// in the web part
protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
  return {
    pages: [{
      groups: [{
        groupFields: [
          PropertyPaneTextField('title', { label: 'Title' }), // built-in field
          CustomPropertyPane('listId', { key: 'listId', listId: this.properties.listId, context: this.context }, ListSettings),
        ],
      }],
    }],
  }
}
```

## How it works

`CustomPropertyPane(targetProperty, properties, Component)` returns a property pane field (`IPropertyPaneField`) for `getPropertyPaneConfiguration`. SPFx gives the field a DOM element, the helper renders your React component into it and removes it again when the pane closes.

The property pane is rendered outside of your web part, so it does not see your providers. The helper wraps the field in `SpFluentProvider` and, when you pass `context`, in `SpContextProvider`. Every Boost UI component works in the pane without extra setup.

## Props of the field component

Your component gets everything from `properties` plus:

| Name | Type | Description |
|---|---|---|
| `onChange` | `(targetProperty: string, value: any) => void` | Write a web part property. The web part re-renders, like with the built-in fields |
| `context` | `SpWebContext` | The `context` you passed in `properties`, or the one of the pane |

Special keys in `properties`:

| Name | Description |
|---|---|
| `key` | Required by SPFx, unique per field |
| `context` | Pass `this.context`, so the field gets a `SpContextProvider` |
| `isDarkTheme` | Dark Fluent theme in the pane |
| `fluentTheme` | Own Fluent v9 theme for the pane, e.g. `sharePointToFluentV9Theme(...)` |

## Several properties in one field

One field can edit many web part properties. Spread `this.properties` into the field and call `onChange` once per property that changes:

```tsx
export interface IProjectsWebPartProps {
  listId: string
  viewId: string
  columns: string[]
  owner: SpUserType[]
}

// the field gets all web part properties plus onChange and context
type ProjectSettingsProps = CustomPropertyPaneComponent & IProjectsWebPartProps

const ProjectSettings: React.FC<ProjectSettingsProps> = ({ listId, viewId, columns, owner, onChange }) => (
  <>
    <Field label="List">
      <SpListSelect
        defaultSelectedOptions={listId ? [{ id: listId }] : []}
        onOptionSelect={(ev, { optionValue }) => {
          onChange('listId', optionValue)
          onChange('viewId', undefined) // view and columns belong to the old list
          onChange('columns', [])
        }}
      />
    </Field>
    <Field label="View">
      <SpListViewSelect listId={listId} defaultSelectedOptions={viewId ? [{ id: viewId }] : []} onOptionSelect={(ev, { optionValue }) => onChange('viewId', optionValue)} />
    </Field>
    <Field label="Columns">
      <SpColumnSelect
        listId={listId}
        multiselect
        defaultSelectedOptions={columns.map((id) => ({ id }))}
        onOptionSelect={(ev, { selectedOptions }) => onChange('columns', selectedOptions.map((o) => o.id))}
      />
    </Field>
    <Field label="Owner">
      <SpPeoplePicker defaultSelectedOptions={owner} onOptionSelect={(ev, { selectedOptions }) => onChange('owner', selectedOptions)} />
    </Field>
  </>
)

// in the web part
protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
  return {
    pages: [{
      groups: [{
        groupFields: [
          CustomPropertyPane<ProjectSettingsProps>('settings', {
            key: 'settings',
            ...this.properties,
            context: this.context,
            isDarkTheme: this._isDarkTheme,
          }, ProjectSettings),
        ],
      }],
    }],
  }
}
```

- `targetProperty` (`'settings'`) is only the name of the field. Which property changes is decided by the first argument of `onChange`.
- `onChange('listId', value)` sets `this.properties.listId` and re-renders the web part. The property pane is rendered again with the new `this.properties`.
- Use `default*` props (uncontrolled) in the field, or keep a local state, so the inputs keep their value while the pane re-renders.
- Many settings: you can also keep them in one object property, e.g. `onChange('settings', { ...settings, listId })`.

## Examples

### Boost UI in the property pane

How the field looks in the property pane of a web part.
![CustomPropertyPane: Boost UI in the property pane](../../images/setup/custompropertypane/boost-ui-in-the-property-pane.png)

```tsx
import { CustomPropertyPane, CustomPropertyPaneComponent } from 'spfx-boost-ui'

// the field: a normal React component
const ListSettings: React.FC<CustomPropertyPaneComponent & { listId?: string }> = ({ listId, onChange }) => (
  <>
    <Field label="List">
      <SpListSelect
        defaultSelectedOptions={listId ? [{ id: listId }] : []}
        onOptionSelect={(ev, { optionValue }) => onChange('listId', optionValue)}
      />
    </Field>
    <Field label="Columns">
      <SpColumnSelect listId={listId} multiselect />
    </Field>
  </>
)

// in the web part
protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
  return {
    pages: [{
      groups: [{
        groupFields: [
          CustomPropertyPane('listId', {
            key: 'listId',
            listId: this.properties.listId,
            context: this.context,
            isDarkTheme: this._isDarkTheme,
          }, ListSettings),
        ],
      }],
    }],
  }
}
```

