import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SpListViewSelect } from '../src/components/Sp/SpListViewSelect';
import { Variants, SIZES, LIST_ID, clickFirst } from './_helpers';

const meta: Meta<typeof SpListViewSelect> = {
  title: 'Selects/SpListViewSelect',
  component: SpListViewSelect,
  parameters: { docs: { description: { component: 'Fluent UI v9 `Combobox` with the views of a SharePoint list, loaded on the first open. Value is `ListViewSelectOption[]` (`selectedOptions` / `onOptionSelect`).' } } },
};
export default meta;
type Story = StoryObj<typeof SpListViewSelect>;

const base = { listId: LIST_ID };

export const Default: Story = { args: { ...base, placeholder: 'Select a view' } };
export const WithValue: Story = { args: { ...base, defaultSelectedOptions: [{ id: 'v1', title: 'All items' }] } };
export const Sizes: Story = { render: () => <Variants items={SIZES.map((size) => ({ label: size, node: <SpListViewSelect {...base} size={size} placeholder="Select a view" /> }))} /> };
export const Disabled: Story = { args: { ...base, disabled: true, placeholder: 'Select a view' } };
export const Open: Story = { args: { ...base, placeholder: 'Select a view' }, play: clickFirst('input') as any, parameters: { docs: { story: { height: '240px' } } } };
