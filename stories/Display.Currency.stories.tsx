import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Currency } from '../src/components/Display/Currency';
import { Variants } from './_helpers';

const meta: Meta<typeof Currency> = {
  title: 'Display/Currency',
  component: Currency,
  parameters: { docs: { description: { component: 'Amount formatted as currency (read only), e.g. in a form in display mode. Fluent UI v9 `Text`.' } } },
};
export default meta;
type Story = StoryObj<typeof Currency>;

export const Default: Story = { args: { value: 1234.5, locale: 'de-DE' } };
export const Currencies: Story = {
  render: () => (
    <Variants items={[
      { label: 'EUR, de-DE', node: <Currency value={1234.5} locale="de-DE" currency="EUR" /> },
      { label: 'PLN, pl-PL', node: <Currency value={1234.5} locale="pl-PL" currency="PLN" /> },
      { label: 'CHF, de-CH', node: <Currency value={1234.5} locale="de-CH" currency="CHF" /> },
      { label: 'USD, en-US', node: <Currency value={-1234.5} locale="en-US" currency="USD" /> },
    ]} />
  ),
};
export const Formats: Story = {
  render: () => (
    <Variants items={[
      { label: 'symbolPosition: before', node: <Currency value={1234.5} locale="de-DE" symbolPosition="before" /> },
      { label: 'currencyDisplay: code', node: <Currency value={1234.5} locale="de-DE" format={{ currencyDisplay: 'code' }} /> },
      { label: 'no decimals', node: <Currency value={1234.5} locale="de-DE" format={{ maximumFractionDigits: 0 }} /> },
      { label: 'accounting, en-US', node: <Currency value={-1234.5} locale="en-US" currency="USD" format={{ currencySign: 'accounting' }} /> },
    ]} />
  ),
};
