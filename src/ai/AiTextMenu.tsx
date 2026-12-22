import * as React from 'react';
import { Button, Menu, MenuDivider, MenuItem, MenuList, MenuPopover, MenuTrigger, Spinner, Tooltip, makeStyles, tokens } from '@fluentui/react-components';
import { SparkleRegular } from '@fluentui/react-icons';

import { useAi } from './AiProvider';
import { aiTextAction, AiTextActionKind } from './aiTextAction';
import { AiError } from './types';
import { AiStrings, getAiStrings } from './strings';

export type AiTextMenuProps = {
  /** The current text (plain text or HTML), or a function that reads it when an action runs */
  text: string | (() => string);
  /** The text is HTML (keep the markup) */
  html?: boolean;
  /** Called with the new text */
  onResult: (text: string) => void;
  /** Target languages for "Translate to". Default: de, en, pl, it, es, fr */
  languages?: string[];
  /** Actions in the menu. Default: all */
  actions?: Exclude<AiTextActionKind, 'translate'>[];
  /** Called when a request fails (default: shown as tooltip on the button) */
  onError?: (error: unknown) => void;
  disabled?: boolean;
  /** Button appearance. Default: subtle */
  appearance?: 'subtle' | 'transparent' | 'secondary' | 'primary' | 'outline';
  /** Button size. Default: medium */
  size?: 'small' | 'medium' | 'large';
  strings?: Partial<AiStrings>;
};

const ALL_ACTIONS: Exclude<AiTextActionKind, 'translate'>[] = ['improve', 'fixSpelling', 'shorter', 'longer', 'summarize', 'formal', 'friendly'];

const useStyles = makeStyles({ error: { color: tokens.colorPaletteRedForeground1 } });

/** Menu with AI text actions (improve, shorter, translate, ...). Renders nothing when no AiProvider is mounted. */
export const AiTextMenu: React.FC<AiTextMenuProps> = (props) => {
  const { text, html, onResult, languages = ['de', 'en', 'pl', 'it', 'es', 'fr'], actions = ALL_ACTIONS, onError, disabled, appearance = 'subtle', size } = props;
  const ai = useAi();
  const styles = useStyles();
  const strings = { ...getAiStrings(), ...props.strings };
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string>();
  const [previous, setPrevious] = React.useState<string>();
  const abort = React.useRef<AbortController>();

  React.useEffect(() => () => abort.current?.abort(), []);

  if (!ai) return null;

  const readText = () => (typeof text === 'function' ? text() : text);

  const run = async (action: AiTextActionKind, targetLanguage?: string) => {
    const current = readText();
    abort.current?.abort();
    abort.current = new AbortController();
    setBusy(true);
    setError(undefined);
    try {
      const result = await aiTextAction(ai.client, action, current, { html, targetLanguage, locale: ai.locale, signal: abort.current.signal });
      setPrevious(current);
      onResult(result);
    } catch (e) {
      if ((e as Error)?.name === 'AbortError') return;
      setError(e instanceof AiError && e.reason === 'refused' ? strings.refused : strings.error);
      onError?.(e);
    } finally {
      setBusy(false);
    }
  };

  const button = (
    <Button appearance={appearance} size={size} disabled={disabled || busy} icon={busy ? <Spinner size="extra-tiny" /> : <SparkleRegular className={error ? styles.error : undefined} />} aria-label={strings.ai}>
      {strings.ai}
    </Button>
  );

  return (
    <Menu>
      <MenuTrigger disableButtonEnhancement>
        {error && !onError ? <Tooltip content={error} relationship="description" visible>{button}</Tooltip> : button}
      </MenuTrigger>
      <MenuPopover>
        <MenuList>
          {actions.map((action) => <MenuItem key={action} disabled={typeof text === 'string' && !text.trim()} onClick={() => run(action)}>{strings[action]}</MenuItem>)}
          {languages.length > 0 && (
            <Menu>
              <MenuTrigger disableButtonEnhancement><MenuItem disabled={typeof text === 'string' && !text.trim()}>{strings.translate}</MenuItem></MenuTrigger>
              <MenuPopover>
                <MenuList>
                  {languages.map((lang) => <MenuItem key={lang} onClick={() => run('translate', lang)}>{strings.languages[lang] ?? lang}</MenuItem>)}
                </MenuList>
              </MenuPopover>
            </Menu>
          )}
          {previous !== undefined && (
            <>
              <MenuDivider />
              <MenuItem onClick={() => { onResult(previous); setPrevious(undefined); }}>{strings.undo}</MenuItem>
            </>
          )}
        </MenuList>
      </MenuPopover>
    </Menu>
  );
};
