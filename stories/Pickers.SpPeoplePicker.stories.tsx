import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SpPeoplePicker } from '../src/components/Sp/SpPeoplePicker/components/SpPeoplePicker/SpPeoplePicker';
import { Variants, SIZES, APPEARANCES, typeInto, openPopup } from './_helpers';
import { demoUsers } from './_sp';

const meta: Meta<typeof SpPeoplePicker> = {
  title: 'Pickers/SpPeoplePicker',
  component: SpPeoplePicker,
  parameters: { docs: { description: { component: 'People picker for SharePoint (ClientPeoplePickerSearchUser) with suggestions, single or multi select, users and/or groups. Value is `SpUserType[]`.' } } },
};
export default meta;
type Story = StoryObj<typeof SpPeoplePicker>;

export const Default: Story = { args: { placeholder: 'Search people' } };
export const WithValue: Story = { args: { defaultSelectedOptions: demoUsers.slice(0, 1) as any } };
export const MultiSelect: Story = { args: { multiselect: true, defaultSelectedOptions: demoUsers.slice(0, 3) as any } };
export const Sizes: Story = { render: () => <Variants items={SIZES.map((size) => ({ label: size, node: <SpPeoplePicker size={size as any} defaultSelectedOptions={demoUsers.slice(1, 2) as any} /> }))} /> };
export const Appearance: Story = { render: () => <Variants items={APPEARANCES.map((appearance) => ({ label: appearance, node: <SpPeoplePicker appearance={appearance} defaultSelectedOptions={demoUsers.slice(2, 3) as any} /> }))} /> };
export const Suggestions: Story = {
  args: { placeholder: 'Search people' },
  play: openPopup as any,
  parameters: { docs: { story: { height: '200px' }, description: { story: "Before the user types, the popup shows suggestions. With the default `suggestionsType='people'` these are the current user (\"Me\") and the user's manager from Microsoft Graph (`/me/manager`). Typing 3 or more characters switches to search results." } } },
};
export const TokenSuggestions: Story = {
  name: 'Token suggestions',
  args: { suggestionsType: 'tokens', placeholder: 'Pick a token' },
  play: openPopup as any,
  parameters: { docs: { story: { height: '240px' }, description: { story: "`suggestionsType='tokens'` suggests placeholders instead of people: current user (`@me`), manager (`@manager`) and direct reports (`@directReports`) of the current user. Use it for templates, rules and default values that are resolved later for the user who opens the form." } } },
};
export const NoSuggestions: Story = {
  name: 'No suggestions',
  args: { suggestionsType: 'none', placeholder: 'Type a name' },
  parameters: { docs: { description: { story: "`suggestionsType='none'` opens no popup until the user types." } } },
};
export const Search: Story = { name: 'Search results', args: { multiselect: true }, play: typeInto('ann') as any, parameters: { docs: { story: { height: '320px' } } } };
export const Disabled: Story = { args: { disabled: true, defaultSelectedOptions: demoUsers.slice(0, 1) as any } };
