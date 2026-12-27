import * as React from 'react';
import { SpFormatterContextValue } from './core';
import { getSpFormatterStrings, useSpFormatterEnvironment } from './useSpFormatterEnvironment';

/** Context of the React renderer: the core context plus React-only extension points */
export type SpFormatterReactContextValue = SpFormatterContextValue & {
  /** Class name for "iconName" attributes. Default: Fabric icon font of the page, plus "ms-Icon ms-Icon--<name>" */
  getIconClassName?: (iconName: string) => string;
  /** Profile card for "defaultHoverField" (e.g. a Microsoft Graph persona card). No card if not set. */
  renderPersonaCard?: (userId: string) => React.ReactNode;
  /** Editor for "inlineEditField". Inline edit is disabled if not set. */
  onEditFieldRenderer?: (fieldName: string, row: Record<string, any> | undefined, rowSchema: Record<string, string> | undefined, rowIndex: number | undefined, updateValue: (newValue: any) => void) => React.ReactNode;
};

export const SpFormatterContext = React.createContext<SpFormatterReactContextValue | null>(null);

/**
 * Values of the SpFormatterProvider. Without one (e.g. a formatter field inside a plain form),
 * user, web, time zone and language come from the SpContextProvider.
 */
export const useSpFormatterContext = (): SpFormatterReactContextValue => {
  const provider = React.useContext(SpFormatterContext);
  const environment = useSpFormatterEnvironment();

  return React.useMemo(
    () => provider ?? { ...environment, window: typeof window !== 'undefined' ? window : undefined, ctx: {}, strings: getSpFormatterStrings() },
    [provider, environment]
  );
};
