import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { CodeInput } from '../src/components/Inputs/CodeInput';

const JSON_SAMPLE = JSON.stringify({ elmType: 'div', txtContent: '@currentField', style: { color: '=if(@currentField == \'Done\', \'green\', \'inherit\')' } }, null, 2);

const meta: Meta<typeof CodeInput> = {
  title: 'Inputs/CodeInput',
  component: CodeInput,
  parameters: { docs: { description: { component: 'Code editor (CodeMirror 6) with syntax highlighting, for JSON, JavaScript, CSS, HTML and more.' } } },
};
export default meta;
type Story = StoryObj<typeof CodeInput>;

export const Json: Story = { args: { defaultValue: JSON_SAMPLE, defaultLanguage: 'json', height: '180px' } };
export const JavaScript: Story = { args: { defaultValue: 'const total = items\n  .filter((i) => i.Status === "Done")\n  .reduce((sum, i) => sum + i.Budget, 0);', defaultLanguage: 'javascript', height: '120px' } };
export const ReadOnly: Story = { args: { defaultValue: JSON_SAMPLE, defaultLanguage: 'json', readOnly: true, height: '180px' } };
export const Disabled: Story = { args: { defaultValue: JSON_SAMPLE, defaultLanguage: 'json', disabled: true, height: '180px' } };
