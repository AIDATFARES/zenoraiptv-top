/**
 * Builds the Zenora IPTV brand files (run with: npm run assets).
 * Mark: a dark Z with a small sand play triangle on a rose rounded tile.
 * Outputs: public/brand/*, src/app/icon.svg, apple-icon.png, favicon.ico,
 * public/og/zenora-share.png and public/images/blog/*.webp
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);

const C = { ink: '#0b2230', panel: '#10303f', panel2: '#14384a', line: '#24495c', rose: '#f0708f', sand: '#e6d2a8', text: '#f3efe8', muted: '#9db4c0' };
const FONT = 'Libre Franklin, Segoe UI, Arial, sans-serif';

const markInner = () => `
  <rect width="64" height="64" rx="14" fill="${C.rose}"/>
  <path d="M16 18h32v7L26 43h22v7H16v-7l22-18H16z" fill="${C.ink}"/>
  <circle cx="48" cy="17" r="4.5" fill="${C.sand}"/>`;

const markSvg = (size = 64) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">${markInner()}</svg>`;

const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="64" viewBox="0 0 260 64">
  <g>${markInner()}</g>
  <text x="76" y="43" font-family="${FONT}" font-size="30" font-weight="700" fill="${C.text}">Zenora</text>
  <rect x="190" y="18" width="62" height="30" rx="6" fill="${C.rose}"/>
  <text x="221" y="40" text-anchor="middle" font-family="${FONT}" font-size="20" font-weight="700" fill="${C.ink}">IPTV</text>
</svg>`;

function pngToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2); e.writeUInt8(0, 3); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

const esc = (t) => t.replace(/&/g, '&amp;');

/** Flat cover: title on petrol blue with a rose bar and a sand disc. */
function coverSvg(w, h, kicker, lines) {
  const tspans = lines.map((l, i) => `<tspan x="70" dy="${i === 0 ? 0 : 66}">${esc(l)}</tspan>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="${C.ink}"/>
  <rect x="${w - 330}" y="0" width="330" height="${h}" fill="${C.panel}"/>
  <circle cx="${w - 165}" cy="${h / 2}" r="110" fill="${C.sand}"/>
  <path d="M${w - 190} ${h / 2 - 50}l90 50-90 50z" fill="${C.ink}"/>
  <rect x="70" y="${h / 2 - 150}" width="64" height="8" rx="4" fill="${C.rose}"/>
  <text x="70" y="${h / 2 - 100}" font-family="${FONT}" font-size="26" font-weight="600" fill="${C.rose}" letter-spacing="2">${esc(kicker)}</text>
  <text x="70" y="${h / 2 - 20}" font-family="${FONT}" font-size="60" font-weight="700" fill="${C.text}">${tspans}</text>
  <text x="70" y="${h - 60}" font-family="${FONT}" font-size="28" font-weight="600" fill="${C.muted}">Zenora IPTV</text>
</svg>`;
}

/** Figure: labelled rows. */
function figureSvg(title, rows) {
  const w = 1200, h = 140 + rows.length * 92;
  const items = rows.map((r, i) => {
    const y = 120 + i * 92;
    return `<rect x="60" y="${y}" width="1080" height="72" rx="10" fill="${C.panel2}"/>
    <rect x="60" y="${y}" width="10" height="72" rx="5" fill="${C.rose}"/>
    <text x="96" y="${y + 33}" font-family="${FONT}" font-size="25" font-weight="600" fill="${C.text}">${esc(r[0])}</text>
    <text x="96" y="${y + 58}" font-family="${FONT}" font-size="20" fill="${C.muted}">${esc(r[1])}</text>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" rx="16" fill="${C.ink}"/>
  <text x="60" y="70" font-family="${FONT}" font-size="32" font-weight="700" fill="${C.sand}">${esc(title)}</text>
  ${items}
</svg>`;
}

const png = (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();

async function main() {
  await mkdir(out('public/brand'), { recursive: true });
  await mkdir(out('public/og'), { recursive: true });
  await mkdir(out('public/images/blog'), { recursive: true });

  await writeFile(out('public/brand/zenora-mark.svg'), markSvg());
  await writeFile(out('public/brand/zenora-logo.svg'), logoSvg);
  await writeFile(out('src/app/icon.svg'), markSvg());
  await writeFile(out('src/app/apple-icon.png'), await png(markSvg(), 180));
  await writeFile(out('public/brand/zenora-icon-192.png'), await png(markSvg(), 192));
  await writeFile(out('public/brand/zenora-icon-512.png'), await png(markSvg(), 512));
  await writeFile(out('src/app/favicon.ico'), pngToIco([{ size: 32, buf: await png(markSvg(), 32) }, { size: 48, buf: await png(markSvg(), 48) }]));

  const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="${C.ink}"/>
    <rect x="830" width="370" height="630" fill="${C.panel}"/>
    <circle cx="1015" cy="315" r="120" fill="${C.sand}"/><path d="M990 255l100 60-100 60z" fill="${C.ink}"/>
    <g transform="translate(80 90) scale(1.6)">${markInner()}</g>
    <text x="80" y="300" font-family="${FONT}" font-size="84" font-weight="700" fill="${C.text}">Zenora IPTV</text>
    <text x="80" y="372" font-family="${FONT}" font-size="38" font-weight="600" fill="${C.rose}">The best IPTV subscription</text>
    <text x="80" y="440" font-family="${FONT}" font-size="30" fill="${C.muted}">50,000+ channels · 200,000+ VOD · 4K · free trial</text>
    <rect x="80" y="490" width="250" height="52" rx="10" fill="${C.rose}"/>
    <text x="205" y="525" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="700" fill="${C.ink}">zenoraiptv.top</text>
  </svg>`;
  await sharp(Buffer.from(og)).png().toFile(out('public/og/zenora-share.png'));

  const webp = (svg, file) => sharp(Buffer.from(svg)).webp({ quality: 92 }).toFile(out('public/images/blog', file));
  await webp(coverSvg(1200, 800, 'IPTV PLAN GUIDE', ['Choosing an', 'IPTV plan']), 'zn-cover-choose-plan.webp');
  await webp(coverSvg(1200, 800, 'FIX GUIDE', ['Ending IPTV', 'buffering']), 'zn-cover-fix-buffering.webp');
  await webp(figureSvg('How many screens do you need?', [
    ['1 screen', 'A single viewer on one TV or phone at a time'],
    ['2 screens', 'A couple or two rooms, priced 10% under two single plans'],
    ['3 screens', 'A full house: lounge, bedroom and a tablet in use together'],
  ]), 'zn-fig-screens.webp');
  await webp(figureSvg('The three places buffering starts', [
    ['1. The connection', 'Evening speed drops, or Wi-Fi that is too far from the router'],
    ['2. The device', 'A full stick, an ageing box or an app that needs a restart'],
    ['3. The channel', 'One stream with its own fault that a restart will not cure'],
  ]), 'zn-fig-buffering.webp');
  console.log('assets done');
}
main();
