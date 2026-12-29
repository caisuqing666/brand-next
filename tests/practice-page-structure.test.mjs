import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const practiceSource = fs.readFileSync(path.join(root, 'app/practice/page.tsx'), 'utf8');

const requiredCopy = [
  'Practice · 练习与验证',
  'Running · 跑步',
  'Coding · 编程',
  'Investing · 投资',
  '交叉文章',
  '阶段复盘',
  '留下的是：节奏',
  '留下的是：结构',
  '留下的是：边界',
];

for (const copy of requiredCopy) {
  assert.match(
    practiceSource,
    new RegExp(copy.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
    `Expected practice page to include "${copy}"`,
  );
}

assert.match(practiceSource, /\/practice\/running/, 'Expected practice page to link to running');
assert.match(practiceSource, /\/practice\/coding/, 'Expected practice page to link to coding');
assert.match(practiceSource, /\/practice\/investing/, 'Expected practice page to link to investing');
assert.match(practiceSource, /\/practice\/rhythm-structure-risk/, 'Expected practice page to link to the first cross-practice article');
assert.match(practiceSource, /\/practice\/repetition-feedback-compounding/, 'Expected practice page to link to the second cross-practice article');
assert.match(practiceSource, /\/practice\/from-sections-to-trunk/, 'Expected practice page to link to the first stage-review article');

console.log('practice page structure ok');
