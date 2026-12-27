# SpFormatter

Renders SharePoint column and view formatting JSON (the same JSON you paste into "Format this column") in any React app, including the full SharePoint class set (`sp-field-*`, `sp-css-*`).

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/formatting-spformatter--quick-start)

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

## Examples

### Choice as pill with icon


![SpFormatter: Choice as pill with icon](../../images/formatting/spformatter/choice-as-pill-with-icon.png)

```tsx
const formatter = {
  "elmType": "div",
  "style": {
    "padding": "2px 10px",
    "border-radius": "12px",
    "display": "inline-flex",
    "align-items": "center",
    "gap": "6px"
  },
  "attributes": {
    "class": "=if(@currentField == 'Done', 'sp-css-backgroundColor-BgMintGreen', if(@currentField == 'In progress', 'sp-css-backgroundColor-BgGold', 'sp-css-backgroundColor-BgCornflowerBlue'))"
  },
  "children": [
    {
      "elmType": "span",
      "attributes": {
        "iconName": "=if(@currentField == 'Done', 'CheckMark', if(@currentField == 'In progress', 'Forward', 'Calendar'))"
      }
    },
    {
      "elmType": "span",
      "txtContent": "@currentField"
    }
  ]
};

<SpFormatterRenderField fieldCf={formatter} row={item} rowIndex={index} currentFieldName="Status" />
```

### Number as data bar


![SpFormatter: Number as data bar](../../images/formatting/spformatter/number-as-data-bar.png)

```tsx
const formatter = {
  "elmType": "div",
  "style": {
    "width": "160px",
    "height": "20px",
    "background-color": "#edebe9",
    "border-radius": "4px",
    "position": "relative"
  },
  "children": [
    {
      "elmType": "div",
      "style": {
        "width": "=@currentField + '%'",
        "height": "100%",
        "border-radius": "4px",
        "background-color": "=if(@currentField >= 100, '#107c10', '#0f6cbd')"
      }
    },
    {
      "elmType": "span",
      "txtContent": "=@currentField + ' %'",
      "style": {
        "position": "absolute",
        "left": "8px",
        "top": "1px",
        "color": "=if(@currentField > 30, 'white', 'black')",
        "font-size": "12px"
      }
    }
  ]
};

<SpFormatterRenderField fieldCf={formatter} row={item} rowIndex={index} currentFieldName="Progress" />
```

### Date with overdue highlight


![SpFormatter: Date with overdue highlight](../../images/formatting/spformatter/date-with-overdue-highlight.png)

```tsx
const formatter = {
  "elmType": "div",
  "style": {
    "color": "=if(@currentField < @now && [$Status] != 'Done', '#c50f1f', 'inherit')",
    "font-weight": "=if(@currentField < @now && [$Status] != 'Done', '600', 'normal')"
  },
  "txtContent": "=toLocaleDateString(@currentField) + if(@currentField < @now && [$Status] != 'Done', ' (overdue)', '')"
};

<SpFormatterRenderField fieldCf={formatter} row={item} rowIndex={index} currentFieldName="DueDate" />
```

### Person with mail link


![SpFormatter: Person with mail link](../../images/formatting/spformatter/person-with-mail-link.png)

```tsx
const formatter = {
  "elmType": "div",
  "style": {
    "display": "flex",
    "align-items": "center",
    "gap": "8px"
  },
  "children": [
    {
      "elmType": "div",
      "style": {
        "width": "28px",
        "height": "28px",
        "border-radius": "50%",
        "background-color": "#0f6cbd",
        "color": "white",
        "display": "flex",
        "align-items": "center",
        "justify-content": "center",
        "font-size": "12px"
      },
      "txtContent": "=substring([$Owner.title], 0, 1)"
    },
    {
      "elmType": "a",
      "attributes": {
        "href": "='mailto:' + [$Owner.email]"
      },
      "txtContent": "[$Owner.title]"
    }
  ]
};

<SpFormatterRenderField fieldCf={formatter} row={item} rowIndex={index} currentFieldName="Owner" />
```

### Number as star rating


![SpFormatter: Number as star rating](../../images/formatting/spformatter/number-as-star-rating.png)

