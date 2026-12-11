'use client';
import { useCallback, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { DIVE, SITES, REVIEWS, RESORTS, img, srcSet } from '@/lib/content';
import CoastSwitch from './CoastSwitch';
import { useSite } from './SiteState';

gsap.registerPlugin(useGSAP);

const MAX = 40;
// PADI course depth limits from the source course pages.
const level = (d) => {
  if (d <= 12) return 'Discover Scuba Diving reaches 12 m: no certificate needed.';
  if (d <= 18) return 'Open Water Diver territory: certified to 18 m.';
  if (d <= 30) return 'Advanced Open Water: certified to 30 m.';
  return 'Deeper than the 30 m Advanced Open Water limit.';
};

export default function Dive() {
  const root = useRef(null);
  const track = useRef(null);
  const first = useRef(true);
  const [depth, setDepth] = useState(18);
  const { coast, prefill } = useSite();
  const info = DIVE[coast];
  const sites = SITES[coast];
  const lit = sites.filter((s) => depth >= s.min && depth <= s.max).length;

  // Coast change only (the first arrival is part of the section reveal in Motion.js).
  useGSAP(() => {
    if (first.current) { first.current = false; return; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo('.site-row', { opacity: 0, x: 18 }, { opacity: 1, x: 0, duration: 0.45, stagger: 0.04, ease: 'power2.out', clearProps: 'transform,opacity' });
    gsap.fromTo('.dive-photo img', { scale: 1.06, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, ease: 'power2.out', clearProps: 'opacity' });
  }, { scope: root, dependencies: [coast] });

  const fromPointer = useCallback((clientY) => {
    const r = track.current.getBoundingClientRect();
    const v = Math.round(((clientY - r.top) / r.height) * MAX);
    setDepth(Math.max(0, Math.min(MAX, v)));
  }, []);

  const onDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    fromPointer(e.clientY);
  };
  const onMove = (e) => { if (e.buttons) fromPointer(e.clientY); };
  const onKey = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1, PageDown: 5, PageUp: -5 }[e.key];
    if (step) { e.preventDefault(); setDepth((d) => Math.max(0, Math.min(MAX, d + step))); }
    if (e.key === 'Home') { e.preventDefault(); setDepth(0); }
    if (e.key === 'End') { e.preventDefault(); setDepth(MAX); }
  };

  return (
    <section className="screen dive" id="dive" ref={root} aria-labelledby="dive-title">
      <div className="dive-grid wrap">
        <div className="dive-intro">
          <h2 id="dive-title">Dream to dive, dive to dream</h2>
          <div className="dive-switch">
            <CoastSwitch tone="dark" label="Show diving at" />
          </div>
          <p className="dive-title">{info.title}</p>
          <ul className="dive-facts">{info.facts.map((f) => <li key={f}>{f}</li>)}</ul>
          <figure className="dive-photo">
            <img src={img(info.img, 1400)} srcSet={srcSet(info.img, [1400, 800])} sizes="28vw" alt={info.alt} loading="lazy" decoding="async" />
          </figure>
        </div>

        <div className="gauge">
          <p className="gauge-value" aria-hidden="true"><strong>{depth}</strong> m</p>
          <div
            className="gauge-track"
            ref={track}
            role="slider"
            tabIndex={0}
            aria-label="Choose a dive depth"
            aria-orientation="vertical"
            aria-valuemin={0}
            aria-valuemax={MAX}
            aria-valuenow={depth}
            aria-valuetext={`${depth} metres. ${lit} of ${sites.length} ${RESORTS[coast].short} sites reach this depth.`}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onKeyDown={onKey}
          >
            {[0, 10, 20, 30, 40].map((t) => (
              <span key={t} className="gauge-tick" style={{ top: `${(t / MAX) * 100}%` }}>{t}</span>
            ))}
            <span className="gauge-fill" style={{ transform: `scaleY(${depth / MAX})` }} />
            <span className="gauge-thumb" style={{ top: `${(depth / MAX) * 100}%` }}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l3-4 4 8 3-4h4" /></svg>
            </span>
          </div>
          <p className="gauge-hint">Drag or use the arrow keys</p>
        </div>

        <div className="sites">
          <div className="sites-head">
            <p><strong>{lit} of {sites.length}</strong> {RESORTS[coast].short} sites reach {depth} m. {level(depth)}</p>
          </div>
          <ul className="site-list">
            {sites.map((s) => {
              const on = depth >= s.min && depth <= s.max;
              return (
                <li key={`${coast}-${s.name}`} className={`site-row${on ? ' is-lit' : ''}`}>
                  <span className="site-name">{s.name}</span>
                  <span className="site-bar" aria-hidden="true">
                    <span
                      className={`site-range${s.open ? ' is-open' : ''}`}
                      style={{ left: `${(s.min / MAX) * 100}%`, width: `${((s.max - s.min) / MAX) * 100}%` }}
                    />
                    <span className="site-mark" style={{ left: `${(depth / MAX) * 100}%` }} />
                  </span>
                  <span className="site-depth">{s.label || `${s.min}–${s.max} m`}</span>
                  <span className="site-note">{s.note}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="dive-foot">
          <div className="courses">
            <p className="courses-head">
              PADI courses at {RESORTS[coast].short}, per person incl. tax and service.{' '}
              <a href={info.priceList} target="_blank" rel="noopener">Full price list (PDF)</a>
            </p>
            <ul>
              {info.courses.map((c) => (
                <li key={c.name}>
                  <a href="#book" onClick={() => prefill(`PADI ${c.name}`, coast)}>
                    <span className="course-name">{c.name}</span>
                    <span className="course-price">{c.price}</span>
                    <span className="course-meta">{c.meta}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="reviews">
            {REVIEWS.map((r) => (
              <blockquote key={r.by}>
                <p>“{r.quote}”</p>
                <footer>{r.by}, {r.meta}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
