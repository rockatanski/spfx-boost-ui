import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { GraphPersonaCard } from '../src/components/Sp/GraphPersonaCard';

const meta: Meta<typeof GraphPersonaCard> = {
  title: 'Display/GraphPersonaCard',
  component: GraphPersonaCard,
  parameters: { docs: { description: { component: 'Profile card from Microsoft Graph: photo, presence, job title, contact details, manager and direct reports. Use it on its own (e.g. in a panel) or through GraphPersona / GraphPersonaPopover.' } } },
};
export default meta;
type Story = StoryObj<typeof GraphPersonaCard>;

export const Default: Story = { name: 'With object id', parameters: { docs: { description: { story: 'Microsoft Entra ID object id (GUID) of the user.' } } }, render: () => <GraphPersonaCard userId="3f2b9c1e-6a47-4d2e-9b8a-1c5e7f0a2d41" /> };
export const WithUpn: Story = { name: 'With UPN', parameters: { docs: { description: { story: 'The user principal name (UPN). Usually the sign-in e-mail address.' } } }, render: () => <GraphPersonaCard userId="anna.schneider@contoso.com" /> };
export const WithManager: Story = { name: 'With manager', parameters: { docs: { description: { story: 'Manager and direct reports are shown by default. `showDirectReports={false}` leaves only the manager.' } } }, render: () => <GraphPersonaCard userId="anna.schneider@contoso.com" showDirectReports={false} /> };
export const WithDirectReports: Story = { name: 'With direct reports', parameters: { docs: { description: { story: '`showManager={false}` leaves only the direct reports.' } } }, render: () => <GraphPersonaCard userId="anna.schneider@contoso.com" showManager={false} /> };
