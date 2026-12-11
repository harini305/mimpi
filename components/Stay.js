'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ROOMS, RESORTS, img, srcSet } from '@/lib/content';
import CoastSwitch from './CoastSwitch';
import FlipCard from './FlipCard';
import { useSite } from './SiteState';

gsap.registerPlugin(useGSAP);

export default function Stay() {
  const root = useRef(null);
  const first = useRef(true);
  const { coast, prefill } = useSite();
  const rooms = ROOMS[coast];

  // Re-deal: when the coast changes, the new cards slide in from under each other.
  useGSAP(() => {
    if (first.current) { first.current = false; return; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo('.room', { x: (i) => -40 - i * 24, opacity: 0 }, {
      x: 0, opacity: 1, duration: 0.55, ease: 'power3.out', stagger: 0.07, clearProps: 'transform,opacity',
    });
  }, { scope: root, dependencies: [coast] });

  return (
    <section className={`screen stay stay-${coast}`} id="stay" ref={root} aria-labelledby="stay-title">
      <div className="stay-grid wrap">
        <div className="stay-head">
          <h2 id="stay-title">Balinese architecture, comfort and nature</h2>
          <p>All rooms are infused with elements of marble and wood, and each one has an outdoor bathroom. Book direct and breakfast is included.</p>
          <CoastSwitch label="Show rooms for" />
        </div>

        {rooms.map((r) => (
          <FlipCard
            key={`${coast}-${r.name}`}
            className={`room${r.lifted ? ' room-lifted' : ''}`}
            label={`${r.name}, ${RESORTS[coast].short}. Turn the card for details`}
            front={
              <>
                <img src={img(r.img, 1400)} srcSet={srcSet(r.img, [1400, 800])} sizes={r.lifted ? '30vw' : '24vw'} alt={`${r.name} at ${RESORTS[coast].name}`} loading="lazy" decoding="async" />
                <div className="room-cap">
                  <h3>{r.name}</h3>
                  <p>{r.size}</p>
                </div>
              </>
            }
            back={
              <>
                <h3>{r.name}</h3>
                <p className="room-units">{r.units}, {r.size}</p>
                <p>{r.line}</p>
                <ul className="ticks">{r.facts.map((f) => <li key={f}>{f}</li>)}</ul>
                {r.facts.some((f) => f.includes('*')) && <p className="fine">*Extra guests using the loft bed are charged per guest.</p>}
                <a className="btn btn-gold btn-sm" href="#book" onClick={() => prefill(r.name, coast)}>Check rates for this room</a>
              </>
            }
          />
        ))}
      </div>
    </section>
  );
}
