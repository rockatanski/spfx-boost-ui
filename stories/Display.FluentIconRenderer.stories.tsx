import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { FluentIconRenderer } from '../src/components/Display';
import { Variants } from './_helpers';

const meta: Meta<typeof FluentIconRenderer> = {
  title: 'Display/FluentIconRenderer',
  component: FluentIconRenderer,
  parameters: { docs: { description: { component: 'Renders any Fluent UI icon by name (e.g. the value of `FluentIconsPicker`). The icons are loaded on demand in their own chunk. Accepts the props of a Fluent icon (`fontSize`, `primaryFill`, `className`, ...).' } } },
};
export default meta;
type Story = StoryObj<typeof FluentIconRenderer>;

export const Default: Story = { args: { iconName: 'CalendarRegular', fontSize: 32 } };
export const Icons: Story = {
  render: () => <Variants items={['CalendarRegular', 'PeopleFilled', 'DocumentRegular', 'MailRegular', 'CheckmarkCircleFilled'].map((n) => ({ label: n, node: <FluentIconRenderer iconName={n} fontSize={28} /> }))} />,
};
export const Sizes: Story = {
  render: () => <Variants items={[16, 20, 24, 32, 48].map((size) => ({ label: `${size}px`, node: <FluentIconRenderer iconName="StarFilled" fontSize={size} /> }))} />,
};
