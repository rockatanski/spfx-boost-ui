/**
 * Generates the Markdown docs (docs/components/*.md) with screenshots of every story,
 * like the Fluent UI docs: one page per component, one section per variant (sizes, appearance, states, ...).
 *
 *   npm run build-storybook && npm run docs
 *
 * Needs Playwright with Chromium (npm i -D playwright && npx playwright install chromium).
 */
const fs = require('fs');
const path = require('path');
const http = require('http');
const { chromium } = require('playwright');
const prettier = require('prettier');

/** Values of the story helpers, written out so the snippets can be copied */
const CONSTANTS = {
  SIZES: "['small', 'medium', 'large']",
  APPEARANCES: "['outline', 'underline', 'filled-darker', 'filled-lighter']",
  WEB_URL: '"https://contoso.sharepoint.com/sites/demo"',
  LIST_ID: '"a1b2c3d4-0001-4000-8000-000000000001"',
};

/** <Variants items={X.map(v => ({ label, node: <C /> }))} /> -> {X.map((v) => <C />)} */
const unwrapVariants = (code) => code.replace(/<Variants (?:vertical )?items=\{(\[[\s\S]*?\]|\w+)\.map\(\(?(\w+)\)? => \(\{\s*label: [^,]+,\s*node: ([\s\S]*?)\s*\}\)\)\} \/>/g,
  (_, list, v, node) => `<>\n{${list}.map((${v}) => (\n${node.replace(/<(\w+) /, `<$1 key={${v}} `)}\n))}\n</>`);

/** <Variants items={[{ label, node: <A /> }, ...]} /> -> <><A />...</> */
const unwrapVariantList = (code) => {
  if (!/<Variants/.test(code)) return code;
  const nodes = [...code.matchAll(/node:\s*(<[\s\S]*?\/>)\s*\}/g)].map((m) => m[1]);
  return nodes.length ? `<>\n${nodes.join('\n')}\n</>` : code;
};

/**
 * Story helper <Controlled ... /> (keeps the value in state) -> the real component with useState.
 * The initial value comes from parameters.docs.controlled.initial (code as string), or from a value prop of the story.
 */
const unwrapControlled = (code, componentName, controlled) => {
  if (!controlled || !componentName || !/<Controlled\b/.test(code)) return { state: '', code };
  let initial = controlled.initial;
  const out = code.replace(/<Controlled\b([\s\S]*?)\/>/g, (_, props) => {
    const m = props.match(/\svalue=(\{\{[\s\S]*?\}\}|\{[^}]*\}|"[^"]*")/);
    if (m) { initial = m[1].startsWith('"') ? m[1] : m[1].slice(1, -1); props = props.replace(m[0], ''); }
    return `<${componentName}${props.replace(/\s+$/, '')} value={value} onChange={(ev, data) => setValue(data.value)} />`;
  });
  return { state: `const [value, setValue] = React.useState(${initial.replace(/^"([^"']*)"$/, "'$1'")})`, code: out };
};

const tidy = async (code, componentName, controlled) => {
  const { state, code: jsx } = unwrapControlled(unwrapVariantList(unwrapVariants(code)), componentName, controlled);
  let out = jsx
    .replace(/context=\{ctx\}/g, 'context={this.context}')
    .replace(/\b(SIZES|APPEARANCES|WEB_URL|LIST_ID)\b/g, (m) => CONSTANTS[m]);
  try {
    out = (await prettier.format(out, { parser: 'babel-ts', semi: false, singleQuote: true, printWidth: 90 })).trim().replace(/^;/, '');
  } catch { /* keep unformatted */ }
  return state ? `${state}\n\n${out}` : out;
};

