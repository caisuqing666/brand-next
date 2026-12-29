import Link from 'next/link';

export const metadata = { title: '关于蔡蔡 · slowroot' };

export default function About() {
  return (
    <main className="sr-column">
      <header className="sr-heading">
        <span className="sr-kicker">关于 slowroot</span>
        <h1>我叫蔡蔡。</h1>
      </header>
      <div className="sr-prose">
        <p>我是个内向的人，在销售这一行做了将近二十年。</p>
        <p>后来开始跑步。跑着跑着，跑完了人生第一个全程马拉松。四十六岁那年，我又开始学写代码。</p>
        <p>给这个网站起名 slowroot 的时候，我想的是，慢慢扎根，从容生长。那时候还没想过，有一天，我会在这里写小说。</p>
        <p>有些事，散个步就想明白了。这样的，我放在<Link href="/walks">《蔡蔡的散步随想》</Link>里。</p>
        <p>有些事，过了几十年，想起一个人当时说的一句话，才觉出另一层意思来。这样的，我想慢慢写进<Link href="/novel">《慢慢生根》</Link>。</p>
        <p>还有两个我喜欢的人，大蔡蔡和小蔡蔡。她们俩在<Link href="/films">《那些生活中的小美好》</Link>里，一边过日子，一边拌嘴。</p>
      </div>
      <Link href="/archive" className="sr-more">翻翻以前写的东西 →</Link>
    </main>
  );
}
