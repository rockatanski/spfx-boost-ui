import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { SpUrlInput } from '../src/components/Sp/SpUrlInput';
import type { SpUrlType } from '../src/utilities/Sp/Types/SpFields.types';
import { Variants, SIZES, APPEARANCES } from './_helpers';

const meta: Meta<typeof SpUrlInput> = {
  title: 'Inputs/SpUrlInput',
  component: SpUrlInput,
  parameters: { docs: { controlled: { initial: "{ Url: 'https://contoso.sharepoint.com/sites/demo', Description: 'Demo site' }" }, description: { component: 'Value of a SharePoint Hyperlink column: address and display text in two Fluent UI v9 `Input`s. Value is `{ Url, Description }` (or `null` when both are empty), the display text is enabled once there is an address.' } } },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof SpUrlInput>;

const link: SpUrlType = { Url: 'https://contoso.sharepoint.com/sites/demo', Description: 'Demo site' };

const Controlled: React.FC<any> = (props) => {
  const [value, setValue] = React.useState<SpUrlType | null>(link);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <SpUrlInput {...props} value={value} onChange={(_, data) => setValue(data.value)} />
      <span style={{ fontSize: 12, color: '#616161' }}>value: {JSON.stringify(value)}</span>
    </div>
  );
};

export const Default: Story = { args: {} };
export const WithValue: Story = { name: 'With value', args: { defaultValue: link } };
export const Controlled_: Story = { name: 'Controlled', render: () => <Controlled /> };
export const WithoutDescription: Story = { name: 'Without description', args: { showDescription: false, defaultValue: { Url: link.Url } } };
export const Placeholders: Story = { args: { url: { placeholder: 'https://…' }, description: { placeholder: 'Name of the site' } } };
export const Sizes: Story = { render: () => <Variants items={SIZES.map((size) => ({ label: size, node: <SpUrlInput size={size as any} defaultValue={link} /> }))} /> };
export const Appearance: Story = { render: () => <Variants items={APPEARANCES.map((appearance) => ({ label: appearance, node: <SpUrlInput appearance={appearance as any} defaultValue={link} /> }))} /> };
export const Disabled: Story = { args: { disabled: true, defaultValue: link } };
