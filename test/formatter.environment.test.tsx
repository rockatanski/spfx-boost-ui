import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { SpFormatterProvider } from '../src/components/Sp/SpFormatter/components/SpFormatterProvider';
import { SpFormatterRenderField } from '../src/components/Sp/SpFormatter/components/SpFormatterRenderField';
import { useSpFormatterContext } from '../src/components/Sp/SpFormatter/SpFormatterContext';
import { SPContext } from '../src/services/SpContextProvider/SPContext';

const url = 'https://contoso.sharepoint.com/sites/demo';
const context: any = {
  pageContext: {
    web: { absoluteUrl: url, languageName: 'de-DE', timeZoneInfo: { id: 4 } },
    cultureInfo: { currentCultureName: 'de-AT', currentUICultureName: 'en-US' },
    user: { email: 'anna@contoso.com', loginName: 'anna-login', displayName: 'Anna' },
    legacyPageContext: { userId: 7 },
  },
};
const sp: any = { loading: false, context, web: { url, timeZone: 'Europe/Warsaw', user: { email: 'piotr@contoso.com', sip: 'piotr-sip' } } };

const Show = () => {
  const { me, currentWeb, timeZone, locale } = useSpFormatterContext();
  return <>{[me, currentWeb, timeZone, locale].join('|')}</>;
};
const inSp = (node: React.ReactNode, value: any = sp) => renderToStaticMarkup(<SPContext.Provider value={value}>{node}</SPContext.Provider>);

describe('formatter environment (me, currentWeb, timeZone, locale)', () => {
  it('comes from the SpContextProvider', () => {
    expect(inSp(<SpFormatterProvider><Show /></SpFormatterProvider>)).toBe(`piotr@contoso.com|${url}|Europe/Warsaw|de-AT`);
  });

  it('works without a SpFormatterProvider', () => {
    expect(inSp(<Show />)).toBe(`piotr@contoso.com|${url}|Europe/Warsaw|de-AT`);
  });

  it('props win, the rest is still filled', () => {
    expect(inSp(<SpFormatterProvider me="lucia@contoso.com" timeZone="Europe/Rome"><Show /></SpFormatterProvider>)).toBe(`lucia@contoso.com|${url}|Europe/Rome|de-AT`);
  });

  it('uses the sip when the user has no e-mail', () => {
    expect(inSp(<Show />, { ...sp, web: { ...sp.web, user: { email: '', sip: 'piotr-sip' } } })).toContain('piotr-sip|');
  });

  it('uses the page while the SpContextProvider loads its web data, and with only the context prop', () => {
    const expected = `anna@contoso.com|${url}|Europe/Berlin|de-AT`;
    expect(inSp(<Show />, { loading: false, context, web: { url } })).toBe(expected);
    expect(renderToStaticMarkup(<SpFormatterProvider context={context}><Show /></SpFormatterProvider>)).toBe(expected);
  });

  it('uses the language of the web without regional settings', () => {
    const noCulture = { pageContext: { ...context.pageContext, cultureInfo: { currentCultureName: '' } } };
    expect(inSp(<Show />, { ...sp, context: noCulture })).toContain('|de-DE');
  });

  it('works outside of SharePoint', () => {
    expect(renderToStaticMarkup(<SpFormatterProvider><Show /></SpFormatterProvider>)).toBe('|||en-US');
    expect(renderToStaticMarkup(<Show />)).toBe('|||en-US');
  });

  it('props of a renderer win over the provider', () => {
    const cf = { elmType: 'div', txtContent: '@me' };
    expect(inSp(<SpFormatterProvider me="a@contoso.com"><SpFormatterRenderField fieldCf={cf} me="b@contoso.com" /></SpFormatterProvider>)).toContain('b@contoso.com');
  });
});
