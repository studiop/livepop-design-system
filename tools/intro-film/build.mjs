// Builds the intro film scene. Run: node tools/intro-film/build.mjs, then open tools/intro-film/index.html
import { build } from '../../packages/livepop-ui/node_modules/esbuild/lib/main.js';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const pkg = join(here, '..', '..', 'packages', 'livepop-ui');
await build({
  entryPoints: [join(here, 'scene.tsx')],
  bundle: true, minify: true, format: 'iife', jsx: 'automatic',
  outfile: join(here, 'dist', 'scene.js'),
  alias: { 'livepop-ui/icons': join(pkg, 'dist', 'icons.js'), 'livepop-ui': join(pkg, 'dist', 'index.js') },
  nodePaths: [join(pkg, 'node_modules')],
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.jpg': 'dataurl', '.png': 'dataurl', '.svg': 'dataurl', '.css': 'text' },
  logLevel: 'warning',
});
console.log('intro film → tools/intro-film/index.html');
