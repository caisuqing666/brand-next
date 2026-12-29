import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(path, 'utf8');
const home = read('app/page.tsx');
const layout = read('app/layout.tsx');
const masthead = read('app/components/Masthead.tsx');
const css = read('app/reading.css');

assert.match(layout, /<Masthead \/>/);
assert.match(layout, /href="\/archive"/);
assert.deepEqual(Array.from(masthead.matchAll(/\['(\/\w+)', '([^']+)'\]/g), match => match.slice(1)), [
  ['/novel', '小说'], ['/walks', '散步随想'], ['/films', '小美好'], ['/about', '关于'],
]);
assert.doesNotMatch(layout + masthead + home, /\/(tools|library)\b/);
assert.match(home, /慢慢扎根，.*从容生长/);
assert.match(home, /慢慢生根/);
assert.match(home, /href=\{first.url\}/);
for (const name of ['sr-intro', 'sr-feature', 'sr-pair']) {
  assert.ok(home.includes(name) && css.includes('.' + name));
}
assert.match(css, /@media\s*\(max-width:\s*700px\)/);
assert.match(home, /href="\/novel"[\s\S]*href="\/walks"[\s\S]*href="\/films"/);
console.log('homepage layout ok');
