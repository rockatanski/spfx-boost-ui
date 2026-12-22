import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ThemeSwitch } from '../src/components/Utilities';
import { Variants } from './_helpers';

const meta: Meta<typeof ThemeSwitch> = {
  title: 'Utilities/ThemeSwitch',
  component: ThemeSwitch,
  parameters: { docs: { description: { component: 'Fluent `Switch` for light and dark theme, with sun and moon in the thumb. Like Switch: `checked` / `defaultChecked` + `onChange(ev, { checked })`, `checked` means dark.' } } },
};
export default meta;
type Story = StoryObj<typeof ThemeSwitch>;

export const Default: Story = { args: { label: 'Dark mode' } };
export const States: Story = { render: () => <Variants items={[{ label: 'light', node: <ThemeSwitch label="Dark mode" /> }, { label: 'dark', node: <ThemeSwitch defaultChecked label="Dark mode" /> }]} /> };
export const Controlled: Story = {
  render: () => {
    const [dark, setDark] = React.useState(false);
    return <ThemeSwitch checked={dark} onChange={(_, data) => setDark(data.checked)} label={dark ? 'Dark' : 'Light'} />;
  },
};
export const Disabled: Story = { args: { label: 'Dark mode', disabled: true } };
