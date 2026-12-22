import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { CountryPicker } from '../src/components/Inputs/CountryPicker';
import { Variants, clickFirst } from './_helpers';

const meta: Meta<typeof CountryPicker> = {
  title: 'Pickers/CountryPicker',
  component: CountryPicker,
  parameters: { docs: { description: { component: 'Button with flag that opens a searchable country list. Used by `PhoneNumberInput`.' } } },
};
export default meta;
type Story = StoryObj<typeof CountryPicker>;

export const Default: Story = { args: { defaultSelectedOptions: ['DE'] } };
export const Appearance: Story = { render: () => <Variants items={(['secondary', 'primary', 'outline', 'subtle', 'transparent'] as const).map((appearance) => ({ label: appearance, node: <CountryPicker appearance={appearance} defaultSelectedOptions={['PL']} /> }))} /> };
export const Sizes: Story = { render: () => <Variants items={(['small', 'medium', 'large'] as const).map((size) => ({ label: size, node: <CountryPicker size={size} defaultSelectedOptions={['AT']} /> }))} /> };
export const Disabled: Story = { args: { defaultSelectedOptions: ['CH'], disabled: true } };
export const Open: Story = { args: { defaultSelectedOptions: ['PL'] }, play: clickFirst('button') as any };
export const NameOnly: Story = { name: 'Name only (labelType)', args: { defaultSelectedOptions: ['PL'], labelType: 'name' }, play: clickFirst('button') as any };
