// Builds the motion demo page. Run: node video/build.mjs (after the package and preview are built)
import { build } from '../packages/livepop-ui/node_modules/esbuild/lib/main.js';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const pkg = join(here, '..', 'packages', 'livepop-ui');
await build({
  entryPoints: [join(here, 'hero.tsx')], bundle: true, minify: true, format: 'iife', jsx: 'automatic',
  outfile: join(here, 'hero.js'), alias: { 'livepop-ui/icons': join(pkg, 'dist', 'icons.js'), 'livepop-ui': join(pkg, 'dist', 'index.js') }, nodePaths: [join(pkg, 'node_modules')],
  define: { 'process.env.NODE_ENV': '"production"' }, logLevel: 'warning',
});
console.log('video → video/index.html');
