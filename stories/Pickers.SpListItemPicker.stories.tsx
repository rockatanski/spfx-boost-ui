import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SpListItemPicker } from '../src/components/Sp/SpListItemPicker';
import { LIST_ID, clickFirst } from './_helpers';

const meta: Meta<typeof SpListItemPicker> = {
  title: 'Pickers/SpListItemPicker',
  component: SpListItemPicker,
  parameters: { docs: { description: { component: 'Picks items of any list by title (Fluent UI v9 `TagPicker`).' } } },
};
export default meta;
type Story = StoryObj<typeof SpListItemPicker>;

export const Default: Story = { args: { listId: LIST_ID } };
export const WithValue: Story = { args: { listId: LIST_ID, defaultSelectedOptions: [{ ID: 2, Title: 'Teams rollout' }] } };
export const MultiSelect: Story = { args: { listId: LIST_ID, multiselect: true, defaultSelectedOptions: [{ ID: 2, Title: 'Teams rollout' }, { ID: 4, Title: 'Copilot pilot' }] } };
export const Disabled: Story = { args: { listId: LIST_ID, disabled: true, defaultSelectedOptions: [{ ID: 2, Title: 'Teams rollout' }] } };
export const Open: Story = { name: 'Open', args: { listId: LIST_ID }, play: clickFirst('input') as any };
