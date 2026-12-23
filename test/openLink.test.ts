import { afterEach, describe, expect, it, vi } from 'vitest';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { webDarkTheme, webLightTheme } from '@fluentui/react-components';

import { createLinkClickHandler, OpenLinkContext, useOpenLink } from '../src/services/SpFluentProvider/openLink';
import { isDarkFluentTheme } from '../src/services/SpFluentProvider/useIsDarkTheme';

/** Clicks a link with the given attributes, returns what openLink got and whether the browser was stopped */
const click = (href: string, attributes: Record<string, string> = {}) => {
  const openLink = vi.fn();
  const preventDefault = vi.fn();
  const anchor = {
    href,
    isContentEditable: false,
    getAttribute: (name: string) => (name === 'href' ? href : attributes[name] ?? null),
    hasAttribute: (name: string) => name === 'href' || name in attributes,
  };
  createLinkClickHandler(openLink)({
    target: { closest: () => anchor },
    preventDefault,
  } as unknown as React.MouseEvent<HTMLElement>);
  return { opened: openLink.mock.calls.map((call) => call[0]), stopped: preventDefault.mock.calls.length > 0 };
};

describe('openLink of SpFluentProvider', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('hands web and mail links to the function', () => {
    expect(click('https://contoso.sharepoint.com/a.docx')).toEqual({ opened: ['https://contoso.sharepoint.com/a.docx'], stopped: true });
    expect(click('mailto:anna@contoso.com').opened).toEqual(['mailto:anna@contoso.com']);
  });

  it('leaves downloads, disabled links and script links alone', () => {
    expect(click('https://contoso.com/a.zip', { download: '' })).toEqual({ opened: [], stopped: false });
    expect(click('https://contoso.com', { 'aria-disabled': 'true' }).opened).toEqual([]);
    expect(click('javascript:void(0)').opened).toEqual([]);
  });

  it('useOpenLink returns the function of the provider, else opens a new tab', () => {
    let open: ((url: string) => void) | undefined;
    const Probe = () => { open = useOpenLink(); return null; };
    const own = vi.fn();
    renderToStaticMarkup(React.createElement(OpenLinkContext.Provider, { value: own }, React.createElement(Probe)));
    open!('https://contoso.com');
    expect(own).toHaveBeenCalledWith('https://contoso.com');

    const windowOpen = vi.fn();
    vi.stubGlobal('window', { open: windowOpen });
    renderToStaticMarkup(React.createElement(Probe));
    open!('https://contoso.com');
    expect(windowOpen).toHaveBeenCalledWith('https://contoso.com', '_blank', 'noopener,noreferrer');
  });
});

describe('dark theme', () => {
  it('is read from the background of the theme', () => {
    expect(isDarkFluentTheme(webDarkTheme)).toBe(true);
    expect(isDarkFluentTheme(webLightTheme)).toBe(false);
    expect(isDarkFluentTheme({})).toBe(false);
  });
});
