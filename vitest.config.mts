import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  resolve: {
    alias: {
      'react/jsx-runtime': 'react/jsx-runtime.js',
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      BoostUiStrings: fileURLToPath(new URL('./test/mocks/boostUiStrings.ts', import.meta.url)),
    },
  },
  test: {
    include: ['test/**/*.test.{ts,tsx}'],
    // React 17 has no "exports" map: inline Fluent / Griffel so the alias above applies
    server: { deps: { inline: [/@fluentui/, /@griffel/] } },
  },
});
