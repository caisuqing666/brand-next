import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const oracleSource = fs.readFileSync(path.join(root, 'app/tools/oracle/page.tsx'), 'utf8');

const requiredCopy = [
  '我为什么把「赛博问卜」留在 slowroot 的外链工具组里',
  '借一面镜子，看清当下。',
  '你当下的反应才是真的',
  '一开始完全只是好玩。',
  '如果临在是正门，问卜就是侧门。',
  'rel="noopener noreferrer"',
  'href="/tools"',
];

for (const copy of requiredCopy) {
  assert.match(
    oracleSource,
    new RegExp(copy.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
    `Expected oracle tool page to include "${copy}"`,
  );
}

assert.match(oracleSource, /https:\/\/wenbu\.cc/, 'Expected oracle tool page to link to wenbu.cc');
assert.match(oracleSource, /回到工具/, 'Expected oracle tool page to include a back link to tools');
assert.doesNotMatch(oracleSource, /GrowingPage/, 'Expected oracle tool page to stop using the shared growing page');

console.log('tools oracle page structure ok');
