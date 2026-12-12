// Records the motion demo to MP4. node video/record.mjs [--still out.png]
// Needs playwright-core (any install) and ffmpeg. Set PW=/path/to/node_modules/playwright-core
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const pw = await import(process.env.PW || 'playwright-core'); const chromium = pw.chromium ?? pw.default.chromium;
const here = dirname(fileURLToPath(import.meta.url));
const still = process.argv.includes('--still') ? process.argv[process.argv.indexOf('--still') + 1] : null;
const browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 });
const frames = [];
const cdp = await page.context().newCDPSession(page);
if (!still) {
  cdp.on('Page.screencastFrame', async (f) => { frames.push({ t: f.metadata.timestamp, data: f.data }); await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 3200, maxHeight: 1800, everyNthFrame: 1 });
}
await page.goto(pathToFileURL(join(here, 'index.html')).href);
await page.evaluate(() => document.fonts.ready);
if (still) { await page.waitForTimeout(2500); await page.screenshot({ path: still }); await browser.close(); process.exit(0); }

const sleep = (ms) => page.waitForTimeout(ms);
let pos = { x: 1660, y: 960 };
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
async function moveTo(sel, { dx = 0.5, dy = 0.5, ms } = {}) {
  const b = await page.locator(sel).first().boundingBox();
  const to = { x: b.x + b.width * dx, y: b.y + b.height * dy };
  const dist = Math.hypot(to.x - pos.x, to.y - pos.y);
  const dur = ms ?? Math.min(900, 320 + dist * 0.55);
  const from = { ...pos };
  const lift = Math.min(60, dist * 0.12); // shallow arc
  const t0 = Date.now();
  for (;;) {
    const p = Math.min(1, (Date.now() - t0) / dur); // wall-clock timed, so slow IPC can't stretch the move
    const t = ease(p);
    await page.mouse.move(from.x + (to.x - from.x) * t, from.y + (to.y - from.y) * t - Math.sin(Math.PI * t) * lift);
    if (p >= 1) break;
    await sleep(8);
  }
  pos = to;
}
async function click(sel, opts) { await moveTo(sel, opts); await sleep(120); await page.mouse.down(); await sleep(140); await page.mouse.up(); }

await sleep(1100);
await click('.lp-nav-item >> nth=1');
await sleep(520);
await click('.lp-nav-item >> nth=2');
await sleep(520);
await click('.lp-nav-item >> nth=3');
await sleep(520);
await click('.lp-nav-item >> nth=0');
await sleep(600);
await click('.v-chips .lp-chip >> nth=1');
await sleep(380);
await click('.v-chips .lp-chip >> nth=2');
await sleep(420);
await click('.v-chips .lp-btn');
await sleep(500);
await click('.v-toast .lp-btn');
await sleep(1300);
await click('.lp-live-product .lp-icon-btn');
await sleep(1000);
await click('.lp-sheet .lp-product >> nth=1', { dx: 0.92 });
await sleep(700);
await click('.lp-sheet .lp-btn');
await sleep(500);
await moveTo('.v-badge', { dx: 0.5, dy: 0.86, ms: 900 });
await sleep(3200);

await cdp.send('Page.stopScreencast');
await browser.close();

// assemble at the real timestamps, 60fps CFR
const dir = join(here, '.frames'); rmSync(dir, { recursive: true, force: true }); mkdirSync(dir);
let list = '';
frames.forEach((f, i) => {
  const name = `f${String(i).padStart(5, '0')}.jpg`;
  writeFileSync(join(dir, name), Buffer.from(f.data, 'base64'));
  const d = i < frames.length - 1 ? frames[i + 1].t - f.t : 0.5;
  list += `file '${name}'\nduration ${d.toFixed(4)}\n`;
});
list += `file 'f${String(frames.length - 1).padStart(5, '0')}.jpg'\n`;
writeFileSync(join(dir, 'list.txt'), list);
const out = join(here, 'livepop-ui-motion.mp4');
execSync(`ffmpeg -y -loglevel error -f concat -safe 0 -i list.txt -vf "fps=60,scale=1920:1080:flags=lanczos,format=yuv420p" -c:v libx264 -preset slow -crf 16 -movflags +faststart "${out}"`, { cwd: dir });
rmSync(dir, { recursive: true, force: true });
console.log(`${frames.length} frames → ${out}`);
