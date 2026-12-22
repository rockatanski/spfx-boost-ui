import { describe, expect, it, vi } from 'vitest';
import { AiClient, AiError, AiRequest } from '@/ai/types';
import { aiTextAction } from '@/ai/aiTextAction';
import { createAnthropicAiClient } from '@/ai/createAnthropicAiClient';
import { createBackendAiClient } from '@/ai/createBackendAiClient';
import { generateFormatter, validateFormatter } from '@/ai/generateFormatter';
import { parseAiJson } from '@/ai/parseAiJson';

const scripted = (...answers: string[]) => {
  const requests: AiRequest[] = [];
  const client: AiClient = { complete: async (r) => { requests.push(r); return { text: answers[Math.min(requests.length - 1, answers.length - 1)] }; } };
  return { client, requests };
};

describe('parseAiJson', () => {
  it('reads plain, fenced and surrounded JSON', () => {
    expect(parseAiJson('{"a":1}')).toEqual({ a: 1 });
    expect(parseAiJson('```json\n{"a":2}\n```')).toEqual({ a: 2 });
    expect(parseAiJson('Here you go: {"a":3} hope it helps')).toEqual({ a: 3 });
  });
  it('throws AiError on garbage', () => {
    expect(() => parseAiJson('no json')).toThrow(AiError);
  });
});

describe('validateFormatter', () => {
  it('accepts a nested formatter and reports the first problem', () => {
    expect(validateFormatter({ elmType: 'div', children: [{ elmType: 'span', txtContent: '@currentField' }] })).toBeNull();
    expect(validateFormatter({ elmType: 'div', children: [{ txtContent: 'x' }] })).toMatch(/children\[0\]/);
    expect(validateFormatter([])).toMatch(/object/);
  });
});

describe('generateFormatter', () => {
  const field = { name: 'Status', type: 'Choice', choices: ['Done', 'Open'] };

  it('describes the columns and returns the formatter without $schema', async () => {
    const { client, requests } = scripted('{"$schema":"x","elmType":"div","txtContent":"@currentField"}');
    const result = await generateFormatter(client, { prompt: 'green when done', field, otherFields: [{ name: 'DueDate', type: 'DateTime' }], locale: 'de-DE' });
    expect(result).toEqual({ elmType: 'div', txtContent: '@currentField' });
    expect(requests[0].json).toBe(true);
    const content = requests[0].messages[0].content;
    expect(content).toContain('Status (Choice, values: Done | Open)');
    expect(content).toContain('DueDate (DateTime)');
    expect(content).toContain('de-DE');
  });

  it('asks again once with the problem, then gives up', async () => {
    const retry = scripted('{"txtContent":"x"}', '{"elmType":"span"}');
    expect(await generateFormatter(retry.client, { prompt: 'x', field })).toEqual({ elmType: 'span' });
    expect(retry.requests[1].messages.at(-1)?.content).toMatch(/elmType/);

    const bad = scripted('nope');
    await expect(generateFormatter(bad.client, { prompt: 'x', field })).rejects.toMatchObject({ reason: 'invalid-json' });
    expect(bad.requests).toHaveLength(2);
  });
});

describe('aiTextAction', () => {
  it('keeps HTML, strips fences and requires a target language for translate', async () => {
    const { client, requests } = scripted('```html\n<p>Hallo</p>\n```');
    expect(await aiTextAction(client, 'translate', '<p>Hello</p>', { html: true, targetLanguage: 'de' })).toBe('<p>Hallo</p>');
    expect(requests[0].system).toMatch(/HTML/);
    expect(requests[0].system).toMatch(/"de"/);
    await expect(aiTextAction(client, 'translate', 'x')).rejects.toThrow(/targetLanguage/);
  });
  it('returns empty text unchanged without a request', async () => {
    const { client, requests } = scripted('x');
    expect(await aiTextAction(client, 'improve', '  ')).toBe('  ');
    expect(requests).toHaveLength(0);
  });
});

describe('createBackendAiClient', () => {
  it('posts the request without the signal and reads { text }', async () => {
    const fetch = vi.fn(async (_url: string, _init: RequestInit) => new Response(JSON.stringify({ text: 'ok' }), { status: 200 }));
    const client = createBackendAiClient({ url: '/api/ai', fetch });
    expect(await client.complete({ messages: [{ role: 'user', content: 'hi' }], signal: new AbortController().signal })).toEqual({ text: 'ok' });
    expect(JSON.parse(fetch.mock.calls[0][1].body as string)).toEqual({ messages: [{ role: 'user', content: 'hi' }] });
  });
  it('throws on HTTP errors', async () => {
    const client = createBackendAiClient({ url: '/api/ai', fetch: async () => new Response('', { status: 500 }) });
    await expect(client.complete({ messages: [] })).rejects.toMatchObject({ reason: 'http', status: 500 });
  });
});

describe('createAnthropicAiClient', () => {
  const sdk = (response: object) => {
    const create = vi.fn(async (..._args: unknown[]) => response);
    return { create, client: { beta: { messages: { create } } } as any };
  };

  it('sends model, effort, fallbacks and the JSON instruction', async () => {
    const { create, client } = sdk({ stop_reason: 'end_turn', content: [{ type: 'text', text: '{"a":1}' }] });
    await createAnthropicAiClient(client).complete({ system: 'S', messages: [{ role: 'user', content: 'hi' }], json: true });
    const params = create.mock.calls[0][0] as any;
    expect(params).toMatchObject({ model: 'claude-opus-5-5', output_config: { effort: 'low' }, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' });
    expect(params.system).toMatch(/^S\n\n.*JSON/);
  });
  it('leaves fallbacks out when turned off', async () => {
    const { create, client } = sdk({ stop_reason: 'end_turn', content: [{ type: 'text', text: 'x' }] });
    await createAnthropicAiClient(client, { fallbacks: false }).complete({ messages: [] });
    expect(create.mock.calls[0][0]).not.toHaveProperty('fallbacks');
  });
  it('turns refusals and cut-off answers into AiError', async () => {
    await expect(createAnthropicAiClient(sdk({ stop_reason: 'refusal', content: [] }).client).complete({ messages: [] })).rejects.toMatchObject({ reason: 'refused' });
    await expect(createAnthropicAiClient(sdk({ stop_reason: 'max_tokens', content: [] }).client).complete({ messages: [] })).rejects.toMatchObject({ reason: 'truncated' });
  });
});
