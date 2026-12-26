// Generates src/components/Sp/SpFormatter/styles/sp-formatter.css
// - predefined color classes of SharePoint formatting (sp-css-*) from scripts/palette.json
// - complete SharePoint class set (scripts/src/sharepoint-classes.css), incl. hover variants and ms-* classes
// - field / row / card classes from the tables below, only where the class set does not define them
// - Fluent UI v9 token bridge for classic ms-* theme classes (scripts/src/*.scss)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import * as sass from 'sass';

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const { properties, values } = JSON.parse(readFileSync(here('./palette.json'), 'utf8'));

const out = [];

// ---------- sp-css-* color classes ----------
for (const [prefix, prop] of Object.entries(properties)) {
  for (const [name, value] of Object.entries(values[prefix] ?? {})) {
    out.push(`.${prefix}-${name}{${prop}:${value}}`);
  }
}

// ---------- sp-field-* ----------
const severity = {
  good: ['#dff6dd', '186,216,10'],
  warning: ['#fff4ce', '255,185,0'],
  severeWarning: ['#fed9cc', '234,67,0'],
  blocked: ['#fde7e9', '232,17,35'],
};
for (const [name, [base, rgb]] of Object.entries(severity)) {
  out.push(`.sp-field-severity--${name}{background-color:${base}}`);
  for (const alpha of [30, 40, 50]) out.push(`.sp-field-severity--${name}${alpha}{background-color:rgba(${rgb},.${alpha / 10})}`);
}
out.push('.sp-field-severity--low{background-color:inherit}');
out.push('.sp-field-trending--up{color:#107c10}', '.sp-field-trending--down{color:#a4262c}');

const neutral = { '': 0.1, 20: 0.2, 30: 0.3 };
for (const [suffix, a] of Object.entries(neutral)) out.push(`.sp-field-neutral${suffix}{background-color:rgba(17,16,15,${a})}`);
out.push('.sp-field-blue{background-color:#004e8c}');
for (const a of [17, 27, 37]) out.push(`.sp-field-blue${a}{background-color:rgba(0,120,212,.${a})}`);

for (const size of [14, 15, 17, 21, 24, 28, 32, 36, 42]) out.push(`.sp-field-fontSize${size}{font-size:${size}px}`);
for (const [name, size] of Object.entries({ Small: 12, Medium: 14, Large: 16, XLarge: 18 })) out.push(`.sp-field-fontSize${name}{font-size:${size}px}`);

out.push(
  '.sp-field-bold{font-weight:700}',
  '.sp-field-italic{font-style:italic}',
  '.sp-field-underline{text-decoration:underline}',
  '.sp-field-strikeThrough{text-decoration:line-through}',
  '.sp-field-underlineStrikeThrough{text-decoration:underline line-through}',
  '.sp-field-iconPadding{padding:2px}',
  '.sp-field-quickAction{padding:0 0 0 8px}',
  '.sp-field-iconLeftAligned,.sp-field-iconRightAligned{flex-direction:row-reverse;justify-content:space-between}',
  '.sp-field-dashedBorderRight{border-right:1px dashed #a19f9d}',
  '.sp-field-customFormatter,.sp-formfield-customFormatter{min-height:inherit;display:flex;align-items:center}',
  '.sp-field-customFormatBackground-margin{margin:-10px 0}',
);

const sides = { All: [''], Top: ['top'], Bottom: ['bottom'], Left: ['left'], Right: ['right'], TopBottom: ['top', 'bottom'], LeftRight: ['left', 'right'] };
const widths = { Regular: '1px', Semibold: '2px', Bold: '3px' };
const styles = { Solid: 'solid', Dashed: 'dashed', Dotted: 'dotted' };
for (const [side, list] of Object.entries(sides)) {
  const decl = (kind, v) => list.map((s) => `border${s ? '-' + s : ''}-${kind}:${v}`).join(';');
  for (const [w, v] of Object.entries(widths)) out.push(`.sp-field-border${side}${w}{${decl('width', v)}}`);
  for (const [st, v] of Object.entries(styles)) out.push(`.sp-field-border${side}${st}{${decl('style', v)}}`);
}

