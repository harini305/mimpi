import { RESORTS, SOCIAL } from '@/lib/content';

const ICONS = {
  ig: <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" />,
  fb: <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8Z" />,
  yt: <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />,
};

export default function SiteFooter() {
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-inner wrap">
        <a href="#top" className="footer-mark" aria-label="Back to top">
          <img src="/images/logo-mark.png" alt="" width="40" height="39" loading="lazy" decoding="async" />
        </a>
        <div className="footer-contacts">
          {Object.values(RESORTS).map((r) => (
            <p key={r.key}>
              <strong>{r.short}</strong>{' '}
              <a href={`tel:${r.phone.replace(/\s/g, '')}`}>{r.phone}</a>
            </p>
          ))}
          <p><a href="mailto:info@mimpi.com">info@mimpi.com</a></p>
        </div>
        <nav className="footer-links" aria-label="Downloads">
          <a href="/downloads/sunset-beach-dinner-menu.pdf" target="_blank" rel="noopener">Menus</a>
          <a href="/downloads/menjangan-spa-menu.pdf" target="_blank" rel="noopener">Spa</a>
          <a href="/downloads/menjangan-dive-price-list.pdf" target="_blank" rel="noopener">Dive prices</a>
          <a href="/downloads/menjangan-wedding-packages.pdf" target="_blank" rel="noopener">Weddings</a>
        </nav>
        <div className="footer-social">
          {SOCIAL.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={s.label}>
              <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[s.icon]}</svg>
            </a>
          ))}
        </div>
        <p className="footer-copy">Mimpi Resort 2026. All rights reserved.</p>
      </div>
    </footer>
  );
}
