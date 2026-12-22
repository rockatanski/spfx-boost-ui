import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SpLookupPicker } from '../src/components/Sp/SpLookupPicker';
import { Variants, SIZES, APPEARANCES, LIST_ID, typeInto } from './_helpers';

const meta: Meta<typeof SpLookupPicker> = {
  title: 'Pickers/SpLookupPicker',
  component: SpLookupPicker,
  parameters: { docs: { description: { component: 'Picker for lookup values from another list. Searches the lookup list while typing. Value is `{ lookupId, lookupValue }[]`.' } } },
};
export default meta;
type Story = StoryObj<typeof SpLookupPicker>;

const base = { listId: LIST_ID, fieldname: 'Title' };
const selected = [{ lookupId: 3, lookupValue: 'InfoPath migration' }];

export const Default: Story = { args: { ...base, placeholder: 'Search projects' } };
export const WithValue: Story = { args: { ...base, defaultSelectedOptions: selected } };
export const MultiSelect: Story = { args: { ...base, multiselect: true, defaultSelectedOptions: [...selected, { lookupId: 1, lookupValue: 'Intranet relaunch' }] } as any };
export const Sizes: Story = { render: () => <Variants items={SIZES.map((size) => ({ label: size, node: <SpLookupPicker {...base} size={size as any} defaultSelectedOptions={selected} /> }))} /> };
export const Appearance: Story = { render: () => <Variants items={APPEARANCES.map((appearance) => ({ label: appearance, node: <SpLookupPicker {...base} appearance={appearance} defaultSelectedOptions={selected} /> }))} /> };
export const Disabled: Story = { args: { ...base, disabled: true, defaultSelectedOptions: selected } };
export const Search: Story = { name: 'Search results', args: { ...base, multiselect: true } as any, play: typeInto('i') as any };
