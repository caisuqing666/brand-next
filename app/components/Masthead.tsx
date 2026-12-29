'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const sections = [
  ['/novel', '小说'],
  ['/walks', '散步随想'],
  ['/films', '小美好'],
  ['/about', '关于'],
];

export default function Masthead() {
  const pathname = usePathname();
  const archived = /^\/(garden|practice)(\/|$)/.test(pathname);
  return (
    <header className="sr-mast">
      <div className="sr-wrap sr-bar">
        <Link href="/" className="sr-logo" aria-label="slowroot 首页">
          <svg width="31" height="36" viewBox="0 0 32 38" fill="currentColor" aria-hidden="true">
            <path d="M8 35Q10 21 23 6M13 21L10 10M11 26L22 21" stroke="currentColor" strokeWidth="1.4" fill="none"/>
            <path d="M18 13Q17 4 29 1Q28 11 18 13M12 19Q2 16 4 5Q13 10 12 19M13 25Q17 15 30 18Q25 26 13 25"/>
          </svg>
          slowroot
        </Link>
        <nav aria-label="主导航">
          {sections.map(([href, title]) => (
            <Link key={href} href={href} aria-current={pathname === href || pathname.startsWith(href + '/') ? 'page' : undefined}>
              {title}
            </Link>
          ))}
        </nav>
      </div>
      {archived && <div className="sr-wrap sr-old"><Link href="/archive">← 往期</Link></div>}
    </header>
  );
}
