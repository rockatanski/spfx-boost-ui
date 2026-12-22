// Demo data for the docs (no real tenant). Names are fictitious.
export const WEB_URL = 'https://contoso.sharepoint.com/sites/demo';

export const users = [
  { Id: 7, AadId: '3f2b9c1e-6a47-4d2e-9b8a-1c5e7f0a2d41', Title: 'Anna Schneider', Email: 'anna.schneider@contoso.com', LoginName: 'i:0#.f|membership|anna.schneider@contoso.com', Department: 'Marketing', JobTitle: 'Marketing Manager' },
  { Id: 8, AadId: '8c1d4e7a-2b95-4f63-a0d8-5e2f9b3c7a16', Title: 'Piotr Nowak', Email: 'piotr.nowak@contoso.com', LoginName: 'i:0#.f|membership|piotr.nowak@contoso.com', Department: 'IT', JobTitle: 'SharePoint Developer' },
  { Id: 9, AadId: 'b6e0a3f2-9c14-4d8b-8e57-2a1f6c9d0b83', Title: 'Lucia Rossi', Email: 'lucia.rossi@contoso.com', LoginName: 'i:0#.f|membership|lucia.rossi@contoso.com', Department: 'Sales', JobTitle: 'Account Executive' },
  { Id: 10, AadId: 'e41f7b2c-5d38-4a96-b1c0-7f3e8a6d2c59', Title: 'Jean Dupont', Email: 'jean.dupont@contoso.com', LoginName: 'i:0#.f|membership|jean.dupont@contoso.com', Department: 'HR', JobTitle: 'HR Business Partner' },
];

export const lists = [
  { Id: 'a1b2c3d4-0001-4000-8000-000000000001', Title: 'Projects', BaseTemplate: 100, ItemCount: 42, Hidden: false, BaseType: 0, ParentWeb: { ServerRelativeUrl: '/sites/demo' }, RootFolder: { ServerRelativeUrl: '/sites/demo/Lists/Projects' } },
  { Id: 'a1b2c3d4-0002-4000-8000-000000000002', Title: 'Documents', BaseTemplate: 101, ItemCount: 318, Hidden: false, BaseType: 1, ParentWeb: { ServerRelativeUrl: '/sites/demo' }, RootFolder: { ServerRelativeUrl: '/sites/demo/Shared Documents' } },
  { Id: 'a1b2c3d4-0003-4000-8000-000000000003', Title: 'Vacation requests', BaseTemplate: 100, ItemCount: 17, Hidden: false, BaseType: 0, ParentWeb: { ServerRelativeUrl: '/sites/demo' }, RootFolder: { ServerRelativeUrl: '/sites/demo/Lists/Vacation' } },
  { Id: 'a1b2c3d4-0004-4000-8000-000000000004', Title: 'Events', BaseTemplate: 106, ItemCount: 9, Hidden: false, BaseType: 0, ParentWeb: { ServerRelativeUrl: '/sites/demo' }, RootFolder: { ServerRelativeUrl: '/sites/demo/Lists/Events' } },
];

export const fields = [
  { Id: 'f1', InternalName: 'Title', Title: 'Title', TypeAsString: 'Text', Hidden: false, ReadOnlyField: false },
  { Id: 'f2', InternalName: 'Status', Title: 'Status', TypeAsString: 'Choice', Hidden: false, ReadOnlyField: false, Choices: ['Planned', 'In progress', 'Done'] },
  { Id: 'f3', InternalName: 'Owner', Title: 'Owner', TypeAsString: 'User', Hidden: false, ReadOnlyField: false },
  { Id: 'f4', InternalName: 'DueDate', Title: 'Due date', TypeAsString: 'DateTime', Hidden: false, ReadOnlyField: false },
  { Id: 'f5', InternalName: 'Budget', Title: 'Budget', TypeAsString: 'Currency', Hidden: false, ReadOnlyField: false },
  { Id: 'f6', InternalName: 'Customer', Title: 'Customer', TypeAsString: 'Lookup', Hidden: false, ReadOnlyField: false },
];

export const views = [
  { Id: 'v1', Title: 'All items', DefaultView: true, Hidden: false },
  { Id: 'v2', Title: 'My items', DefaultView: false, Hidden: false },
  { Id: 'v3', Title: 'By status', DefaultView: false, Hidden: false },
];

export const contentTypes = [
  { StringId: '0x01', Id: { StringValue: '0x01' }, Name: 'Item', Description: 'Create a new list item.' },
  { StringId: '0x0100A1', Id: { StringValue: '0x0100A1' }, Name: 'Project', Description: 'Project with owner and budget.' },
  { StringId: '0x0100A2', Id: { StringValue: '0x0100A2' }, Name: 'Milestone', Description: 'Milestone of a project.' },
];

export const groups = [
  { Id: 3, Title: 'Demo Owners', Description: 'Full control' },
  { Id: 4, Title: 'Demo Members', Description: 'Edit' },
  { Id: 5, Title: 'Demo Visitors', Description: 'Read' },
];

export const items = [
  { Id: 1, ID: 1, Title: 'Intranet relaunch' },
  { Id: 2, ID: 2, Title: 'Teams rollout' },
  { Id: 3, ID: 3, Title: 'InfoPath migration' },
  { Id: 4, ID: 4, Title: 'Copilot pilot' },
];

export const sites = [
  { id: 's1', displayName: 'Demo', webUrl: WEB_URL, name: 'demo' },
  { id: 's2', displayName: 'HR Portal', webUrl: 'https://contoso.sharepoint.com/sites/hr', name: 'hr' },
  { id: 's3', displayName: 'Marketing', webUrl: 'https://contoso.sharepoint.com/sites/marketing', name: 'marketing' },
];

