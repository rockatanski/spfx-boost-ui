// ================================
// SharePoint Column / View Formatting renderer
// Syntax: https://learn.microsoft.com/en-us/sharepoint/dev/declarative-customization/formatting-syntax-reference
// ================================

import * as React from 'react';

import { evaluate, FieldFormatter, SpFormatterContextValue } from './core';

import { SpFormatterReactContextValue, useSpFormatterContext } from './SpFormatterContext';
import { formatterRenderer } from './formatterRenderer';

export type SpFormatterRendererProps = Partial<Pick<SpFormatterContextValue, 'row' | 'rowSchema' | 'rowIndex' | 'isSelected' | 'currentFieldName' | 'onAction' | 'me' | 'currentWeb' | 'timeZone' | 'locale'>> & {
  /** Column formatting JSON */
  fieldCf?: FieldFormatter;
  rootClassName?: string;
};

export const useSpFormatter = (props: SpFormatterRendererProps) => {
  const { fieldCf, rootClassName, row, rowSchema, rowIndex, isSelected, currentFieldName, onAction, me, currentWeb, timeZone, locale } = props;

  const spFormatter = useSpFormatterContext();

  const currentCtx = React.useMemo<SpFormatterReactContextValue>(() => {
    const ctx: SpFormatterReactContextValue = { ...spFormatter };
    if (row !== undefined) ctx.row = row;
    if (rowSchema !== undefined) ctx.rowSchema = rowSchema;
    if (rowIndex !== undefined) ctx.rowIndex = rowIndex;
    if (isSelected !== undefined) ctx.isSelected = isSelected;
    if (currentFieldName !== undefined) ctx.currentFieldName = currentFieldName;
    if (onAction !== undefined) ctx.onAction = onAction;
    if (me !== undefined) ctx.me = me;
    if (currentWeb !== undefined) ctx.currentWeb = currentWeb;
    if (timeZone !== undefined) ctx.timeZone = timeZone;
    if (locale !== undefined) ctx.locale = locale;
    return ctx;
  }, [spFormatter, row, rowSchema, rowIndex, isSelected, currentFieldName, onAction, me, currentWeb, timeZone, locale]);

  const viewCf = spFormatter.viewCf;

  /** "additionalRowClass" of the view formatter */
  const getAdditionalRowClass = (): string => evaluate(viewCf?.additionalRowClass, currentCtx) || '';

  const renderField = () => formatterRenderer(fieldCf, currentCtx, undefined, rootClassName);

  /** rowFormatter (list view) or tile formatter (gallery view) */
  const renderRowOrTile = () => formatterRenderer(viewCf?.rowFormatter || viewCf?.tileProps?.formatter, currentCtx, undefined, rootClassName);

  return {
    ctx: currentCtx,
    viewCf,
    fieldCf,
    renderField,
    renderRowOrTile,
    getAdditionalRowClass,
  };
};

/** "additionalRowClass" of the view formatter for a row */
export const useSpFormatterRowClass = (row: Record<string, any>, rowIndex?: number): string => {
  const { getAdditionalRowClass } = useSpFormatter({ row, rowIndex });
  return getAdditionalRowClass();
};
