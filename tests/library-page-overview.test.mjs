import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const librarySource = fs.readFileSync(path.join(root, 'app/library/page.tsx'), 'utf8');

const requiredCopy = [
  'Library · 资源',
  '我留下这些，不是为了收藏更多。',
  '而是因为在一次次使用、阅读、返回之后，',
  '它们仍然没有被删掉。',
  'Reading / 书与文章',
  'Tools / 工具与方法',
  'Links / 链接与入口',
  '它留下的是：内容。',
  '它留下的是：方法。',
  '它留下的是：入口。',
  'branches.map',
  'branch.title',
  'branch.intro[0]',
];

for (const copy of requiredCopy) {
  assert.match(
    librarySource,
    new RegExp(copy.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
    `Expected library overview page to include "${copy}"`,
  );
}

assert.match(
  librarySource,
  /href=\{`\/library\/\$\{branch\.slug\}`\}/,
  'Expected library overview page to link branch cards to their /library child routes',
);
assert.match(librarySource, /slug: 'reading'/, 'Expected library overview page to include the reading branch');
assert.match(librarySource, /slug: 'tools'/, 'Expected library overview page to include the tools branch');
assert.match(librarySource, /slug: 'links'/, 'Expected library overview page to include the links branch');

console.log('library overview page structure ok');
