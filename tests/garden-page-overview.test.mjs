import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const gardenSource = fs.readFileSync(path.join(root, 'app/garden/page.tsx'), 'utf8');

const requiredCopy = [
  'Garden · 花园',
  '临在归位',
  '判断优先',
  '执行边界',
  '复盘沉淀',
  'getAllNodes()',
  '/garden/seed/',
  'STATUS_LABEL[node.status]',
];

for (const copy of requiredCopy) {
  assert.match(
    gardenSource,
    new RegExp(copy.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
    `Expected garden overview copy "${copy}" in app/garden/page.tsx`,
  );
}

assert.doesNotMatch(
  gardenSource,
  /这里是思考的土壤层。不是知识库，而是一个慢慢生长的数字花园。/,
  'Expected legacy garden overview subtitle to be removed',
);

console.log('garden overview page structure ok');
