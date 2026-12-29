import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const presenceSource = fs.readFileSync(path.join(root, 'app/garden/presence/page.tsx'), 'utf8');

const requiredCopy = [
  '先回来，再判断',
  '临在不是放空',
  '延伸阅读',
  '← 回到花园',
];

assert.equal((presenceSource.match(/<h2>/g) || []).length, 6);
assert.doesNotMatch(presenceSource, /href="\/(tools|library)/);
for (const copy of requiredCopy) {
  assert.match(
    presenceSource,
    new RegExp(copy.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
    `Expected presence page to include "${copy}"`,
  );
}

for (const href of ['/garden', '/garden/notes/system-processing', '/garden/notes/living-with-problems']) {
  assert.match(
    presenceSource,
    new RegExp(href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
    `Expected presence page to link to "${href}"`,
  );
}

assert.match(presenceSource, /← 回到花园/, 'Expected presence page to include a back link to garden');

console.log('garden presence page structure ok');
