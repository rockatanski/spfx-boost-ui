import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dropdown, Input, Option, SpinButton } from '@fluentui/react-components';
import { SpPeoplePicker } from '../src/components/Sp/SpPeoplePicker';
import { DateTimePicker } from '../src/components/Inputs/DateTimePicker';
import { CurrencyInput } from '../src/components/Inputs/CurrencyInput';
import { SpFormatterProvider, SpFormatterRenderField, SpFormatterRenderTile, SpFormatterRenderRowWithClass } from '../src/components/Sp/SpFormatter';
import type { FormatterRowActionData } from '../src/components/Sp/SpFormatter';
import { getIconClassName } from '@fluentui/style-utilities';
import { Variants } from './_helpers';

/** Field types of the list (Feldname -> SharePoint type) and field schemas (for [$Field] references and [!Field.DisplayName]) */
const rowSchema = { Title: 'Text', Status: 'Choice', Progress: 'Number', DueDate: 'DateTime', Owner: 'User', Budget: 'Currency' };
const fieldSchemas = Object.keys(rowSchema).map((InternalName) => ({ InternalName, Title: InternalName }));
const providerProps = { rowSchema, fieldSchemas, getIconClassName, me: 'anna.schneider@contoso.com', currentWeb: 'https://contoso.sharepoint.com/sites/demo', timeZone: 'Europe/Berlin', locale: 'en-US', now: new Date('2026-12-19T10:00:00Z') };

const rows = [
  { ID: 1, Title: 'Intranet relaunch', Status: 'Done', Progress: '100', 'DueDate.': '2026-11-30T00:00:00Z', DueDate: '11/30/2026', Owner: [{ id: '7', title: 'Anna Schneider', email: 'anna.schneider@contoso.com' }], Budget: '48000' },
  { ID: 2, Title: 'Teams rollout', Status: 'In progress', Progress: '60', 'DueDate.': '2027-01-15T00:00:00Z', DueDate: '1/15/2027', Owner: [{ id: '8', title: 'Piotr Nowak', email: 'piotr.nowak@contoso.com' }], Budget: '22000' },
  { ID: 3, Title: 'InfoPath migration', Status: 'Planned', Progress: '15', 'DueDate.': '2026-12-01T00:00:00Z', DueDate: '12/1/2026', Owner: [{ id: '9', title: 'Lucia Rossi', email: 'lucia.rossi@contoso.com' }], Budget: '35000' },
];

const statusPill = {
  elmType: 'div',
  style: { 'padding': '2px 10px', 'border-radius': '12px', 'display': 'inline-flex', 'align-items': 'center', 'gap': '6px' },
  attributes: { class: "=if(@currentField == 'Done', 'sp-css-backgroundColor-BgMintGreen', if(@currentField == 'In progress', 'sp-css-backgroundColor-BgGold', 'sp-css-backgroundColor-BgCornflowerBlue'))" },
  children: [
    { elmType: 'span', attributes: { iconName: "=if(@currentField == 'Done', 'CheckMark', if(@currentField == 'In progress', 'Forward', 'Calendar'))" } },
    { elmType: 'span', txtContent: '@currentField' },
  ],
};

const dataBar = {
  elmType: 'div',
  style: { width: '160px', height: '20px', 'background-color': '#edebe9', 'border-radius': '4px', position: 'relative' },
  children: [
    { elmType: 'div', style: { width: "=@currentField + '%'", height: '100%', 'border-radius': '4px', 'background-color': "=if(@currentField >= 100, '#107c10', '#0f6cbd')" } },
    { elmType: 'span', txtContent: "=@currentField + ' %'", style: { position: 'absolute', left: '8px', top: '1px', color: "=if(@currentField > 30, 'white', 'black')", 'font-size': '12px' } },
  ],
};

const dueDate = {
  elmType: 'div',
  style: { color: "=if(@currentField < @now && [$Status] != 'Done', '#c50f1f', 'inherit')", 'font-weight': "=if(@currentField < @now && [$Status] != 'Done', '600', 'normal')" },
  txtContent: "=toLocaleDateString(@currentField) + if(@currentField < @now && [$Status] != 'Done', ' (overdue)', '')",
};

