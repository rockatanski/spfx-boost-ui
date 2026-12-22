import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { EyeDropper } from '../src/components/Utilities';
import { Variants } from './_helpers';

const meta: Meta<typeof EyeDropper> = {
  title: 'Utilities/EyeDropper',
  component: EyeDropper,
  parameters: { docs: { description: { component: 'Button that picks a color from the screen (browser EyeDropper API, Chrome and Edge). `onChange(ev, { value })` returns the hex color. Renders nothing where the API is not available.' } } },
};
export default meta;
type Story = StoryObj<typeof EyeDropper>;

export const Default: Story = {};
export const Appearance: Story = {
  render: () => <Variants items={(['secondary', 'subtle', 'transparent'] as const).map((appearance) => ({ label: appearance, node: <EyeDropper appearance={appearance} /> }))} />,
};
