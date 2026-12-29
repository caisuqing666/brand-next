import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { chapters } from '../../../lib/novel';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return chapters().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const chapter = chapters().find(ch => ch.slug === slug);
  if (!chapter) return {};
  return {
    title: chapter.title + ' · 慢慢生根 ' + chapter.label + ' · slowroot',
    description: chapter.paragraphs.slice(0, 3).join(''),
    openGraph: { type: 'article', images: chapter.cover ? [chapter.cover] : [] },
  };
}

export default async function Chapter({ params }: Props) {
  const { slug } = await params;
  const book = chapters();
  const index = book.findIndex(ch => ch.slug === slug);
  if (index < 0) notFound();
  const chapter = book[index];
  const prev = book[index - 1];
  const next = book[index + 1];
  return (
    <main className="sr-column">
      <article>
        <header className="sr-heading sr-centered">
          <Link href="/novel" className="sr-kicker">慢慢生根 · {chapter.label}</Link>
          <h1>{chapter.title}</h1>
        </header>
        {chapter.cover && <Image className="sr-cover" src={chapter.cover} alt="" width={1536} height={655} priority unoptimized />}
        <div className="sr-prose">
          {chapter.paragraphs.map((line, i) => line === '＊' ? <hr key={i} /> : <p key={i}>{line}</p>)}
        </div>
      </article>
      {!next && <p className="sr-centered sr-small">未完待续</p>}
      <nav aria-label="章节导航" className="sr-pager">
        {prev && <Link href={prev.url} rel="prev">← {prev.title}</Link>}
        <Link href="/novel">目录</Link>
        {next && <Link href={next.url} rel="next">{next.title} →</Link>}
      </nav>
    </main>
  );
}
