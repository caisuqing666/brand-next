import Player from '../components/Player';

export const metadata = { title: '那些生活中的小美好 · slowroot' };

export default function Films() {
  return (
    <main className="sr-column">
      <header className="sr-heading">
        <span className="sr-kicker">大蔡蔡和小蔡蔡 · AI 画面与配音</span>
        <h1>那些生活中的小美好</h1>
        <p>大蔡蔡话说到一半，小蔡蔡偏要把另一半说出来。</p>
      </header>
      <div className="sr-films">
        <article>
          <Player film="coat" title="正正好好" />
          <h2>正正好好</h2>
          <p>小时候，我有点嫉妒明年的我。每回做新衣裳，大人都要替她多想一想。</p>
        </article>
        <article>
          <Player film="wish" title="加急的愿望" />
          <h2>加急的愿望</h2>
          <p>饺子还没下锅，就和小蔡蔡拌了嘴。等饺子熟了，第一个催我趁热吃的，也是她。</p>
          <p className="sr-small">片中硬币为特效。自家包饺子，捏个特别的花边当彩头就好。</p>
        </article>
      </div>
    </main>
  );
}
