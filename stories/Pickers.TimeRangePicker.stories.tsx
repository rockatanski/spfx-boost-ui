import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { TimeRangePicker } from '../src/components/Inputs/TimeRangePicker';

const RANGE = { startDate: new Date(2026, 11, 19, 9, 0), endDate: new Date(2026, 11, 19, 17, 30) };

const meta: Meta<typeof TimeRangePicker> = {
  title: 'Pickers/TimeRangePicker',
  component: TimeRangePicker,
  parameters: { docs: { description: { component: 'Start and end time, e.g. for opening hours or meetings. End time can never be before the start time.' } } },
};
export default meta;
type Story = StoryObj<typeof TimeRangePicker>;

export const Default: Story = { args: { defaultValue: RANGE } };
export const Vertical: Story = { args: { defaultValue: RANGE, direction: 'vertical' } };
export const Use12Hours: Story = { name: '12-hour clock', args: { defaultValue: RANGE, use12Hours: true } };
export const Disabled: Story = { args: { defaultValue: RANGE, disabled: true } };
