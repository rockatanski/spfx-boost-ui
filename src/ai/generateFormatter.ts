import { AiClient, AiError, AiMessage } from './types';
import { parseAiJson } from './parseAiJson';

export type AiFormatterField = {
  /** Internal name, used as [$Name] in expressions */
  name: string;
  /** SharePoint field type, e.g. Text, Choice, Number, DateTime, User, Lookup, Currency, Boolean, URL */
  type: string;
  /** Display name */
  title?: string;
  /** Allowed values of a Choice field */
  choices?: string[];
};

export type GenerateFormatterOptions = {
  /** What the formatter should do, in the user's words */
  prompt: string;
  /** The column that is formatted (@currentField) */
  field: AiFormatterField;
  /** Other columns of the list that the formatter may reference */
  otherFields?: AiFormatterField[];
  /** A formatter to change instead of starting from scratch */
  current?: object;
  /** Language for texts inside the formatter, e.g. "de-DE" */
  locale?: string;
  signal?: AbortSignal;
  /** Extra attempts when the answer is not a valid formatter. Default: 1 */
  retries?: number;
};

const SYSTEM = `You write SharePoint Online column formatting JSON (schema https://developer.microsoft.com/json-schemas/sp/v2/column-formatting.schema.json).
Rules:
- The root is one object with "elmType" (div, span, a, img, svg, path, button, p, filepreview). Do not add "$schema".
- Use "txtContent", "style" (CSS properties in kebab-case), "attributes" (class, iconName, href, target, title, src, rel) and "children".
- Expressions are Excel-style strings starting with "=", e.g. "=if(@currentField > 10, 'red', 'green')". Use @currentField, @now, @me, [$InternalName], [$Person.title], [$Person.email], [$Lookup.lookupValue], toLocaleDateString(), toString(), Number(), substring(), indexOf().
- Prefer SharePoint classes for colors: sp-field-severity--good, sp-field-severity--low, sp-field-severity--warning, sp-field-severity--severeWarning, sp-field-severity--blocked, sp-css-backgroundColor-BgMintGreen, sp-css-backgroundColor-BgGold, sp-css-backgroundColor-BgCoral, sp-css-backgroundColor-BgCornflowerBlue, sp-css-color-MintGreenFont, sp-css-color-CoralFont.
- Icons are Fluent UI (Office UI Fabric) icon names in attributes.iconName, e.g. CheckMark, Warning, Error, Clock, Calendar, Forward, Contact.
- Only reference columns from the list below. Keep it compact and readable.`;

const describe = (f: AiFormatterField) =>
  `- ${f.name} (${f.type}${f.title && f.title !== f.name ? `, "${f.title}"` : ''}${f.choices?.length ? `, values: ${f.choices.join(' | ')}` : ''})`;

/** Checks the shape of a column formatter and returns the first problem, or null */
export const validateFormatter = (value: unknown): string | null => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return 'The root must be a JSON object.';
  const check = (node: any, path: string): string | null => {
    if (!node || typeof node !== 'object' || Array.isArray(node)) return `${path} must be an object.`;
    if (typeof node.elmType !== 'string') return `${path} needs an "elmType".`;
    if (node.children !== undefined) {
      if (!Array.isArray(node.children)) return `${path}.children must be an array.`;
      for (let i = 0; i < node.children.length; i++) {
        const problem = check(node.children[i], `${path}.children[${i}]`);
        if (problem) return problem;
      }
    }
    if (node.style !== undefined && (typeof node.style !== 'object' || Array.isArray(node.style))) return `${path}.style must be an object.`;
    if (node.attributes !== undefined && (typeof node.attributes !== 'object' || Array.isArray(node.attributes))) return `${path}.attributes must be an object.`;
    return null;
  };
  return check(value, 'root');
};

/** Asks the model for a column formatter and returns it once it has a valid shape */
export const generateFormatter = async (client: AiClient, options: GenerateFormatterOptions): Promise<Record<string, any>> => {
  const { prompt, field, otherFields = [], current, locale, signal, retries = 1 } = options;
  const lines = [
    `Column to format (@currentField):`,
    describe(field),
    otherFields.length ? `Other columns:\n${otherFields.map(describe).join('\n')}` : '',
    locale ? `Write visible texts in the language ${locale}.` : '',
    current ? `Change this existing formatter:\n${JSON.stringify(current)}` : '',
    `Request: ${prompt}`,
  ].filter(Boolean);

  const messages: AiMessage[] = [{ role: 'user', content: lines.join('\n\n') }];
  for (let attempt = 0; ; attempt++) {
    const { text } = await client.complete({ system: SYSTEM, messages, json: true, maxTokens: 8000, signal });
    let problem: string;
    try {
      const value = parseAiJson<Record<string, any>>(text);
      const invalid = validateFormatter(value);
      if (!invalid) {
        delete value.$schema;
        return value;
      }
      problem = invalid;
    } catch (e) {
      if (!(e instanceof AiError)) throw e;
      problem = e.message;
    }
    if (attempt >= retries) throw new AiError(`The model did not return a valid formatter: ${problem}`, 'invalid-json');
    messages.push({ role: 'assistant', content: text }, { role: 'user', content: `${problem} Answer again with the corrected JSON only.` });
  }
};
