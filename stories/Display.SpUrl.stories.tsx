import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SpUrl } from '../src/components/Sp/SpUrl';
import { Variants } from './_helpers';

const meta: Meta<typeof SpUrl> = {
  title: 'Display/SpUrl',
  component: SpUrl,
  parameters: { docs: { description: { component: 'Value of a SharePoint Hyperlink column as a Fluent UI v9 `Link` (read only). Shows the description, or the URL when there is none, and opens in a new tab.' } } },
};
export default meta;
type Story = StoryObj<typeof SpUrl>;

export const Default: Story = { args: { value: { Url: 'https://contoso.sharepoint.com/sites/demo', Description: 'Demo site' } } };
export const Variants_: Story = {
  name: 'Variants',
  render: () => (
    <Variants items={[
      { label: 'With description', node: <SpUrl value={{ Url: 'https://contoso.sharepoint.com/sites/demo', Description: 'Demo site' }} /> },
      { label: 'URL only', node: <SpUrl value={{ Url: 'https://contoso.sharepoint.com/sites/demo' }} /> },
      { label: 'Subtle', node: <SpUrl appearance="subtle" value={{ Url: 'https://contoso.sharepoint.com', Description: 'Contoso' }} /> },
    ]} />
  ),
};
