import * as React from 'react';
import boostUiStrings from 'BoostUiStrings';

import { SpComponentContextProps, useSpComponentContext } from '@/services';
import { spTimezoneToIANA } from '@/utilities';

import type { SpFormatterReactContextValue } from './SpFormatterContext';

/** User, web, time zone and language of the formatter. All optional: the SpContextProvider fills what is not set. */
export type SpFormatterEnvironmentProps = SpComponentContextProps & {
  /**
   * E-mail (or SIP) of the current user, for @me
   * @default user of the SpContextProvider
   */
  me?: string;
  /**
   * Url of the current web, for @currentWeb
   * @default web of the SpContextProvider
   */
  currentWeb?: string;
  /**
   * IANA time zone of the web, e.g. "Europe/Berlin"
   * @default time zone of the SpContextProvider
   */
  timeZone?: string;
  /**
   * Language of the date format (`displayValue` of dates), e.g. "de-DE"
   * @default regional settings of the current user or site, like in SharePoint, else language of the web, else "en-US"
   */
  locale?: string;
};

export type SpFormatterEnvironment = Pick<SpFormatterReactContextValue, 'me' | 'currentWeb' | 'timeZone' | 'locale'>;

/** Props win, the SpContextProvider (or the `context` prop) fills the rest. Works without SharePoint too. */
export const useSpFormatterEnvironment = (props: SpFormatterEnvironmentProps = {}): SpFormatterEnvironment => {
  const { context, web } = useSpComponentContext(props);
  const pageWeb = context?.pageContext?.web;

  // only `context` is set, or the SpContextProvider still loads its web data: time zone of the page
  const isPageWeb = !web?.url || web.url === pageWeb?.absoluteUrl;
  // timeZoneInfo is part of the page context at runtime, but missing in the SPFx types
  const pageTimeZone = isPageWeb ? spTimezoneToIANA[String((pageWeb as { timeZoneInfo?: { id: number } })?.timeZoneInfo?.id)] : undefined;

  const me = props.me || web?.user?.email || web?.user?.sip || context?.pageContext?.user?.email || '';
  const currentWeb = props.currentWeb || web?.url || pageWeb?.absoluteUrl || '';
  const timeZone = props.timeZone || web?.timeZone || pageTimeZone || '';
  const locale = props.locale || context?.pageContext?.cultureInfo?.currentCultureName || pageWeb?.languageName || 'en-US';

  return React.useMemo(() => ({ me, currentWeb, timeZone, locale }), [me, currentWeb, timeZone, locale]);
};

/** Texts the renderer creates itself, in the site language */
export const getSpFormatterStrings = () => ({ yes: boostUiStrings.SpFormatter.yes, no: boostUiStrings.SpFormatter.no });
