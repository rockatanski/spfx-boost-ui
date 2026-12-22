import { AiClient, AiError } from './types';

export type AiTextActionKind = 'improve' | 'shorter' | 'longer' | 'summarize' | 'fixSpelling' | 'formal' | 'friendly' | 'translate';

export type AiTextActionOptions = {
  /** The text is HTML (e.g. from FluentEditor): keep the markup */
  html?: boolean;
  /** Target language for "translate", e.g. "en", "de", "pl" */
  targetLanguage?: string;
  /** Language of the answer for the other actions. Default: the language of the text */
  locale?: string;
  signal?: AbortSignal;
};

const INSTRUCTIONS: Record<AiTextActionKind, string> = {
  improve: 'Improve the wording and flow. Keep the meaning, the facts and roughly the length.',
  shorter: 'Make it about half as long. Keep the key facts.',
  longer: 'Make it about one and a half times as long by adding useful detail. Do not invent facts.',
  summarize: 'Summarize it in a few sentences or bullet points.',
  fixSpelling: 'Fix spelling, grammar and punctuation only. Change nothing else.',
  formal: 'Rewrite it in a formal, professional tone.',
  friendly: 'Rewrite it in a friendly, approachable tone.',
  translate: 'Translate it.',
};

/** Runs one text action (improve, shorter, translate, ...) and returns the new text */
export const aiTextAction = async (client: AiClient, action: AiTextActionKind, text: string, options: AiTextActionOptions = {}): Promise<string> => {
  const { html, targetLanguage, locale, signal } = options;
  if (!text.trim()) return text;
  if (action === 'translate' && !targetLanguage) throw new Error('aiTextAction: targetLanguage is required for translate');

  const system = [
    'You edit text for a business application. Return only the resulting text, without quotes, comments or Markdown code fences.',
    html ? 'The text is HTML. Keep the HTML structure and tags valid and return HTML only.' : 'Return plain text.',
    action === 'translate'
      ? `Translate into the language "${targetLanguage}".`
      : locale ? `Answer in the language of the text (if unclear: ${locale}).` : 'Answer in the language of the text.',
  ].join('\n');

  const { text: result } = await client.complete({
    system,
    messages: [{ role: 'user', content: `${INSTRUCTIONS[action]}\n\n<text>\n${text}\n</text>` }],
    maxTokens: 8000,
    signal,
  });
  const cleaned = result.replace(/^\s*```(?:html)?\s*/i, '').replace(/\s*```\s*$/, '').replace(/^\s*<text>\s*|\s*<\/text>\s*$/g, '').trim();
  if (!cleaned) throw new AiError('The model returned no text', 'empty');
  return cleaned;
};
