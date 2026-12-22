import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { GraphPersona } from '../src/components/Sp/GraphPersona';
import { SPContext } from '../src/services';
import { mockSpfxContext } from '../.storybook/mocks/MockSpContext';
import { Variants } from './_helpers';

const meta: Meta<typeof GraphPersona> = {
  title: 'Display/GraphPersona',
  component: GraphPersona,
  parameters: { docs: { description: { component: 'Persona with photo and presence from Microsoft Graph. Shows the GraphPersonaCard on hover. Reads the SPFx context from the `SpContextProvider` or from the `context` prop. Accepts all Fluent UI v9 `Persona` props.' } } },
};
export default meta;
type Story = StoryObj<typeof GraphPersona>;

export const Default: Story = { name: 'With object id', parameters: { docs: { description: { story: 'Microsoft Entra ID object id (GUID) of the user.' } } }, render: () => <GraphPersona userId="8c1d4e7a-2b95-4f63-a0d8-5e2f9b3c7a16" name="Piotr Nowak" secondaryText="SharePoint Developer" /> };
export const WithUpn: Story = { name: 'With UPN', parameters: { docs: { description: { story: 'The user principal name (UPN). Usually the sign-in e-mail address.' } } }, render: () => <GraphPersona userId="piotr.nowak@contoso.com" name="Piotr Nowak" secondaryText="SharePoint Developer" /> };
export const Sizes: Story = { render: () => <Variants items={(['small', 'medium', 'large', 'extra-large', 'huge'] as const).map((size) => ({ label: size, node: <GraphPersona userId="anna.schneider@contoso.com" name="Anna Schneider" secondaryText="Marketing Manager" size={size} /> }))} /> };
/** No provider around this story: only the context prop is used */
export const WithoutProvider: Story = {
  name: 'Without SpContextProvider',
  parameters: {
    docs: {
      description: { story: 'Pass the SPFx context as `context`. Photo and profile card use it, no provider is needed.' },
      source: { code: `<GraphPersona
  context={this.context}
  userId="lucia.rossi@contoso.com"
  name="Lucia Rossi"
  secondaryText="Account Executive"
/>` },
    },
  },
  render: () => (
    <SPContext.Provider value={null}>
      <GraphPersona context={mockSpfxContext} userId="lucia.rossi@contoso.com" name="Lucia Rossi" secondaryText="Account Executive" />
    </SPContext.Provider>
  ),
};
