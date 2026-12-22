import * as React from 'react';
import { userEvent } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SpListItemComments } from '../src/components/Sp/SpListItemComments/components/SpListItemComments/SpListItemComments';
import { LIST_ID } from './_helpers';

const meta: Meta<typeof SpListItemComments> = {
  title: 'Inputs/SpListItemComments',
  component: SpListItemComments,
  parameters: { docs: { description: { component: 'The comments of a list item (like the comment pane in SharePoint lists): read, add, edit and delete, with @mentions.' } } },
};
export default meta;
type Story = StoryObj<typeof SpListItemComments>;

const base = { listId: LIST_ID, itemId: 1, style: { width: 420 } };
export const ListLayout: Story = { args: { ...base, layout: 'list' } };
export const ChatLayout: Story = { args: { ...base, layout: 'chat' } };
export const ReadOnly: Story = { args: { ...base, commentActions: { canAdd: false, canEdit: false, canRemoveOwn: false, canRemoveOther: false } } };
export const Disabled: Story = { args: { ...base, disabled: true } };
export const Mentions: Story = {
  name: 'Mentions',
  args: { ...base, layout: 'list' },
  parameters: { docs: { description: { story: 'Type `@` and a name to mention a person. The suggestions come from the site users; the comment is saved with SharePoint `@mention{n}` placeholders, so the mentioned person gets the SharePoint notification. Mentions show in bold.' }, story: { height: '520px' } } },
  play: async ({ canvasElement }) => {
    // wait until the comments are loaded, then type "@pi" to open the suggestions
    await new Promise((r) => setTimeout(r, 1000));
    const input = canvasElement.querySelector('textarea');
    if (!input) return;
    await userEvent.click(input);
    await userEvent.type(input, '@pi', { delay: 80 });
    await new Promise((r) => setTimeout(r, 1200));
  },
};
