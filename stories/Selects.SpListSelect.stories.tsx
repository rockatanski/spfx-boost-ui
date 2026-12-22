import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SpListSelect } from '../src/components/Sp/SpListSelect';
import { Variants, APPEARANCES, SIZES, LIST_ID, clickFirst } from './_helpers';

const meta: Meta<typeof SpListSelect> = {
  title: 'Selects/SpListSelect',
  component: SpListSelect,
  parameters: { docs: { description: { component: 'Fluent UI v9 `Combobox` with the lists of a SharePoint web, loaded on the first open. Value is `ListSelectOption[]` (`selectedOptions` / `onOptionSelect`).' } } },
};
export default meta;
type Story = StoryObj<typeof SpListSelect>;

const base = {};

export const Default: Story = { args: { ...base, placeholder: 'Select a list' } };
export const WithValue: Story = { args: { ...base, defaultSelectedOptions: [{ id: LIST_ID, title: 'Projects' }] } };
export const MultiSelect: Story = { args: { ...base, multiselect: true, placeholder: 'Select lists' } };
export const Sizes: Story = { render: () => <Variants items={SIZES.map((size) => ({ label: size, node: <SpListSelect {...base} size={size} placeholder="Select a list" /> }))} /> };
export const Appearance: Story = { render: () => <Variants items={APPEARANCES.map((appearance) => ({ label: appearance, node: <SpListSelect {...base} appearance={appearance} placeholder="Select a list" /> }))} /> };
export const Disabled: Story = { args: { ...base, disabled: true, defaultSelectedOptions: [{ id: LIST_ID, title: 'Projects' }] } };
export const Open: Story = { args: { ...base, placeholder: 'Select a list' }, play: clickFirst('input') as any, parameters: { docs: { story: { height: '320px' } } } };
