import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ColorPreview } from '../src/components/Inputs/ColorPreview';
import { Variants } from './_helpers';

const meta: Meta<typeof ColorPreview> = {
  title: 'Display/ColorPreview',
  component: ColorPreview,
  parameters: { docs: { description: { component: 'Color swatch with title. Accepts solid colors and CSS gradients.' } } },
};
export default meta;
type Story = StoryObj<typeof ColorPreview>;

export const Default: Story = { args: { value: '#0f6cbd', title: 'Brand' } };
export const Colors: Story = {
  render: () => (
    <Variants items={[
      { label: 'solid', node: <ColorPreview value="#c50f1f" title="Red" /> },
      { label: 'transparent', node: <ColorPreview value="rgba(15,108,189,0.4)" title="40 %" /> },
      { label: 'green', node: <ColorPreview value="#107c10" title="Green" /> },
    ]} />
  ),
};
export const WithHexInput: Story = { name: 'With hex input', args: { defaultValue: '#0f6cbd' } };
export const Gradient: Story = { args: { value: 'linear-gradient(90deg, #0f6cbd, rgba(15,108,189,0))' } };
export const Disabled: Story = { args: { value: '#0f6cbd', title: 'Brand', disabled: true } };
