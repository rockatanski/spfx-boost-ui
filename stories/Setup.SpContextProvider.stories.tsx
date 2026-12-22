import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Caption1, Text, makeStyles, tokens } from '@fluentui/react-components';
import { SpContextProvider, useSPContext } from '../src/services';
import { SpListSelect } from '../src/components/Sp/SpListSelect';
import { SpPeoplePicker } from '../src/components/Sp/SpPeoplePicker';
import { LIST_ID } from './_helpers';
import { SpListViewSelect } from '../src/components/Sp/SpListViewSelect';

const useStyles = makeStyles({
  grid: { display: 'grid', gridTemplateColumns: 'max-content 1fr', columnGap: tokens.spacingHorizontalL, rowGap: tokens.spacingVerticalXS },
  stack: { display: 'grid', gap: tokens.spacingVerticalM, width: '320px' },
});

/** Shows what useSPContext() returns */
const ContextValues = () => {
  const classes = useStyles();
  const { web } = useSPContext();
  const rows: [string, string | undefined][] = [
    ['web.url', web?.url],
    ['web.title', web?.title],
    ['web.serverRelativeUrl', web?.serverRelativeUrl],
    ['web.timeZone', web?.timeZone],
    ['web.user.title', web?.user?.title],
    ['web.user.email', web?.user?.email],
  ];
  return (
    <div className={classes.grid}>
      {rows.map(([key, value]) => (
        <React.Fragment key={key}>
          <Caption1>{key}</Caption1>
          <Text size={200}>{value}</Text>
        </React.Fragment>
      ))}
    </div>
  );
};

const meta: Meta<typeof SpContextProvider> = {
  title: 'Setup/SpContextProvider',
  component: SpContextProvider,
  parameters: {
    docs: {
      description: {
        component:
          'Gives every Boost UI component the SPFx context and the current web (url, title, user, time zone, regional settings). Put it once around your web part, extension or form customizer, then SharePoint components like `SpListSelect`, `SpPeoplePicker` or `SpFilePicker` need no `context` prop. Without a provider, pass `context` (and `web`) to the component directly. Props on the component always win over the provider.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof SpContextProvider>;

export const ContextValue: Story = {
  name: 'What the components get',
  render: () => <ContextValues />,
  parameters: {
    docs: {
      description: { story: '`useSPContext()` returns `{ context, web, loading }`. The values below come from the Storybook mock of a SharePoint site.' },
      source: {
        code: `const { context, web } = useSPContext()

web.url          // https://contoso.sharepoint.com/sites/demo
web.title        // Demo
web.timeZone     // Europe/Berlin (IANA, from the regional settings of the web)
web.user         // current user (id, title, email, sip)`,
      },
    },
  },
};

export const Components: Story = {
  name: 'Components without context prop',
  render: () => {
    const classes = useStyles();
    const [list, setList] = React.useState<string>(LIST_ID);
    return (
      <div className={classes.stack}>
        <SpListSelect placeholder="Select a list" defaultSelectedOptions={[{ id: LIST_ID, title: 'Projects' }] as any} onOptionSelect={(_, data) => setList(data.optionValue as string)} />
        <SpListViewSelect listId={list} placeholder="Select a view" />
        <SpPeoplePicker placeholder="Search people" />
      </div>
    );
  },
  parameters: {
    docs: {
      description: { story: 'Inside the provider the SharePoint components load from the current web. `web` on a component reads from another site, `context` on a component replaces the provider for that component.' },
      source: {
        code: `<SpContextProvider context={context} web={context.pageContext.web.absoluteUrl}>
  <SpListSelect placeholder="Select a list" onOptionSelect={(ev, { optionValue }) => setList(optionValue)} />
  <SpListViewSelect listId={list} placeholder="Select a view" />
  <SpPeoplePicker placeholder="Search people" />

  {/* another site */}
  <SpListSelect web="https://contoso.sharepoint.com/sites/hr" />
</SpContextProvider>

// or without a provider: everything on the component
<SpListSelect context={this.context} web="https://contoso.sharepoint.com/sites/hr" />`,
      },
    },
  },
};
