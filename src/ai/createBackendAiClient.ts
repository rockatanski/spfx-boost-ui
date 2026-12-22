import { AiClient, AiError, AiRequest } from './types';

export type BackendAiClientOptions = {
  /** Endpoint of your own backend (e.g. an Azure Function protected by Entra ID) */
  url: string;
  /**
   * Sends the request. Default: window.fetch.
   * In SPFx pass AadHttpClient so the call carries the user's token:
   * `(url, init) => aadClient.fetch(url, AadHttpClient.configurations.v1, init)`
   */
  fetch?: (url: string, init: RequestInit) => Promise<Response>;
  headers?: Record<string, string>;
};

/**
 * AI client for your own backend: POST { system, messages, json, maxTokens } -> { text }.
 * Recommended for SharePoint: the API key of the model stays on the server, never in the browser.
 */
export const createBackendAiClient = (options: BackendAiClientOptions): AiClient => ({
  complete: async (request: AiRequest) => {
    const send = options.fetch ?? ((url, init) => fetch(url, init));
    const { signal, ...body } = request;
    const res = await send(options.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...options.headers },
      body: JSON.stringify(body),
      signal,
    });
    if (!res.ok) throw new AiError(`AI backend returned ${res.status}`, 'http', res.status);
    const data = await res.json();
    const text = typeof data === 'string' ? data : data?.text;
    if (!text) throw new AiError('AI backend returned no text', 'empty');
    return { text };
  },
});
