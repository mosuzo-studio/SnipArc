/* eslint-disable @typescript-eslint/no-require-imports */
// Run with node --test tools/verify-arrow-preview.cjs after npm run build.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const sharp = require('sharp');

// Sample the final unit of the shaft at 16x, aligned to the tangent at (256, 46).
// The solid tip must cover both corners of the taper, including its outer edge.
function jointMask(d, transform = '') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="192" viewBox="-1 -6 1 12">
    <g transform="rotate(-29) translate(-256 -46)">
      <path d="${d}" transform="${transform}"/>
    </g>
  </svg>`;
  return sharp(Buffer.from(svg)).extractChannel('alpha').raw().toBuffer();
}

const catalogs = fs.readdirSync('src/i18n/refresh').filter((name) => name.endsWith('.json'));
for (const locale of ['en', 'zh-cn', ...catalogs.map((name) => path.basename(name, '.json'))]) {
  test(`${locale} toolbar defaults to a clean tapered arrow`, async () => {
    const home = fs.readFileSync(path.join('dist', locale === 'en' ? '' : locale, 'index.html'), 'utf8');
    assert.equal(home.match(/data-shot-target="qr"/g)?.length, 1, 'only the toolbar icon opens the QR example');
    assert.doesNotMatch(home, /id="capture-tool-qr"/);
    const panel = home.match(/id="arrow-style-panel"[^>]*>([\s\S]*?)<\/figure>/)?.[1];
    assert(panel, 'missing inline style panel');
    const defaults = [...panel.matchAll(/<option\b[^>]*\bselected\b[^>]*>/g)].map(
      ([tag]) => tag.match(/value="([^"]+)"/)[1]
    );
    assert.deepEqual(defaults, ['none', 'tapered-arc', 'solid']);
    const uses = [...panel.matchAll(/<use\b[^>]*>/g)].map(([tag]) => tag);
    const glyph = (name, id) => {
      const use = uses.find((tag) => tag.includes('data-' + name));
      assert(use?.includes(`href="#${id}"`), `expected ${id} at ${name}`);
      const tag = panel.match(new RegExp(`<path\\b[^>]*id="${id}"[^>]*>`))[0];
      return jointMask(tag.match(/\sd="([^"]+)"/)[1], use.match(/transform="([^"]+)"/)?.[1]);
    };
    const [shaft, tip] = await Promise.all([glyph('shaft', 'shaft-tapered-arc'), glyph('end', 'tip-solid')]);
    assert(
      shaft.some((alpha) => alpha > 200),
      'joint sample missed the shaft'
    );
    assert(
      shaft.every((alpha, i) => alpha <= 200 || tip[i] > 200),
      'shaft protrudes through the arrowhead'
    );
  });
}
