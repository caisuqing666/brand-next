import Image from 'next/image';
import Link from 'next/link';
import { chapters } from '../lib/novel';

export default function Home() {
  const [first] = chapters();
  return (
    <main className="sr-wrap sr-home">
      <section className="sr-intro">
        <div>
          <h1>慢慢扎根，<br />从容生长<span className="sr-stamp">蔡蔡</span></h1>
          <p>写小说，也拍日子。</p>
        </div>
        <Image src="/stories/lane.webp" alt="秋日的上海弄堂，一个系红围巾的姑娘走在梧桐树下" width={1920} height={768} priority unoptimized />
      </section>

      <section className="sr-feature">
        <Link className="sr-picture" href={first.url} aria-label={'阅读' + first.title}>
          <Image src={first.cover ?? '/stories/lane.webp'} alt="灯下的两副碗筷和一盘螃蟹" width={1536} height={655} unoptimized />
        </Link>
        <div>
          <span className="sr-kicker">长篇小说 · 连载中</span>
          <h2><Link href="/novel">慢慢生根</Link></h2>
          <p>{first.paragraphs[0]}<br />{first.paragraphs[1]}</p>
          <div className="sr-actions">
            <Link className="sr-read" href={first.url}>读第一章 <span>→</span></Link>
            <Link className="sr-more" href="/novel">全部章节</Link>
          </div>
        </div>
      </section>

      <div className="sr-pair">
        <Link href="/walks">
          <span className="sr-kicker">散步随想</span>
          <h2>我对 AI 大睡理论的一点看法</h2>
          <p>一个人研究了半年，决定不做。另一个人在家睡了半年觉。</p>
          <span className="sr-more">读随想 · 看视频 →</span>
        </Link>
        <Link href="/films">
          <span className="sr-kicker">小美好</span>
          <h2>那些生活中的小美好</h2>
          <p>小蔡蔡问我，小时候最羡慕哪个小姑娘。我说，明年的我。</p>
          <span className="sr-more">看系列短片 →</span>
        </Link>
      </div>
    </main>
  );
}
