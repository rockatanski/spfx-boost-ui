import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SpSiteGroupSelect } from '../src/components/Sp/SpSiteGroupSelect';

const meta: Meta<typeof SpSiteGroupSelect> = {
  title: 'Selects/SpSiteGroupSelect',
  component: SpSiteGroupSelect,
  parameters: { docs: { description: { component: 'Selectable Fluent UI v9 `List` with the SharePoint groups of the current site. Value is `SpSiteGroupType[]` (`selectedOptions` / `onOptionSelect`).' } } },
};
export default meta;
type Story = StoryObj<typeof SpSiteGroupSelect>;

export const Default: Story = {};
export const WithValue: Story = { args: { defaultSelectedOptions: [{ Id: 4, Title: 'Demo Members' }] } };
export const SingleSelect: Story = { args: { multiselect: false } };
