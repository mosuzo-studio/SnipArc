/* eslint-disable @typescript-eslint/no-require-imports */
// Integration checks against production output. Run after npm run build.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const read = (route) => fs.readFileSync(path.join('dist', route, 'index.html'), 'utf8');
let pages = 0;
let links = 0;
const locales = ['en', 'zh-cn', 'zh-tw', 'ja', 'pt-br', 'es', 'de', 'fr', 'it', 'ko', 'ru', 'ar', 'nl', 'pl', 'sv'];
for (const locale of locales) {
  const prefix = locale === 'en' ? '' : locale + '/';
  const hasBilingualReleaseNotes = locale === 'en' || locale === 'zh-cn';
  for (const route of [
    '',
    'download',
    'versions',
    'faq',
    'about',
    'contact',
    'changelog',
    'terms',
    'guide',
    'guide/shortcuts',
    'guide/troubleshooting',
  ]) {
    const current = prefix + route;
    const html = read(current);
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `${current}: single h1`);
    const htmlTag = html.match(/<html\b[^>]*>/)?.[0] || '';
    assert(htmlTag.includes('lang="' + locale + '"'), current + ': document locale');
    assert(htmlTag.includes('dir="' + (locale === 'ar' ? 'rtl' : 'ltr') + '"'), current + ': reading direction');
    assert(html.includes('v3-refresh'), `${current}: shared styling`);
    assert(!html.includes('TBD_SNIPARC_STORE_ID'), `${current}: store placeholder`);
    assert(!/SnipX(?!\.exe)/.test(html), `${current}: old brand`);
    assert(!/snipx\.mosuzo\.com/i.test(html), `${current}: old domain`);
    assert(html.includes('data-v3-studio-trigger'), `${current}: studio menu trigger`);
    assert(html.includes('https://github.com/mosuzo-studio/SnipArc'), `${current}: SnipArc GitHub destination`);
    assert(html.includes('https://sniparc.mosuzo.com'), `${current}: production canonical domain`);
    const header = html.match(/<header[\s\S]*?<\/header>/)?.[0] || '';
    const languageMenu = header.match(/<div class="v3-lang-menu"[^>]*>[\s\S]*?<\/div>/)?.[0] || '';
    assert.equal((languageMenu.match(/<a\b/g) || []).length, 15, current + ': language links');
    assert(!header.includes('data-menu-behavior="click"'), current + ': hover enabled');
    assert.equal((header.match(/class="v3-navlink"/g) || []).length, 3, `${current}: primary navigation`);
    for (const match of html.matchAll(/href="([^"?#]*)(?:\?[^"#]*)?(?:#([^"]+))?"/g)) {
      const pathname = match[1];
      if ((!pathname.startsWith('/') && pathname !== '') || pathname.startsWith('//')) continue;
      const target = pathname ? pathname.replace(/^\//, '').replace(/\/$/, '') : current;
      let targetFile = path.join('dist', target);
      if (!path.extname(targetFile) || (fs.existsSync(targetFile) && fs.statSync(targetFile).isDirectory())) {
        targetFile = path.join(targetFile, 'index.html');
      }
      assert(fs.existsSync(targetFile), `${current}: missing target ${targetFile}`);
      if (match[2] && targetFile.endsWith('.html')) {
        assert(
          fs.readFileSync(targetFile, 'utf8').includes(`id="${match[2]}"`),
          `${current}: missing fragment ${match[0]}`
        );
      }
      links++;
    }
    for (const match of html.matchAll(/<img[^>]+src="([^"]+)"/g)) {
      if (match[1].startsWith('/')) assert(fs.existsSync(path.join('dist', match[1])), `${current}: missing image`);
    }
    pages++;
  }
  const changelog = read(prefix + 'changelog');
  const releaseSection = (version) => {
    const id = version.replaceAll('.', '');
    return changelog.split(`<h2 id="${id}">${version}</h2>`)[1]?.split('<h2')[0];
  };
  if (hasBilingualReleaseNotes) {
    const release847 = releaseSection('v8.4.7');
    assert(release847?.includes('>2026-12-30</time>'), locale + ': v8.4.7 release date');
    assert(
      release847.includes('href="https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.7"'),
      locale + ': v8.4.7 download'
    );
    assert.equal((release847.match(/<a\b/g) || []).length, 1, locale + ': one v8.4.7 download link');
    assert(!release847.includes('**'), locale + ': v8.4.7 emphasis rendered');
    for (const label of ['Windows', 'macOS', 'Linux', 'X11', 'Wayland', 'Ctrl+Shift+S', '⇧⌘S']) {
      assert(release847.includes(label), locale + ': v8.4.7 coverage of ' + label);
    }
  }
  const release846 = releaseSection('v8.4.6');
  assert(release846?.includes('>2026-12-20</time>'), locale + ': v8.4.6 release date');
  assert(
    release846.includes('href="https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.6"'),
    locale + ': v8.4.6 download'
  );
  assert.equal((release846.match(/<a\b/g) || []).length, 1, locale + ': one v8.4.6 download link');
  assert(!release846.includes('**'), locale + ': v8.4.6 emphasis rendered');
  for (const platform of ['Windows', 'macOS', 'Linux', 'X11', 'Wayland']) {
    assert(release846.includes(platform), locale + ': v8.4.6 coverage of ' + platform);
  }
  for (const version of ['v8.4.5', 'v8.4.4']) {
    const section = releaseSection(version);
    assert(section, locale + ': changelog section for ' + version);
    const showDownloadRow = locale !== 'zh-cn';
    for (const id of ['windows-download', 'macos', 'linux']) {
      assert.equal(
        section.includes(`href="/${prefix}download#${id}"`),
        showDownloadRow,
        locale + ': ' + version + ' ' + id
      );
    }
    assert.equal(
      section.includes('https://github.com/mosuzo-studio/SnipArc/releases/tag/' + version),
      showDownloadRow,
      locale + ': release link for ' + version
    );
  }
  const release845 = releaseSection('v8.4.5');
  for (const issue of [3, 4]) {
    assert(
      release845.includes(`https://github.com/mosuzo-studio/SnipArc/issues/${issue}`),
      prefix + ': v8.4.5 issue ' + issue
    );
  }
  if (locale === 'zh-cn') {
    assert(
      /v8\.4\.2 — SnipArc 首次支持 Linux<\/h2><time[^>]*>2026-12-05<\/time>/.test(changelog),
      'Linux milestone and date'
    );
  }
  const release843 = releaseSection('v8.4.3');
  assert.equal(Boolean(release843), hasBilingualReleaseNotes, prefix + ': v8.4.3 changelog scope');
  if (release843) {
    assert(release843.includes('https://github.com/mosuzo-studio/SnipArc/issues/2'), prefix + ': v8.4.3 Issue #2 link');
    assert(
      release843.includes('https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.3'),
      prefix + ': v8.4.3 release link'
    );
  }
  assert.equal(changelog.includes('id="v842"'), hasBilingualReleaseNotes, prefix + ': v8.4.2 changelog scope');
  for (const version of ['8.4.1', '8.4.0', '8.3.0', '8.2.0', '7.20.8']) {
    assert(changelog.includes('v' + version), prefix + ': release ' + version);
  }
  const terms = read(prefix + 'terms');
  assert.equal((terms.match(/<h3\b/g) || []).length, 9, prefix + ': license sections');
  const home = read(prefix);
  const hero = home.match(/<img[^>]+fetchpriority="high"[^>]*>/)?.[0] || '';
  assert(hero.includes('loading="eager"') && hero.includes('srcset='), prefix + ': responsive priority image');
  const deferred = [...home.matchAll(/<img[^>]+fetchpriority="low"[^>]*>/g)].map(([image]) => image);
  assert.equal(deferred.length, 3, prefix + ': alternate previews');
  assert.deepEqual(
    [...home.matchAll(/<label\b[^>]*\bfor="snip-preview-([^"]+)"/g)].map(([, id]) => id),
    ['annotate', 'ocr', 'scrolling', 'editor'],
    prefix + ': screenshot preview order'
  );
  assert(
    deferred.every((image) => image.includes('data-srcset=') && !/\ssrc(?:set)?=/.test(image)),
    prefix + ': alternate previews only load when selected'
  );
  const shots = [...home.matchAll(/<a\b[^>]*data-snip-shot="([^"]+)"[^>]*>\s*(<img\b[^>]*>)/g)];
  const shotIds = shots.map(([, id]) => id);
  assert.deepEqual(
    shotIds,
    ['qr', 'ai', 'capture', 'pin', 'long', 'customize', 'formula'],
    locale + ': screenshot gallery'
  );
  assert(home.includes('id="snip-shot-viewer"'), locale + ': screenshot viewer');
  if (locale !== 'en' && locale !== 'zh-cn') {
    const catalog = JSON.parse(fs.readFileSync(path.join('src/i18n/refresh', locale + '.json'), 'utf8'));
    for (const key of [
      'SnipArc in action',
      'QR & barcode scanning',
      'Toolbar customization',
      'LaTeX formulas',
      'Tapered arc',
      'Number style',
      'Show more emoji',
      'Enlarge screenshot',
      'Next screenshot',
    ]) {
      const translation = catalog[key];
      assert(translation && home.includes(translation.replaceAll('&', '&amp;')), locale + ': localized ' + key);
    }
  }
  const captureLocale = locale.startsWith('zh-') ? 'zh-cn' : 'en';
  const formulaLocale = ['zh-cn', 'zh-tw', 'ja', 'ko', 'ar'].includes(locale) ? locale : 'en';
  for (const [link, id, img] of shots) {
    const original = link.match(/href="([^"]+)"/)?.[1];
    const expected = id === 'customize' ? locale : id === 'formula' ? formulaLocale : captureLocale;
    assert(original?.includes('.' + expected + '.'), locale + ': localized original for ' + id);
    assert(
      img.includes('loading="lazy"') && img.includes('srcset=') && /alt="[^"]+"/.test(img),
      locale + ': responsive image for ' + id
    );
  }
  for (const [, target] of home.matchAll(/<a\b[^>]*data-shot-target="([^"]+)"/g)) {
    assert(shotIds.includes(target), locale + ': toolbar screenshot for ' + target);
  }
  const rows = [...home.matchAll(/<div class="primary-row"[^>]*>([\s\S]*?)<\/div>\s*<\/div>\s*<\/div>/g)];
  assert.equal(rows.length, 2, locale + ': Classic and Full toolbars');
  const [classic, full] = rows.map(([, row]) => row);
  assert(!classic.includes('#capture-icon-qr'), locale + ': Classic toolbar excludes scanning');
  const fullIcons = [...full.matchAll(/#capture-icon-([\w-]+)/g)].map(([, id]) => id);
  const scan = fullIcons.indexOf('qr');
  assert.deepEqual(fullIcons.slice(scan - 1, scan + 2), ['translate', 'qr', 'scroll'], locale + ': scan button order');
  assert(full.includes('data-shot-target="qr"'), locale + ': scan example');
  assert.equal((home.match(/data-arrow-preset=/g) || []).length, 4, locale + ': arrow presets');
  assert.equal(
    (home.match(/class="step-style"[^>]*>[\s\S]*?<\/select>/)?.[0].match(/<option\b/g) || []).length,
    7,
    locale + ': step styles'
  );
  const download = read(prefix + 'download');
  assert(
    download.includes('https://github.com/mosuzo-studio/SnipArc/releases'),
    `${prefix}: confirmed release destination`
  );
  assert(!download.includes('apps.microsoft.com'), `${prefix}: unverified store listing hidden`);
  assert(download.includes('id="windows-download"'), `${prefix}: Windows download section`);
  assert(download.includes('id="macos"'), `${prefix}: macOS download section`);
  assert(download.includes('macOS 15.0') && download.includes('Intel') && download.includes('Apple Silicon'));
  for (const kind of ['setup', 'portable', 'mac']) {
    if (kind !== 'portable')
      assert(home.includes(`data-release-asset="${kind}"`), `${prefix}: home download link for ${kind}`);
    assert(download.includes(`data-release-asset="${kind}"`), `${prefix}: download page link for ${kind}`);
  }
  const backupUrl = 'https://pan.quark.cn/s/2674f3736e50';
  const appImageUrl =
    /^https:\/\/github\.com\/mosuzo-studio\/SnipArc\/releases\/download\/v?[\d.]+\/SnipArc-[\d.]+-linux-x86_64\.AppImage$/;
  assert(download.includes('id="linux"') && download.includes('x86_64 AppImage'), prefix + ': Linux download section');
  assert(download.includes('href="#backup-download"'), prefix + ': backup download jump link');
  for (const html of [home, download]) {
    assert(html.includes(`href="${backupUrl}"`), prefix + ': version-independent Quark Drive backup link');
    for (const [link] of html.matchAll(/<a\b[^>]*data-release-asset="[^"]+"[^>]*>/g)) {
      const version = link.match(/\/releases\/download\/v?(\d+\.\d+\.\d+)\//)?.[1];
      assert(
        version && version.localeCompare('8.4.7', 'en', { numeric: true }) >= 0,
        `${locale}: expected v8.4.7 or later, got ${link.match(/href="([^"]+)"/)?.[1]}`
      );
    }
    const appImageHref = html.match(/<a\b[^>]*href="([^"]+)"[^>]*data-release-asset="linux"/)?.[1];
    assert(appImageUrl.test(appImageHref), prefix + ': AppImage link');
  }
  assert(download.includes('href="/ja/download"'), prefix + ': localized download links');
  const shortcuts = read(prefix + 'guide/shortcuts');
  assert.equal((shortcuts.match(/<tr\b[^>]*\sdata-shortcut-row\b/g) || []).length, 6, `${prefix}: shortcut rows`);
  assert(shortcuts.includes('sx-shortcut-search'), `${prefix}: searchable shortcuts`);
  assert(shortcuts.includes('href="/ja/guide/shortcuts"'), prefix + ': localized shortcut links');
  const help = read(prefix + 'faq');
  for (const route of ['guide', 'guide/shortcuts', 'guide/troubleshooting'])
    assert(help.includes(`href="/${prefix}${route}"`), `${prefix}: help entry ${route}`);
}
console.log(JSON.stringify({ pagesChecked: pages, localLinksChecked: links, locales: locales.length }, null, 2));
