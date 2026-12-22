import * as data from './data';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json;odata=nometadata' } });

const odata = (value: unknown[]) => json({ value, d: { results: value } });

const graphPeople = data.users.map((p) => ({ id: p.AadId, displayName: p.Title, mail: p.Email, userPrincipalName: p.Email, jobTitle: p.JobTitle, department: p.Department, officeLocation: 'Berlin', businessPhones: ['+49 30 1234567'], mobilePhone: '+49 170 1234567', scoredEmailAddresses: [{ address: p.Email }] }));

/** Microsoft Graph paths (without host and version) */
function graphRoute(path: string): { status: number; body: any } {
  const ok = (body: any) => ({ status: 200, body });
  const list = (value: any[]) => ok({ value });
  if (/\/joinedTeams|^\/teams|^\/groups/.test(path)) return list(data.teams.map((t) => ({ ...t, mail: t.displayName.replace(/ /g, '') + '@contoso.com', resourceProvisioningOptions: ['Team'] })));
  if (/^\/sites|followedSites/.test(path)) return list(data.sites.map((x) => ({ ...x, siteCollection: { hostname: 'contoso.sharepoint.com' }, sharepointIds: { siteId: x.id, webId: x.id } })));
  if (/termStore|\/terms|\/children/.test(path)) return list(data.terms);
  if (/\/photo/.test(path)) return { status: 404, body: null };
  if (/\/presence/.test(path)) return ok({ availability: 'Available', activity: 'Available' });
  if (/getPresencesByUserId/.test(path)) return list(graphPeople.map((p) => ({ id: p.id, availability: 'Available', activity: 'Available' })));
  if (/\/manager/.test(path)) return ok(graphPeople[3]);
  if (/\/directReports/.test(path)) return list(graphPeople.slice(1, 3));
  const byId = path.match(/^\/users\/([^/?]+)/);
  if (byId) {
    const id = decodeURIComponent(byId[1]);
    const user = graphPeople.find((p) => [p.id, p.mail, p.userPrincipalName].some((v) => v.toLowerCase() === id.toLowerCase()));
    return user ? ok(user) : { status: 404, body: { error: { code: 'Request_ResourceNotFound' } } };
  }
  if (/^\/me(\?|$)/.test(path)) return ok(graphPeople[0]);
  if (/^\/users|\/people/.test(path)) return list(graphPeople);
  return list([]);
}

/** Folders and files of a document library (data.libraryContent), for SpFilePicker */
function folderRoute(u: string): Response {
  const path = ((u.match(/decodedUrl='((?:[^']|'')*)'/i) ?? [])[1] ?? '').replace(/''/g, "'");
  const parts = path.split('/').filter(Boolean);
  // '/sites/<site>/<library>/<folder>/...' -> '<folder>/...'
  const key = parts.slice(3).join('/');
  const content = data.libraryContent[key] ?? { folders: [], files: [] };
  if (/\/folders(\?|$)/i.test(u)) return odata(content.folders.map((f) => ({ ...f, ServerRelativeUrl: `${path}/${f.Name}` })));
  if (/\/files(\?|$)/i.test(u)) return odata(content.files.map((f, i) => ({ ...f, ServerRelativeUrl: `${path}/${f.Name}`, UniqueId: `0000000${i}-f11e-4000-8000-${String(key.length).padStart(12, '0')}` })));
  return json({ Exists: true, Name: parts[parts.length - 1], ServerRelativeUrl: path });
}