const person = {
  elmType: 'div',
  style: { display: 'flex', 'align-items': 'center', gap: '8px' },
  children: [
    { elmType: 'div', style: { width: '28px', height: '28px', 'border-radius': '50%', 'background-color': '#0f6cbd', color: 'white', display: 'flex', 'align-items': 'center', 'justify-content': 'center', 'font-size': '12px' }, txtContent: "=substring([$Owner.title], 0, 1)" },
    { elmType: 'a', attributes: { href: "='mailto:' + [$Owner.email]" }, txtContent: '[$Owner.title]' },
  ],
};

const meta: Meta = {
  title: 'Formatting/SpFormatter',
  decorators: [(Story) => <SpFormatterProvider {...providerProps}><Story /></SpFormatterProvider>],
  parameters: { docs: { description: { component: 'Renders SharePoint column and view formatting JSON (the same JSON you paste into "Format this column") in any React app, including the full SharePoint class set (`sp-field-*`, `sp-css-*`).' } } },
};
export default meta;
type Story = StoryObj;

/** Code shown in the docs: the formatting JSON plus the component call (instead of the story helpers) */
const json = (cf: object) => JSON.stringify(cf, null, 2);
const fieldCode = (cf: object, field: string) =>
  `const formatter = ${json(cf)};\n\n<SpFormatterRenderField fieldCf={formatter} row={item} rowIndex={index} currentFieldName="${field}" />`;
const code = (c: string) => ({ docs: { source: { code: c } } });

const Column: React.FC<{ cf: any; field: string }> = ({ cf, field }) => (
  <Variants vertical items={rows.map((row, i) => ({ label: row.Title, node: <SpFormatterRenderField fieldCf={cf} row={row} rowIndex={i} currentFieldName={field} /> }))} />
);

/** Same formatting as the code in "Quick start" of the guide (scripts/docs-guides/spformatter.md) */
const quickStart = {
  elmType: 'div',
  attributes: { class: "=if(@currentField == 'Done', 'sp-field-severity--good', 'sp-field-severity--warning')" },
  children: [
    { elmType: 'span', style: { padding: '0 4px' }, attributes: { iconName: "=if(@currentField == 'Done', 'CheckMark', 'Error')" } },
    { elmType: 'span', txtContent: '@currentField' },
  ],
};
export const QuickStart: Story = {
  name: 'Quick start',
  parameters: code(fieldCode(quickStart, 'Status')),
  render: () => <div style={{ width: 240 }}>{rows.map((row, i) => <SpFormatterRenderField key={row.ID} fieldCf={quickStart as any} row={row} rowIndex={i} currentFieldName="Status" />)}</div>,
};
export const StatusPill: Story = { name: 'Choice as pill with icon', parameters: code(fieldCode(statusPill, 'Status')), render: () => <Column cf={statusPill} field="Status" /> };
export const DataBar: Story = { name: 'Number as data bar', parameters: code(fieldCode(dataBar, 'Progress')), render: () => <Column cf={dataBar} field="Progress" /> };
export const DueDate: Story = { name: 'Date with overdue highlight', parameters: code(fieldCode(dueDate, 'DueDate')), render: () => <Column cf={dueDate} field="DueDate" /> };
export const Person: Story = { name: 'Person with mail link', parameters: code(fieldCode(person, 'Owner')), render: () => <Column cf={person} field="Owner" /> };

