import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';

const directory = join(process.cwd(), 'content', 'novel');
const numbers = new Intl.NumberFormat('zh-CN-u-nu-hanidec', { useGrouping: false });

export function chapters() {
  const entries = readdirSync(directory).filter(file => file.endsWith('.md')).map(file => {
    const { data, content } = matter(readFileSync(join(directory, file), 'utf8'));
    const slug = file.slice(0, -3);
    const paragraphs = content.trim().split(/\r?\n\s*\r?\n/);
    if (!/^[a-z0-9-]+$/.test(slug) || !Number.isInteger(data.order) || data.order < 1 ||
        typeof data.title !== 'string' || !data.title.trim() || !content.trim()) {
      throw new Error('请检查章节文件 ' + file);
    }
    return {
      slug, title: data.title as string, order: data.order as number,
      label: '第' + (data.order < 10 ? numbers.format(data.order) : data.order) + '章',
      paragraphs, url: '/novel/' + slug,
      cover: data.cover as string | undefined,
    };
  }).sort((a, b) => a.order - b.order);
  if (!entries.length || new Set(entries.map(ch => ch.order)).size !== entries.length) {
    throw new Error('请检查小说目录及章节序号');
  }
  return entries;
}
