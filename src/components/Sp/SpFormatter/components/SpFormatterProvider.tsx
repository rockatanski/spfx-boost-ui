import * as React from 'react';

import { SpFormatterContext, SpFormatterReactContextValue } from '../SpFormatterContext';
import { getSpFormatterStrings, SpFormatterEnvironmentProps, useSpFormatterEnvironment } from '../useSpFormatterEnvironment';

/** Minimal field schema (e.g. from SharePoint REST /fields): InternalName + Title */
export type SpFormatterFieldSchema = { InternalName: string; Title?: string; [key: string]: any };

export type SpFormatterProviderProps = Pick<SpFormatterReactContextValue,
  'rowSchema' | 'currentFieldName' | 'viewCf' | 'onAction' | 'onEditFieldRenderer' | 'renderPersonaCard' | 'getIconClassName' | 'strings' | 'now'
> & SpFormatterEnvironmentProps & {
  /** Fields of the list, for [!Field.DisplayName] */
  fieldSchemas?: SpFormatterFieldSchema[];
  children?: React.ReactNode;
};

/**
 * Provides user, web, time zone, list schema and actions to all formatter renderers below.
 * `me`, `currentWeb`, `timeZone` and `locale` come from the SpContextProvider unless they are set as props,
 * so it also works outside of SharePoint.
 */
export const SpFormatterProvider: React.FC<SpFormatterProviderProps> = (props) => {
  const { children, fieldSchemas, me: _me, currentWeb: _currentWeb, timeZone: _timeZone, locale: _locale, context: _context, web: _web, onAction, onEditFieldRenderer, renderPersonaCard, ...restProps } = props;

  const environment = useSpFormatterEnvironment(props);

  const fieldMetaData = React.useMemo(() => {
    return (fieldSchemas ?? []).reduce<Record<string, Record<string, any>>>((acc, schema) => {
      acc[schema.InternalName] = { DisplayName: schema.Title ?? schema.InternalName };
      return acc;
    }, {});
  }, [fieldSchemas]);

  /**
   * Callbacks are often inline functions of the parent: stable wrappers that call the latest callback,
   * so the context value (and every formatted cell) does not change on each render of the parent
   */
  const onActionRef = React.useRef(onAction);
  onActionRef.current = onAction;
  const onEditFieldRendererRef = React.useRef(onEditFieldRenderer);
  onEditFieldRendererRef.current = onEditFieldRenderer;
  const renderPersonaCardRef = React.useRef(renderPersonaCard);
  renderPersonaCardRef.current = renderPersonaCard;

  const stableOnAction = React.useMemo<typeof onAction>(
    () => (onAction ? (((...args: Parameters<NonNullable<typeof onAction>>) => onActionRef.current!(...args)) as typeof onAction) : undefined),
    [!!onAction]
  );
  const stableOnEditFieldRenderer = React.useMemo<typeof onEditFieldRenderer>(
    () => (onEditFieldRenderer ? (((...args: Parameters<NonNullable<typeof onEditFieldRenderer>>) => onEditFieldRendererRef.current!(...args)) as typeof onEditFieldRenderer) : undefined),
    [!!onEditFieldRenderer]
  );
  const stableRenderPersonaCard = React.useMemo<typeof renderPersonaCard>(
    () => (renderPersonaCard ? ((userId: string) => renderPersonaCardRef.current!(userId)) : undefined),
    [!!renderPersonaCard]
  );

  const { rowSchema, currentFieldName, viewCf, getIconClassName, strings, now } = restProps;

  const value = React.useMemo<SpFormatterReactContextValue>(() => ({
    fieldMetaData,
    ...environment,
    window: typeof window !== 'undefined' ? window : undefined,
    ctx: {},
    ...restProps,
    // texts of the site language (BoostUiStrings), `strings` overrides them
    strings: { ...getSpFormatterStrings(), ...strings },
    onAction: stableOnAction,
    onEditFieldRenderer: stableOnEditFieldRenderer,
    renderPersonaCard: stableRenderPersonaCard,
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [fieldMetaData, environment, rowSchema, currentFieldName, viewCf, getIconClassName, strings, now, stableOnAction, stableOnEditFieldRenderer, stableRenderPersonaCard]);

  return <SpFormatterContext.Provider value={value}>{children}</SpFormatterContext.Provider>;
};