```tsx
const formatter = {
  "elmType": "div",
  "style": {
    "display": "flex",
    "align-items": "center",
    "gap": "2px",
    "font-size": "18px"
  },
  "children": [
    {
      "elmType": "span",
      "attributes": {
        "iconName": "=if(@currentField >= 1, 'FavoriteStarFill', 'FavoriteStar')"
      },
      "style": {
        "color": "=if(@currentField >= 1, '#eaa300', '#c8c6c4')"
      }
    },
    {
      "elmType": "span",
      "attributes": {
        "iconName": "=if(@currentField >= 2, 'FavoriteStarFill', 'FavoriteStar')"
      },
      "style": {
        "color": "=if(@currentField >= 2, '#eaa300', '#c8c6c4')"
      }
    },
    {
      "elmType": "span",
      "attributes": {
        "iconName": "=if(@currentField >= 3, 'FavoriteStarFill', 'FavoriteStar')"
      },
      "style": {
        "color": "=if(@currentField >= 3, '#eaa300', '#c8c6c4')"
      }
    },
    {
      "elmType": "span",
      "attributes": {
        "iconName": "=if(@currentField >= 4, 'FavoriteStarFill', 'FavoriteStar')"
      },
      "style": {
        "color": "=if(@currentField >= 4, '#eaa300', '#c8c6c4')"
      }
    },
    {
      "elmType": "span",
      "attributes": {
        "iconName": "=if(@currentField >= 5, 'FavoriteStarFill', 'FavoriteStar')"
      },
      "style": {
        "color": "=if(@currentField >= 5, '#eaa300', '#c8c6c4')"
      }
    },
    {
      "elmType": "span",
      "txtContent": "=@currentField + ' / 5'",
      "style": {
        "margin-left": "8px",
        "font-size": "13px"
      }
    }
  ]
};

<SpFormatterRenderField fieldCf={formatter} row={item} rowIndex={index} currentFieldName="Rating" />
```

### Trend compared with another column


![SpFormatter: Trend compared with another column](../../images/formatting/spformatter/trend-compared-with-another-column.png)

```tsx
const formatter = {
  "elmType": "div",
  "style": {
    "display": "flex",
    "align-items": "center",
    "gap": "8px"
  },
  "children": [
    {
      "elmType": "span",
      "txtContent": "=@currentField + 'k €'",
      "style": {
        "font-size": "18px",
        "font-weight": "600",
        "min-width": "64px"
      }
    },
    {
      "elmType": "span",
      "attributes": {
        "iconName": "=if(@currentField > [$LastMonth], 'SortUp', if(@currentField < [$LastMonth], 'SortDown', 'Remove'))"
      },
      "style": {
        "color": "=if(@currentField > [$LastMonth], '#107c10', if(@currentField < [$LastMonth], '#c50f1f', '#616161'))"
      }
    },
    {
      "elmType": "span",
      "txtContent": "=abs(round((Number(@currentField) - Number([$LastMonth])) / Number([$LastMonth]) * 100)) + ' %'",
      "style": {
        "color": "=if(@currentField > [$LastMonth], '#107c10', if(@currentField < [$LastMonth], '#c50f1f', '#616161'))"
      }
    }
  ]
};

<SpFormatterRenderField fieldCf={formatter} row={item} rowIndex={index} currentFieldName="Revenue" />
```

### Multiple choices as tags


![SpFormatter: Multiple choices as tags](../../images/formatting/spformatter/multiple-choices-as-tags.png)

```tsx
const formatter = {
  "elmType": "div",
  "style": {
    "display": "flex",
    "flex-wrap": "wrap",
    "gap": "6px"
  },
  "children": [
    {
      "forEach": "tag in @currentField",
      "elmType": "span",
      "txtContent": "[$tag]",
      "style": {
        "padding": "1px 8px",
        "border-radius": "4px",
        "border": "1px solid",
        "font-size": "13px",
        "color": "=if([$tag] == 'HR', '#8764b8', if([$tag] == 'Finance', '#107c10', if([$tag] == 'Legal', '#a4262c', if([$tag] == 'IT', '#0f6cbd', '#8a5700'))))"
      }
    }
  ]
};

<SpFormatterRenderField fieldCf={formatter} row={item} rowIndex={index} currentFieldName="Tags" />
```

### Several people as avatars


![SpFormatter: Several people as avatars](../../images/formatting/spformatter/several-people-as-avatars.png)

