import * as React from 'react';
import { userEvent } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field, Textarea } from '@fluentui/react-components';
import { getIconClassName } from '@fluentui/style-utilities';
import { AiProvider, AiFormatterGenerator, AiTextMenu } from '../src/ai';
import { FluentEditor } from '../src/components/Inputs/FluentEditor';
import { SpFormatterProvider } from '../src/components/Sp/SpFormatter';
import { mockAiClient } from '../.storybook/mocks/mockAiClient';

const meta: Meta = {
  title: 'AI/AI features',
  decorators: [(Story) => <AiProvider client={mockAiClient} locale="en-US"><Story /></AiProvider>],
  parameters: { docs: { description: { component: 'AI features on top of an `AiProvider`. The provider takes an `AiClient`: your own backend (recommended in SharePoint, the key stays on the server), Azure OpenAI or Claude. Without a provider these components render nothing. The stories use a local mock client.' } } },
};
export default meta;
type Story = StoryObj;

const rows = [
  { ID: 1, Title: 'Intranet relaunch', Status: 'Done', Progress: '100', DueDate: '2026-11-30T00:00:00Z' },
  { ID: 2, Title: 'Teams rollout', Status: 'In progress', Progress: '60', DueDate: '2027-01-15T00:00:00Z' },
  { ID: 3, Title: 'InfoPath migration', Status: 'In progress', Progress: '15', DueDate: '2026-12-01T00:00:00Z' },
];
const field = { name: 'Status', type: 'Choice', choices: ['Planned', 'In progress', 'Done'] };
const otherFields = [{ name: 'Title', type: 'Text' }, { name: 'DueDate', type: 'DateTime' }, { name: 'Progress', type: 'Number' }];

const generate = async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  const button = Array.from(canvasElement.querySelectorAll('button')).find((b) => /Generate/.test(b.textContent ?? ''));
  if (button) await userEvent.click(button);
  await new Promise((r) => setTimeout(r, 1500));
};

export const FormatterGenerator: Story = {
  name: 'AiFormatterGenerator',
  render: () => (
    <SpFormatterProvider getIconClassName={getIconClassName} now={new Date('2026-12-19T10:00:00Z')} locale="en-US" timeZone="Europe/Berlin">
      <AiFormatterGenerator
        field={field}
        otherFields={otherFields}
        sampleRows={rows}
        defaultPrompt="Show the status as a colored pill with an icon, red when overdue"
        onChange={(_, data) => console.log(data.value)}
      />
    </SpFormatterProvider>
  ),
  play: generate,
};

const TextMenuDemo = () => {
  const [text, setText] = React.useState('kick-off on monday, we talk agenda and the budget for next year.');
  return (
    <Field label="Description">
      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', width: 480 }}>
        <Textarea style={{ flex: 1 }} value={text} onChange={(_, d) => setText(d.value)} />
        <AiTextMenu text={text} onResult={setText} />
      </div>
    </Field>
  );
};
export const TextMenu: Story = {
  name: 'AiTextMenu',
  parameters: { docs: { source: { code: `const [text, setText] = React.useState('kick-off on monday, we talk agenda and the budget for next year.')

<Field label="Description">
  <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
    <Textarea style={{ flex: 1 }} value={text} onChange={(ev, data) => setText(data.value)} />
    <AiTextMenu text={text} onResult={setText} />
  </div>
</Field>` } } },
  render: () => <TextMenuDemo />,
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector('button');
    if (button) await userEvent.click(button);
    await new Promise((r) => setTimeout(r, 800));
  },
};

export const EditorWithAi: Story = {
  name: 'FluentEditor with AI button',
  render: () => <FluentEditor focusOnInit defaultValue="<p><strong>Kick-off</strong> on Monday.</p><ul><li>Agenda</li><li>Budget</li></ul>" />,
};
