import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ColorHexInput } from '../src/components/Inputs/ColorHexInput';
import { Variants, SIZES, APPEARANCES } from './_helpers';

const meta: Meta<typeof ColorHexInput> = {
  title: 'Inputs/ColorHexInput',
  component: ColorHexInput,
  parameters: { docs: { description: { component: 'Text field for a hex color with live validation.' } } },
};
export default meta;
type Story = StoryObj<typeof ColorHexInput>;


export const Default: Story = { args: { defaultValue: '#0f6cbd' } };
export const Sizes: Story = { render: () => <Variants items={SIZES.map((size) => ({ label: size, node: <ColorHexInput size={size} defaultValue="#0f6cbd" /> }))} /> };
export const Appearance: Story = { render: () => <Variants items={APPEARANCES.map((appearance) => ({ label: appearance, node: <ColorHexInput appearance={appearance} defaultValue="#0f6cbd" /> }))} /> };
export const Disabled: Story = { args: { defaultValue: '#0f6cbd', disabled: true } };
const ControlledDemo = () => {
  const [value, setValue] = React.useState('#0f6cbd80');
  return <ColorHexInput value={value} onChange={(_, data) => setValue(data.value)} />;
};
export const Controlled: Story = {
  parameters: { docs: { source: { code: `const [value, setValue] = React.useState('#0f6cbd80')

<ColorHexInput value={value} onChange={(ev, data) => setValue(data.value)} />` } } },
  render: () => <ControlledDemo />,
};
