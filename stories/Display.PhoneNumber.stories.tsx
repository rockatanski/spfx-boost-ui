import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { PhoneNumber } from '../src/components/Display';
import { Variants } from './_helpers';

const meta: Meta<typeof PhoneNumber> = {
  title: 'Display/PhoneNumber',
  component: PhoneNumber,
  parameters: { docs: { description: { component: 'Phone number with the flag of its country (detected from the international prefix). Slots: `root`, `flag`, `text`.' } } },
};
export default meta;
type Story = StoryObj<typeof PhoneNumber>;

export const Default: Story = { args: { value: '+493012345678' } };
export const Countries: Story = {
  render: () => <Variants items={[{ label: 'Germany', node: <PhoneNumber value="+493012345678" /> }, { label: 'Poland', node: <PhoneNumber value="+48221234567" /> }, { label: 'Switzerland', node: <PhoneNumber value="+41441234567" /> }]} />,
};
export const WithoutCountry: Story = { args: { value: '030 1234567' } };
