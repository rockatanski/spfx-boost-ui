// BoostUiStrings (SPFx AMD module) for vitest: evaluates the English file with a tiny define()
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const source = readFileSync(fileURLToPath(new URL('../../src/i18n/boostUi/en-us.ts', import.meta.url)), 'utf8')
  .replace(/^define<[^>]*>/, 'define');
let strings: any;
// eslint-disable-next-line no-new-func
new Function('define', source)((_deps: string[], factory: () => any) => { strings = factory(); });

export default strings;
