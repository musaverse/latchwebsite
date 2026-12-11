'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import styles from './dashboard.module.css';

/* Dashboard hub: one tile per thing to manage. Blogs open the Blog Studio (public/admin.html);
   the blog count is read from public/blog/posts.json. Contact forms are not connected to a backend yet. */

type Post = { draft?: boolean };
type Tile = { key: string; label: string; status: string; ok: boolean; big: string; name: string; desc: string; cta: string; href: string; external?: boolean };

const Arrow = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function DashboardPage() {
  const [posts, setPosts] = useState<Post[] | null>(null);

  useEffect(() => {
    fetch('blog/posts.json', { cache: 'no-cache' })
      .then(r => r.json())
      .then(d => setPosts(d.posts || []))
      .catch(() => setPosts([]));
  }, []);

  const live = posts ? posts.filter(p => !p.draft).length : 0;
  const tiles: Tile[] = [
    {
      key: 'blogs', label: 'Blogs', status: 'Live', ok: true,
      big: posts ? String(posts.length) : '–', name: 'Blog articles',
      desc: posts ? `${live} published, ${posts.length - live} draft. Write, edit and publish.` : 'Write, edit and publish articles.',
      cta: 'Open Blog Studio', href: 'admin.html', external: true,
    },
    {
      key: 'projects', label: 'Projects', status: 'Live', ok: true,
      big: '5', name: 'Case studies', desc: 'Miln Town, Dharmaram, Cube, Oli and Kaynes.',
      cta: 'View all projects', href: '/work/',
    },
    {
      key: 'forms', label: 'Contact forms', status: 'Not connected', ok: false,
      big: '0', name: 'Enquiries', desc: "Forms don't store messages yet. For now, enquiries arrive by email and WhatsApp.",
      cta: 'Open email inbox', href: 'mailto:info@latchinfinity.com', external: true,
    },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <header>
          <b>Latch Infinity</b>
          <Link href="/">← Back to website</Link>
        </header>
        <h1>What would you like <span>to manage?</span></h1>

        <main className={styles.tiles}>
          {tiles.map(t => {
            const inner = (
              <>
                <div className={styles.top}>
                  <span>{t.label}</span>
                  <span className={`${styles.pill} ${t.ok ? '' : styles.off}`}>{t.status}</span>
                </div>
                <div>
                  <div className={styles.big}>{t.big}</div>
                  <div className={styles.name}>{t.name}</div>
                  <p className={styles.desc}>{t.desc}</p>
                </div>
                <span className={styles.go}>{t.cta} <Arrow /></span>
              </>
            );
            return t.external
              ? <a key={t.key} className={`${styles.tile} ${styles.rise}`} href={t.href}>{inner}</a>
              : <Link key={t.key} className={`${styles.tile} ${styles.rise}`} href={t.href}>{inner}</Link>;
          })}
        </main>

        <nav className={styles.quick} aria-label="Quick links">
          <Link href="/blog/">View blog</Link>
          <Link href="/start/">View contact form</Link>
          <Link href="/work/">View work page</Link>
        </nav>
      </div>
    </div>
  );
}