/** Comments of a list item: kept in memory, so adding, editing and deleting works in the stories */
let commentStore = [...data.comments];
let nextCommentId = 100;
function commentsRoute(u: string, init: RequestInit | undefined, body: string): Response {
  const method = (init?.method ?? 'GET').toUpperCase();
  const headers = new Headers(init?.headers);
  const override = (headers.get('X-HTTP-Method') ?? '').toUpperCase();
  const idMatch = u.match(/comments\((?:')?(\d+)(?:')?\)/i);
  const id = idMatch?.[1];
  const payload = body ? JSON.parse(body) : {};

  if (/comments\/DeleteAll/i.test(u)) { commentStore = []; return new Response(null, { status: 204 }); }
  if (id && /\/(Like|Unlike)$/i.test(u)) return new Response(null, { status: 204 });
  if (id && (method === 'DELETE' || override === 'DELETE')) { commentStore = commentStore.filter((c) => c.id !== id); return new Response(null, { status: 204 }); }
  if (id && (method === 'PATCH' || override === 'MERGE' || override === 'PATCH')) {
    commentStore = commentStore.map((c) => (c.id === id ? { ...c, ...payload, ...(payload.text !== undefined ? { text: String(payload.text).replace(/\{/g, '&#123;').replace(/\}/g, '&#125;') } : {}), modifiedDate: new Date().toISOString() } : c));
    return new Response(null, { status: 204 });
  }
  if (!id && method === 'POST') {
    const me = data.users[0];
    const comment = {
      id: String(nextCommentId++), mentions: [], replyCount: 0, likeCount: 0, ...payload,
      // SharePoint returns the braces of @mention{n} html encoded
      text: String(payload.text ?? '').replace(/\{/g, '&#123;').replace(/\}/g, '&#125;'),
      createdDate: new Date().toISOString(),
      author: { id: me.Id, name: me.Title, email: me.Email, loginName: me.LoginName },
    };
    commentStore = [...commentStore, comment];
    return json(comment);
  }
  if (id) { const c = commentStore.find((x) => x.id === id); return c ? json(c) : new Response(null, { status: 404 }); }
  return odata(commentStore);
}