const ROOT = path.join(__dirname, '..');
const STATIC = path.join(ROOT, 'storybook-static');
const DOCS = path.join(ROOT, 'docs');
const IMAGES = path.join(DOCS, 'images');
const PORT = Number(process.env.DOCS_PORT) || 6106; // other port: run several --only=... in parallel
const PACKAGE = process.env.DOCS_PACKAGE || 'spfx-boost-ui';

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff': 'font/woff', '.woff2': 'font/woff2', '.png': 'image/png' };
const serve = () => new Promise((resolve) => {
  const server = http.createServer((req, res) => {
    const file = path.join(STATIC, decodeURIComponent(req.url.split('?')[0]).replace(/^\/$/, '/index.html'));
    if (!file.startsWith(STATIC) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  server.listen(PORT, () => resolve(server));
});

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** JSX for an args story: <Component a="x" b={...} /> */
const argsToJsx = (name, args) => {
  const props = Object.entries(args || {}).filter(([, v]) => typeof v !== 'function').map(([k, v]) => {
    if (v === true) return k;
    // quotes and line breaks are not valid in a JSX attribute string (it has no escapes), so use a template literal
    if (typeof v === 'string') return /["\n\\]/.test(v) ? `${k}={\`${v.replace(/[`\\]|\$\{/g, '\\$&')}\`}` : `${k}="${v}"`;
    return `${k}={${JSON.stringify(v)}}`;
  });
  if (!props.length) return `<${name} />`;
  const oneLine = `<${name} ${props.join(' ')} />`;
  return oneLine.length <= 90 ? oneLine : `<${name}\n  ${props.join('\n  ')}\n/>`;
};

/** Code of a render story: the body of render(), without the docs helpers */
const renderSource = (src) => {
  if (!src) return '';
  const m = src.match(/render:\s*\(\)\s*=>\s*([\s\S]*?)(,\s*\n?\s*(play|name|parameters):[\s\S]*)?\n?}\s*$/);
  let body = (m ? m[1] : src).trim();
  return body.replace(/^\(\s*/, '').replace(/\s*\)$/, '').replace(/ as any/g, '');
};

const typeName = (t) => {
  let s = t ? (t.raw && t.raw.length < 80 ? t.raw : t.name) : '';
  if (/WithSlotShorthandValue|^NonNullable<\{/.test(s)) s = 'Slot';
  if (s.length > 70) s = s.slice(0, 67) + '...';
  return s.replace(/\|/g, '\\|').replace(/\n/g, ' ');
};

const propsTable = (docgen) => {
  const props = Object.values((docgen && docgen.props) || {}).filter((p) => !(p.name === 'as' || (p.name === 'children' && /never/.test(p.type && p.type.name))));
  if (!props.length) return '';
  const rows = props.map((p) => `| \`${p.name}\`${p.required ? ' *' : ''} | \`${typeName(p.type)}\` | ${p.defaultValue ? '`' + String(p.defaultValue.value).split('\n')[0].replace(/\|/g, '\\|') + '`' : ''} | ${(p.description || '').replace(/\n+/g, ' ').replace(/\|/g, '\\|')} |`);
  return ['## Props', '', '| Name | Type | Default | Description |', '| --- | --- | --- | --- |', ...rows, '', '`*` required. Fluent UI v9 props of the underlying component are passed through.', ''].join('\n');
};

/** docs/README.md: overview tables from scripts/component-catalog.cjs */
const writeReadme = () => {
  const catalog = require('./component-catalog.cjs');
  // pages written by hand, copied as they are: [file in docs-guides, folder in docs/components]
  for (const [name, folder] of [['getting-started', 'setup'], ['aiprovider', 'ai']]) {
    fs.mkdirSync(path.join(DOCS, 'components', folder), { recursive: true });
    fs.copyFileSync(path.join(__dirname, 'docs-guides', `${name}.md`), path.join(DOCS, 'components', folder, `${name}.md`));
  }
  const cell = (v) => String(v).replace(/\|/g, '\\|');
  const lines = [
    `# ${PACKAGE}`,
    '',
    'Generated by `npm run docs` from the Storybook stories and `scripts/component-catalog.cjs`. Do not edit by hand.',
    '',
  ];
  for (const section of catalog) {
    lines.push(`## ${section.title}`, '');
    if (section.intro) lines.push(section.intro, '');
    lines.push(`| ${section.columns.join(' | ')} |`, `| ${section.columns.map(() => '---').join(' | ')} |`);
    for (const row of section.rows) {
      const values = row.slice(0, section.columns.length);
      const doc = row[section.columns.length];
      if (doc) values[0] = `[${values[0]}](${doc})`;
      lines.push(`| ${values.map(cell).join(' | ')} |`);
    }
    lines.push('');
  }
  fs.writeFileSync(path.join(DOCS, 'README.md'), lines.join('\n'));
  writeLlms(catalog);
};

/**
 * llms.txt (index for AI coding agents, https://llmstxt.org) and llms-full.txt (all component pages as plain Markdown, without images)
 */
/** Storybook on GitHub Pages (workflow .github/workflows/storybook-pages.yml) */
const STORYBOOK_URL = process.env.STORYBOOK_URL || 'https://rockatanski.github.io/spfx-boost-ui';
const REPO_URL = process.env.DOCS_REPO_URL || 'https://github.com/rockatanski/spfx-boost-ui/blob/main';
/** Hand-written guide of a component (scripts/docs-guides/<name>.md), placed above the examples */
const guide = (name) => {
  const file = path.join(__dirname, 'docs-guides', `${slug(name)}.md`);
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8').trim() + '\n' : '';
};

const writeLlms = (catalog) => {
  const index = [
    `# ${PACKAGE}`,
    '',
    '> Fluent UI v9 React components for SharePoint and Microsoft 365 (SPFx): SharePoint people, lookup, taxonomy, site, team and file pickers, list/column/view selects, SharePoint column formatting renderer, date/time, color and rich text inputs. React 17+, Fluent UI v9, PnPjs v4.',
    '',
    'Rules for using the components:',
    '- Fluent UI v9 needs a `FluentProvider` around the app. `SpFluentProvider` is an optional replacement made for SharePoint pages (unique ids per web part, popups, transparent background).',
    '- `SpContextProvider context={this.context}` is optional but recommended: SharePoint components read the context, web, user and time zone from it. Without it, pass `context` and `web` as props to each SharePoint component.',
    '- SharePoint components that take `context` expect the SPFx `WebPartContext` (or command set / form customizer context).',
    '- The API follows Fluent UI v9. Values: `value` (controlled) / `defaultValue` (uncontrolled) + `onChange(ev, { value })`. Popups: `open` / `defaultOpen` + `onOpenChange(ev, { open })`.',
    '- Pickers and selects (like Fluent Combobox / TagPicker): `selectedOptions` / `defaultSelectedOptions` + `onOptionSelect(ev, { optionValue, selectedOptions })`. The options are objects (`SpUserType[]`, `{ lookupId, lookupValue }[]`, ...) and always arrays, also in single select mode.',
    '- Every component has slots (`root`, ...) that accept props or `className`, and exports `xClassNames`, `useX` (state hook) and `useXStyles` for custom renders, like Fluent UI v9.',
    '- All size/appearance props follow Fluent UI v9 (`small | medium | large`, `outline | underline | filled-darker | filled-lighter`).',
    '',
  ];
  for (const section of catalog) {
    if (!section.rows.some((r) => r[section.columns.length])) continue;
    index.push(`## ${section.title}`, '');
    for (const row of section.rows) {
      const doc = row[section.columns.length];
      index.push(doc ? `- [${row[0]}](${REPO_URL}/docs/${doc}): ${row[2]}` : `- ${row[0]}: ${row[2]}`);
    }
    index.push('');
  }
  index.push('## Optional', '', `- [SpFormatter](${REPO_URL}/docs/components/formatting/spformatter.md): column and view formatting syntax, provider props, actions, inline edit`, `- [Full docs in one file](${REPO_URL}/llms-full.txt)`, '');
  fs.writeFileSync(path.join(ROOT, 'llms.txt'), index.join('\n'));

  const pages = [];
  const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).forEach((e) => {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f); else if (e.name.endsWith('.md')) pages.push(f);
  });
  walk(path.join(DOCS, 'components'));
  const full = [index.join('\n')];
  for (const f of pages.sort()) {
    const md = fs.readFileSync(f, 'utf8').replace(/^!\[.*\]\(.*\)\n?/gm, '').replace(/^_Screenshot not available.*\n?/gm, '').replace(/\n{3,}/g, '\n\n');
    full.push(`\n---\n<!-- ${path.relative(ROOT, f)} -->\n\n${md.replace(/^# /, '# ')}`);
  }
  fs.writeFileSync(path.join(ROOT, 'llms-full.txt'), full.join('\n'));
};

(async () => {
  if (process.argv.includes('--readme-only')) { writeReadme(); console.log('docs/README.md written'); return; }
  const index = JSON.parse(fs.readFileSync(path.join(STATIC, 'index.json'), 'utf8'));
  const stories = Object.values(index.entries).filter((e) => e.type === 'story');
  // --only=timepicker,fluenteditor: regenerate just these pages, keep all others
  const only = (process.argv.find((a) => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);
  const byTitle = new Map();
  for (const s of stories) {
    if (only.length && !only.includes(slug(s.title.split('/').slice(1).join('/')))) continue;
    if (!byTitle.has(s.title)) byTitle.set(s.title, []); byTitle.get(s.title).push(s);
  }

  if (!only.length) {
    fs.rmSync(path.join(DOCS, 'components'), { recursive: true, force: true });
    fs.rmSync(IMAGES, { recursive: true, force: true });
  }
  // screenshots used by the hand-written guides (../../images/guides/<file>)
  fs.cpSync(path.join(__dirname, 'docs-guides', 'images'), path.join(IMAGES, 'guides'), { recursive: true });

  const server = await serve();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
  page.on('pageerror', (e) => console.warn(`\n${page.url().replace(/.*id=/, '')}: ${e.message}`));
  const pages = [];

  for (const [title, list] of byTitle) {
    const [group, ...rest] = title.split('/');
    const name = rest.join('/') === 'Overview' ? `${group}` : rest.join('/');
    const fileBase = `${slug(group)}/${slug(name)}`;
    fs.mkdirSync(path.join(DOCS, 'components', slug(group)), { recursive: true });
    fs.mkdirSync(path.join(IMAGES, slug(group), slug(name)), { recursive: true });

    let description = '', docgen, componentName, importPath;
    const sections = [];

    for (const s of list) {
      await page.goto(`http://localhost:${PORT}/iframe.html?id=${s.id}&viewMode=story`);
      await page.waitForFunction(() => window.__STORYBOOK_PREVIEW__ && window.__STORYBOOK_PREVIEW__.storyStoreValue);
      const meta = await page.evaluate(async (id) => {
        const story = await window.__STORYBOOK_PREVIEW__.storyStoreValue.loadStory({ storyId: id });
        const c = story.component;
        return {
          name: story.name,
          args: story.initialArgs,
          hasRender: /render:/.test(story.parameters?.docs?.source?.originalSource || ''),
          source: story.parameters?.docs?.source?.originalSource,
          code: story.parameters?.docs?.source?.code,
          controlled: story.parameters?.docs?.controlled,
          description: story.parameters?.docs?.description?.component,
          storyDescription: story.parameters?.docs?.description?.story,
          componentName: c && (c.displayName || c.name || c.__docgenInfo?.displayName),
          docgen: c && c.__docgenInfo,
          hasPlay: !!story.playFunction,
        };
      }, s.id);
      await page.waitForTimeout(meta.hasPlay ? 4000 : 1500);

      description = description || meta.description || '';
      docgen = docgen || meta.docgen;
      componentName = componentName || meta.componentName;

      let clip = await page.evaluate(() => {
        const rects = [];
        // the part of the element that is not scrolled away or cut off by a parent
        const visible = (el) => {
          const r = el.getBoundingClientRect();
          if (r.width <= 2 || r.height <= 2 || getComputedStyle(el).visibility === 'hidden') return null;
          let { left, top, right, bottom } = r;
          for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
            const o = getComputedStyle(p);
            if (o.overflowX === 'visible' && o.overflowY === 'visible') continue;
            const q = p.getBoundingClientRect();
            left = Math.max(left, q.left); top = Math.max(top, q.top); right = Math.min(right, q.right); bottom = Math.min(bottom, q.bottom);
          }
          return right - left > 2 && bottom - top > 2 ? { left, top, right, bottom } : null;
        };
        const cap = document.querySelector('[data-docs-capture]');
        if (cap) { rects.push(cap.getBoundingClientRect()); cap.querySelectorAll('*').forEach((c) => { const r = visible(c); if (r) rects.push(r); }); }
        for (const n of Array.from(document.body.children)) {
          if (n.id === 'storybook-root' || n.id === 'storybook-docs' || n.matches('script,style,link,.sb-wrapper,.sb-preparing-story,.sb-preparing-docs,.sb-nopreview,.sb-errordisplay')) continue;
          n.querySelectorAll('*').forEach((c) => { const r = visible(c); if (r) rects.push(r); });
        }
        if (!rects.length) return null;
        const x = Math.max(0, Math.min(...rects.map((r) => r.left)) - 4), y = Math.max(0, Math.min(...rects.map((r) => r.top)) - 4);
        return { x, y, width: Math.max(...rects.map((r) => r.right)) + 4 - x, height: Math.max(...rects.map((r) => r.bottom)) + 4 - y };
      });
      const img = `${slug(meta.name)}.png`;
      // images from a CDN that could not be loaded (e.g. file type icons offline): no broken screenshot
      const brokenImages = await page.evaluate(() => Array.from(document.querySelectorAll('img')).some((i) => i.complete && i.naturalWidth === 0 && i.getAttribute('src') && i.getBoundingClientRect().width > 0 && getComputedStyle(i).display !== 'none' && getComputedStyle(i).visibility !== 'hidden'));
      if (brokenImages) { console.warn(`\n${s.id}: images could not be loaded, screenshot skipped`); clip = null; }
      if (clip) await page.screenshot({ path: path.join(IMAGES, slug(group), slug(name), img), clip, fullPage: true });

      // parameters.docs.source.code: example code written by hand (also shown by Storybook's "Show code")
      const code = meta.code || await tidy(meta.hasRender ? renderSource(meta.source) : argsToJsx(componentName || name, meta.args), componentName || meta.componentName, meta.controlled);
      // the guide already shows this example
      if (guide(name).includes(`/${slug(group)}/${slug(name)}/${img})`)) { process.stdout.write('.'); continue; }
      sections.push([
        `### ${meta.name}`,
        '',
        meta.storyDescription || '',
        clip ? `![${name}: ${meta.name}](../../images/${slug(group)}/${slug(name)}/${img})` : '_Screenshot not available, see Storybook._',
        '',
        '```tsx',
        code,
        '```',
        '',
      ].filter((l, i) => l !== '' || i > 0).join('\n'));
      process.stdout.write('.');
    }

    const md = [
      `# ${name}`,
      '',
      description,
      '',
      ...(componentName ? [['```tsx', `import { ${componentName} } from '${PACKAGE}';`, '```', ''].join('\n')] : []),
      `[Try it in Storybook](${STORYBOOK_URL}/?path=/story/${list[0].id})`,
      '',
      ...(guide(name) ? [guide(name)] : []),
      '## Examples',
      '',
      ...sections,
      propsTable(docgen),
    ].join('\n');
    fs.writeFileSync(path.join(DOCS, 'components', `${fileBase}.md`), md);
    pages.push({ group, name, file: `components/${fileBase}.md`, description });
  }

  await browser.close();
  server.close();

  writeReadme();
  console.log(`\n${pages.length} pages -> docs/`);
})();
