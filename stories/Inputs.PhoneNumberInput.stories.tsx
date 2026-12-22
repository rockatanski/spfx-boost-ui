import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { PhoneNumberInput } from '../src/components/Inputs/PhoneNumberInput';
import { Variants, SIZES, APPEARANCES } from './_helpers';

const meta: Meta<typeof PhoneNumberInput> = {
  title: 'Inputs/PhoneNumberInput',
  component: PhoneNumberInput,
  parameters: { docs: { controlled: { initial: "'+49 30 1234567'" }, description: { component: 'Phone number with country selector and international formatting (libphonenumber).' } } },
};
export default meta;
type Story = StoryObj<typeof PhoneNumberInput>;

const Controlled: React.FC<any> = (props) => {
  const [value, setValue] = React.useState<string>(props.value ?? '+49 30 1234567');
  return <PhoneNumberInput {...props} value={value} onChange={(_, data) => setValue(data.value)} />;
};

export const Default: Story = { render: () => <Controlled value="" defaultCountry="DE" /> };
export const WithValue: Story = { render: () => <Controlled /> };
export const Poland: Story = { render: () => <Controlled value="+48 22 123 45 67" /> };
export const Sizes: Story = { render: () => <Variants items={SIZES.map((size) => ({ label: size, node: <Controlled size={size} /> }))} /> };
export const Appearance: Story = { render: () => <Variants items={APPEARANCES.map((appearance) => ({ label: appearance, node: <Controlled appearance={appearance} /> }))} /> };
export const Disabled: Story = { render: () => <Controlled disabled /> };
