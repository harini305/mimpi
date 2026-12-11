'use client';
import { useEffect, useState } from 'react';
import { NAV } from '@/lib/content';
import DreamLine from './DreamLine';
import { useSite } from './SiteState';

export default function SiteHeader() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const { prefill } = useSite();

  useEffect(() => {
    // Reloads always start at the top.
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (!location.hash) window.scrollTo(0, 0);

    let raf = 0;
    const read = () => {
      raf = 0;
      const hero = document.getElementById('top');
      const book = document.getElementById('book');
      const h = hero ? hero.getBoundingClientRect().bottom : 0;
      setSolid(h <= 90);
      setHidden(book ? book.getBoundingClientRect().top <= 2 : false);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ['top', ...NAV.map((n) => n.id), 'book'].forEach((id) => {
      const s = document.getElementById(id);
      if (s) io.observe(s);
    });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`site-header${solid || open ? ' is-solid' : ''}${hidden && !open ? ' is-hidden' : ''}`}>
      <div className="header-inner wrap">
        <a href="#top" className="brand" onClick={close} aria-label="Mimpi Resorts, back to top">
          <img src="/images/logo-mimpi.png" alt="Mimpi Resort" width="44" height="56" />
        </a>
        <nav className={`main-nav${open ? ' is-open' : ''}`} id="main-nav" aria-label="Sections">
          <ul>
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={close} aria-current={active === n.id ? 'true' : undefined}>
                  {n.label}
                  <DreamLine />
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn-gold nav-cta" href="#book" onClick={() => { prefill('Room rates'); close(); }}>Check rates</a>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  );
}
