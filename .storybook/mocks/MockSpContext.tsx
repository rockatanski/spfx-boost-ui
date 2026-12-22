import * as React from 'react';
import { SPContext } from '../../src/services/SpContextProvider/SPContext';
import { installFetchMock } from './fetchMock';
import { users, WEB_URL } from './data';

installFetchMock();

const tokenProvider = { getToken: async () => 'demo-token' };
const httpClient = {
  get: (url: string, _cfg: unknown, opts?: RequestInit) => fetch(url, { ...opts, method: 'GET' }),
  post: (url: string, _cfg: unknown, opts?: RequestInit) => fetch(url, { ...opts, method: 'POST' }),
  fetch: (url: string, _cfg: unknown, opts?: RequestInit) => fetch(url, opts),
};

/** MSGraphClientV3 stand-in: fluent request builder that sends the request through fetch (answered by fetchMock) */
const graphApi = (path: string) => {
  const query: string[] = [];
  const req: any = {
    version: () => req, header: () => req, headers: () => req,
    select: (v: string | string[]) => (query.push('$select=' + [].concat(v).join(',')), req),
    expand: (v: string | string[]) => (query.push('$expand=' + [].concat(v).join(',')), req),
    filter: (v: string) => (query.push('$filter=' + v), req),
    top: (v: number) => (query.push('$top=' + v), req),
    orderby: (v: string) => (query.push('$orderby=' + v), req),
    search: (v: string) => (query.push('$search=' + v), req),
    query: () => req, count: () => req,
    get: async () => {
      const url = 'https://graph.microsoft.com/v1.0' + (path.startsWith('/') ? path : '/' + path) + (query.length ? '?' + query.join('&') : '');
      const res = await fetch(url);
      if (!res.ok) throw new Error('Graph ' + res.status);
      return res.json();
    },
  };
  req.post = req.get;
  return req;
};

/** Fake SPFx context: enough for PnPjs (SPFx behavior) and the components; all requests are answered by fetchMock */
export const mockSpfxContext: any = {
  pageContext: {
    web: { absoluteUrl: WEB_URL, serverRelativeUrl: '/sites/demo', title: 'Demo', id: { toString: () => 'web-1' }, language: 1033, languageName: 'en-US' },
    site: { absoluteUrl: WEB_URL, serverRelativeUrl: '/sites/demo', id: { toString: () => 'site-1' } },
    user: { displayName: users[0].Title, email: users[0].Email, loginName: users[0].LoginName },
    cultureInfo: { currentCultureName: 'en-US', currentUICultureName: 'en-US' },
    aadInfo: { tenantId: { toString: () => 'tenant-1' } },
    legacyPageContext: { webAbsoluteUrl: WEB_URL, userId: users[0].Id, isSiteAdmin: true },
    list: undefined,
  },
  spHttpClient: httpClient,
  httpClient,
  aadTokenProviderFactory: { getTokenProvider: async () => tokenProvider },
  aadHttpClientFactory: { getClient: async () => httpClient },
  msGraphClientFactory: { getClient: async () => ({ api: graphApi }) },
  manifest: { id: 'docs', version: '1.0.0' },
  serviceScope: { consume: () => undefined },
};

const value = {
  context: mockSpfxContext,
  loading: false,
  web: {
    origin: 'https://contoso.sharepoint.com',
    url: WEB_URL,
    id: 'web-1',
    title: 'Demo',
    serverRelativeUrl: '/sites/demo',
    timeZone: 'Europe/Berlin',
    timeZoneId: 4,
    userGroups: [],
    joinedTeamsId: [],
    user: { id: users[0].Id, title: users[0].Title, email: users[0].Email, sip: users[0].Email, loginName: users[0].LoginName } as any,
    manager: {},
  },
};

export const MockSpContext: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <SPContext.Provider value={value as any}>{children}</SPContext.Provider>
);
