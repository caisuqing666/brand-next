import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const actionSource = fs.readFileSync(path.join(root, 'app/garden/action/page.tsx'), 'utf8');

const requiredCopy = [
  '先收束，再行动',
  '先把判断压成一步',
  '延伸阅读',
  '← 回到花园',
];

assert.equal((actionSource.match(/<h2>/g) || []).length, 6);
assert.doesNotMatch(actionSource, /href="\/(tools|library)/);
for (const copy of requiredCopy) {
  assert.match(
    actionSource,
    new RegExp(copy.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
    `Expected action page to include "${copy}"`,
  );
}

for (const href of ['/garden', '/garden/review/review-why', '/garden/review/review-boundary']) {
  assert.match(
    actionSource,
    new RegExp(href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
    `Expected action page to link to "${href}"`,
  );
}

assert.match(actionSource, /← 回到花园/, 'Expected action page to include a back link to garden');

console.log('garden action page structure ok');
