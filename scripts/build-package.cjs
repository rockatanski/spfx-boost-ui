// Builds the npm package: `npm run build`
//   lib/     ES modules + typings (tsc), "@/..." imports rewritten to relative paths, language files, stylesheets
//   styles/  sp-formatter.css under a short path (import 'spfx-boost-ui/styles/sp-formatter.css')
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const LIB = path.join(ROOT, 'lib');
const STYLES = path.join(ROOT, 'styles');

const files = (dir) => fs.readdirSync(dir, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => path.join(entry.parentPath, entry.name));

for (const dir of [LIB, STYLES]) fs.rmSync(dir, { recursive: true, force: true });

execFileSync(process.execPath, [require.resolve('typescript/bin/tsc'), '-p', 'tsconfig.build.json'], { cwd: ROOT, stdio: 'inherit' });

// tsc does not copy stylesheets and hand-written typings
for (const file of files(SRC).filter((f) => /\.(css|d\.ts)$/.test(f))) {
  const target = path.join(LIB, path.relative(SRC, file));
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(file, target);
}

// from '@/x' | import '@/x' | import('@/x')  ->  relative path, consumers cannot resolve the alias
const ALIAS = /(\bfrom\s*|\bimport\s*\(?\s*)(['"])@\/([^'"]*)\2/g;
for (const file of files(LIB).filter((f) => /\.(js|d\.ts)$/.test(f))) {
  const code = fs.readFileSync(file, 'utf8');
  let resolved = code.replace(ALIAS, (_, prefix, quote, target) => {
    const relative = path.relative(path.dirname(file), path.join(LIB, target)).split(path.sep).join('/');
    return `${prefix}${quote}${relative.startsWith('.') ? relative : `./${relative}`}${quote}`;
  });
  // reference to hand-written typings, tsc writes the path of the source file
  resolved = resolved.replace(/(<reference path=")(?:\.\.\/)+src\/([^"]+)/g, (_, prefix, target) => `${prefix}./${path.relative(path.dirname(file), path.join(LIB, target)).split(path.sep).join('/')}`);
  if (/['"]@\//.test(resolved)) throw new Error(`Unresolved alias in ${path.relative(ROOT, file)}`);
  if (resolved !== code) fs.writeFileSync(file, resolved);
}

fs.mkdirSync(STYLES);
fs.copyFileSync(path.join(SRC, 'components/Sp/SpFormatter/styles/sp-formatter.css'), path.join(STYLES, 'sp-formatter.css'));

console.log(`lib/: ${files(LIB).length} files`);
