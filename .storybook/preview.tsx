import * as React from 'react';
import type { Preview } from '@storybook/react-vite';
import { FluentProvider, webLightTheme } from '@fluentui/react-components';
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
  decorators: [
    (Story) => (
      <FluentProvider theme={webLightTheme} style={{ background: 'transparent' }}>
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
