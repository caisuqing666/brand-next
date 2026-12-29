import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const about = readFileSync('app/about/page.tsx', 'utf8');
assert.match(about, /我叫蔡蔡/);
assert.match(about, /慢慢扎根，从容生长/);
for (const [path, work] of [
  ['/novel', '慢慢生根'], ['/walks', '散步随想'], ['/films', '那些生活中的小美好'], ['/archive', '以前写的东西'],
]) {
  assert.ok(about.includes('href="' + path + '"') && about.includes(work));
}
assert.doesNotMatch(about, /\/(library|tools)\b/);
console.log('about page migration ok');
