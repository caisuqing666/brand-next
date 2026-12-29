import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const judgmentSource = fs.readFileSync(path.join(root, 'app/garden/judgment/page.tsx'), 'utf8');

const requiredCopy = [
  '先站稳，再判断',
  '判断不是为了证明我对',
  '延伸阅读',
  '← 回到花园',
];

assert.equal((judgmentSource.match(/<h2>/g) || []).length, 6);
assert.doesNotMatch(judgmentSource, /href="\/(tools|library)/);
for (const copy of requiredCopy) {
  assert.match(
    judgmentSource,
    new RegExp(copy.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
    `Expected judgment page to include "${copy}"`,
  );
}

for (const href of ['/garden', '/garden/notes/barbell-and-zhongyong', '/garden/notes/system-processing']) {
  assert.match(
    judgmentSource,
    new RegExp(href.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
    `Expected judgment page to link to "${href}"`,
  );
}

assert.match(judgmentSource, /← 回到花园/, 'Expected judgment page to include a back link to garden');

console.log('garden judgment page structure ok');
