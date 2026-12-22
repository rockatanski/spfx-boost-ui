import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { DateTimePicker } from '../src/components/Inputs/DateTimePicker';
import { Variants, APPEARANCES, clickFirst } from './_helpers';

const VALUE = '2026-12-19T09:30:00.000Z';

const meta: Meta<typeof DateTimePicker> = {
  title: 'Pickers/DateTimePicker',
  component: DateTimePicker,
  parameters: { docs: { controlled: { initial: "'2026-12-19T09:30:00.000Z'" }, description: { component: 'Date and time in one field. Value is an ISO string. Built on Fluent UI v9 `DatePicker` plus the `TimePicker`.' } } },
};
export default meta;
type Story = StoryObj<typeof DateTimePicker>;

const Controlled: React.FC<any> = (props) => {
  const [value, setValue] = React.useState<string>(props.value ?? VALUE);
  return <DateTimePicker {...props} value={value} onChange={(_, data) => setValue(data.value)} />;
};

export const Default: Story = { render: () => <Controlled value="" placeholder="Select date and time" /> };
export const WithValue: Story = { render: () => <Controlled /> };
export const DateOnly: Story = { render: () => <Controlled type="date" /> };
export const Appearance: Story = { render: () => <Variants items={APPEARANCES.map((appearance) => ({ label: appearance, node: <Controlled appearance={appearance} /> }))} /> };
export const MinMax: Story = { name: 'Min and max date', render: () => <Controlled minDate="2026-12-01" maxDate="2026-12-31" /> };
export const Disabled: Story = { render: () => <Controlled disabled /> };
export const Open: Story = { render: () => <Controlled />, play: clickFirst('input') as any };
