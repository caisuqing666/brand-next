import Link from 'next/link';
import Image from 'next/image';
import { chapters } from '../../lib/novel';

export const metadata = { title: '慢慢生根 · 小说 · slowroot' };

export default function Novel() {
  const book = chapters();
  return (
    <main className="sr-column">
      <header className="sr-heading">
        <span className="sr-kicker">长篇小说 · 连载中</span>
        <h1>慢慢生根</h1>
        <p>我跟老许分了手。为这件事，我妈倒讲起了她十九岁那年。</p>
      </header>
      <ol className="sr-index" aria-label="全部章节">
        {book.map(ch => (
          <li key={ch.slug}>
            <Link href={ch.url}>
              {ch.cover && <Image unoptimized src={ch.cover} alt="" width={400} height={205} />}
              <div>
                <span className="sr-kicker">{ch.label}</span>
                <h2>{ch.title}</h2>
                <p>{ch.paragraphs[0]}</p>
              </div>
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ol>
      <p className="sr-small">小说为虚构作品，人物与情节经过艺术创作。</p>
    </main>
  );
}