```tsx
const formatter = {
  "elmType": "div",
  "style": {
    "display": "flex",
    "align-items": "center",
    "padding-left": "8px"
  },
  "children": [
    {
      "forEach": "member in @currentField",
      "elmType": "div",
      "attributes": {
        "title": "[$member.title]"
      },
      "txtContent": "=substring([$member.title], 0, 1)",
      "style": {
        "display": "=if(loopIndex('member') < 3, 'flex', 'none')",
        "width": "30px",
        "height": "30px",
        "margin-left": "-8px",
        "align-items": "center",
        "justify-content": "center",
        "border-radius": "50%",
        "border": "2px solid white",
        "color": "white",
        "font-size": "12px",
        "background-color": "=if(loopIndex('member') == 0, '#0f6cbd', if(loopIndex('member') == 1, '#8764b8', '#038387'))"
      }
    },
    {
      "elmType": "span",
      "txtContent": "='+' + (length(@currentField) - 3)",
      "style": {
        "display": "=if(length(@currentField) > 3, 'inline', 'none')",
        "margin-left": "6px",
        "font-size": "13px"
      }
    }
  ]
};

<SpFormatterRenderField fieldCf={formatter} row={item} rowIndex={index} currentFieldName="Team" />
```

### Date as calendar sheet


![SpFormatter: Date as calendar sheet](../../images/formatting/spformatter/date-as-calendar-sheet.png)

```tsx
const formatter = {
  "elmType": "div",
  "style": {
    "display": "flex",
    "align-items": "center",
    "gap": "12px"
  },
  "children": [
    {
      "elmType": "div",
      "style": {
        "width": "48px",
        "border-radius": "6px",
        "border": "1px solid #d1d1d1",
        "overflow": "hidden",
        "text-align": "center"
      },
      "children": [
        {
          "elmType": "div",
          "txtContent": "=substring('JanFebMarAprMayJunJulAugSepOctNovDec', getMonth(@currentField) * 3, getMonth(@currentField) * 3 + 3)",
          "style": {
            "background-color": "#c50f1f",
            "color": "white",
            "font-size": "11px",
            "line-height": "16px"
          }
        },
        {
          "elmType": "div",
          "txtContent": "=getDate(@currentField)",
          "style": {
            "font-size": "20px",
            "font-weight": "600",
            "line-height": "30px"
          }
        }
      ]
    },
    {
      "elmType": "span",
      "txtContent": "='in ' + round((Number(@currentField) - Number(@now)) / 86400000) + ' days'"
    }
  ]
};

<SpFormatterRenderField fieldCf={formatter} row={item} rowIndex={index} currentFieldName="EventDate" />
```

### Approval buttons

Two buttons with `customRowAction`. After a click the answer is saved in `onAction` and shown instead of the buttons.
![SpFormatter: Approval buttons](../../images/formatting/spformatter/approval-buttons.png)

```tsx
const formatter = {
  "elmType": "div",
  "style": {
    "display": "flex",
    "gap": "8px",
    "min-height": "28px",
    "align-items": "center"
  },
  "children": [
    {
      "elmType": "button",
      "customRowAction": {
        "action": "setValue",
        "actionInput": {
          "Approval": "Approved"
        }
      },
      "style": {
        "display": "=if(@currentField == 'Pending', 'flex', 'none')",
        "align-items": "center",
        "gap": "6px",
        "padding": "4px 10px",
        "border": "1px solid #107c10",
        "border-radius": "4px",
        "background-color": "white",
        "font-family": "inherit",
        "color": "#107c10",
        "cursor": "pointer"
      },
      "children": [
        {
          "elmType": "span",
          "attributes": {
            "iconName": "Accept"
          }
        },
        {
          "elmType": "span",
          "txtContent": "Approve"
        }
      ]
    },
    {
      "elmType": "button",
      "customRowAction": {
        "action": "setValue",
        "actionInput": {
          "Approval": "Rejected"
        }
      },
      "style": {
        "display": "=if(@currentField == 'Pending', 'flex', 'none')",
        "align-items": "center",
        "gap": "6px",
        "padding": "4px 10px",
        "border": "1px solid #c50f1f",
        "border-radius": "4px",
        "background-color": "white",
        "font-family": "inherit",
        "color": "#c50f1f",
        "cursor": "pointer"
      },
      "children": [
        {
          "elmType": "span",
          "attributes": {
            "iconName": "Cancel"
          }
        },
        {
          "elmType": "span",
          "txtContent": "Reject"
        }
      ]
    },
    {
      "elmType": "span",
      "txtContent": "@currentField",
      "style": {
        "display": "=if(@currentField == 'Pending', 'none', 'inline')",
        "font-weight": "600",
        "color": "=if(@currentField == 'Approved', '#107c10', '#c50f1f')"
      }
    }
  ]
};

<SpFormatterProvider {...providerProps} onAction={save}> // receives { action: 'setValue', actionInput: { Approval: 'Approved' } }
  <SpFormatterRenderField fieldCf={formatter} row={item} rowIndex={index} currentFieldName="Approval" />
</SpFormatterProvider>
```

### Gallery tiles (view formatting)


