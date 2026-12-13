// Builds the LivePop Design site (site/assets) from the livepop-ui package. Run: node site/build.mjs
import { build } from '../packages/livepop-ui/node_modules/esbuild/lib/main.js';
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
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

// Full icon set for the icons page, loaded on demand as a script so file:// works too.
{
  const comp = (slug) => slug.split('-').map((p) => p[0].toUpperCase() + p.slice(1)).join('').replace(/^(\d)/, '_$1');
  const set = {};
  for (const style of ['outline', 'fill']) {
    const dir = join(pkg, 'svg', style);
    set[style] = readdirSync(dir).filter((f) => f.endsWith('.svg')).sort().map((f) => {
      const body = readFileSync(join(dir, f), 'utf8').replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
      return [comp(`${style}-${f.slice(0, -4)}`), body];
    });
  }
  writeFileSync(join(out, 'icons-all.js'), `window.LP_ICONS=${JSON.stringify(set)};`);
  console.log(`icons → ${set.outline.length + set.fill.length} icons`);
}

// ---- search: one static entry per product page + sitemap -------------------------------------
// The app routes with #/product/<id>, which search engines ignore. Each page also gets a real
// address (site/product/<id>/) with its own title, description and canonical; the app reads that path.
const ORIGIN = 'https://studiop.github.io/livepop-design-system/site/';
const esc = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const src = readFileSync(join(here, 'product.tsx'), 'utf8');
const body = src.slice(src.indexOf('const BODY'));
const fnOf = Object.fromEntries([...body.slice(0, body.indexOf('};')).matchAll(/([\w-]+): (\w+)/g)].map((m) => [m[1], m[2]]));
const leadOf = (fn) => { const i = src.indexOf(`function ${fn}(`); const m = i < 0 ? null : src.slice(i).match(/s-lead">([^<]+)<\/p>/); return m ? m[1].trim() : ''; };
const pages = [...src.matchAll(/\{ id: '([\w-]+)', label: '([^']+)'/g)].map((m) => ({ id: m[1], label: m[2] }));
const shell = readFileSync(p, 'utf8');
const urls = [ORIGIN];
rmSync(join(here, 'product'), { recursive: true, force: true });
for (const { id, label } of pages) {
  const title = `LIVEPOP 프로덕트 디자인 시스템${id === 'start' ? '' : ` │ ${label}`}`;
  const desc = leadOf(fnOf[id]);
  const url = `${ORIGIN}product/${id}/`;
  let html = shell
    .replace('<head>', '<head>\n<base href="../../" />')
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(title)}`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(desc)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(desc)}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`);
  mkdirSync(join(here, 'product', id), { recursive: true });
  writeFileSync(join(here, 'product', id, 'index.html'), html);
  urls.push(url);
}
writeFileSync(join(here, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`search → ${pages.length} product pages + sitemap.xml`);
