'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { EXPERIENCES, RESORTS, img } from '@/lib/content';
import CoastSwitch from './CoastSwitch';
import FlipCard from './FlipCard';
import { useSite } from './SiteState';

gsap.registerPlugin(useGSAP);

export default function Experiences() {
  const root = useRef(null);
  const first = useRef(true);
  const { coast, prefill } = useSite();
  const list = EXPERIENCES[coast];

  // Coast change: tiles are uncovered by a wipe rising from their bottom edge, one after another.
  useGSAP(() => {
    if (first.current) { first.current = false; return; }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo('.tile', { clipPath: 'inset(100% 0% 0% 0%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'power3.inOut', stagger: 0.06, clearProps: 'clipPath',
    });
  }, { scope: root, dependencies: [coast] });

  return (
    <section className="screen experiences" id="experiences" ref={root} aria-labelledby="exp-title">
      <div className="exp-wrap wrap">
        <div className="exp-head">
          <h2 id="exp-title">For those who choose their own path</h2>
          <p>Tours, dining moments and celebrations around {RESORTS[coast].name}. Turn a photo for the details.</p>
          <div className="exp-tools">
            <CoastSwitch label="Show experiences at" />
            <a className="text-link" href={`/downloads/${coast}-tours-menu.pdf`} target="_blank" rel="noopener">Tours and excursions menu (PDF)</a>
          </div>
        </div>

        <div className={`mosaic mosaic-${coast}`}>
          {list.map((e, i) => (
            <FlipCard
              key={`${coast}-${e.name}`}
              className={`tile tile-${i + 1}`}
              label={`${e.name}. Turn the card for details`}
              front={
                <>
                  <img
                    src={img(e.img, e.w)}
                    srcSet={`${img(e.img, e.w)} ${e.w}w, ${img(e.img, e.w === 900 ? 600 : 800)} ${e.w === 900 ? 600 : 800}w`}
                    sizes={i === 0 ? '34vw' : '20vw'}
                    alt={e.name}
                    loading="lazy"
                    decoding="async"
                  />
                  <h3 className="tile-name">{e.name}</h3>
                </>
              }
              back={
                <>
                  <h3>{e.name}</h3>
                  <p>{e.text}</p>
                  <div className="tile-actions">
                    <a className="btn btn-gold btn-sm" href="#book" onClick={() => prefill(e.name, coast)}>Plan this</a>
                    {e.pdf && <a className="text-link" href={e.pdf} target="_blank" rel="noopener">Packages (PDF)</a>}
                  </div>
                </>
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
