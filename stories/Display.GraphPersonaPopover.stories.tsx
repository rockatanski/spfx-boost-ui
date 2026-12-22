import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@fluentui/react-components';
import { GraphPersonaPopover } from '../src/components/Sp/GraphPersonaPopover';

const meta: Meta<typeof GraphPersonaPopover> = {
  title: 'Display/GraphPersonaPopover',
  component: GraphPersonaPopover,
  parameters: { docs: { description: { component: 'Shows the GraphPersonaCard when hovering over any element, e.g. a name in a table or a mention in text.' } } },
};
export default meta;
type Story = StoryObj<typeof GraphPersonaPopover>;

export const Default: Story = { name: 'With object id', parameters: { docs: { description: { story: 'Microsoft Entra ID object id (GUID) of the user.' } } }, render: () => <GraphPersonaPopover userId="b6e0a3f2-9c14-4d8b-8e57-2a1f6c9d0b83" userName="Lucia Rossi"><Button appearance="transparent">Lucia Rossi</Button></GraphPersonaPopover> };
export const WithUpn: Story = { name: 'With UPN', parameters: { docs: { description: { story: 'The user principal name (UPN). Usually the sign-in e-mail address.' } } }, render: () => <GraphPersonaPopover userId="lucia.rossi@contoso.com" userName="Lucia Rossi"><Button appearance="transparent">Lucia Rossi</Button></GraphPersonaPopover> };