const tileCf = {
  tileProps: { height: 140, width: 240, hideSelection: true, formatter: {
    elmType: 'div',
    style: { padding: '12px', border: '1px solid #e0e0e0', 'border-radius': '8px', height: '116px', display: 'flex', 'flex-direction': 'column', gap: '8px', 'background-color': 'white' },
    children: [
      { elmType: 'div', style: { 'font-weight': '600', 'font-size': '15px' }, txtContent: '[$Title]' },
      { elmType: 'div', txtContent: "='Owner: ' + [$Owner.title]" },
      { elmType: 'div', txtContent: "='Budget: ' + [$Budget] + ' EUR'" },
      { elmType: 'div', attributes: { class: "=if([$Status] == 'Done', 'sp-field-severity--good', 'sp-field-severity--warning')" }, style: { padding: '2px 8px', 'border-radius': '4px', width: 'fit-content' }, txtContent: '[$Status]' },
    ],
  } },
};
export const Tiles: Story = {
  name: 'Gallery tiles (view formatting)',
  parameters: code(`const viewFormatter = ${json(tileCf)};

<SpFormatterProvider {...providerProps} viewCf={viewFormatter}>
  {items.map((item, index) => (
    <SpFormatterRenderTile key={item.ID} row={item} rowIndex={index} />
  ))}
</SpFormatterProvider>`),
  render: () => (
    <SpFormatterProvider {...providerProps} viewCf={tileCf as any}>
      <div style={{ display: 'flex', gap: 12 }}>{rows.map((row, i) => <SpFormatterRenderTile key={row.ID} row={row} rowIndex={i} />)}</div>
    </SpFormatterProvider>
  ),
};

/** Rows in state: actions and inline edit write the new values back, like a list would after saving */
const useRows = () => {
  const [items, setItems] = React.useState(rows);
  const onAction = (data: FormatterRowActionData, row?: Record<string, any>) => {
    if (data.action === 'setValue' && row) setItems((prev) => prev.map((r) => (r.ID === row.ID ? { ...r, ...data.actionInput } : r)));
  };
  return { items, onAction };
};

const doneButton = {
  elmType: 'button',
  customRowAction: { action: 'setValue', actionInput: { Status: 'Done' } },
  attributes: { class: 'ms-fontColor-themePrimary' },
  style: { display: "=if([$Status] == 'Done', 'none', 'inline-flex')", 'align-items': 'center', gap: '4px', border: '1px solid #d1d1d1', 'border-radius': '4px', padding: '2px 8px', cursor: 'pointer', 'background-color': 'white' },
  children: [
    { elmType: 'span', attributes: { iconName: 'CheckMark' } },
    { elmType: 'span', txtContent: 'Mark as done' },
  ],
};

const RowActions: React.FC = () => {
  const { items, onAction } = useRows();
  return (
    <SpFormatterProvider {...providerProps} onAction={onAction}>
      <Variants vertical items={items.map((row, i) => ({
        label: row.Title,
        node: <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><SpFormatterRenderField fieldCf={statusPill} row={row} rowIndex={i} currentFieldName="Status" /><SpFormatterRenderField fieldCf={doneButton} row={row} rowIndex={i} currentFieldName="Status" /></div>,
      }))} />
    </SpFormatterProvider>
  );
};
export const Actions: Story = {
  name: 'Row action: set a value',
  parameters: {
    docs: {
      description: { story: '`customRowAction` with `setValue`: the button sets Status to "Done". The provider calls `onAction`, your code saves the value.' },
      source: { code: `const formatter = ${json(doneButton)};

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
</SpFormatterProvider>` },
    },
  },
  render: () => <RowActions />,
};

const titleEdit = {
  elmType: 'div',
  inlineEditField: '[$Title]',
  style: { padding: '4px 8px', 'min-width': '200px' },
  txtContent: '[$Title]',
};

const InlineEdit: React.FC = () => {
  const { items, onAction } = useRows();
  return (
    <SpFormatterProvider
      {...providerProps}
      onAction={onAction}
      onEditFieldRenderer={(fieldName, row, _schema, _index, updateValue) => (
        <Input autoFocus defaultValue={row?.[fieldName] ?? ''} onBlur={(ev) => updateValue(ev.target.value)} />
      )}
    >
      <Variants vertical items={items.map((row, i) => ({ label: `Row ${row.ID}`, node: <SpFormatterRenderField fieldCf={titleEdit} row={row} rowIndex={i} currentFieldName="Title" /> }))} />
    </SpFormatterProvider>
  );
};
export const InlineEditStory: Story = {
  name: 'Inline edit',
  parameters: {
    docs: {
      description: { story: '`inlineEditField`: click the cell to edit Title. The editor comes from `onEditFieldRenderer`, the new value arrives in `onAction` as `setValue`.' },
      source: { code: `const formatter = ${json(titleEdit)};

<SpFormatterProvider
  {...providerProps}
  onAction={save} // receives { action: 'setValue', actionInput: { Title: '...' } }
  onEditFieldRenderer={(fieldName, item, fieldSchema, index, updateValue) => (
    <Input autoFocus defaultValue={item?.[fieldName] ?? ''} onBlur={(ev) => updateValue(ev.target.value)} />
  )}
>
  <SpFormatterRenderField fieldCf={formatter} row={item} rowIndex={index} currentFieldName="Title" />
</SpFormatterProvider>` },
    },
  },
  render: () => <InlineEdit />,
};

