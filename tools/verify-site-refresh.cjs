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
    assert(
      html.includes('https://github.com/mosuzo-studio/SnipArc'),
      `${current}: SnipArc GitHub destination`
    );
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
  const release845 = changelog.split('<h2 id="v845">')[1]?.split('<h2')[0];
  assert(release845, prefix + ': v8.4.5 changelog section');
  for (const id of ['windows-download', 'macos', 'linux']) {
    assert(release845.includes(`href="/${prefix}download#${id}"`), prefix + ': v8.4.5 download for ' + id);
  }
  for (const issue of [3, 4]) {
    assert(release845.includes(`https://github.com/mosuzo-studio/SnipArc/issues/${issue}`), prefix + ': v8.4.5 issue ' + issue);
  }
  assert(release845.includes('https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.5'), prefix + ': v8.4.5 release');
  const release844 = changelog.split('<h2 id="v844">')[1]?.split('<h2')[0];
  assert(release844, prefix + ': v8.4.4 changelog section');
  for (const id of ['windows-download', 'macos', 'linux']) {
    assert(release844.includes(`href="/${prefix}download#${id}"`), prefix + ': v8.4.4 download for ' + id);
  }
  assert(
    release844.includes('https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.4'),
    prefix + ': v8.4.4 release link'
  );
  const latest = changelog.split('<h2 id="v843">')[1]?.split('<h2')[0];
  assert.equal(Boolean(latest), hasBilingualReleaseNotes, prefix + ': v8.4.3 changelog scope');
  if (latest) {
    assert(latest.includes('https://github.com/mosuzo-studio/SnipArc/issues/2'), prefix + ': v8.4.3 Issue #2 link');
    assert(latest.includes('https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.3'), prefix + ': v8.4.3 release link');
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
  assert(deferred.every((image) => image.includes('data-srcset=') && !/\ssrc(?:set)?=/.test(image)), prefix + ': alternate previews only load when selected');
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
    if (kind !== 'portable') assert(home.includes(`data-release-asset="${kind}"`), `${prefix}: home download link for ${kind}`);
    assert(download.includes(`data-release-asset="${kind}"`), `${prefix}: download page link for ${kind}`);
  }
  const backupUrl = 'https://pan.quark.cn/s/2674f3736e50';
  const appImageUrl = /^https:\/\/github\.com\/mosuzo-studio\/SnipArc\/releases\/download\/v?[\d.]+\/SnipArc-[\d.]+-linux-x86_64\.AppImage$/;
  assert(download.includes('id="linux"') && download.includes('x86_64 AppImage'), prefix + ': Linux download section');
  assert(download.includes('href="#backup-download"'), prefix + ': backup download jump link');
  for (const html of [home, download]) {
    assert(html.includes(`href="${backupUrl}"`), prefix + ': version-independent Quark Drive backup link');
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
