import * as React from 'react';
import { Button, Field, MessageBar, MessageBarBody, Spinner, Tab, TabList, Textarea, makeStyles, tokens } from '@fluentui/react-components';
import { SparkleRegular } from '@fluentui/react-icons';

import { SpFormatterRenderField } from '../components/Sp/SpFormatter';
import { CodeInput } from '../components/Inputs/CodeInput';
import { useAi } from './AiProvider';
import { AiFormatterField, generateFormatter } from './generateFormatter';
import { AiError } from './types';
import { AiStrings, getAiStrings } from './strings';

export type AiFormatterGeneratorProps = {
  /** The column that is formatted */
  field: AiFormatterField;
  /** Other columns the formatter may use */
  otherFields?: AiFormatterField[];
  /** Rows for the preview (same shape as SharePoint RenderListDataAsStream rows) */
  sampleRows?: Record<string, any>[];
  /** Current formatter, controlled: the next request changes it instead of starting over */
  value?: object;
  /** Current formatter, uncontrolled */
  defaultValue?: object;
  /** Called with each generated or edited formatter. `ev` is null after a generation */
  onChange?: (ev: React.SyntheticEvent | null, data: { value: Record<string, any> }) => void;
  /** Initial request text */
  defaultPrompt?: string;
  strings?: Partial<AiStrings>;
};

const useStyles = makeStyles({
  root: { display: 'flex', flexDirection: 'column', gap: tokens.spacingVerticalM, maxWidth: '640px' },
  actions: { display: 'flex', gap: tokens.spacingHorizontalS, alignItems: 'center' },
  preview: { display: 'flex', flexDirection: 'column', gap: tokens.spacingVerticalS, padding: tokens.spacingHorizontalM, border: `1px solid ${tokens.colorNeutralStroke2}`, borderRadius: tokens.borderRadiusMedium, minHeight: '48px' },
});

/** Generates SharePoint column formatting JSON from a description, with live preview. Renders nothing when no AiProvider is mounted. */
export const AiFormatterGenerator: React.FC<AiFormatterGeneratorProps> = (props) => {
  const { field, otherFields, sampleRows = [], value, defaultValue, onChange, defaultPrompt = '' } = props;
  const ai = useAi();
  const styles = useStyles();
  const strings = { ...getAiStrings(), ...props.strings };
  const [prompt, setPrompt] = React.useState(defaultPrompt);
  const [formatter, setFormatter] = React.useState<object | undefined>(value ?? defaultValue);
  const [jsonText, setJsonText] = React.useState(() => (value ?? defaultValue ? JSON.stringify(value ?? defaultValue, null, 2) : ''));
  const [tab, setTab] = React.useState<'preview' | 'json'>('preview');
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string>();
  const abort = React.useRef<AbortController>();

  React.useEffect(() => { if (value === undefined) return; setFormatter(value); setJsonText(JSON.stringify(value, null, 2)); }, [value]);
  React.useEffect(() => () => abort.current?.abort(), []);

  const rowSchema = React.useMemo(
    () => Object.fromEntries([field, ...(otherFields ?? [])].map((f) => [f.name, f.type])),
    [field, otherFields],
  );

  if (!ai) return null;

  const generate = async () => {
    abort.current = new AbortController();
    setBusy(true);
    setError(undefined);
    try {
      const result = await generateFormatter(ai.client, { prompt, field, otherFields, current: formatter, locale: ai.locale, signal: abort.current.signal });
      setFormatter(result);
      setJsonText(JSON.stringify(result, null, 2));
      onChange?.(null, { value: result });
    } catch (e) {
      if ((e as Error)?.name === 'AbortError') return;
      setError(e instanceof AiError && e.reason === 'refused' ? strings.refused : `${strings.error} ${(e as Error)?.message ?? ''}`.trim());
    } finally {
      setBusy(false);
    }
  };

  const onJsonChange = (ev: React.SyntheticEvent | null, text: string) => {
    setJsonText(text);
    try {
      const parsed = JSON.parse(text);
      setFormatter(parsed);
      onChange?.(ev, { value: parsed });
    } catch { /* keep typing */ }
  };

  return (
    <div className={styles.root}>
      <Field label={strings.describe}>
        <Textarea value={prompt} onChange={(_, d) => setPrompt(d.value)} placeholder={strings.placeholder} resize="vertical" rows={3} />
      </Field>
      <div className={styles.actions}>
        <Button appearance="primary" icon={busy ? <Spinner size="extra-tiny" /> : <SparkleRegular />} disabled={busy || !prompt.trim()} onClick={generate}>
          {busy ? strings.generating : strings.generate}
        </Button>
        {busy && <Button appearance="subtle" onClick={() => abort.current?.abort()}>{strings.cancel}</Button>}
      </div>
      {error && <MessageBar intent="error"><MessageBarBody>{error}</MessageBarBody></MessageBar>}
      {formatter && (
        <>
          <TabList selectedValue={tab} onTabSelect={(_, d) => setTab(d.value as 'preview' | 'json')} size="small">
            <Tab value="preview">{strings.preview}</Tab>
            <Tab value="json">{strings.json}</Tab>
          </TabList>
          {tab === 'preview' ? (
            <div className={styles.preview}>
              {sampleRows.map((row, i) => (
                <SpFormatterRenderField key={i} fieldCf={formatter as any} row={row} rowIndex={i} rowSchema={rowSchema} currentFieldName={field.name} />
              ))}
            </div>
          ) : (
            <CodeInput value={jsonText} language="json" height="320px" onChange={(ev, data) => onJsonChange(ev, data.value)} />
          )}
        </>
      )}
    </div>
  );
};
