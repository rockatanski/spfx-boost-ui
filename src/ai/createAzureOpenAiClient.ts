import { AiClient, AiError, AiRequest } from './types';

export type AzureOpenAiClientOptions = {
  /** e.g. https://contoso.openai.azure.com */
  endpoint: string;
  deployment: string;
  /** Default: 2024-10-21 */
  apiVersion?: string;
  /** Entra ID access token (scope https://cognitiveservices.azure.com/.default). Preferred over an API key in the browser. */
  getToken?: () => Promise<string>;
  apiKey?: string;
};

/** AI client for Azure OpenAI (chat completions). Also works for OpenAI-compatible endpoints with the same path. */
export const createAzureOpenAiClient = (options: AzureOpenAiClientOptions): AiClient => ({
  complete: async (request: AiRequest) => {
    const url = `${options.endpoint.replace(/\/$/, '')}/openai/deployments/${encodeURIComponent(options.deployment)}/chat/completions?api-version=${options.apiVersion ?? '2024-10-21'}`;
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (options.getToken) headers.Authorization = `Bearer ${await options.getToken()}`;
    else if (options.apiKey) headers['api-key'] = options.apiKey;

    const messages = [...(request.system ? [{ role: 'system', content: request.system }] : []), ...request.messages];
    const res = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        messages,
        max_completion_tokens: request.maxTokens ?? 4000,
        ...(request.json ? { response_format: { type: 'json_object' } } : {}),
      }),
      signal: request.signal,
    });
    if (!res.ok) throw new AiError(`Azure OpenAI returned ${res.status}`, 'http', res.status);
    const data = await res.json();
    const choice = data?.choices?.[0];
    if (choice?.finish_reason === 'content_filter') throw new AiError('The request was blocked by the content filter', 'refused');
    if (choice?.finish_reason === 'length') throw new AiError('The answer was cut off (max tokens)', 'truncated');
    const text = choice?.message?.content;
    if (!text) throw new AiError('The model returned no text', 'empty');
    return { text };
  },
});
