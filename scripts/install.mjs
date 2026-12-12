#!/usr/bin/env node
// LivePop Design System — one-shot install into an app repo.
// usage: node <design-system>/scripts/install.mjs [appDir=.]
// 1) copies the package tarball into <app>/vendor and installs it
// 2) adds `import 'livepop-ui/styles.css'` to the app entry if missing
// 2b) copies the favicon / app icon set into public/ and links it in index.html
// 3) installs the Claude skill + AGENTS rules so the next Claude session builds with the system
import { execSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ds = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const app = resolve(process.argv[2] ?? '.');
const log = (m) => console.log(`  ✓ ${m}`);
const warn = (m) => console.log(`  ! ${m}`);

if (!existsSync(join(app, 'package.json'))) {
  console.error(`package.json not found in ${app}. Pass the app folder: node scripts/install.mjs <appDir>`);
  process.exit(1);
}
console.log(`LivePop UI → ${app}`);

// 1. package
const tgz = readdirSync(ds).filter((f) => /^livepop-ui-.*\.tgz$/.test(f)).sort().pop();
if (!tgz) throw new Error('livepop-ui-*.tgz missing in the design system folder');
mkdirSync(join(app, 'vendor'), { recursive: true });
cpSync(join(ds, tgz), join(app, 'vendor', tgz));
const pm = existsSync(join(app, 'pnpm-lock.yaml')) ? 'pnpm add' : existsSync(join(app, 'yarn.lock')) ? 'yarn add' : 'npm i';
execSync(`${pm} ./vendor/${tgz}`, { cwd: app, stdio: 'inherit' });
log(`installed ${tgz} (${pm})`);

// 2. global stylesheet import
const entries = [
  'app/layout.tsx', 'app/layout.jsx', 'src/app/layout.tsx', 'src/app/layout.jsx',
  'pages/_app.tsx', 'pages/_app.jsx', 'src/pages/_app.tsx',
  'src/main.tsx', 'src/main.jsx', 'src/index.tsx', 'src/index.jsx', 'main.tsx',
].map((p) => join(app, p));
const entry = entries.find(existsSync);
if (entry) {
  const src = readFileSync(entry, 'utf8');
  if (!src.includes('livepop-ui/styles.css')) {
    writeFileSync(entry, `import 'livepop-ui/styles.css';\n${src}`);
    log(`added styles import to ${relative(app, entry)}`);
  } else log('styles import already present');
} else warn("entry file not found — add `import 'livepop-ui/styles.css'` to your app root once");

// 2b. favicon + app icon (Figma "App icon") into the public folder
const pub = ['public', 'static'].map((d) => join(app, d)).find(existsSync) ?? join(app, 'public');
const brand = join(app, 'node_modules', 'livepop-ui', 'brand');
if (existsSync(brand)) {
  mkdirSync(pub, { recursive: true });
  for (const f of ['favicon.ico', 'favicon.svg', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'site.webmanifest'])
    if (!existsSync(join(pub, f)) || f !== 'site.webmanifest') cpSync(join(brand, f), join(pub, f));
  const html = ['index.html', 'public/index.html'].map((p) => join(app, p)).find(existsSync);
  if (html) {
    const h = readFileSync(html, 'utf8');
    if (!h.includes('apple-touch-icon')) {
      writeFileSync(html, h.replace(/<link[^>]+rel="(shortcut )?icon"[^>]*>\s*/g, '').replace('</head>', readFileSync(join(brand, 'head.html'), 'utf8') + '</head>'));
      log(`favicon tags added to ${relative(app, html)}`);
    }
  } else warn('Next.js app? icons are in public/. Add the tags from livepop-ui/brand/head.html (or metadata.icons) once');
  log(`favicon + app icon → ${relative(app, pub)}/`);
}

// 3. Claude skill + rules + docs
const kit = join(app, '.claude', 'livepop-ui');
mkdirSync(kit, { recursive: true });
for (const d of ['docs', 'examples', 'patterns']) cpSync(join(ds, d), join(kit, d), { recursive: true });
for (const f of ['AGENTS.md', 'PRODUCT.md']) if (existsSync(join(ds, f))) cpSync(join(ds, f), join(kit, f));
const skillDir = join(app, '.claude', 'skills', 'livepop-ui');
mkdirSync(skillDir, { recursive: true });
writeFileSync(
  join(skillDir, 'SKILL.md'),
  readFileSync(join(ds, 'claude/livepop-ui/SKILL.md'), 'utf8')
    .replaceAll('`AGENTS.md` at the design system root', '`.claude/livepop-ui/AGENTS.md`')
    .replaceAll('`docs/', '`.claude/livepop-ui/docs/')
    .replaceAll('`examples/', '`.claude/livepop-ui/examples/')
    .replaceAll('`patterns/', '`.claude/livepop-ui/patterns/'),
);
log('Claude skill → .claude/skills/livepop-ui');

const claudeMd = join(app, 'CLAUDE.md');
const marker = '<!-- livepop-ui -->';
const block = `${marker}
## LivePop UI (design system)
All UI uses the \`livepop-ui\` package. Before any UI work read \`.claude/livepop-ui/AGENTS.md\` and use the \`livepop-ui\` skill.
Components first, tokens (\`var(--lp-*)\`, \`.lp-text-*\`) second, never raw hex/px. Icons: \`<Icon name="…" />\` or \`livepop-ui/icons\`.
`;
const cur = existsSync(claudeMd) ? readFileSync(claudeMd, 'utf8') : '';
if (!cur.includes(marker)) writeFileSync(claudeMd, `${cur}${cur ? '\n' : ''}${block}`);
log('CLAUDE.md rules added');

console.log('\nDone. Next: build screens with components from livepop-ui (see .claude/livepop-ui/docs).');
