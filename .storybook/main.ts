import type { StorybookConfig } from '@storybook/react-vite';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(new URL('../package.json', import.meta.url)));
const locale = process.env.STORYBOOK_LOCALE ?? 'en-us';

const STRINGS: Record<string, string> = {
  BoostUiStrings: 'boostUi',
};

/** SPFx localized resource "BoostUiStrings" (AMD define(...)) as ES module */
const spfxStrings = () => ({
  name: 'spfx-localized-strings',
  enforce: 'pre' as const,
  async resolveId(id: string) {
    if (STRINGS[id]) {
      const dir = path.join(root, 'src/i18n', STRINGS[id]);
      for (const ext of ['.ts', '.js']) {
        const file = path.join(dir, locale + ext);
        try { (await import('node:fs')).accessSync(file); return file; } catch { /* next */ }
      }
    }
    return null;
  },
  transform(code: string, id: string) {
    if (!id.includes('/src/i18n/') || !/define\s*(<[^>]*>)?\s*\(/.test(code)) return null;
    return code
      .replace(/define\s*(<[^>]*>)?\s*\(\s*\[\s*\]\s*,\s*function\s*\(\s*\)\s*\{/, 'export default (function () {')
      .replace(/\}\s*\)\s*;?\s*$/, '})();');
  },
});

const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.@(ts|tsx)'],
  staticDirs: [{ from: '../node_modules/@fluentui/font-icons-mdl2/fonts', to: '/fonts' }],
  addons: ['@storybook/addon-docs'],
  framework: { name: '@storybook/react-vite', options: {} },
  typescript: { reactDocgen: 'react-docgen-typescript' },
  async viteFinal(cfg) {
    cfg.plugins = [spfxStrings(), ...(cfg.plugins ?? [])];
    cfg.resolve = cfg.resolve ?? {};
    cfg.resolve.alias = { ...(cfg.resolve.alias as any), '@': path.join(root, 'src'), '@microsoft/sp-property-pane': path.join(root, '.storybook/mocks/sp-property-pane.ts'), '@microsoft/sp-http': path.join(root, '.storybook/mocks/sp-http.ts') };
    cfg.define = { ...(cfg.define ?? {}), 'process.env': {} };
    return cfg;
  },
};
export default config;
