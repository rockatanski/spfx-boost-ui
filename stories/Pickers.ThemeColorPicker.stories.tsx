import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ThemeColorPicker } from '../src/components/Inputs/ThemeColorPicker';

const meta: Meta<typeof ThemeColorPicker> = {
  title: 'Pickers/ThemeColorPicker',
  component: ThemeColorPicker,
  parameters: { docs: { description: { component: 'Swatches of the Fluent UI theme colors. The value is the token name, so the color follows light and dark theme.' } } },
};
export default meta;
type Story = StoryObj<typeof ThemeColorPicker>;


export const Default: Story = { args: {} };
export const Selected: Story = { args: { defaultValue: 'colorPaletteGreenBackground2' } };
export const CustomColors: Story = { name: 'Custom colors', args: { colors: ['colorBrandBackground', 'colorPaletteRedBackground3', 'colorPaletteGreenBackground3', 'colorPaletteYellowBackground3'] } };