/** One editor per field type, chosen by rowSchema */
const editorCode = `onEditFieldRenderer={(fieldName, item, rowSchema, index, updateValue) => {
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
}}`;

const editableCells: { field: string; cf: any }[] = [
  { field: 'Title', cf: { elmType: 'div', inlineEditField: '[$Title]', style: { padding: '4px 8px', 'min-width': '160px' }, txtContent: '[$Title]' } },
  { field: 'Status', cf: { ...statusPill, inlineEditField: '[$Status]' } },
  { field: 'Progress', cf: { ...dataBar, inlineEditField: '[$Progress]' } },
  { field: 'Budget', cf: { elmType: 'div', inlineEditField: '[$Budget]', style: { padding: '4px 8px', 'min-width': '100px' }, txtContent: "=[$Budget] + ' €'" } },
  { field: 'DueDate', cf: { ...dueDate, inlineEditField: '[$DueDate]' } },
  { field: 'Owner', cf: { ...person, inlineEditField: '[$Owner]' } },
];

const InlineEditors: React.FC = () => {
  const [items, setItems] = React.useState(rows);
  const onAction = (data: FormatterRowActionData, row?: Record<string, any>) => {
    if (data.action !== 'setValue' || !row) return;
    const input = { ...(data.actionInput as Record<string, any>) };
    // DateTime: keep the ISO value in 'DueDate.' and the display text in DueDate, like SharePoint returns them
    if (input.DueDate) { input['DueDate.'] = input.DueDate; input.DueDate = new Date(input.DueDate).toLocaleDateString('en-US'); }
    setItems((prev) => prev.map((r) => (r.ID === row.ID ? { ...r, ...input } : r)));
  };
  return (
    <SpFormatterProvider
      {...providerProps}
      onAction={onAction}
      onEditFieldRenderer={(fieldName, item, schema, _index, updateValue) => {
        const value = item?.[fieldName];
        switch (schema?.[fieldName]) {
          case 'Choice':
            return (
              <Dropdown defaultValue={value} defaultSelectedOptions={[value]} onOptionSelect={(_ev, d) => updateValue(d.optionValue)}>
                {['Planned', 'In progress', 'Done'].map((c) => <Option key={c}>{c}</Option>)}
              </Dropdown>
            );
          case 'Number':
            return <SpinButton defaultValue={Number(value)} min={0} max={100} onChange={(_ev, d) => updateValue(String(d.value ?? d.displayValue))} />;
          case 'Currency':
            return <CurrencyInput defaultValue={Number(value)} currency="EUR" onChange={(_ev, d) => updateValue(String(d.value ?? ''))} />;
          case 'DateTime':
            return <DateTimePicker type="date" defaultValue={item?.[fieldName + '.']} onChange={(_ev, d) => updateValue(d.value)} />;
          case 'User':
          case 'UserMulti':
            return <SpPeoplePicker defaultSelectedOptions={value ?? []} onOptionSelect={(_ev, d: any) => updateValue(d.selectedOptions)} />;
          default:
            return <Input autoFocus defaultValue={value ?? ''} onBlur={(ev) => updateValue(ev.target.value)} />;
        }
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, max-content)', gap: '8px 16px', alignItems: 'center', fontSize: 14 }}>
        {editableCells.map((c) => <strong key={c.field} style={{ fontSize: 12 }}>{c.field} ({(rowSchema as any)[c.field]})</strong>)}
        {items.map((row, i) => editableCells.map((c) => (
          <SpFormatterRenderField key={`${row.ID}-${c.field}`} fieldCf={c.cf} row={row} rowIndex={i} currentFieldName={c.field} />
        )))}
      </div>
    </SpFormatterProvider>
  );
};
export const InlineEditorsStory: Story = {
  name: 'Inline edit with editors per field type',
  parameters: {
    docs: {
      description: { story: 'Every column has `inlineEditField`. `onEditFieldRenderer` picks the editor by the field type in `rowSchema`: Dropdown for Choice, SpinButton for Number, CurrencyInput for Currency, DateTimePicker for DateTime, SpPeoplePicker for User, Input for Text.' },
      source: { code: `<SpFormatterProvider
  {...providerProps} // rowSchema: { Title: 'Text', Status: 'Choice', Progress: 'Number', Budget: 'Currency', DueDate: 'DateTime', Owner: 'User' }
  onAction={save} // receives { action: 'setValue', actionInput: { [fieldName]: value } }
  ${editorCode}
>
  <SpFormatterRenderField fieldCf={formatter} row={item} rowIndex={index} currentFieldName="Status" />
</SpFormatterProvider>` },
    },
  },
  render: () => <InlineEditors />,
};

const rowClassCf = { additionalRowClass: "=if([$Status] == 'Done', 'sp-field-severity--good', if([$DueDate] < @now, 'sp-field-severity--blocked', ''))" };
export const RowClass: Story = {
  name: 'Row class (view formatting)',
  parameters: {
    docs: {
      description: { story: '`additionalRowClass` colors whole rows: green when done, red when overdue.' },
      source: { code: `const viewFormatter = ${json(rowClassCf)};

<SpFormatterProvider {...providerProps} viewCf={viewFormatter}>
  {items.map((item, index) => (
    <SpFormatterRenderRowWithClass key={item.ID} row={item} rowIndex={index}>
      <MyRow item={item} />
    </SpFormatterRenderRowWithClass>
  ))}
</SpFormatterProvider>` },
    },
  },
  render: () => (
    <SpFormatterProvider {...providerProps} viewCf={rowClassCf as any}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, width: 420 }}>
        {rows.map((row, i) => (
          <SpFormatterRenderRowWithClass key={row.ID} row={row} rowIndex={i}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 10px' }}><span>{row.Title}</span><span>{row.Status}</span></div>
          </SpFormatterRenderRowWithClass>
        ))}
      </div>
    </SpFormatterProvider>
  ),
};

