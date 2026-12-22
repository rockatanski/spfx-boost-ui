/** One message of an AI conversation */
export type AiMessage = { role: 'user' | 'assistant'; content: string };

export type AiRequest = {
  /** Instructions for the model */
  system?: string;
  messages: AiMessage[];
  /** The answer must be one JSON value (the adapters ask for it, parseAiJson reads it) */
  json?: boolean;
  /** Upper limit for the answer */
  maxTokens?: number;
  signal?: AbortSignal;
};

export type AiResponse = { text: string };

/**
 * What the components need from an AI model. Implement it yourself or use an adapter:
 * createBackendAiClient (recommended for SPFx), createAnthropicAiClient, createAzureOpenAiClient.
 */
export type AiClient = {
  complete: (request: AiRequest) => Promise<AiResponse>;
};

export class AiError extends Error {
  constructor(message: string, readonly reason: 'refused' | 'truncated' | 'http' | 'invalid-json' | 'empty', readonly status?: number) {
    super(message);
    this.name = 'AiError';
  }
}
