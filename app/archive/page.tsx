import Link from 'next/link';

export const metadata = { title: '往期 · slowroot' };

const groups = [
  { name: '花园', path: '/garden', sections: [
    ['/garden/notes','记录与思考'], ['/garden/presence','临在归位'],
    ['/garden/judgment','判断优先'], ['/garden/action','执行边界'], ['/garden/review','复盘沉淀'],
  ] },
  { name: '实践', path: '/practice', sections: [
    ['/practice/running','跑步'], ['/practice/coding','编程'],
    ['/practice/investing','投资'], ['/practice/life','生活'],
  ] },
];

export default function Archive() {
  return (
    <main className="sr-column">
      <header className="sr-heading"><h1>往期</h1></header>
      {groups.map(group => (
        <section key={group.path} className="sr-shelf">
          <h2><Link href={group.path}>{group.name} →</Link></h2>
          <div>{group.sections.map(([url, text]) => <Link href={url} key={url}>{text}</Link>)}</div>
        </section>
      ))}
    </main>
  );
}