![SpFormatter: Gallery tiles (view formatting)](../../images/formatting/spformatter/gallery-tiles-view-formatting.png)

```tsx
const viewFormatter = {
  "tileProps": {
    "height": 156,
    "width": 240,
    "hideSelection": true,
    "formatter": {
      "elmType": "div",
      "style": {
        "width": "240px",
        "height": "156px",
        "box-sizing": "border-box",
        "overflow": "hidden",
        "border": "1px solid #e0e0e0",
        "border-radius": "8px",
        "display": "flex",
        "flex-direction": "column",
        "background-color": "white"
      },
      "children": [
        {
          "elmType": "div",
          "style": {
            "height": "6px",
            "background-color": "=if([$Status] == 'Done', '#107c10', if([$Status] == 'In progress', '#eaa300', '#0f6cbd'))"
          }
        },
        {
          "elmType": "div",
          "style": {
            "padding": "12px",
            "display": "flex",
            "flex-direction": "column",
            "gap": "6px",
            "flex": "1"
          },
          "children": [
            {
              "elmType": "div",
              "style": {
                "font-weight": "600",
                "font-size": "15px"
              },
              "txtContent": "[$Title]"
            },
            {
              "elmType": "div",
              "style": {
                "font-size": "22px",
                "font-weight": "600"
              },
              "txtContent": "=Number([$Budget]) / 1000 + 'k €'"
            },
            {
              "elmType": "div",
              "style": {
                "display": "flex",
                "align-items": "center",
                "gap": "6px",
                "margin-top": "auto",
                "color": "#616161",
                "font-size": "13px"
              },
              "children": [
                {
                  "elmType": "span",
                  "attributes": {
                    "iconName": "Contact"
                  }
                },
                {
                  "elmType": "span",
                  "txtContent": "[$Owner.title]"
                },
                {
                  "elmType": "span",
                  "attributes": {
                    "iconName": "Calendar"
                  },
                  "style": {
                    "margin-left": "auto"
                  }
                },
                {
                  "elmType": "span",
                  "txtContent": "[$DueDate.displayValue]"
                }
              ]
            }
          ]
        }
      ]
    }
  }
};

<SpFormatterProvider {...providerProps} viewCf={viewFormatter}>
  {items.map((item, index) => (
    <SpFormatterRenderTile key={item.ID} row={item} rowIndex={index} />
  ))}
</SpFormatterProvider>
```

### Row action: set a value

`customRowAction` with `setValue`: the button sets Status to "Done". The provider calls `onAction`, your code saves the value.
![SpFormatter: Row action: set a value](../../images/formatting/spformatter/row-action-set-a-value.png)

```tsx
const formatter = {
  "elmType": "button",
  "customRowAction": {
    "action": "setValue",
    "actionInput": {
      "Status": "Done"
    }
  },
  "attributes": {
    "class": "ms-fontColor-themePrimary"
  },
  "style": {
    "display": "=if([$Status] == 'Done', 'none', 'inline-flex')",
    "align-items": "center",
    "gap": "4px",
    "border": "1px solid #d1d1d1",
    "border-radius": "4px",
    "padding": "2px 8px",
    "cursor": "pointer",
    "background-color": "white"
  },
  "children": [
    {
      "elmType": "span",
      "attributes": {
        "iconName": "CheckMark"
      }
    },
    {
      "elmType": "span",
      "txtContent": "Mark as done"
    }
  ]
};

<SpFormatterProvider
  {...providerProps}
  onAction={async (data, item) => {
    if (data.action === 'setValue' && item) {
      await sp.web.lists.getByTitle('Projects').items.getById(item.ID).update(data.actionInput);
      reload();
    }
  }}
>
  <SpFormatterRenderField fieldCf={formatter} row={item} rowIndex={index} currentFieldName="Status" />
</SpFormatterProvider>
```

### Inline edit

`inlineEditField`: click the cell to edit Title. The editor comes from `onEditFieldRenderer`, the new value arrives in `onAction` as `setValue`.
![SpFormatter: Inline edit](../../images/formatting/spformatter/inline-edit.png)

```tsx
const formatter = {
  "elmType": "div",
  "inlineEditField": "[$Title]",
  "style": {
    "padding": "4px 8px",
    "min-width": "200px"
  },
  "txtContent": "[$Title]"
};

<SpFormatterProvider
  {...providerProps}
  onAction={save} // receives { action: 'setValue', actionInput: { Title: '...' } }
  onEditFieldRenderer={(fieldName, item, fieldSchema, index, updateValue) => (
    <Input autoFocus defaultValue={item?.[fieldName] ?? ''} onBlur={(ev) => updateValue(ev.target.value)} />
  )}
>
  <SpFormatterRenderField fieldCf={formatter} row={item} rowIndex={index} currentFieldName="Title" />
</SpFormatterProvider>
```

