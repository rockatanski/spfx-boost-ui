import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { DateRangePicker } from '../src/components/Inputs/DateRangePicker';
import { Variants, SIZES, APPEARANCES } from './_helpers';

const RANGE = { startDate: new Date(2026, 11, 7), endDate: new Date(2026, 11, 18) };

const meta: Meta<typeof DateRangePicker> = {
  title: 'Pickers/DateRangePicker',
  component: DateRangePicker,
  parameters: { docs: { controlled: { initial: "{ startDate: new Date(2026, 11, 7), endDate: new Date(2026, 11, 18) }" }, description: { component: 'Start and end date in one field with a two-month calendar. Can also be shown as an inline calendar (`mode="calendar"`).' } } },
};
export default meta;
type Story = StoryObj<typeof DateRangePicker>;

const Controlled: React.FC<any> = (props) => {
  const [value, setValue] = React.useState<any>(props.value ?? RANGE);
  return <DateRangePicker style={{ width: 340 }} {...props} value={value} onChange={(_, d) => setValue(d.value)} />;
};

export const Default: Story = { render: () => <Controlled value={{ startDate: undefined, endDate: undefined }} placeholder="Select a range" /> };
export const WithValue: Story = { render: () => <Controlled /> };
export const Sizes: Story = { render: () => <Variants items={SIZES.map((size) => ({ label: size, node: <Controlled size={size} /> }))} /> };
export const Appearance: Story = { render: () => <Variants items={APPEARANCES.map((appearance) => ({ label: appearance, node: <Controlled appearance={appearance} /> }))} /> };
export const InlineCalendar: Story = { name: 'Calendar mode', render: () => <Controlled mode="calendar" /> };
export const OneMonth: Story = { name: 'Calendar mode, one month', render: () => <Controlled mode="calendar" showOnlyLeftCalendar /> };
export const Disabled: Story = { render: () => <Controlled disabled /> };
