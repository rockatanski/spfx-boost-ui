import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { GradientSlider } from '../src/components/Inputs/GradientSlider';

const STOPS = [
  { color: { h: 210, s: 0.9, v: 0.85 }, stop: 0 },
  { color: { h: 280, s: 0.7, v: 0.8 }, stop: 60 },
  { color: { h: 340, s: 0.8, v: 0.95 }, stop: 100 },
];

const meta: Meta<typeof GradientSlider> = {
  title: 'Inputs/GradientSlider',
  component: GradientSlider,
  parameters: { docs: { controlled: { initial: "[\n  { color: { h: 210, s: 0.9, v: 0.85 }, stop: 0 },\n  { color: { h: 280, s: 0.7, v: 0.8 }, stop: 60 },\n  { color: { h: 340, s: 0.8, v: 0.95 }, stop: 100 },\n]" }, description: { component: 'Slider with draggable color stops for gradients. Click on the rail to add a stop.' } } },
};
export default meta;
type Story = StoryObj<typeof GradientSlider>;

const Controlled: React.FC<any> = (props) => {
  const [value, setValue] = React.useState<any[]>(STOPS);
  const [activeIndex, setActiveIndex] = React.useState<number | null>(0);
  return <div style={{ width: props.vertical ? undefined : 320, height: props.vertical ? 200 : undefined }}><GradientSlider {...props} value={value} activeIndex={activeIndex} onChange={(_, d) => { setValue(d.value); setActiveIndex(d.activeIndex); }} /></div>;
};

export const Default: Story = { render: () => <Controlled /> };
export const Transparency: Story = { render: () => <Controlled transparency /> };
