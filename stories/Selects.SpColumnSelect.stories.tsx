import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SpColumnSelect } from '../src/components/Sp/SpColumnSelect';
import { Variants, SIZES, LIST_ID, clickFirst } from './_helpers';

const meta: Meta<typeof SpColumnSelect> = {
  title: 'Selects/SpColumnSelect',
  component: SpColumnSelect,
  parameters: { docs: { description: { component: 'Fluent UI v9 `Combobox` with the columns of a SharePoint list (optionally only those of a view), with column type icons. Value is `ColumnSelectOption[]` (`selectedOptions` / `onOptionSelect`).' } } },
};
export default meta;
type Story = StoryObj<typeof SpColumnSelect>;

const base = { listId: LIST_ID };

export const Default: Story = { args: { ...base, placeholder: 'Select a column' } };
export const WithValue: Story = { args: { ...base, defaultSelectedOptions: [{ id: 'f2', name: 'Status', type: 'Choice', title: 'Status' }] } };
export const MultiSelect: Story = { args: { ...base, multiselect: true, placeholder: 'Select columns' } };
export const Sizes: Story = { render: () => <Variants items={SIZES.map((size) => ({ label: size, node: <SpColumnSelect {...base} size={size} placeholder="Select a column" /> }))} /> };
export const Disabled: Story = { args: { ...base, disabled: true, placeholder: 'Select a column' } };
export const Open: Story = { args: { ...base, multiselect: true, placeholder: 'Select columns' }, play: clickFirst('input') as any, parameters: { docs: { story: { height: '360px' } } } };
export const Filter: Story = { render: () => <SpColumnSelect listId={LIST_ID} filter="Hidden eq false" select={['Choices']} customFilter={(item) => !!item.Choices?.length} placeholder="Select a choice column" />, play: clickFirst('input') as any, parameters: { docs: { story: { height: '240px' } } } };
