import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SpContentTypeSelect } from '../src/components/Sp/SpContentTypeSelect';
import { Variants, SIZES, LIST_ID, clickFirst } from './_helpers';

const meta: Meta<typeof SpContentTypeSelect> = {
  title: 'Selects/SpContentTypeSelect',
  component: SpContentTypeSelect,
  parameters: { docs: { description: { component: 'Fluent UI v9 `Combobox` with the content types of a list, or of the current web when `listId` is not set. Value is `ContentTypeSelectOption[]` (`selectedOptions` / `onOptionSelect`).' } } },
};
export default meta;
type Story = StoryObj<typeof SpContentTypeSelect>;

export const Default: Story = { args: { listId: LIST_ID, placeholder: 'Select a content type' } };
export const WithValue: Story = { args: { listId: LIST_ID, defaultSelectedOptions: [{ id: '0x0100A1', title: 'Project' }] } };
export const Sizes: Story = { render: () => <Variants items={SIZES.map((size) => ({ label: size, node: <SpContentTypeSelect listId={LIST_ID} size={size} placeholder="Select a content type" /> }))} /> };
export const Disabled: Story = { args: { listId: LIST_ID, disabled: true, placeholder: 'Select a content type' } };
export const Open: Story = { args: { listId: LIST_ID, placeholder: 'Select a content type' }, play: clickFirst('input') as any, parameters: { docs: { story: { height: '240px' } } } };
export const Filter: Story = { render: () => <SpContentTypeSelect listId={LIST_ID} filter="Sealed eq false" select={['Description']} customFilter={(item) => !!item.Description?.includes('project')} placeholder="Select a content type" />, play: clickFirst('input') as any, parameters: { docs: { story: { height: '240px' } } } };