/** Very small router for SharePoint REST and Microsoft Graph calls of the components */
function route(url: string, init?: RequestInit): Response | undefined {
  const u = decodeURIComponent(url);
  const body = typeof init?.body === 'string' ? init.body : '';

  // ---------- Microsoft Graph ----------
  if (u.includes('graph.microsoft.com')) {
    if (/\/\$batch/.test(u)) {
      const batch = JSON.parse(body || '{"requests":[]}');
      const responses = batch.requests.map((r: any) => {
        const res = graphRoute('/' + String(r.url).replace(/^\//, ''));
        return { id: r.id, status: res.status, headers: { 'Content-Type': 'application/json' }, body: res.body };
      });
      return json({ responses });
    }
    if (/\/search\/query/.test(u)) {
      const q = (JSON.parse(body || '{}').requests?.[0]?.query?.queryString ?? '').toLowerCase();
      const term = (q.match(/title:([a-z]+)/) ?? [])[1] ?? '';
      const hits = data.sites.filter((x) => x.displayName.toLowerCase().includes(term)).map((x) => ({ hitId: x.id, resource: { '@odata.type': '#microsoft.graph.site', ...x } }));
      return json({ value: [{ hitsContainers: [{ hits, total: hits.length, moreResultsAvailable: false }] }] });
    }
    const res = graphRoute(u.replace(/^https:\/\/graph\.microsoft\.com\/(v1\.0|beta)/, ''));
    return res.status === 404 ? new Response(null, { status: 404 }) : json(res.body, res.status);
  }

  // ---------- SharePoint REST ----------
  if (u.includes('/_api/')) {
    if (/termStore/i.test(u)) return odata(data.terms);
    if (u.includes('contextinfo')) return json({ FormDigestValue: 'demo', FormDigestTimeoutSeconds: 1800, d: { GetContextWebInformation: { FormDigestValue: 'demo', FormDigestTimeoutSeconds: 1800 } } });
    if (/clientpeoplepickersearchuser/i.test(u)) {
      const query = ((body.match(/"QueryString"\s*:\s*"([^"]*)"/i) ?? [])[1] ?? '').toLowerCase().trim();
      const entities = data.users.filter((p) => !query || p.Title.toLowerCase().includes(query) || p.Email.includes(query)).map((p) => ({ Key: p.LoginName, DisplayText: p.Title, EntityType: 'User', Description: p.Email, EntityData: { Email: p.Email, Title: p.JobTitle, Department: p.Department }, IsResolved: true }));
      return json({ ClientPeoplePickerSearchUser: JSON.stringify(entities) });
    }
    if (/ensureuser/i.test(u)) { const p = data.users[0]; return json({ ...p, d: p }); }
    if (/\/comments/i.test(u)) return commentsRoute(u, init, body);
    if (/GetFolderByServerRelativePath|\/files|\/folders/i.test(u)) return folderRoute(u);
    if (/\/views/i.test(u)) return odata(data.views);
    if (/\/fields/i.test(u)) return odata(data.fields);
    if (/\/contenttypes/i.test(u)) return odata(data.contentTypes);
    if (/sitegroups/i.test(u)) return odata(data.groups);
    if (/siteusers|\/users/i.test(u)) return odata(data.users);
    if (/\/items|RenderListDataAsStream|GetItems/i.test(u) || /ViewXml/.test(body)) return json({ value: data.items, Row: data.items, d: { results: data.items } });
    if (/lists\((guid)?'?[^)]+'?\)|getbytitle|GetList/i.test(u)) return json({ ...data.lists[0], d: data.lists[0] });
    if (/\/lists/i.test(u)) return odata(/BaseType[+ ]eq[+ ]1/.test(u) ? data.lists.filter((l) => l.BaseType === 1) : data.lists);
    if (/search\/query|postquery/i.test(u)) {
      const Rows = data.sites.map((x) => ({ Cells: [
        { Key: 'Title', Value: x.displayName, ValueType: 'Edm.String' }, { Key: 'Path', Value: x.webUrl, ValueType: 'Edm.String' },
        { Key: 'SiteId', Value: x.id, ValueType: 'Edm.String' }, { Key: 'WebId', Value: x.id, ValueType: 'Edm.String' },
        { Key: 'SiteLogo', Value: '', ValueType: 'Edm.String' }, { Key: 'Description', Value: '', ValueType: 'Edm.String' }, { Key: 'WebTemplate', Value: 'SITEPAGEPUBLISHING', ValueType: 'Edm.String' },
      ] }));
      const table = { RowCount: Rows.length, TotalRows: Rows.length, Table: { Rows } };
      return json({ PrimaryQueryResult: { RelevantResults: table }, d: { postquery: { PrimaryQueryResult: { RelevantResults: { ...table, Table: { Rows: { results: Rows.map((r) => ({ Cells: { results: r.Cells } })) } } } } } } });
    }
    if (/currentuser/i.test(u)) { const p = data.users[0]; return json({ ...p, IsSiteAdmin: true, d: p }); }
    if (/regionalsettings\/timezone/i.test(u)) return json({ Id: 4, Description: '(UTC+01:00) Amsterdam, Berlin, Bern, Rome, Stockholm, Vienna', Information: { Bias: -60 } });
    if (/\/web(\?|$)|\/web\/?$/i.test(u)) return json({ Id: 'web-1', Title: 'Demo', Url: data.WEB_URL, ServerRelativeUrl: '/sites/demo' });
    return odata([]);
  }
  if (u.includes('userphoto.aspx')) return new Response(null, { status: 404 });
  return undefined;
}

let installed = false;
export function installFetchMock() {
  if (installed || typeof window === 'undefined') return;
  installed = true;
  const original = window.fetch.bind(window);
  window.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    const res = route(url, init);
    ((window as any).__mockLog ??= []).push(`${init?.method ?? 'GET'} ${url} ${typeof init?.body === 'string' ? init.body.slice(0, 300) : ''}`);
    if (res) { await new Promise((r) => setTimeout(r, 50)); return res; }
    return original(input as any, init);
  }) as typeof window.fetch;
}