export const teams = [
  { id: 't1', displayName: 'Project Alpha', description: 'Project team' },
  { id: 't2', displayName: 'Sales DACH', description: 'Sales team' },
  { id: 't3', displayName: 'Product Design', description: 'Design team' },
  { id: 't4', displayName: 'People & Culture', description: 'HR team' },
  { id: 't5', displayName: 'IT Support', description: 'Help desk' },
];

export const terms = [
  { id: 'term-1', labels: [{ name: 'Germany', isDefault: true, languageTag: 'en-US' }], childrenCount: 0, isDeprecated: false, descriptions: [], isAvailableForTagging: [{ setId: 'termset-1', isAvailable: true }] },
  { id: 'term-2', labels: [{ name: 'Austria', isDefault: true, languageTag: 'en-US' }], childrenCount: 0, isDeprecated: false, descriptions: [], isAvailableForTagging: [{ setId: 'termset-1', isAvailable: true }] },
  { id: 'term-3', labels: [{ name: 'Switzerland', isDefault: true, languageTag: 'en-US' }], childrenCount: 0, isDeprecated: false, descriptions: [], isAvailableForTagging: [{ setId: 'termset-1', isAvailable: true }] },
  { id: 'term-4', labels: [{ name: 'Poland', isDefault: true, languageTag: 'en-US' }], childrenCount: 0, isDeprecated: false, descriptions: [], isAvailableForTagging: [{ setId: 'termset-1', isAvailable: true }] },
];

export const comments = [
  { id: '1', text: 'Kick-off is scheduled for Monday.', createdDate: '2026-12-15T09:12:00Z', author: { id: 7, name: 'Anna Schneider', email: 'anna.schneider@contoso.com', loginName: users[0].LoginName }, mentions: [], replyCount: 0, likeCount: 2 },
  { id: '2', text: 'Budget is approved. @mention&#123;0&#125; can you set up the site?', createdDate: '2026-12-16T14:40:00Z', author: { id: 10, name: 'Jean Dupont', email: 'jean.dupont@contoso.com', loginName: users[3].LoginName }, mentions: [{ email: users[1].Email, name: users[1].Title, loginName: users[1].LoginName }], replyCount: 0, likeCount: 0 },
  { id: '3', text: 'Site is ready. @mention&#123;0&#125; and @mention&#123;1&#125; please check the permissions.', createdDate: '2026-12-17T08:25:00Z', author: { id: 8, name: users[1].Title, email: users[1].Email, loginName: users[1].LoginName }, mentions: [{ email: users[0].Email, name: users[0].Title, loginName: users[0].LoginName }, { email: users[2].Email, name: users[2].Title, loginName: users[2].LoginName }], replyCount: 0, likeCount: 1 },
];

/** 1x1 colored PNG avatars as data urls would be blocked by some components, so use initials (no photo) */
export const userPhoto = '';

/** Folders and files of the document libraries, by path below the library root ('' = root) */
const file = (Name: string, Length: number, TimeLastModified: string) => ({ Name, Length, TimeLastModified });
export const libraryContent: Record<string, { folders: { Name: string; ItemCount: number; TimeLastModified: string }[]; files: ReturnType<typeof file>[] }> = {
  '': {
    folders: [
      { Name: 'Contracts', ItemCount: 3, TimeLastModified: '2026-12-12T10:20:00Z' },
      { Name: 'Marketing', ItemCount: 4, TimeLastModified: '2026-12-18T08:05:00Z' },
      { Name: 'Projects', ItemCount: 2, TimeLastModified: '2026-12-19T15:42:00Z' },
    ],
    files: [
      file('Budget 2027.xlsx', 48213, '2026-12-17T13:10:00Z'),
      file('Company presentation.pptx', 2483120, '2026-12-10T09:30:00Z'),
      file('Employee handbook.pdf', 812400, '2026-11-28T16:00:00Z'),
      file('Meeting notes.docx', 23560, '2026-12-19T11:45:00Z'),
      file('Office floor plan.png', 356800, '2026-10-02T07:15:00Z'),
    ],
  },
  'Contracts': {
    folders: [],
    files: [
      file('Framework agreement Contoso.pdf', 412300, '2026-12-01T10:00:00Z'),
      file('NDA template.docx', 31200, '2026-11-15T14:20:00Z'),
      file('Service level agreement.docx', 45800, '2026-12-12T10:20:00Z'),
    ],
  },
  'Marketing': {
    folders: [{ Name: 'Images', ItemCount: 2, TimeLastModified: '2026-12-18T08:05:00Z' }],
    files: [
      file('Campaign plan Q1.xlsx', 38900, '2026-12-16T09:00:00Z'),
      file('Newsletter December.docx', 120400, '2026-12-14T17:30:00Z'),
      file('Trade fair flyer.pdf', 1840500, '2026-12-08T12:10:00Z'),
    ],
  },
  'Marketing/Images': {
    folders: [],
    files: [
      file('Logo.svg', 8400, '2026-09-20T10:00:00Z'),
      file('Team photo.jpg', 2450000, '2026-12-18T08:05:00Z'),
    ],
  },
  'Projects': {
    folders: [],
    files: [
      file('Intranet relaunch.pptx', 3120400, '2026-12-19T15:42:00Z'),
      file('Project timeline.xlsx', 52100, '2026-12-18T10:30:00Z'),
    ],
  },
};
