import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AnglePicker } from '../src/components/Inputs/AnglePicker';
import { Variants } from './_helpers';

const meta: Meta<typeof AnglePicker> = {
  title: 'Pickers/AnglePicker',
  component: AnglePicker,
  parameters: { docs: { description: { component: 'Round dial for an angle in degrees, e.g. the direction of a gradient.' } } },
};
export default meta;
type Story = StoryObj<typeof AnglePicker>;

export const Default: Story = { args: { defaultValue: 45 } };
export const WithInput: Story = { args: { defaultValue: 90, showInput: true } };
export const Marks: Story = { name: 'Marks and ticks', args: { defaultValue: 135, marks: [0, 90, 180, 270], showLabels: true, showTicks: true } };
export const Sizes: Story = { render: () => <Variants items={[48, 80, 120].map((size) => ({ label: `${size}px`, node: <AnglePicker size={size} defaultValue={60} /> }))} /> };
export const Disabled: Story = { args: { defaultValue: 45, disabled: true } };
