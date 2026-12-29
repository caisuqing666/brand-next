import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import matter from 'gray-matter';

const base = new URL(process.argv[2] || 'http://127.0.0.1:3468/');
assert.ok(['localhost', '127.0.0.1'].includes(base.hostname));
const queue = new Set(['/']);
const pages = new Map();
const media = new Set();
const errors = [];
const get = (path, options) => fetch(new URL(path, base), {redirect:'manual', ...options});
for (const path of queue) {
  const response = await get(path);
  if (response.status !== 200) {
    errors.push(path + ' returned ' + response.status);
    continue;
  }
  const html = (await response.text()).split('</body>')[0];
  pages.set(path, html);
  const nav = html.match(/<nav aria-label="主导航">(.*?)<\/nav>/s)?.[1] || '';
  assert.deepEqual(Array.from(nav.matchAll(/href="([^"]+)"/g), m=>m[1]),
    ['/novel','/walks','/films','/about'], path);
  for (const [, url] of html.matchAll(/<a\b[^>]*?href="(\/[^"]*)"/g)) {
    const target = new URL(url, base);
    if (target.origin !== base.origin || target.pathname.includes('.')) continue;
    if (/^\/(tools|library)(\/|$)/.test(target.pathname)) {
      errors.push(path + ' links to ' + url);
    } else {
      queue.add(target.pathname);
    }
  }
  for (const [, asset] of html.matchAll(/(?:src|poster)="(\/stories\/[^"]+)"/g)) media.add(asset);
}
console.log(pages.size, 'pages', media.size, 'assets');
assert.deepEqual(errors, []);
for (const legacy of ['/tools', '/library']) {
  assert.equal(queue.has(legacy), false);
  assert.equal((await get(legacy)).status, 200, legacy);
}
for (const path of ['/novel', '/novel/dinner', '/novel/eighth-trip', '/archive', '/garden', '/practice', '/walks', '/films']) {
  assert.ok(pages.has(path), path);
}
for (const [path, html] of pages) {
  if (!path.startsWith('/novel/')) continue;
  const { content } = matter(readFileSync('content' + path + '.md', 'utf8'));
  const original = content.trim().split(/\r?\n\s*\r?\n/);
  const article = html.match(/<div class="sr-prose">(.*?)<\/div>/s)[1];
  const rendered = Array.from(article.matchAll(/<p>(.*?)<\/p>|<hr\s*\/?>/gs), m =>
    m[1]?.replaceAll('&quot;', '"').replaceAll('&#x27;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&') ?? '＊');
  assert.deepEqual(rendered, original, path);
}
assert.match(pages.get('/novel/dinner'), /<a [^>]*rel="next"[^>]*href="\/novel\/eighth-trip"/);
assert.match(pages.get('/novel/eighth-trip'), /<a [^>]*rel="prev"[^>]*href="\/novel\/dinner"/);
assert.equal((await get('/novel/missing-chapter')).status, 404);
for (const video of ['walk', 'coat', 'wish']) {
  for (const ext of ['mp4', 'vtt']) assert.ok(media.has('/stories/' + video + '.' + ext));
}
for (const asset of media) {
  const res = await get(asset, {headers:{Range:'bytes=0-15'}});
  assert.equal(res.status, 206, asset);
  assert.equal((await res.arrayBuffer()).byteLength, 16);
  if (asset.endsWith('.vtt')) assert.match(res.headers.get('content-type'), /^text\/vtt/);
}
const sitemap = await (await get('/sitemap.xml')).text();
assert.doesNotMatch(sitemap, /\/(library|tools)\b/);
for (const path of queue) if (path.startsWith('/novel/')) assert.ok(sitemap.includes(path + '</loc>'));
console.log('Reading, archive, sitemap and media checks passed');
