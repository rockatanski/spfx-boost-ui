`SpFormatter` renders the official SharePoint [formatting syntax](https://learn.microsoft.com/en-us/sharepoint/dev/declarative-customization/formatting-syntax-reference) (the JSON from "Format this column" and "Format current view") in your own SPFx web parts, Teams apps and React apps. Your users can reuse the formatting they already know from SharePoint lists, and you can show list data with it outside the list view: in dashboards, forms, cards or your own tables.

You pass the rows and the field types. User, web, time zone and language come from the [SpContextProvider](../setup/spcontextprovider.md) or from props, so the renderer also works outside of SharePoint. You decide what happens when the user clicks an action or edits a value.

## Quick start

```bash
npm install spfx-boost-ui @fluentui/react-components
```

```tsx
import { SpFormatterProvider, SpFormatterRenderField } from 'spfx-boost-ui';
import 'spfx-boost-ui/styles/sp-formatter.css';

const statusFormatter = {
  elmType: 'div',
  attributes: { class: "=if(@currentField == 'Done', 'sp-field-severity--good', 'sp-field-severity--warning')" },
  children: [
    { elmType: 'span', style: { padding: '0 4px' }, attributes: { iconName: "=if(@currentField == 'Done', 'CheckMark', 'Error')" } },
    { elmType: 'span', txtContent: '@currentField' },
  ],
};

// inside of a SpContextProvider: user, web, time zone and language are filled automatically
export const MyList = ({ items }) => (
  <SpFormatterProvider rowSchema={{ Title: 'Text', Status: 'Choice', Owner: 'User', DueDate: 'DateTime' }}>
    {items.map((item, i) => (
      <SpFormatterRenderField key={item.ID} fieldCf={statusFormatter} row={item} rowIndex={i} currentFieldName="Status" />
    ))}
  </SpFormatterProvider>
);
```

With three items (`Done`, `In progress` and `Planned`) this renders:

![SpFormatter: Quick start](../../images/formatting/spformatter/quick-start.png)

## The building blocks

SpFormatter has one provider and three renderers. The provider holds everything that is the same for the whole list. The renderers draw the formatting for one cell, one row or one tile and read the rest from the provider.

```text
SpFormatterProvider                  once around your list: user, web, time zone, field types,
│                                    view formatting and the callbacks (actions, inline edit, hover cards)
├── SpFormatterRenderField           one cell with column formatting
├── SpFormatterRenderRowWithClass    your own row markup plus the additionalRowClass of the view
└── SpFormatterRenderTile            a whole row, gallery tile or board card from the view formatting
```

| You want to | Use |
| --- | --- |
| Format one column, like "Format this column" | `SpFormatterRenderField` with the column JSON as `fieldCf` |
| Colour whole rows, like "Format view" > Conditional formatting | `SpFormatterRenderRowWithClass` (or the hook `useSpFormatterRowClass`) with `viewCf.additionalRowClass` |
| Render the complete row from a `rowFormatter` | `SpFormatterRenderTile` with `viewCf.rowFormatter` |
| Show a gallery or board view | `SpFormatterRenderTile` with `viewCf.tileProps` or the board card formatter |
| Build your own renderer, e.g. for a Fluent `DataGrid` | `useSpFormatter` |
| Evaluate one expression, without React | `evaluate` |

## SpFormatterProvider

Put **one** `SpFormatterProvider` around the whole list, table or gallery. It provides:

- **Who and where**: `me` (`@me`), `currentWeb` (`@currentWeb`), `timeZone` and `locale`, so dates and numbers look like in SharePoint. Filled by the `SpContextProvider`, props win.
- **What the data means**: `rowSchema` (field types) and `fieldSchemas` (display names). Without the field types, a person field is just an array and `[$Owner.email]` returns nothing.
- **The view formatting**: `viewCf`, used by `SpFormatterRenderRowWithClass` and `SpFormatterRenderTile`.
- **What happens on click**: `onAction` for buttons and saved inline edits, `onEditFieldRenderer` for the inline editor, `renderPersonaCard` for hover cards.

Every renderer below the provider uses these values. Props you set on a renderer (`row`, `rowIndex`, `currentFieldName`, `rowSchema`, `isSelected`, `onAction`, `me`, `currentWeb`, `timeZone`, `locale`) override the provider for that one element, so you can for example give one column its own `onAction`.

The provider keeps its context stable even when you pass inline callbacks, so the cells do not re-render each time your component renders.

### Provider props

| Prop | Purpose |
| --- | --- |
| `me` | E-mail of the current user, for `@me`. Default: user of the `SpContextProvider` |
| `currentWeb` | Url of the current web, for `@currentWeb`. Default: web of the `SpContextProvider` |
| `timeZone` | IANA time zone of the web (e.g. `Europe/Berlin`), dates are shown in it like in SharePoint. Default: time zone of the `SpContextProvider` |
| `locale` | Date format of `displayValue`, e.g. `de-DE`. Default: regional settings, like in SharePoint |
| `context`, `web` | SPFx context and web url, if you do not use a `SpContextProvider` |
| `rowSchema` | Field types by internal name, see [rowSchema and fieldSchemas](#rowschema-and-fieldschemas) |
| `fieldSchemas` | Fields of the list (`InternalName`, `Title`), for `[!Field.DisplayName]`, see [rowSchema and fieldSchemas](#rowschema-and-fieldschemas) |
| `viewCf` | View formatting JSON (`rowFormatter`, `additionalRowClass`, `tileProps`, board card) |
| `now` | Fixed date for `@now` (tests, screenshots) |
| `onAction(data, row, rowIndex)` | Called for `customRowAction` and for saved inline edits (see Actions) |
| `onEditFieldRenderer(fieldName, row, rowSchema, rowIndex, updateValue)` | Editor control for `inlineEditField`. Without it, inline edit is off |
| `renderPersonaCard(userId)` | Profile card for `defaultHoverField`, e.g. `<GraphPersonaCard userId={userId} />` |
| `getIconClassName(name)` | Icon classes for `iconName` (default: the Fabric icon font SharePoint registers on the page, plus the classes `ms-Icon ms-Icon--Name`. Outside of SharePoint call `initializeIcons()` of `@fluentui/font-icons-mdl2` once) |
| `strings` | Texts the renderer creates itself: `displayValue` of Yes/No columns. Default: `BoostUiStrings` in the site language (de, en, pl, it, es, fr). Set e.g. `{ yes: 'Done', no: 'Open' }` to override |


### Filling the provider in SPFx

There are three ways to set user, web, time zone and language. You can mix them: a prop on a renderer wins over a prop on the `SpFormatterProvider`, and that wins over the `SpContextProvider`.

**1. SpContextProvider (recommended).** Nothing to pass, the values are filled for you. The library's pickers, which you can use as inline editors, read the same provider:

```tsx
import { SpContextProvider, SpFormatterProvider } from 'spfx-boost-ui';

<SpContextProvider context={this.context} web={this.context.pageContext.web.absoluteUrl}>
  <SpFormatterProvider rowSchema={rowSchema} fieldSchemas={fields} viewCf={viewCf} onAction={onAction}>
    {/* your list */}
  </SpFormatterProvider>
</SpContextProvider>
```

**2. Only the SPFx context**, without a `SpContextProvider`:

```tsx
<SpFormatterProvider context={this.context} rowSchema={rowSchema}>
```

**3. Your own values**, e.g. outside of SharePoint, or to override a single one:

```tsx
<SpFormatterProvider me="anna.schneider@contoso.com" timeZone="Europe/Berlin" locale="de-DE" rowSchema={rowSchema}>
```

| Value | Filled with |
| --- | --- |
| `me` | `web.user.email`, else `web.user.sip` |
| `currentWeb` | `web.url` |
| `timeZone` | `web.timeZone` |
| `locale` | `context.pageContext.cultureInfo.currentCultureName` (regional settings), else `context.pageContext.web.languageName`, else `en-US` |

Dates follow SharePoint:

- `[$DueDate.displayValue]` uses the regional settings. Rows from `renderListDataAsStream` already contain the finished text, it is shown as it is. For other rows the formatter creates it with `locale` and `timeZone`.
- `toLocaleDateString()`, `toLocaleString()` and `toLocaleTimeString()` use the language of the browser, `locale` does not change them.

`useSpFormatterEnvironment()` returns these four values for your own components.

## The renderers

All three renderers take the same props:

| Prop | Purpose |
| --- | --- |
| `row` | The item, in the format of `RenderListDataAsStream` (see Rows and field types) |
| `rowIndex` | Position of the row, for `@rowIndex` |
| `fieldCf` | Column formatting JSON (`SpFormatterRenderField` only) |
| `currentFieldName` | Internal name of the formatted column, for `@currentField` |
| `isSelected` | For `@isSelected` in view formatting |
| `rowSchema`, `onAction`, `me`, `currentWeb`, `timeZone`, `locale` | Override the values of the provider for this element |
| `rootClassName` | Class on the rendered root element |

`SpFormatterRenderRowWithClass` also takes `className` and `children` (your own row markup). `SpFormatterRenderTile` also takes `selected` and `onSelect` for the selection checkbox of gallery tiles.

## rowSchema and fieldSchemas

The rows of a list are plain values. The formatter needs to know what a value is, otherwise `[$Owner.email]` finds nothing and a date is shown as an ISO string. That is what `rowSchema` is for. `fieldSchemas` adds the display names.

| Prop | Format | Example | Used for |
|---|---|---|---|
| `rowSchema` | `{ [internalName]: fieldType }` | `{ Title: 'Text', Owner: 'User', DueDate: 'DateTime' }` | `[$Field]`, `[$Owner.email]`, `@currentField.title`, date and number display values, inline edit |
| `fieldSchemas` | `{ InternalName, Title }[]` | `[{ InternalName: 'DueDate', Title: 'Due date' }]` | `[!DueDate.DisplayName]` |

Keys are always the **internal names** (`InternalName`), the same names the row uses (`row.DueDate`), not the display names. The field type is SharePoint's `TypeAsString`:

| `TypeAsString` | Column |
|---|---|
| `Text`, `Note` | Single line of text, multiple lines of text |
| `Number`, `Currency`, `Counter` | Number, currency, ID |
| `DateTime` | Date and time |
| `Boolean` | Yes/No |
| `Choice`, `MultiChoice` | Choice (single, multiple) |
| `User`, `UserMulti` | Person or group (single, multiple) |
| `Lookup`, `LookupMulti` | Lookup (single, multiple) |
| `URL` | Hyperlink or picture |
| `Image` | Image |
| `TaxonomyFieldType`, `TaxonomyFieldTypeMulti` | Managed metadata (single, multiple) |
| `Calculated` | Calculated (shown as its result) |
| `Attachments` | Attachments |

Unknown types work like `Text`.

### Get them from SharePoint

Both come from the same request on the fields of the list. With PnPjs:

```ts
import { spfi, SPFx } from '@pnp/sp';
import '@pnp/sp/webs';
import '@pnp/sp/lists';
import '@pnp/sp/fields';

const sp = spfi(web.url).using(SPFx(context));

const fields = await sp.web.lists.getById(listId).fields
  .filter('Hidden eq false')
  .select('InternalName', 'Title', 'TypeAsString', 'CustomFormatter')();

const rowSchema = Object.fromEntries(fields.map((f) => [f.InternalName, f.TypeAsString]));
const fieldSchemas = fields; // InternalName + Title is all the formatter needs
```

Without PnPjs, with the `SPHttpClient` of SPFx:

```ts
const url = `${web.url}/_api/web/lists(guid'${listId}')/fields?$filter=Hidden eq false&$select=InternalName,Title,TypeAsString`;
const res = await context.spHttpClient.get(url, SPHttpClient.configurations.v1);
const fields: { InternalName: string; Title: string; TypeAsString: string }[] = (await res.json()).value;

const rowSchema = Object.fromEntries(fields.map((f) => [f.InternalName, f.TypeAsString]));
```

Only the fields of one view: take the field names of the view and filter:

```ts
const viewFields = await sp.web.lists.getById(listId).views.getById(viewId).fields(); // { Items: string[] }
const inView = fields.filter((f) => viewFields.Items.includes(f.InternalName));
```

Tips:

- Load the fields once per list and cache them (`useMemo`, React Query, ...). They change rarely, the rows often.
- Rows from `renderListDataAsStream` already have the formatted values the formatter reads for `displayValue` (e.g. `DueDate.` and `Amount.`), so dates and numbers look exactly like in the list view.
- Use rows from `renderListDataAsStream`. Rows from `items.select(...)()` have another shape (`Owner: { Title, EMail }` instead of `Owner: [{ id, title, email }]`), so map person, lookup and URL fields to the list view format first.

## Load everything from SharePoint

In SharePoint the formatting JSON lives on the list: column formatting in `CustomFormatter` of each field, view formatting in `CustomFormatter` of the view. The rows come from `RenderListDataAsStream`, in the same format the list view uses. With PnPjs:

```ts
const list = sp.web.lists.getById(listId);

// fields: types, display names and column formatting
const fields = await list.fields.filter('Hidden eq false').select('InternalName', 'Title', 'TypeAsString', 'CustomFormatter')();
const rowSchema = Object.fromEntries(fields.map((f) => [f.InternalName, f.TypeAsString]));
const columnFormats = Object.fromEntries(
  fields.filter((f) => f.CustomFormatter).map((f) => [f.InternalName, JSON.parse(f.CustomFormatter)])
);

// view formatting (additionalRowClass, rowFormatter, tileProps)
const view = await list.views.getById(viewId).select('CustomFormatter')();
const viewCf = view.CustomFormatter ? JSON.parse(view.CustomFormatter) : undefined;

// rows, in the format of the list view
const data = await list.renderListDataAsStream({ ViewXml: '<View><RowLimit>100</RowLimit></View>' });
const rows = data.Row;
```

## A complete list

Column formatting per cell, the row class of the view, and a button that saves a value:

```tsx
import { SpFormatterProvider, SpFormatterRenderField, SpFormatterRenderRowWithClass } from 'spfx-boost-ui';
import 'spfx-boost-ui/styles/sp-formatter.css';

const columns = ['Title', 'Status', 'Owner', 'DueDate'];

// inside of a SpContextProvider
export const ProjectList = ({ fields, rowSchema, columnFormats, viewCf, rows, save }) => (
  <SpFormatterProvider
    rowSchema={rowSchema}
    fieldSchemas={fields}
    viewCf={viewCf}
    onAction={async (data, row) => {
      if (data.action === 'setValue') await save(row.ID, data.actionInput);
    }}
  >
    {rows.map((row, rowIndex) => (
      <SpFormatterRenderRowWithClass key={row.ID} row={row} rowIndex={rowIndex} className="my-row">
        {columns.map((name) =>
          columnFormats[name] ? (
            <SpFormatterRenderField key={name} row={row} rowIndex={rowIndex} currentFieldName={name} fieldCf={columnFormats[name]} />
          ) : (
            <span key={name}>{row[name]}</span>
          )
        )}
      </SpFormatterRenderRowWithClass>
    ))}
  </SpFormatterProvider>
);
```

For a gallery, render one `SpFormatterRenderTile` per row. It uses `viewCf.tileProps.formatter` (or `viewCf.rowFormatter`):

```tsx
<SpFormatterProvider {...providerProps} viewCf={galleryViewCf}>
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
    {rows.map((row, rowIndex) => (
      <SpFormatterRenderTile key={row.ID} row={row} rowIndex={rowIndex} selected={selected.has(row.ID)} onSelect={() => toggle(row.ID)} />
    ))}
  </div>
</SpFormatterProvider>
```

## Hooks

- `useSpFormatter(props)` takes the renderer props and returns `renderField()`, `renderRowOrTile()`, `getAdditionalRowClass()` and the merged context `ctx`. Use it to build your own cell or row component.
- `useSpFormatterRowClass(row, rowIndex)` returns only the `additionalRowClass`, e.g. for the `className` of a `DataGridRow`.

## Rows and field types

Rows use the format of the SharePoint REST endpoint `RenderListDataAsStream` (the format the list view uses): field values by internal name, people and lookups as arrays of objects, dates as display text plus the ISO value in `Field.` (with a dot).

```ts
const row = {
  ID: 1,
  Title: 'Intranet relaunch',
  Status: 'Done',
  DueDate: '11/30/2026',                 // display text
  'DueDate.': '2026-11-30T00:00:00Z',    // ISO value, used for date expressions
  Owner: [{ id: '7', title: 'Anna Schneider', email: 'anna.schneider@contoso.com' }],
};
```

`rowSchema` maps internal field names to SharePoint field types (`Text`, `Note`, `Number`, `Currency`, `Choice`, `MultiChoice`, `Boolean`, `DateTime`, `User`, `UserMulti`, `Lookup`, `LookupMulti`, `URL`, `Image`, `TaxonomyFieldType`, ...). With it, `[$Owner.email]`, `@currentField.title` or `[$DueDate]` behave like in SharePoint. `fieldSchemas` (the `/fields` of the list) adds `[!Field.DisplayName]`.

## Actions (`customRowAction`)

Elements with `customRowAction` become clickable. The renderer evaluates the action and calls `onAction` of the provider with the action, the evaluated parameters and the row. Your code does the work, so the same formatting JSON can save to SharePoint, to Dataverse or to local state.

| Action | `data` passed to `onAction` | What you typically do |
| --- | --- | --- |
| `setValue` | `{ action: 'setValue', actionInput: { Status: 'Done' } }` (expressions already evaluated) | Save the values to the item, then update the row |
| `defaultClick` | `{ action: 'defaultClick' }` | Open the item (display form, file preview) |
| `editProps` | `{ action: 'editProps' }` | Open the edit form |
| `delete` | `{ action: 'delete' }` | Ask, then delete the item |
| `share` | `{ action: 'share' }` | Open the share dialog |
| `openContextMenu` | `{ action: 'openContextMenu' }` | Show your item menu |
| `executeFlow` | `{ action: 'executeFlow', actionParams: '{"id": "..."}' }` | Start the Power Automate flow with the id from `actionParams` |
| `embed` | `{ action: 'embed', actionParams }` | Show embedded content |

```json
{
  "elmType": "button",
  "txtContent": "Mark as done",
  "customRowAction": {
    "action": "setValue",
    "actionInput": { "Status": "Done", "CompletedBy": "@me" }
  }
}
```

```tsx
<SpFormatterProvider
  {...providerProps}
  onAction={async (data, row) => {
    if (data.action === 'setValue') {
      await sp.web.lists.getById(listId).items.getById(row.ID).update(data.actionInput);
      reload();
    }
    if (data.action === 'executeFlow') startFlow(JSON.parse(data.actionParams).id, row);
  }}
>
```

## Inline edit (`inlineEditField`)

With `"inlineEditField": "[$Title]"` the user clicks the element and edits the field in place, like in a SharePoint list. The element gets the SharePoint edit border (`sp-field-editorBorder`), the editor opens over the cell, Enter or a click outside saves, Escape discards.

- Supported field types: `Text`, `Note`, `DateTime`, `Number`, `Currency`, `Choice`, `MultiChoice`, `Lookup`, `LookupMulti`, `User`, `UserMulti` (from `rowSchema`). Other types render without inline edit.
- The editor comes from `onEditFieldRenderer`. Call `updateValue(newValue)` when the control has a value. You can return the library's own controls, e.g. `SpPeoplePicker` for `User`, `SpLookupPicker` for `Lookup`, `DateTimePicker` for `DateTime`.
- The saved value arrives in `onAction` as `{ action: 'setValue', actionInput: { [fieldName]: value } }`, the same path as a `setValue` button.

```tsx
<SpFormatterProvider
  {...providerProps}
  onAction={save}
  onEditFieldRenderer={(fieldName, row, rowSchema, rowIndex, updateValue) => {
    const value = row?.[fieldName];
    switch (rowSchema?.[fieldName]) {
      case 'Choice':
        return (
          <Dropdown defaultValue={value} defaultSelectedOptions={[value]} onOptionSelect={(ev, d) => updateValue(d.optionValue)}>
            {['Planned', 'In progress', 'Done'].map((c) => <Option key={c}>{c}</Option>)}
          </Dropdown>
        );
      case 'Number':
        return <SpinButton defaultValue={Number(value)} onChange={(ev, d) => updateValue(String(d.value ?? d.displayValue))} />;
      case 'Currency':
        return <CurrencyInput defaultValue={Number(value)} currency="EUR" onChange={(ev, d) => updateValue(String(d.value ?? ''))} />;
      case 'DateTime':
        // display text is in row.DueDate, the ISO value in row['DueDate.']
        return <DateTimePicker type="date" defaultValue={row?.[fieldName + '.']} onChange={(ev, d) => updateValue(d.value)} />;
      case 'User':
      case 'UserMulti':
        return <SpPeoplePicker defaultSelectedOptions={value ?? []} onOptionSelect={(ev, d) => updateValue(d.selectedOptions)} />;
      case 'Lookup':
        return <SpLookupPicker listId={lookupListId} defaultSelectedOptions={value ?? []} onOptionSelect={(ev, d) => updateValue(d.selectedOptions)} />;
      default: // Text, Note
        return <Input autoFocus defaultValue={value ?? ''} onBlur={(ev) => updateValue(ev.target.value)} />;
    }
  }}
>
```

The value you pass to `updateValue` is what `onAction` gets in `actionInput`. Convert it to the format your save call needs, e.g. `{ OwnerId: users[0].id }` for a person field with PnPjs. The live example "Inline edit with editors per field type" below shows all of these editors.

## Hover cards

- `defaultHoverField: "[$Owner]"` shows the profile card of that person on hover. The card comes from `renderPersonaCard(userId)`, e.g. `GraphPersonaCard` from this library.
- `customCardProps` shows your own card (a formatter of its own) on `hover` or `click`, with `directionalHint` and `isBeakVisible` like in SharePoint.

## View formatting

Pass the view JSON as `viewCf` to the provider.

- `additionalRowClass`: class per row, e.g. red rows for overdue items. Wrap your row markup in `SpFormatterRenderRowWithClass`, or read the class with `useSpFormatterRowClass(row, rowIndex)`.
- `rowFormatter`: the whole row comes from the formatter. Render it with `SpFormatterRenderTile`.
- `tileProps` (gallery view): one tile per item with `SpFormatterRenderTile`; `height`, `width` and `hideSelection` are respected, `selected` / `onSelect` control the checkbox.
- Board view: the card formatter (`formatter` or `kanbanProps.formatter`) renders the same way.

## Supported syntax

- Column formatting: `elmType`, `attributes`, `style`, `txtContent`, `children`, `forEach`, `columnFormatterReference`
- Excel-style expressions (`=if(...)`) and the `operator` / `operands` syntax, with the SharePoint functions (`toLocaleDateString`, `indexOf`, `join`, `substring`, `getUserImage`, `loopIndex()`, ...)
- Tokens: `@currentField`, `[$Field.subProperty]`, `[!Field.DisplayName]`, `@me`, `@now`, `@rowIndex`, `@window.innerWidth`, `@thumbnail.*`, `@currentWeb`, `@isSelected`
- Type pointers for User, Lookup, Taxonomy, URL, Image, DateTime (in the time zone of the web) and Boolean (`displayValue`)
- All SharePoint predefined classes (`sp-field-severity--good`, `sp-css-backgroundColor-BgMintGreen`, `sp-field-dataBar`, ...) mapped to Fluent UI v9 tokens, so the formatting follows your theme, also in dark mode
- Safe by default: only allowed elements and attributes are rendered, `javascript:` and `data:` urls are blocked

## Core only

```ts
import { evaluate } from 'spfx-boost-ui';

evaluate("=if([$Due] < @now, 'overdue', 'ok')", { ctx: {}, me: '', currentWeb: '', row: { Due: '2026-01-01' } }); // 'overdue'
```
