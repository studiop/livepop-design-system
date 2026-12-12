// App icon / favicon set from Figma "App icon" component (2625:1926).
// 256 base, radius 80, corner smoothing 60% (Figma squircle), lime #C5F655 + Lime Black symbol.
// Usage: PW=<playwright-core path> node scripts/gen-app-icons.mjs
import { writeFileSync, readFileSync } from 'node:fs';
const OUT = new URL('../brand/', import.meta.url);
const LIME = '#C5F655', INK = '#0C1B04';
const SYMBOL = 'M55 103.101C55.0003 87.059 67.9402 74.0543 83.9031 74.0543C89.5782 74.0543 94.87 75.7 99.3355 78.5395C99.3328 78.3758 99.3296 78.2114 99.3296 78.047C99.3298 62.0048 112.27 49.0003 128.233 49C144.196 49 157.137 62.0046 157.137 78.047C157.137 78.113 157.134 78.1793 157.133 78.2452C161.498 75.5859 166.619 74.0542 172.096 74.0542C188.059 74.0543 201 87.0589 201 103.101C201 113.724 195.325 123.014 186.856 128.08C195.324 133.145 201 142.433 201 153.055C201 169.098 188.059 182.104 172.096 182.104C166.62 182.104 161.5 180.572 157.136 177.914C157.136 177.927 157.137 177.939 157.137 177.952C157.137 193.994 144.196 207 128.233 207C112.27 207 99.3296 193.994 99.3296 177.952C99.3296 177.841 99.3319 177.731 99.3331 177.621C94.8683 180.459 89.5769 182.104 83.9031 182.104C67.9401 182.104 55 169.098 55 153.055C55 142.433 60.674 133.145 69.1415 128.08C60.6736 123.014 55 113.724 55 103.101Z';
function squircle(w, h, r, s) {
  const p = Math.min((1 + s) * r, Math.min(w, h) / 2);
  const rad = (d) => (d * Math.PI) / 180;
  const arc = 90 * (1 - s), L = Math.sin(rad(arc / 2)) * r * Math.SQRT2;
  const alpha = (90 - arc) / 2, p34 = r * Math.tan(rad(alpha / 2)), beta = 45 * s;
  const c = p34 * Math.cos(rad(beta)), d = c * Math.tan(rad(beta));
  const b = (p - L - c - d) / 3, a = 2 * b, f = (n) => +n.toFixed(3);
  const [A, AB, ABC, BC] = [a, a + b, a + b + c, b + c].map(f), [C, D, Ls, R] = [c, d, L, r].map(f);
  return `M${f(w - p)} 0c${A} 0 ${AB} 0 ${ABC} ${D}a${R} ${R} 0 0 1 ${Ls} ${Ls}c${D} ${C} ${D} ${BC} ${D} ${ABC}` +
    `L${w} ${f(h - p)}c0 ${A} 0 ${AB} ${-D} ${ABC}a${R} ${R} 0 0 1 ${-Ls} ${Ls}c${-C} ${D} ${-BC} ${D} ${-ABC} ${D}` +
    `L${f(p)} ${h}c${-A} 0 ${-AB} 0 ${-ABC} ${-D}a${R} ${R} 0 0 1 ${-Ls} ${-Ls}c${-D} ${-C} ${-D} ${-BC} ${-D} ${-ABC}` +
    `L0 ${f(p)}c0 ${-A} 0 ${-AB} ${D} ${-ABC}a${R} ${R} 0 0 1 ${Ls} ${-Ls}c${C} ${-D} ${BC} ${-D} ${ABC} ${-D}Z`;
}
const rounded = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><path d="${squircle(256, 256, 80, 0.6)}" fill="${LIME}"/><path d="${SYMBOL}" fill="${INK}"/></svg>\n`;
// Full-bleed square: iOS / Android apply their own mask. Symbol scaled into the 80% maskable safe zone.
const square = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><rect width="256" height="256" fill="${LIME}"/><path d="${SYMBOL}" fill="${INK}"/></svg>\n`;
writeFileSync(new URL('app-icon.svg', OUT), rounded);
writeFileSync(new URL('favicon.svg', OUT), rounded);
writeFileSync(new URL('app-icon-square.svg', OUT), square);

const pw = await import(process.env.PW || 'playwright-core');
const chromium = pw.chromium ?? pw.default.chromium;
const browser = await chromium.launch({ executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
async function png(svg, size, name) {
  const page = await browser.newPage({ viewport: { width: 1100, height: 1100 }, deviceScaleFactor: 1 });
  await page.setContent(`<html><body style="margin:0;background:transparent">${svg.replace('width="256" height="256"', `width="${size}" height="${size}" style="display:block"`)}</body></html>`);
  const buf = await page.locator('svg').screenshot({ omitBackground: true });
  await page.close();
  if (name) writeFileSync(new URL(name, OUT), buf);
  return buf;
}
const ico = [];
for (const s of [16, 32, 48]) ico.push([s, await png(rounded, s, s === 32 ? 'favicon-32.png' : s === 16 ? 'favicon-16.png' : null)]);
await png(square, 180, 'apple-touch-icon.png');
await png(rounded, 192, 'icon-192.png');
await png(rounded, 512, 'icon-512.png');
await png(square, 512, 'icon-maskable-512.png');
await png(rounded, 1024, 'app-icon-1024.png');
await png(square, 1024, 'app-icon-square-1024.png');
await browser.close();
// PNG-in-ICO
const head = Buffer.alloc(6); head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(ico.length, 4);
let off = 6 + 16 * ico.length; const dirs = [];
for (const [s, buf] of ico) { const e = Buffer.alloc(16); e[0] = s; e[1] = s; e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(off, 12); off += buf.length; dirs.push(e); }
writeFileSync(new URL('favicon.ico', OUT), Buffer.concat([head, ...dirs, ...ico.map((x) => x[1])]));
writeFileSync(new URL('site.webmanifest', OUT), JSON.stringify({
  name: 'LivePop', short_name: 'LivePop', theme_color: LIME, background_color: '#FFFFFF', display: 'standalone',
  icons: [
    { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}, null, 2) + '\n');
writeFileSync(new URL('head.html', OUT), `<!-- LivePop favicon + app icon. Copy brand/* to your public root. -->
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="${LIME}">
`);
console.log('brand icons →', OUT.pathname);
