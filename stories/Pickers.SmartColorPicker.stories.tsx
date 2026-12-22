import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SmartColorPicker } from '../src/components/Complex/SmartColorPicker';

const meta: Meta<typeof SmartColorPicker> = {
  title: 'Pickers/SmartColorPicker',
  component: SmartColorPicker,
  parameters: { docs: { description: { component: 'Color picker for solid colors and linear gradients (color stops, angle), with theme colors, hex input, eye dropper and copy/paste.' } } },
};
export default meta;
type Story = StoryObj<typeof SmartColorPicker>;

const gradient = {
  angle: 90,
  activeIndex: 0,
  colors: [
    { color: { h: 210, s: 0.9, v: 0.85, a: 1 }, token: '', stop: 0 },
    { color: { h: 300, s: 0.7, v: 0.8, a: 1 }, token: '', stop: 100 },
  ],
};

export const Default: Story = { name: 'Solid and gradient', args: {} };
export const Gradient: Story = { args: { defaultValue: { type: 'gradient', gradient } } };
export const SolidOnly: Story = { args: { type: 'solid', defaultValue: { type: 'solid', solid: { color: { h: 140, s: 0.8, v: 0.6, a: 1 } as any } } } };
export const GradientOnly: Story = { args: { type: 'gradient', defaultValue: { type: 'gradient', gradient } } };
export const WithoutThemeColors: Story = { args: { showThemeColorPicker: false, showCopyPaste: false } };
