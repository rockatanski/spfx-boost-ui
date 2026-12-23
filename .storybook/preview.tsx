import * as React from 'react';
import type { Preview } from '@storybook/react-vite';
import { FluentProvider, tokens, webDarkTheme, webLightTheme } from '@fluentui/react-components';
import { initializeIcons } from '@fluentui/font-icons-mdl2';
import { initializeFileTypeIcons } from '@fluentui/react-file-type-icons';

import '../src/components/Sp/SpFormatter/styles/sp-formatter.css';
import { MockSpContext } from './mocks/MockSpContext';

try { initializeIcons('./fonts/'); initializeFileTypeIcons(); } catch { /* already */ }

const preview: Preview = {
  parameters: {
    controls: { expanded: true },
    layout: 'padded',
    options: { storySort: { order: ['Setup', 'Formatting', 'Pickers', 'Selects', 'Inputs', 'Display', 'AI', 'Utilities'] } },
  },
  globalTypes: {
    theme: {
      description: 'Fluent theme',
      toolbar: { title: 'Theme', icon: 'circlehollow', items: ['light', 'dark'], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    (Story, { globals }) => (
      <FluentProvider
        theme={globals.theme === 'dark' ? webDarkTheme : webLightTheme}
        style={{ background: globals.theme === 'dark' ? tokens.colorNeutralBackground1 : 'transparent', colorScheme: globals.theme === 'dark' ? 'dark' : undefined }}
      >
        <MockSpContext>
          <div data-docs-capture style={{ display: 'inline-block', padding: 8, minWidth: 320 }}>
            <Story />
          </div>
        </MockSpContext>
      </FluentProvider>
    ),
  ],
};
export default preview;
