// Builds preview/assets (app.js + styles.css + fonts) from the livepop-ui package. Run: node preview/build.mjs
import { build } from '../packages/livepop-ui/node_modules/esbuild/lib/main.js';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const pkg = join(here, '..', 'packages', 'livepop-ui');
const out = join(here, 'assets');
mkdirSync(out, { recursive: true });
rmSync(join(out, 'img'), { recursive: true, force: true });

await build({
  entryPoints: [join(here, 'main.tsx')],
  bundle: true,
  minify: true,
  format: 'iife',
  jsx: 'automatic',
  outfile: join(out, 'app.js'),
  alias: { 'livepop-ui/icons': join(pkg, 'dist', 'icons.js'), 'livepop-ui': join(pkg, 'dist', 'index.js') },
  nodePaths: [join(pkg, 'node_modules')],
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.jpg': 'file', '.png': 'file', '.svg': 'file' },
  assetNames: 'img/[name]-[hash]',
  publicPath: './assets',
  logLevel: 'warning',
});
// Inline the woff fonts so preview/index.html also works when opened straight from the file system.
const css = readFileSync(join(pkg, 'dist', 'styles.css'), 'utf8').replace(/url\('\.\/fonts\/([^']+\.woff)'\)/g, (_, f) =>
  `url(data:font/woff;base64,${readFileSync(join(pkg, 'dist', 'fonts', f)).toString('base64')})`,
);
writeFileSync(join(out, 'styles.css'), css);
rmSync(join(out, 'fonts'), { recursive: true, force: true });
console.log('preview → preview/index.html');
// cache-bust so a reload always picks up the new build
{ const p = join(dirname(fileURLToPath(import.meta.url)), 'index.html'); const v = Date.now();
  writeFileSync(p, readFileSync(p, 'utf8').replace(/(assets\/(?:styles\.css|app\.js))(\?v=\d+)?/g, `$1?v=${v}`)); }
