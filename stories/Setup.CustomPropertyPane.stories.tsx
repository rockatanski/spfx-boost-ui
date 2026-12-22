import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field, Subtitle2, makeStyles, tokens } from '@fluentui/react-components';
import { SpListSelect } from '../src/components/Sp/SpListSelect';
import { SpColumnSelect } from '../src/components/Sp/SpColumnSelect';
import { SpPeoplePicker } from '../src/components/Sp/SpPeoplePicker';
import { LIST_ID } from './_helpers';

const useStyles = makeStyles({
  pane: { width: '300px', display: 'grid', gap: tokens.spacingVerticalM, padding: tokens.spacingVerticalL, borderLeft: `1px solid ${tokens.colorNeutralStroke2}`, backgroundColor: tokens.colorNeutralBackground1, boxShadow: tokens.shadow8 },
});

/** The field component that CustomPropertyPane renders in the property pane */
const ListSettings = () => {
  const classes = useStyles();
  const [list, setList] = React.useState<string>(LIST_ID);
  return (
    <div className={classes.pane}>
      <Subtitle2>Settings</Subtitle2>
      <Field label="List"><SpListSelect defaultSelectedOptions={[{ id: LIST_ID, title: 'Projects' }] as any} onOptionSelect={(_, data) => setList(data.optionValue as string)} /></Field>
      <Field label="Columns"><SpColumnSelect listId={list} multiselect placeholder="Select columns" /></Field>
      <Field label="Owner"><SpPeoplePicker placeholder="Search people" /></Field>
    </div>
  );
};

const meta: Meta = {
  title: 'Setup/CustomPropertyPane',
  parameters: {
    docs: {
      description: {
        component:
          'Any React component as a field in the SPFx web part property pane. The field gets `SpFluentProvider` and `SpContextProvider` automatically, so all Boost UI components work there without extra setup.',
      },
    },
  },
};
export default meta;
type Story = StoryObj;

export const PropertyPane: Story = {
  name: 'Boost UI in the property pane',
  render: () => <ListSettings />,
  parameters: {
    docs: {
      description: { story: 'How the field looks in the property pane of a web part.' },
      source: {
        code: `import { CustomPropertyPane, CustomPropertyPaneComponent } from 'spfx-boost-ui'

// the field: a normal React component
const ListSettings: React.FC<CustomPropertyPaneComponent & { listId?: string }> = ({ listId, onChange }) => (
  <>
    <Field label="List">
      <SpListSelect
        defaultSelectedOptions={listId ? [{ id: listId }] : []}
        onOptionSelect={(ev, { optionValue }) => onChange('listId', optionValue)}
      />
    </Field>
    <Field label="Columns">
      <SpColumnSelect listId={listId} multiselect />
    </Field>
  </>
)

// in the web part
protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
  return {
    pages: [{
      groups: [{
        groupFields: [
          CustomPropertyPane('listId', {
            key: 'listId',
            listId: this.properties.listId,
            context: this.context,
            isDarkTheme: this._isDarkTheme,
          }, ListSettings),
        ],
      }],
    }],
  }
}`,
      },
    },
  },
};
