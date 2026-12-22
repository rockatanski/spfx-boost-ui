import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SpFilePicker } from '../src/components/Sp/SpFilePicker';
import { clickFirst } from './_helpers';

const meta: Meta<typeof SpFilePicker> = {
  title: 'Pickers/SpFilePicker',
  component: SpFilePicker,
  parameters: { docs: { description: { component: 'File dialog: browse sites, document libraries and folders, filter by file type.' } } },
};
export default meta;
type Story = StoryObj<typeof SpFilePicker>;

export const Default: Story = { render: () => <SpFilePicker placeholder="Select a file" /> };
export const WithValue: Story = { name: 'With value', render: () => <SpFilePicker defaultValue="https://contoso.sharepoint.com/sites/demo/Shared Documents/Budget 2027.xlsx" /> };
export const Dialog: Story = { render: () => <SpFilePicker placeholder="Select a file" />, play: clickFirst('button') as any };