const environmentCf = {
  elmType: 'div',
  style: { display: 'flex', 'flex-direction': 'column', 'align-items': 'flex-start', gap: '4px' },
  children: [
    { elmType: 'span', txtContent: "='@me: ' + @me" },
    { elmType: 'span', txtContent: "='@currentWeb: ' + @currentWeb" },
    { elmType: 'span', txtContent: "='Due: ' + [$DueDate.displayValue]" },
  ],
};
export const Environment: Story = {
  name: 'User, web, time zone and language',
  parameters: {
    docs: {
      description: { story: 'First: everything comes from the `SpContextProvider`. Second: `me` and `locale` are set as props, the rest is still filled by the provider.' },
      source: { code: `const formatter = ${json(environmentCf)};

// everything from the SpContextProvider
<SpFormatterProvider rowSchema={rowSchema}>
  <SpFormatterRenderField fieldCf={formatter} row={item} />
</SpFormatterProvider>

// props win
<SpFormatterProvider rowSchema={rowSchema} me="lucia.rossi@contoso.com" locale="de-DE">
  <SpFormatterRenderField fieldCf={formatter} row={item} />
</SpFormatterProvider>` },
    },
  },
  render: () => {
    const row = { ID: 1, DueDate: '2026-11-30T08:00:00Z' };
    return (
      <Variants vertical items={[
        { label: 'SpContextProvider', node: <SpFormatterProvider rowSchema={rowSchema}><SpFormatterRenderField fieldCf={environmentCf} row={row} /></SpFormatterProvider> },
        { label: 'With props', node: <SpFormatterProvider rowSchema={rowSchema} me="lucia.rossi@contoso.com" locale="de-DE"><SpFormatterRenderField fieldCf={environmentCf} row={row} /></SpFormatterProvider> },
      ]} />
    );
  },
};
