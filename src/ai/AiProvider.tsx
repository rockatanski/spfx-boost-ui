import * as React from 'react';
import { AiClient } from './types';

export type AiContextValue = {
  client: AiClient;
  /** Language of generated text, e.g. "de-DE". Default: browser language. UI texts come from BoostUiStrings */
  locale?: string;
};

const AiContext = React.createContext<AiContextValue | null>(null);

/** Makes an AI client available to the AI features of the components below. Without it, the AI features are hidden. */
export const AiProvider: React.FC<React.PropsWithChildren<AiContextValue>> = ({ client, locale, children }) => {
  const value = React.useMemo(() => ({ client, locale }), [client, locale]);
  return <AiContext.Provider value={value}>{children}</AiContext.Provider>;
};

/** The AI client of the nearest AiProvider, or null when AI is not configured */
export const useAi = (): AiContextValue | null => React.useContext(AiContext);
