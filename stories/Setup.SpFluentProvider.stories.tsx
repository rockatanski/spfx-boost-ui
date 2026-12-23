import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, Field, Input, makeStyles, tokens } from '@fluentui/react-components';
import { SpFluentProvider, sharePointToFluentV9Theme } from '../src/services';
import { SpPeoplePicker } from '../src/components/Sp/SpPeoplePicker';
import { DateTimePicker } from '../src/components/Inputs/DateTimePicker';
import { SpFilePicker } from '../src/components/Sp/SpFilePicker';
import { SpListSelect } from '../src/components/Sp/SpListSelect';
import { Variants } from './_helpers';

const useStyles = makeStyles({
  box: { display: 'grid', gap: tokens.spacingVerticalS, padding: tokens.spacingVerticalM, borderRadius: tokens.borderRadiusMedium, backgroundColor: tokens.colorNeutralBackground1, width: '260px' },
});

const Sample = () => {
  const classes = useStyles();
  return (
    <div className={classes.box}>
      <Field label="Title"><Input defaultValue="Project Alpha" /></Field>
      <SpPeoplePicker placeholder="Search people" />
      <Button appearance="primary">Save</Button>
    </div>
  );
};

/** Palette of a purple SharePoint site theme (what SPFx gives you in ThemeProvider / onThemeChanged) */
const purplePalette = { themePrimary: '#8764b8', themeLighterAlt: '#f9f7fc', themeLighter: '#e7e0f2', themeLight: '#d3c6e7', themeTertiary: '#ac94d1', themeSecondary: '#9472c1', themeDarkAlt: '#795aa6', themeDark: '#664c8c', themeDarker: '#4b3867', white: '#ffffff', bodyBackground: '#ffffff', bodyText: '#323130' };

const meta: Meta<typeof SpFluentProvider> = {
  title: 'Setup/SpFluentProvider',
  component: SpFluentProvider,
  parameters: {
    docs: {
      description: {
        component:
          'Fluent UI v9 `FluentProvider` made for SharePoint: own id prefix per web part (no id clashes when a page has several web parts), portal compatibility with Fluent v8 (dropdowns and dialogs above the SharePoint chrome), a fix for the Tabster instance of the SharePoint page, and the theme of the site via `sharePointToFluentV9Theme`.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof SpFluentProvider>;

export const LightAndDark: Story = {
  name: 'Light and dark',
  render: () => (
    <Variants
      items={[
        { label: 'isDarkTheme={false}', node: <SpFluentProvider id="light"><Sample /></SpFluentProvider> },
        { label: 'isDarkTheme', node: <SpFluentProvider id="dark" isDarkTheme><Sample /></SpFluentProvider> },
      ]}
    />
  ),
  parameters: {
    docs: {
      source: {
        code: `<SpFluentProvider id={this.instanceId} isDarkTheme={this._isDarkTheme}>
  <MyWebPart />
</SpFluentProvider>`,
      },
    },
  },
};

export const SiteTheme: Story = {
  name: 'Theme of the SharePoint site',
  render: () => (
    <SpFluentProvider id="site" theme={sharePointToFluentV9Theme(purplePalette as any)}>
      <Sample />
    </SpFluentProvider>
  ),
  parameters: {
    docs: {
      description: { story: '`sharePointToFluentV9Theme` turns the palette of the site theme (from `ThemeProvider` / `onThemeChanged` in SPFx) into a Fluent v9 theme, light or dark.' },
      source: {
        code: `protected onThemeChanged(theme: IReadonlyTheme): void {
  this._fluentTheme = sharePointToFluentV9Theme(theme.palette, { isInverted: theme.isInverted })
  this.render()
}

<SpFluentProvider id={this.instanceId} theme={this._fluentTheme}>
  <MyWebPart />
</SpFluentProvider>`,
      },
    },
  },
};

const InlineSample = () => {
  const [openedLink, setOpenedLink] = React.useState('');
  return (
    <SpFluentProvider id="copilot" fitPopups openLink={setOpenedLink}>
      <div style={{ display: 'grid', gap: 12, width: 360 }}>
        <Field label="Start"><DateTimePicker /></Field>
        <Field label="Project lead"><SpPeoplePicker placeholder="Search people" /></Field>
        <Field label="List"><SpListSelect /></Field>
        <Field label="Contract"><SpFilePicker defaultValue="https://contoso.sharepoint.com/sites/projects/Shared Documents/Contract.docx" /></Field>
        <div aria-live="polite">{openedLink && `openLink: ${openedLink}`}</div>
      </div>
    </SpFluentProvider>
  );
};

export const CopilotUxComponent: Story = {
  name: 'Copilot UX component',
  render: () => <InlineSample />,
  parameters: {
    docs: {
      description: { story: 'Copilot shows the component in an iframe that is as high as its content. `fitPopups` makes room for open popups, `openLink` hands links to Copilot.' },
      source: {
        code: `<SpFluentProvider
  id={this.context.instanceId}
  isDarkTheme={this.hostContext.theme === 'dark'}
  fitPopups={this.hostContext.displayMode !== 'fullscreen'}
  openLink={(url) => void this.context.copilotBridge.openLinkAsync(url)}
>
  <SpContextProvider context={this.context} web={siteUrl}>
    <ProjectForm />
  </SpContextProvider>
</SpFluentProvider>`,
      },
    },
  },
};
