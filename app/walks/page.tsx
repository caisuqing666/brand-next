import Player from '../components/Player';
import paragraphs from '../../content/walks.json';

const title = '我对 AI 大睡理论的一点看法';
export const metadata = { title: title + ' · 散步随想 · slowroot' };

export default function Walks() {
  return (
    <main className="sr-wrap sr-split">
      <aside>
        <Player film="walk" title={title} />
        <p className="sr-small">实拍 · AI 辅助配音与配乐</p>
      </aside>
      <article>
        <header className="sr-heading">
          <span className="sr-kicker">蔡蔡的散步随想</span>
          <h1>{title}</h1>
        </header>
        <div className="sr-prose">
          {paragraphs.map((text, index) => <p key={index}>{text}</p>)}
        </div>
      </article>
    </main>
  );
}