// ---------- rows (list view) ----------
out.push(
  '.sp-row-card{padding:12px;overflow:hidden;border-radius:4px;box-shadow:0 1.6px 3.6px rgba(0,0,0,.13),0 .3px .9px rgba(0,0,0,.11);margin-bottom:12px}',
  '.sp-row-listPadding{padding-bottom:4px}',
  '.sp-row-title{font-size:16px;font-weight:600;padding-bottom:8px}',
  '.sp-row-button{cursor:pointer;font-weight:600;background-color:#edebe9;border:1px solid transparent;margin-top:4px;padding:0 16px;height:32px;border-radius:4px}',
);

// ---------- cards (gallery / board) ----------
out.push(
  '.sp-card-container{padding:5px;position:relative;box-sizing:border-box}',
  '.sp-card-container p{margin:0}',
  '.sp-card-subContainer{box-sizing:border-box;box-shadow:0 1.6px 3.6px rgba(0,0,0,.13),0 .3px .9px rgba(0,0,0,.11);border-radius:6px;height:100%;width:100%;display:flex;flex-direction:column;overflow:hidden;border:1px solid transparent}',
  '.sp-card-defaultClickButton{position:absolute;inset:0;background:transparent;border:none;outline:0;cursor:pointer}',
  '.sp-card-displayColumnContainer{margin:5px 15px}',
  '.sp-card-previewColumnContainer{margin:5px 15px 10px}',
  '.sp-card-lastTextColumnContainer{margin:5px 15px 15px}',
  '.sp-card-label{height:20px;line-height:20px;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
  '.sp-card-content{min-height:20px;line-height:20px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block}',
  '.sp-card-highlightedContent{font-weight:600;font-size:15px}',
  '.sp-card-boldText{font-weight:600}',
  '.sp-card-multiline{display:-webkit-box;white-space:initial}',
  '.sp-card-urlContent{position:relative;z-index:1}',
  '.sp-card-userContent{height:20px;line-height:20px;display:flex;align-items:center;overflow:hidden;white-space:nowrap;position:relative}',
  '.sp-card-imagePreviewBackground{height:200px;width:100%;display:flex;justify-content:center}',
  '.sp-card-imagePreview{margin:0 auto;height:200px}',
  '.sp-card-showOnHoverChild,.sp-card-showOnHover{opacity:0}',
  '.sp-card-showOnHoverParent:hover .sp-card-showOnHoverChild,.sp-card-showOnHover:hover{opacity:1}',
  '.sp-customformatter-thumbnail>img{max-width:100%;max-height:100%;object-fit:contain}',
);

// ---------- inline edit ----------
out.push(
  '.sp-field-editorBorder{position:relative}',
  '.sp-field-editorBorder:hover::after{content:"";position:absolute;inset:0;pointer-events:none;box-sizing:border-box;border:var(--inline-editor-border-width,2px) var(--inline-editor-border-style,solid) var(--inline-editor-border-color,#605e5c);border-radius:var(--inline-editor-border-radius,2px)}',
);

// ---------- SharePoint class set (complete, incl. hover and ms-* classes) ----------
// rules above are only kept for selectors that the class set does not define
// charset: false = no BOM in front of the first class, it would break its selector
const sharepoint = sass.compile(here('./src/sharepoint-classes.css'), { style: 'compressed', charset: false }).css;
const defined = new Set();
for (const m of sharepoint.matchAll(/([^{}@]+)\{/g)) for (const sel of m[1].split(',')) defined.add(sel.trim());
const own = out.splice(0).filter((rule) => !rule.slice(0, rule.indexOf('{')).split(',').every((sel) => defined.has(sel.trim())));
out.push('/* Generated by scripts/generate-styles.mjs. Do not edit. */', sharepoint, ...own);

// ---------- Fluent v9 token bridge ----------
for (const file of ['formatter-field.css', 'fluent-v9-brand.scss', 'fluent-v9-neutral.scss']) {
  out.push(sass.compile(here('./src/' + file), { style: 'compressed', charset: false }).css);
}

mkdirSync(here('../src/components/Sp/SpFormatter/styles'), { recursive: true });
writeFileSync(here('../src/components/Sp/SpFormatter/styles/sp-formatter.css'), out.join('\n') + '\n');
console.log('sp-formatter.css:', out.length, 'blocks');
