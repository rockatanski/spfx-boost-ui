import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { TimePicker } from '../src/components/Inputs/TimePicker';
import { Variants, SIZES, APPEARANCES, clickFirst } from './_helpers';

const meta: Meta<typeof TimePicker> = {
  title: 'Pickers/TimePicker',
  component: TimePicker,
  parameters: { docs: { description: { component: 'Time input with a scrollable digital clock (hours, minutes, seconds, optional 12-hour mode). Built on Fluent UI v9 `Input`.' } } },
};
export default meta;
type Story = StoryObj<typeof TimePicker>;

export const Default: Story = { args: { placeholder: 'Select a time', views: ['hours', 'minutes'] } };
export const WithValue: Story = { args: { views: ['hours', 'minutes'], defaultValue: { hours: 9, minutes: 30 } as any } };
export const Sizes: Story = { render: () => <Variants items={SIZES.map((size) => ({ label: size, node: <TimePicker views={['hours', 'minutes']} size={size} defaultValue={{ hours: 14, minutes: 15 } as any} /> }))} /> };
export const Appearance: Story = { render: () => <Variants items={APPEARANCES.map((appearance) => ({ label: appearance, node: <TimePicker views={['hours', 'minutes']} appearance={appearance} defaultValue={{ hours: 8, minutes: 0 } as any} /> }))} /> };
export const Use12Hours: Story = { name: '12-hour clock', args: { views: ['hours', 'minutes'], use12Hours: true, defaultValue: { hours: 17, minutes: 45 } as any } };
export const WithSeconds: Story = { args: { views: ['hours', 'minutes', 'seconds'], defaultValue: { hours: 10, minutes: 5, seconds: 30 } as any } };
export const Open: Story = { args: { views: ['hours', 'minutes'], defaultValue: { hours: 9, minutes: 30 } as any }, play: clickFirst('input') as any, parameters: { docs: { story: { height: '360px' } } } };
export const Disabled: Story = { args: { views: ['hours', 'minutes'], disabled: true, defaultValue: { hours: 9, minutes: 30 } as any } };
export const ClockOptions: Story = { name: 'Clock options (15-minute steps, no buttons)', args: { views: ['hours', 'minutes'], defaultValue: { hours: 10, minutes: 45 } as any, digitalClock: { timeSteps: { minutes: 15 }, showNowButton: false, showClearButton: false } }, play: clickFirst('input') as any, parameters: { docs: { story: { height: '360px' } } } };
