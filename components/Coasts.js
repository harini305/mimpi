'use client';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { RESORTS, img, srcSet } from '@/lib/content';
import { BALI_PATH, DREAM_LINE, RESORT_POINTS } from '@/lib/bali';
import { useSite } from './SiteState';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SPLIT = { none: 50, menjangan: 63, tulamben: 37 };

export default function Coasts() {
  const root = useRef(null);
  const [open, setOpen] = useState('none');
  const { coast, setCoast, prefill } = useSite();

  const { contextSafe } = useGSAP(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const line = root.current.querySelector('.map-line');
    if (reduce) { gsap.set(line, { strokeDashoffset: 0 }); return; }
    gsap.fromTo(line, { strokeDashoffset: 1 }, {
      strokeDashoffset: 0, duration: 1.8, ease: 'sine.inOut',
      scrollTrigger: { trigger: root.current, start: 'top 70%', once: true },
    });
  }, { scope: root });

  const expand = contextSafe((key) => {
    setOpen(key);
    const panels = root.current.querySelector('.coast-panels');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.to(panels, { '--sp': SPLIT[key], duration: reduce ? 0 : 0.7, ease: 'power3.out', overwrite: 'auto' }); // 'auto': only replaces --sp tweens, never the section reveal
  });

  const choose = (key) => {
    setCoast(key);
    const dot = root.current.querySelector(`.map-dot-${key}`);
    gsap.fromTo(dot, { scale: 1 }, { scale: 1.8, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut', transformOrigin: 'center' });
  };

  return (
    <section className="screen coasts" id="coasts" ref={root} aria-labelledby="coasts-title">
      <div className="split-head wrap">
        <h2 id="coasts-title">Two coasts. Two PADI dive resorts.</h2>
        <p>
          We are family-owned boutique dive and hot spring resorts in Bali’s best hidden corners. Since the 1990s we have welcomed thousands of guests who come to explore Bali’s underwater world and relax in the most serene, natural settings.
        </p>
      </div>

      <div
        className="coast-panels"
        style={{ '--sp': 50 }}
        onMouseLeave={() => expand('none')}
      >
        {Object.values(RESORTS).map((r) => (
          <div
            key={r.key}
            className={`coast-panel coast-${r.key}${open === r.key ? ' is-open' : ''}${coast === r.key ? ' is-chosen' : ''}`}
            onMouseEnter={() => expand(r.key)}
            onFocus={() => expand(r.key)}
            onClick={() => { expand(r.key); choose(r.key); }}
          >
            {r.images.map((name, i) => (
              <img
                key={name}
                className={`coast-img${i === 1 ? ' coast-img-alt' : ''}`}
                src={img(name, 1400)}
                srcSet={srcSet(name, [1400, 800])}
                sizes="70vw"
                alt={i === 0 ? `${r.name}, ${r.side}` : ''}
                loading="lazy"
                decoding="async"
              />
            ))}
            <div className="coast-card">
              <h3>{r.name}</h3>
              <p className="coast-meta">{r.opened}, {r.side}</p>
              <p className="coast-line">{r.line}</p>
              <p className="coast-choose">Choose {r.short} if you want</p>
              <ul className="ticks">
                {r.choose.map((c) => <li key={c}>{c}</li>)}
              </ul>
              <p className="coast-transfer">{r.transfer}</p>
              <div className="btn-row">
                <a className="btn btn-gold btn-sm" href="#stay" onClick={() => choose(r.key)}>See {r.short} rooms</a>
                <a className="btn btn-ghost-light btn-sm" href="#book" onClick={() => prefill('Room rates', r.key)}>Check rates</a>
              </div>
            </div>
          </div>
        ))}

        <figure className="coast-map" aria-label="Map of Bali with both Mimpi resorts">
          <svg viewBox="-2 -2 95 63" role="img" aria-labelledby="map-title">
            <title id="map-title">Bali, with Mimpi Resort Menjangan in the northwest and Mimpi Resort Tulamben in the northeast</title>
            <path className="map-island" d={BALI_PATH} />
            <path className="map-line" pathLength="1" d={DREAM_LINE} />
            {Object.entries(RESORT_POINTS).map(([k, p]) => (
              <circle key={k} className={`map-dot map-dot-${k}${coast === k ? ' is-on' : ''}`} cx={p.coast[0]} cy={p.coast[1]} r="2.2" />
            ))}
            <text x="3" y="25" className="map-label">Menjangan</text>
            <text x="66" y="29" className="map-label">Tulamben</text>
          </svg>
        </figure>
      </div>

      <div className="coast-foot wrap">
        <p>
          Splitting your stay? Start in Tulamben with the Liberty wreck, transfer across Bali, and finish in Menjangan with a dusk dive and a hot spring soak. Our reservations team arranges the transfer.
        </p>
        <a className="btn btn-green btn-sm" href="#book" onClick={() => prefill('A two-coast trip (Tulamben and Menjangan)')}>Plan a two-coast trip</a>
      </div>
    </section>
  );
}
