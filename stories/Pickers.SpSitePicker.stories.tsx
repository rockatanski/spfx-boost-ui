import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SpSitePicker } from '../src/components/Sp/SpSitePicker/components/SpSitePicker/SpSitePicker';
import { typeInto } from './_helpers';

const meta: Meta<typeof SpSitePicker> = {
  title: 'Pickers/SpSitePicker',
  component: SpSitePicker,
  parameters: { docs: { description: { component: 'Search and select SharePoint sites (followed sites and Microsoft Graph search).' } } },
};
export default meta;
type Story = StoryObj<typeof SpSitePicker>;

export const Default: Story = { render: () => <SpSitePicker placeholder="Search sites" /> };
export const WithValue: Story = { name: 'With value', render: () => <SpSitePicker defaultSelectedOptions={[{ Title: 'HR Portal', Path: 'https://contoso.sharepoint.com/sites/hr', SiteId: 's2' }]} /> };
export const Search: Story = { render: () => <SpSitePicker placeholder="Search sites" />, play: typeInto('mar') as any };
