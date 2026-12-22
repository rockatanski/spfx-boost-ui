import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { FluentEditor } from '../src/components/Inputs/FluentEditor';
import { Variants, SIZES } from './_helpers';

const HTML = '<p><strong>Kick-off</strong> on Monday.</p><ul><li>Agenda</li><li>Budget</li></ul>';

const meta: Meta<typeof FluentEditor> = {
  title: 'Inputs/FluentEditor',
  component: FluentEditor,
  parameters: { docs: { description: { component: 'Rich text editor in Fluent UI v9 style (bold, lists, links, colors), returns HTML. Fits SharePoint "Multiple lines of text" fields.' } } },
};
export default meta;
type Story = StoryObj<typeof FluentEditor>;

export const Default: Story = { args: { defaultValue: HTML, focusOnInit: true } };
export const RibbonBottom: Story = { args: { defaultValue: HTML, ribbonPosition: 'bottom' } };
export const RibbonInline: Story = { args: { defaultValue: HTML, ribbonInline: true } };
export const NoRibbon: Story = { args: { defaultValue: HTML, showRibbon: false } };
export const Sizes: Story = { render: () => <Variants vertical items={SIZES.map((size) => ({ label: size, node: <FluentEditor size={size} defaultValue={HTML} /> }))} /> };
export const Disabled: Story = { args: { defaultValue: HTML, disabled: true } };
export const Controlled: Story = {
  render: () => {
    const [value, setValue] = React.useState(HTML);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <FluentEditor ribbonInline value={value} onChange={(_, data) => setValue(data.value)} />
        <code style={{ fontSize: 12 }}>{value}</code>
      </div>
    );
  },
};
