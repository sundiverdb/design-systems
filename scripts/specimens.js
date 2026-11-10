// Draws specimen images (SVG) from the built tokens, so the Markdown docs
// show real colors, type and spacing in Obsidian and on GitHub.
// Runs after the build. Output: docs/images/. Never edit those files by hand.

import { readdirSync, existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const built = join(root, 'build/json');
const out = join(root, 'docs/images');
mkdirSync(out, { recursive: true });

const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function lum(hex) {
  const n = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(n.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
// Readable label color on any swatch.
const ink = (bg) => (ratio('#111418', bg) >= ratio('#ffffff', bg) ? '#111418' : '#ffffff');

function svg(width, height, title, desc, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="t d">
<title id="t">${esc(title)}</title>
<desc id="d">${esc(desc)}</desc>
<rect width="100%" height="100%" fill="#ffffff"/>
<g font-family="${FONT}">
${body}
</g>
</svg>
`;
}

const load = (name) => JSON.parse(readFileSync(join(built, name), 'utf8'));
const themes = [...new Set(readdirSync(built).map((f) => f.replace(/-(light|dark)\.json$/, '')))];

// 1. Core palette, from the first theme's light build (the palette is shared).
{
  const t = load(`${themes[0]}-light.json`);
  const families = {};
  for (const [k, v] of Object.entries(t)) {
    const m = k.match(/^color-(blue|slate|neutral|green|amber|red)-(\d+)$/);
    if (m) (families[m[1]] ||= []).push([m[2], v]);
  }
  const W = 120, H = 72, top = 40;
  let y = top, body = `<text x="24" y="28" font-size="18" font-weight="700" fill="#111418">Core palette</text>`;
  let maxCols = 0;
  for (const [fam, steps] of Object.entries(families)) {
    steps.sort((a, b) => +a[0] - +b[0]);
    maxCols = Math.max(maxCols, steps.length);
    body += `\n<text x="24" y="${y + 40}" font-size="14" font-weight="600" fill="#333a45">${fam}</text>`;
    steps.forEach(([step, hex], i) => {
      const x = 110 + i * (W + 8);
      body += `\n<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="8" fill="${hex}" stroke="#d6dae1"/>`;
      body += `\n<text x="${x + 10}" y="${y + 28}" font-size="14" font-weight="600" fill="${ink(hex)}">${step}</text>`;
      body += `\n<text x="${x + 10}" y="${y + 52}" font-size="12" fill="${ink(hex)}">${hex.toUpperCase()}</text>`;
    });
    y += H + 12;
  }
  const desc = Object.entries(families).map(([f, s]) => `${f}: ${s.map(([n, h]) => `${n} ${h}`).join(', ')}`).join('. ');
  writeFileSync(join(out, 'core-palette.svg'), svg(110 + maxCols * (W + 8) + 16, y + 12, 'Core palette', desc, body));
}

// 2. Per theme: semantic colors and status tones, light and dark side by side.
for (const theme of themes) {
  const modes = ['light', 'dark'].filter((m) => existsSync(join(built, `${theme}-${m}.json`)));
  const data = Object.fromEntries(modes.map((m) => [m, load(`${theme}-${m}.json`)]));

  const panel = (mode, x) => {
    const t = data[mode];
    const bg = t['color-background'], surface = t['color-surface'];
    const text = t['color-text-default'], muted = t['color-text-muted'];
    const w = 440;
    let s = `<rect x="${x}" y="48" width="${w}" height="452" rx="12" fill="${bg}" stroke="#d6dae1"/>`;
    s += `\n<text x="${x + 24}" y="84" font-size="13" font-weight="600" fill="${muted}">${mode.toUpperCase()} MODE</text>`;
    s += `\n<rect x="${x + 24}" y="100" width="${w - 48}" height="172" rx="10" fill="${surface}"/>`;
    s += `\n<text x="${x + 44}" y="136" font-size="20" font-weight="700" fill="${text}">Log a migraine</text>`;
    s += `\n<text x="${x + 44}" y="162" font-size="14" fill="${muted}">Muted text: how long it lasted, and what helped.</text>`;
    s += `\n<rect x="${x + 44}" y="186" width="148" height="44" rx="8" fill="${t['color-action-primary']}"/>`;
    s += `\n<text x="${x + 118}" y="214" font-size="15" font-weight="600" text-anchor="middle" fill="${t['color-action-on-primary']}">Save entry</text>`;
    s += `\n<rect x="${x + 204}" y="186" width="148" height="44" rx="8" fill="none" stroke="${t['color-action-secondary']}" stroke-width="2"/>`;
    s += `\n<text x="${x + 278}" y="214" font-size="15" font-weight="600" text-anchor="middle" fill="${t['color-action-secondary']}">Add a note</text>`;
    s += `\n<text x="${x + 44}" y="256" font-size="14" font-weight="600" text-decoration="underline" fill="${t['color-action-primary']}">View history</text>`;

    const tones = ['good', 'warn', 'alert', 'info', 'neutral'];
    const words = { good: 'Mild', warn: 'Moderate', alert: 'Severe', info: 'Synced', neutral: 'No data' };
    tones.forEach((tone, i) => {
      const yy = 292 + i * 40;
      const tb = t[`color-status-${tone}-bg`], tf = t[`color-status-${tone}-fg`];
      s += `\n<rect x="${x + 24}" y="${yy}" width="${w - 48}" height="32" rx="6" fill="${tb}"/>`;
      s += `\n<text x="${x + 40}" y="${yy + 21}" font-size="14" font-weight="600" fill="${tf}">${tone}: ${words[tone]}</text>`;
      s += `\n<text x="${x + w - 40}" y="${yy + 21}" font-size="12" text-anchor="end" fill="${tf}">${ratio(tf, tb).toFixed(1)}:1</text>`;
    });
    return s;
  };

  const width = 24 + modes.length * 456 + 8;
  let body = `<text x="24" y="30" font-size="18" font-weight="700" fill="#111418">${theme}: semantic colors in use</text>`;
  modes.forEach((m, i) => { body += '\n' + panel(m, 24 + i * 456); });
  const desc = modes.map((m) => {
    const t = data[m];
    return `${m} mode: background ${t['color-background']}, surface ${t['color-surface']}, text ${t['color-text-default']}, muted text ${t['color-text-muted']}, primary button ${t['color-action-primary']} with ${t['color-action-on-primary']} text (${ratio(t['color-action-on-primary'], t['color-action-primary']).toFixed(1)}:1), secondary ${t['color-action-secondary']}, status tones good, warn, alert, info and neutral each shown with their contrast ratio`;
  }).join('. ');
  writeFileSync(join(out, `${theme}-colors.svg`), svg(width, 520, `${theme} semantic colors in light and dark mode`, desc, body));
}

// 3. Type scale and spacing, from the shared core.
{
  const t = load(`${themes[0]}-light.json`);
  const sizes = Object.entries(t).filter(([k]) => k.startsWith('font-size-')).map(([k, v]) => [k.replace('font-size-', ''), parseFloat(v)]).sort((a, b) => a[1] - b[1]);
  let y = 56, body = `<text x="24" y="30" font-size="18" font-weight="700" fill="#111418">Type scale</text>`;
  for (const [name, px] of sizes) {
    y += px * 1.4 + 10;
    body += `\n<text x="24" y="${y}" font-size="12" fill="#4a5260">${name} · ${px}px</text>`;
    body += `\n<text x="140" y="${y}" font-size="${px}" fill="#1a1e24"${px >= 20 ? ' font-weight="700"' : ''}>Track what helps, and what doesn't.</text>`;
  }
  writeFileSync(join(out, 'core-type.svg'), svg(820, y + 24, 'Type scale', sizes.map(([n, p]) => `${n} ${p}px`).join(', ') + '. Body text never goes below 16px.', body));

  const space = Object.entries(t).filter(([k]) => /^space-\d+$/.test(k)).map(([k, v]) => [k.replace('space-', ''), parseFloat(v)]).sort((a, b) => a[1] - b[1]);
  let sy = 44, sb = `<text x="24" y="30" font-size="18" font-weight="700" fill="#111418">Spacing (4-point scale)</text>`;
  for (const [name, px] of space) {
    sb += `\n<text x="24" y="${sy + 16}" font-size="13" fill="#4a5260">space-${name}</text>`;
    sb += `\n<text x="110" y="${sy + 16}" font-size="13" fill="#4a5260">${px}px</text>`;
    sb += `\n<rect x="170" y="${sy + 4}" width="${Math.max(px * 4, 1)}" height="16" rx="3" fill="#2d5da6"/>`;
    sy += 28;
  }
  sb += `\n<text x="24" y="${sy + 24}" font-size="13" fill="#4a5260">Bars are drawn at 4x scale.</text>`;
  writeFileSync(join(out, 'core-spacing.svg'), svg(460, sy + 40, 'Spacing scale', space.map(([n, p]) => `space-${n} ${p}px`).join(', '), sb));
}

console.log(`Specimens written to docs/images for: ${themes.join(', ')}`);
