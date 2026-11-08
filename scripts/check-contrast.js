// Checks every text and background pair listed in each theme's pairs.json,
// in light and dark mode, against WCAG 2.2 contrast minimums (1.4.3, 1.4.11).
// Run after the build. Fails if any pair falls short.

import { readdirSync, existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const themesDir = join(root, 'tokens/themes');

function luminance(hex) {
  const n = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(n.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

// json/flat output uses kebab-case names: color.text.default becomes color-text-default.
const key = (path) => path.replace(/\./g, '-');

let failures = 0;
for (const theme of readdirSync(themesDir)) {
  const pairsFile = join(themesDir, theme, 'pairs.json');
  if (!existsSync(pairsFile)) continue;
  const { pairs } = JSON.parse(readFileSync(pairsFile, 'utf8'));

  for (const mode of ['light', 'dark']) {
    const built = join(root, 'build/json', `${theme}-${mode}.json`);
    if (!existsSync(built)) continue;
    const tokens = JSON.parse(readFileSync(built, 'utf8'));

    for (const [fg, bg, min] of pairs) {
      const a = tokens[key(fg)];
      const b = tokens[key(bg)];
      if (!a || !b) {
        console.log(`MISSING  ${theme} ${mode}: ${fg} on ${bg}`);
        failures++;
        continue;
      }
      const r = ratio(a, b);
      const ok = r >= min;
      if (!ok) failures++;
      console.log(`${ok ? 'pass' : 'FAIL'}  ${theme} ${mode}: ${fg} on ${bg} = ${r.toFixed(2)}:1 (needs ${min}:1)`);
    }
  }
}

if (failures) {
  console.error(`\n${failures} pair(s) failed.`);
  process.exit(1);
}
console.log('\nEvery pair meets its contrast minimum.');
