# AI features

AI features on top of an `AiProvider`. The provider takes an `AiClient`: your own backend (recommended in SharePoint, the key stays on the server), Azure OpenAI or Claude. Without a provider these components render nothing. The stories use a local mock client.

[Try it in Storybook](https://rockatanski.github.io/spfx-boost-ui/?path=/story/ai-ai-features--formatter-generator)

## Examples

### AiFormatterGenerator


![AI features: AiFormatterGenerator](../../images/ai/ai-features/aiformattergenerator.png)

```tsx
<SpFormatterProvider
  getIconClassName={getIconClassName}
  now={new Date('2026-12-19T10:00:00Z')}
  locale="en-US"
  timeZone="Europe/Berlin"
>
  <AiFormatterGenerator
    field={field}
    otherFields={otherFields}
    sampleRows={rows}
    defaultPrompt="Show the status as a colored pill with an icon, red when overdue"
    onChange={(_, data) => console.log(data.value)}
  />
</SpFormatterProvider>
```

### AiTextMenu


![AI features: AiTextMenu](../../images/ai/ai-features/aitextmenu.png)

```tsx
const [text, setText] = React.useState('kick-off on monday, we talk agenda and the budget for next year.')

<Field label="Description">
  <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
    <Textarea style={{ flex: 1 }} value={text} onChange={(ev, data) => setText(data.value)} />
    <AiTextMenu text={text} onResult={setText} />
  </div>
</Field>
```

### FluentEditor with AI button


![AI features: FluentEditor with AI button](../../images/ai/ai-features/fluenteditor-with-ai-button.png)

```tsx
<FluentEditor
  focusOnInit
  defaultValue="<p><strong>Kick-off</strong> on Monday.</p><ul><li>Agenda</li><li>Budget</li></ul>"
/>
```

