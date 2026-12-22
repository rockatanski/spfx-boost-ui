import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { FluentIconsPicker } from '../src/components/Inputs/FluentIconsPicker';
import { typeInto } from './_helpers';

const meta: Meta<typeof FluentIconsPicker> = {
  title: 'Pickers/FluentIconsPicker',
  component: FluentIconsPicker,
  parameters: { docs: { description: { component: 'Searchable picker over all Fluent UI icons. Returns the icon name, which `FluentIconRenderer` can render.' } } },
};
export default meta;
type Story = StoryObj<typeof FluentIconsPicker>;

export const Default: Story = { args: {} };
export const WithValue: Story = { args: { defaultSelectedOptions: ['CalendarRegular'] } };
export const Search: Story = { args: {}, play: typeInto('calendar') as any };
export const IconTypes: Story = { name: 'Only filled icons (iconTypes)', args: { iconTypes: ['filled'] }, play: typeInto('add circle') as any };
export const WithColorIcons: Story = { name: 'With color icons', args: { iconTypes: ['regular', 'filled', 'color'] }, play: typeInto('add circle') as any };
