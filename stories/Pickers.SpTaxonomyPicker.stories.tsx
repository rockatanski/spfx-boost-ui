import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SpTaxonomyPicker } from '../src/components/Sp/SpTaxonomyPicker';
import { clickFirst } from './_helpers';

const meta: Meta<typeof SpTaxonomyPicker> = {
  title: 'Pickers/SpTaxonomyPicker',
  component: SpTaxonomyPicker,
  parameters: { docs: { description: { component: 'Managed metadata picker with term tree and search (Microsoft Graph term store).' } } },
};
export default meta;
type Story = StoryObj<typeof SpTaxonomyPicker>;

const base = { termsetId: 'termset-1', onOptionSelect: () => undefined };
export const Default: Story = { args: { ...base } };
export const WithValue: Story = { args: { ...base, defaultSelectedOptions: [{ id: 'term-1', label: 'Germany' }] } };
export const MultiSelect: Story = { args: { ...base, multiselect: true, defaultSelectedOptions: [{ id: 'term-1', label: 'Germany' }, { id: 'term-4', label: 'Poland' }] } };
export const Disabled: Story = { args: { ...base, disabled: true, defaultSelectedOptions: [{ id: 'term-1', label: 'Germany' }] } };
export const Open: Story = { name: 'Open term tree', args: { ...base, multiselect: true }, play: clickFirst('input') as any };
