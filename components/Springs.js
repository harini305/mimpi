'use client';
import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SPRINGS, img, srcSet } from '@/lib/content';
import { BALI_PATH, BALI_BOX } from '@/lib/bali';

gsap.registerPlugin(useGSAP);

const ANCHOR = [45, 30]; // well inside the island, so the shape grows to cover the frame

export default function Springs() {
  const root = useRef(null);
  const clip = useRef(null);
  const busy = useRef(false);
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0); // which item the frame currently shows

  const { contextSafe } = useGSAP(() => {}, { scope: root });

  const show = contextSafe((i) => {
    setActive(i);
    if (i === shown || busy.current) return;
    const frame = root.current.querySelector('.spring-frame');
    const layers = frame.querySelectorAll('.spring-layer');
    const inc = layers[i];
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    busy.current = true;
    const done = () => {
      inc.style.clipPath = 'none';
      layers.forEach((l, j) => { l.style.zIndex = j === i ? 2 : 1; l.style.opacity = j === i ? 1 : 0; });
      busy.current = false;
      setShown(i);
    };
    inc.style.zIndex = 3;
    if (reduce) {
      gsap.fromTo(inc, { opacity: 0 }, { opacity: 1, duration: 0.4, onComplete: done });
      return;
    }
    const box = frame.getBoundingClientRect();
    const A = box.width / box.height;
    const k = 0.5 / BALI_BOX.w;
    const st = { p: 0 };
    const set = () => {
      const s = Math.exp(st.p * Math.log(14));
      clip.current.setAttribute('transform', `scale(1 ${A}) translate(0.5 ${0.5 / A}) scale(${k * s}) translate(${-ANCHOR[0]} ${-ANCHOR[1]})`);
    };
    set();
    inc.style.opacity = 1;
    inc.style.clipPath = 'url(#spring-island)';
    gsap.to(st, { p: 1, duration: 0.7, ease: 'power2.inOut', onUpdate: set, onComplete: done });
  });

  // If the pointer moved on while a swap ran, follow it once the swap ends.
  if (active !== shown && !busy.current && typeof window !== 'undefined') {
    queueMicrotask(() => show(active));
  }

  return (
    <section className="screen springs" id="springs" ref={root} aria-labelledby="springs-title">
      <svg className="sr-svg" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="spring-island" clipPathUnits="objectBoundingBox"><path ref={clip} d={BALI_PATH} /></clipPath>
        </defs>
      </svg>
      <div className="springs-grid wrap">
        <div className="springs-text">
          <h2 id="springs-title">Soak, restore and dine by the water</h2>
          <p className="springs-fact">
            Mimpi Menjangan is built directly on a sacred Banyuwedang hot spring: 46.4 °C, a skin-friendly pH 6.5, analysed and certified by the German firm Hydroisotop, and comparable to Baden, Evian, Vichy and Bath.
          </p>
          <ul className="spring-list">
            {SPRINGS.map((s, i) => (
              <li key={s.name} className={active === i ? 'is-active' : ''}>
                <button
                  type="button"
                  aria-expanded={active === i}
                  aria-controls={`spring-detail-${i}`}
                  onMouseEnter={() => show(i)}
                  onFocus={() => show(i)}
                  onClick={() => show(i)}
                >
                  <span className="spring-name">{s.name}</span>
                  <span className="chip">{s.coast}</span>
                </button>
                <div className="spring-detail" id={`spring-detail-${i}`} hidden={active !== i}>
                  <p>{s.text}</p>
                  {s.links && (
                    <p className="pdf-links">
                      {s.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener">{l.label}</a>)}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="spring-visual">
          <div className="spring-frame">
            {SPRINGS.map((s, i) => (
              <div key={s.name} className="spring-layer" style={{ opacity: i === 0 ? 1 : 0, zIndex: i === 0 ? 2 : 1 }}>
                <img src={img(s.imgs[0], 1400)} srcSet={srcSet(s.imgs[0], [1400, 800])} sizes="45vw" alt={i === shown ? s.name : ''} loading="lazy" decoding="async" />
              </div>
            ))}
          </div>
          <div className="spring-inset">
            {SPRINGS.map((s, i) => (
              <img
                key={s.name}
                className={active === i ? 'is-on' : ''}
                src={img(s.imgs[1], s.imgs[1].startsWith('exp-') ? 800 : 600)}
                alt=""
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
