// Bundles tokens + component styles into dist/styles.css and copies fonts, tailwind preset and tokens.
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const pkg = join(dirname(fileURLToPath(import.meta.url)), '..');
const ds = join(pkg, '..', '..'); // 디자인시스템 root
const dist = join(pkg, 'dist');

mkdirSync(join(dist, 'fonts'), { recursive: true });
for (const f of readdirSync(join(ds, 'assets', 'fonts'))) {
  if (/\.(woff2?|otf)$/.test(f)) copyFileSync(join(ds, 'assets', 'fonts', f), join(dist, 'fonts', f));
}

// tokens.css lives in build/ and points to ../assets/fonts — rewrite to ./fonts inside the package.
const tokens = readFileSync(join(ds, 'build', 'tokens.css'), 'utf8').replaceAll('../assets/fonts/', './fonts/');
writeFileSync(join(dist, 'tokens.css'), tokens);

const components = readFileSync(join(pkg, 'src', 'styles', 'components.css'), 'utf8');
writeFileSync(join(dist, 'styles.css'), `${tokens}\n\n${components}`);

copyFileSync(join(ds, 'build', 'tailwind.preset.js'), join(dist, 'tailwind.preset.cjs'));
console.log('css, fonts, tailwind preset → dist');
