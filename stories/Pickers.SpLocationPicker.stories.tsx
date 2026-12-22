import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SpLocationPicker } from '../src/components/Sp/SpLocationPicker';

const meta: Meta<typeof SpLocationPicker> = {
  title: 'Pickers/SpLocationPicker',
  component: SpLocationPicker,
  parameters: { docs: { description: { component: 'Meeting locations and addresses, like the SharePoint location column.' } } },
};
export default meta;
type Story = StoryObj<typeof SpLocationPicker>;

export const Default: Story = { render: () => <SpLocationPicker placeholder="Search a location" /> };
