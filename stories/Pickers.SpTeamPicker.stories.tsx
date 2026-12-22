import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SpTeamPicker } from '../src/components/Sp/SpTeamPicker';
import { typeInto } from './_helpers';

const meta: Meta<typeof SpTeamPicker> = {
  title: 'Pickers/SpTeamPicker',
  component: SpTeamPicker,
  parameters: { docs: { description: { component: 'Search and select Microsoft Teams (Microsoft Graph), single or multiple.' } } },
};
export default meta;
type Story = StoryObj<typeof SpTeamPicker>;

export const Default: Story = { render: () => <SpTeamPicker /> };
export const Multiselect: Story = { render: () => <SpTeamPicker multiselect defaultSelectedOptions={[{ id: 't1', displayName: 'Project Alpha' }, { id: 't2', displayName: 'Sales DACH' }]} /> };
export const Sizes: Story = { render: () => <div style={{ display: 'grid', gap: 12 }}>{(['medium', 'large', 'extra-large'] as const).map((size) => <SpTeamPicker key={size} size={size} multiselect defaultSelectedOptions={[{ id: 't1', displayName: 'Project Alpha' }, { id: 't4', displayName: 'People & Culture' }]} />)}</div> };
export const Open: Story = { render: () => <SpTeamPicker multiselect />, play: typeInto('p') as any };
