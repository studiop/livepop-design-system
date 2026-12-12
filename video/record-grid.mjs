// node video/record-grid.mjs [--still out.png [ms]]  → video/livepop-ui-bento.mp4 (1920x1080 60fps)
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const pw = await import(process.env.PW || 'playwright-core'); const chromium = pw.chromium ?? pw.default.chromium;
const here = dirname(fileURLToPath(import.meta.url));
const si = process.argv.indexOf('--still'); const still = si > 0 ? process.argv[si + 1] : null; const at = si > 0 ? +(process.argv[si + 2] || 8000) : 0;
const browser = await chromium.launch({ args: ['--window-size=1280,807', '--force-device-scale-factor=1.5'], executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const page = await browser.newPage({ viewport: null });
const frames = []; const cdp = await page.context().newCDPSession(page);
await page.goto(pathToFileURL(join(here, 'grid.html')).href + '?pause');
await page.evaluate(async () => { document.getAnimations().forEach(a => a.pause()); await Promise.all([...document.images].map(i => i.decode())); await document.fonts.ready; });
if (still) { await page.evaluate(t => document.getAnimations().forEach(a => a.currentTime = t), at); await page.waitForTimeout(300); await page.screenshot({ path: still }); await browser.close(); process.exit(0); }
cdp.on('Page.screencastFrame', async f => { frames.push({ t: f.metadata.timestamp, data: f.data }); await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1920, maxHeight: 1080, everyNthFrame: 1 });
await page.waitForTimeout(300);
await page.evaluate(() => document.getAnimations().forEach(a => a.play()));
await page.waitForTimeout(6000);
await cdp.send('Page.stopScreencast'); await browser.close();
const dir = join(here, '.frames-grid'); rmSync(dir, { recursive: true, force: true }); mkdirSync(dir);
let list = '';
frames.forEach((f, i) => { const n = `f${String(i).padStart(5, '0')}.jpg`; writeFileSync(join(dir, n), Buffer.from(f.data, 'base64')); list += `file '${n}'\nduration ${(i < frames.length - 1 ? frames[i + 1].t - f.t : 0.5).toFixed(4)}\n`; });
list += `file 'f${String(frames.length - 1).padStart(5, '0')}.jpg'\n`; writeFileSync(join(dir, 'list.txt'), list);
execSync(`ffmpeg -y -loglevel error -f concat -safe 0 -i list.txt -vf "fps=60,scale=1920:1080:flags=lanczos,tpad=stop_mode=clone:stop_duration=3,format=yuv420p" -c:v libx264 -preset slow -crf 16 -movflags +faststart "${join(here, 'livepop-ui-bento.mp4')}"`, { cwd: dir });
rmSync(dir, { recursive: true, force: true }); console.log('frames', frames.length);