### Inline edit with editors per field type

Every column has `inlineEditField`. `onEditFieldRenderer` picks the editor by the field type in `rowSchema`: Dropdown for Choice, SpinButton for Number, CurrencyInput for Currency, DateTimePicker for DateTime, SpPeoplePicker for User, Input for Text.
![SpFormatter: Inline edit with editors per field type](../../images/formatting/spformatter/inline-edit-with-editors-per-field-type.png)

```tsx
<SpFormatterProvider
  {...providerProps} // rowSchema: { Title: 'Text', Status: 'Choice', Progress: 'Number', Budget: 'Currency', DueDate: 'DateTime', Owner: 'User' }
  onAction={save} // receives { action: 'setValue', actionInput: { [fieldName]: value } }
  onEditFieldRenderer={(fieldName, item, rowSchema, index, updateValue) => {
  const value = item?.[fieldName];
  switch (rowSchema?.[fieldName]) {
    case 'Choice':
      return (
        <Dropdown defaultValue={value} defaultSelectedOptions={[value]} onOptionSelect={(ev, d) => updateValue(d.optionValue)}>
          {['Planned', 'In progress', 'Done'].map((c) => <Option key={c}>{c}</Option>)}
        </Dropdown>
      );
    case 'Number':
      return <SpinButton defaultValue={Number(value)} min={0} max={100} onChange={(ev, d) => updateValue(String(d.value ?? d.displayValue))} />;
    case 'Currency':
      return <CurrencyInput defaultValue={Number(value)} currency="EUR" onChange={(ev, d) => updateValue(String(d.value ?? ''))} />;
    case 'DateTime':
      // the display value is in DueDate, the ISO value in 'DueDate.'
      return <DateTimePicker type="date" defaultValue={item?.[fieldName + '.']} onChange={(ev, d) => updateValue(d.value)} />;
    case 'User':
    case 'UserMulti':
      return <SpPeoplePicker defaultSelectedOptions={value ?? []} onOptionSelect={(ev, d) => updateValue(d.selectedOptions)} />;
    default: // Text, Note
      return <Input autoFocus defaultValue={value ?? ''} onBlur={(ev) => updateValue(ev.target.value)} />;
  }
}}
>
  <SpFormatterRenderField fieldCf={formatter} row={item} rowIndex={index} currentFieldName="Status" />
</SpFormatterProvider>
```

### Row class (view formatting)

`additionalRowClass` colors whole rows: green when done, red when overdue.
![SpFormatter: Row class (view formatting)](../../images/formatting/spformatter/row-class-view-formatting.png)

```tsx
const viewFormatter = {
  "additionalRowClass": "=if([$Status] == 'Done', 'sp-field-severity--good', if([$DueDate] < @now, 'sp-field-severity--blocked', ''))"
};

<SpFormatterProvider {...providerProps} viewCf={viewFormatter}>
  {items.map((item, index) => (
    <SpFormatterRenderRowWithClass key={item.ID} row={item} rowIndex={index}>
      <MyRow item={item} />
    </SpFormatterRenderRowWithClass>
  ))}
</SpFormatterProvider>
```

### User, web, time zone and language

First: everything comes from the `SpContextProvider`. Second: `me` and `locale` are set as props, the rest is still filled by the provider.
![SpFormatter: User, web, time zone and language](../../images/formatting/spformatter/user-web-time-zone-and-language.png)

```tsx
const formatter = {
  "elmType": "div",
  "style": {
    "display": "flex",
    "flex-direction": "column",
    "align-items": "flex-start",
    "gap": "4px"
  },
  "children": [
    {
      "elmType": "span",
      "txtContent": "='@me: ' + @me"
    },
    {
      "elmType": "span",
      "txtContent": "='@currentWeb: ' + @currentWeb"
    },
    {
      "elmType": "span",
      "txtContent": "='Due: ' + [$DueDate.displayValue]"
    }
  ]
};

// everything from the SpContextProvider
<SpFormatterProvider rowSchema={rowSchema}>
  <SpFormatterRenderField fieldCf={formatter} row={item} />
</SpFormatterProvider>

// props win
<SpFormatterProvider rowSchema={rowSchema} me="lucia.rossi@contoso.com" locale="de-DE">
  <SpFormatterRenderField fieldCf={formatter} row={item} />
</SpFormatterProvider>
```

