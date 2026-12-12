// Builds the LivePop Design site (site/assets) from the livepop-ui package. Run: node site/build.mjs
import { build } from '../packages/livepop-ui/node_modules/esbuild/lib/main.js';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const pkg = join(here, '..', 'packages', 'livepop-ui');
const out = join(here, 'assets');
mkdirSync(out, { recursive: true });
rmSync(join(out, 'img'), { recursive: true, force: true });

// Logo files per background: img/logo/*.svg. Fills are recolored from the source marks.
const LIME = '#C5F655', INK = '#0C1B04', WHITE = '#FFFFFF';
const LOGOS = {
  combination: { src: 'combination-mark.svg', sets: { light: [INK, INK], dark: [LIME, WHITE], lime: [INK, INK], mono: [WHITE, WHITE] } },
  symbol: { src: 'logo-symbol.svg', sets: { light: [INK], dark: [LIME], lime: [INK], mono: [WHITE] } },
  wordmark: { src: 'logo-wordmark.svg', sets: { light: [INK], dark: [WHITE], lime: [INK] } },
};
const logoDir = join(here, 'img', 'logo');
rmSync(logoDir, { recursive: true, force: true });
mkdirSync(logoDir, { recursive: true });
for (const [type, { src, sets }] of Object.entries(LOGOS)) {
  const svg = readFileSync(join(here, 'img', src), 'utf8');
  for (const [bg, [sym, word = sym]] of Object.entries(sets)) {
    // combination mark: the symbol is the lime path, everything else is the wordmark
    const out = type === 'combination'
      ? svg.replace(/fill="#C5F655"/gi, `fill="${sym}"`).replace(/fill="(?:white|#fff(?:fff)?)"/gi, `fill="${word}"`)
      : svg.replace(/fill="#0C1B04"/gi, `fill="${sym}"`);
    const name = `livepop-${type}-${bg}.svg`;
    writeFileSync(join(logoDir, name), out);
  }
}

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
  loader: { '.jpg': 'file', '.png': 'file', '.svg': 'file', '.css': 'text' },
  assetNames: 'img/[name]-[hash]',
  publicPath: './assets',
  logLevel: 'warning',
});
// Inline the fonts so index.html also works straight from the file system.
const css = readFileSync(join(pkg, 'dist', 'styles.css'), 'utf8').replace(/url\('\.\/fonts\/([^']+\.woff)'\)/g, (_, f) =>
  `url(data:font/woff;base64,${readFileSync(join(pkg, 'dist', 'fonts', f)).toString('base64')})`,
);
writeFileSync(join(out, 'styles.css'), css);
const p = join(here, 'index.html');
const v = Date.now();
writeFileSync(p, readFileSync(p, 'utf8').replace(/((?:assets\/)?(?:styles\.css|site\.css|app\.js))(\?v=\d+)?/g, `$1?v=${v}`));
console.log('site → site/index.html');
