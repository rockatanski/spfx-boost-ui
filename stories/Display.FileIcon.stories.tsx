import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { FileIcon } from '../src/components/Display';
import { Variants } from './_helpers';

const meta: Meta<typeof FileIcon> = {
  title: 'Display/FileIcon',
  component: FileIcon,
  parameters: { docs: { description: { component: 'Office file type icon for a file name or extension (`@fluentui/react-file-type-icons`). The images are loaded from the Microsoft CDN (`res.cdn.office.net`).' } } },
};
export default meta;
type Story = StoryObj<typeof FileIcon>;

export const Default: Story = { args: { fileName: 'report.docx', size: 32 } };
export const FileTypes: Story = {
  render: () => <Variants items={['report.docx', 'budget.xlsx', 'pitch.pptx', 'contract.pdf', 'photo.png', 'archive.zip'].map((f) => ({ label: f, node: <FileIcon fileName={f} size={32} /> }))} />,
};
export const Sizes: Story = {
  render: () => <Variants items={([16, 20, 24, 32, 40, 48, 64] as const).map((size) => ({ label: `${size}px`, node: <FileIcon fileName="report.docx" size={size} /> }))} />,
  parameters: { docs: { source: { code: `<FileIcon fileName="report.docx" size={16} />
<FileIcon fileName="report.docx" size={32} />
<FileIcon fileName="report.docx" size={64} />` } } },
};
