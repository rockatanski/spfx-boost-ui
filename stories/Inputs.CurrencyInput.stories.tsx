import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { CurrencyInput } from '../src/components/Inputs/CurrencyInput';
import { Variants, SIZES, APPEARANCES } from './_helpers';

const meta: Meta<typeof CurrencyInput> = {
  title: 'Inputs/CurrencyInput',
  component: CurrencyInput,
  parameters: { docs: { controlled: { initial: "1234.5" }, description: { component: 'Amount with currency, based on the Fluent UI v9 `Input`. The currency symbol stands where the locale writes it (`Intl.NumberFormat.formatToParts`), as `contentBefore` or `contentAfter`; `symbolPosition` overrides it. `format` takes `Intl.NumberFormat` options (decimals, `currencyDisplay`, grouping). While typing the field shows the plain number, on leaving it the formatted amount. ArrowUp/ArrowDown change the amount by `step`. Value is a `number` (or `null` when empty). Locale defaults to the regional settings of the SharePoint site.' } } },
};
export default meta;
type Story = StoryObj<typeof CurrencyInput>;

const Controlled: React.FC<any> = (props) => {
  const [value, setValue] = React.useState<number | null>(props.value ?? 1234.5);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 220 }}>
      <CurrencyInput {...props} value={value} onChange={(_, data) => setValue(data.value)} />
      <span style={{ fontSize: 12, color: '#616161' }}>value: {JSON.stringify(value)}</span>
    </div>
  );
};

export const Default: Story = { args: { locale: 'de-DE', defaultValue: 1234.5 } };
export const Empty: Story = { args: { locale: 'de-DE', placeholder: '0,00' } };
export const Currencies: Story = {
  render: () => (
    <Variants items={[
      { label: 'EUR, de-DE', node: <CurrencyInput locale="de-DE" currency="EUR" defaultValue={1234.5} /> },
      { label: 'PLN, pl-PL', node: <CurrencyInput locale="pl-PL" currency="PLN" defaultValue={1234.5} /> },
      { label: 'CHF, de-CH', node: <CurrencyInput locale="de-CH" currency="CHF" defaultValue={1234.5} /> },
      { label: 'USD, en-US', node: <CurrencyInput locale="en-US" currency="USD" defaultValue={1234.5} /> },
      { label: 'EUR, en-US', node: <CurrencyInput locale="en-US" currency="EUR" defaultValue={1234.5} /> },
    ]} />
  ),
};
export const SymbolPosition: Story = {
  name: 'Symbol position',
  render: () => (
    <Variants items={[
      { label: 'auto (de-DE)', node: <CurrencyInput locale="de-DE" defaultValue={1234.5} /> },
      { label: 'before', node: <CurrencyInput locale="de-DE" symbolPosition="before" defaultValue={1234.5} /> },
      { label: 'after (en-US)', node: <CurrencyInput locale="en-US" currency="USD" symbolPosition="after" defaultValue={1234.5} /> },
    ]} />
  ),
};
export const Formats: Story = {
  render: () => (
    <Variants items={[
      { label: 'currencyDisplay: code', node: <CurrencyInput locale="de-DE" format={{ currencyDisplay: 'code' }} defaultValue={1234.5} /> },
      { label: 'currencyDisplay: name', node: <CurrencyInput locale="de-DE" format={{ currencyDisplay: 'name' }} defaultValue={1234.5} /> },
      { label: '0 to 4 decimals', node: <CurrencyInput locale="de-DE" format={{ minimumFractionDigits: 0, maximumFractionDigits: 4 }} defaultValue={1234.5678} /> },
      { label: 'no grouping', node: <CurrencyInput locale="de-DE" format={{ useGrouping: false }} defaultValue={1234567.5} /> },
    ]} />
  ),
};
export const Controlled_: Story = { name: 'Controlled', render: () => <Controlled locale="de-DE" /> };
export const MinMax: Story = { name: 'Min and max', args: { locale: 'de-DE', defaultValue: 50, min: 0, max: 100, step: 10 } };
export const NoDecimals: Story = { name: 'No decimals', args: { locale: 'de-DE', format: { maximumFractionDigits: 0 }, defaultValue: 1200 } };
export const Sizes: Story = { render: () => <Variants items={SIZES.map((size) => ({ label: size, node: <CurrencyInput locale="de-DE" size={size as any} defaultValue={99.9} /> }))} /> };
export const Appearance: Story = { render: () => <Variants items={APPEARANCES.map((appearance) => ({ label: appearance, node: <CurrencyInput locale="de-DE" appearance={appearance as any} defaultValue={99.9} /> }))} /> };
export const Disabled: Story = { args: { locale: 'de-DE', disabled: true, defaultValue: 1234.5 } };
