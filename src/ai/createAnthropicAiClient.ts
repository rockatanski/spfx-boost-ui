import type Anthropic from '@anthropic-ai/sdk';
import { AiClient, AiError, AiRequest } from './types';

export type AnthropicAiClientOptions = {
  /** Default: claude-opus-5-5 */
  model?: string;
  /** Default: low (the components ask short, well defined questions) */
  effort?: 'low' | 'medium' | 'high' | 'xhigh' | 'max';
  /** Server-side fallback to another model when a request is declined. Default: true. Turn off where the endpoint does not support it (Bedrock, Vertex, Foundry, some proxies). */
  fallbacks?: boolean;
};

/**
 * AI client for Claude, with your own Anthropic SDK client (`@anthropic-ai/sdk`, optional peer dependency).
 * Do not put an API key into a browser bundle: point the SDK at your own proxy (`baseURL`) instead.
 */
export const createAnthropicAiClient = (client: Anthropic, options: AnthropicAiClientOptions = {}): AiClient => ({
  complete: async (request: AiRequest) => {
    const { model = 'claude-opus-5-5', effort = 'low', fallbacks = true } = options;
    const system = [request.system, request.json ? 'Answer with one JSON value only, no Markdown and no text around it.' : '']
      .filter(Boolean)
      .join('\n\n');

    const response = await client.beta.messages.create(
      {
        model,
        max_tokens: request.maxTokens ?? 16000,
        system: system || undefined,
        messages: request.messages,
        output_config: { effort },
        ...(fallbacks ? { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' as const } : {}),
      },
      { signal: request.signal },
    );

    if (response.stop_reason === 'refusal') throw new AiError('The model declined the request', 'refused');
    if (response.stop_reason === 'max_tokens') throw new AiError('The answer was cut off (max tokens)', 'truncated');
    const text = response.content.map((block) => (block.type === 'text' ? block.text : '')).join('');
    if (!text) throw new AiError('The model returned no text', 'empty');
    return { text };
  },
});
