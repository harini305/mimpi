'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { BALI_PATH, BALI_BOX, RESORT_POINTS } from '@/lib/bali';
import { img, srcSet } from '@/lib/content';
import { createHeroRipple } from './heroRipple';
import { useSite } from './SiteState';

gsap.registerPlugin(useGSAP);

const SLIDES = [
  { name: 'hero-menjangan-pool', widths: [1920, 1440, 900], coast: 'menjangan', alt: 'The waterfront pool at Mimpi Resort Menjangan at dusk, mangroves and mountains behind' },
  { name: 'hero-tulamben-sunrise', widths: [1920, 1440, 900], coast: 'tulamben', alt: 'Sunrise over the black-pebble beach at Mimpi Resort Tulamben' },
  { name: 'hero-menjangan-spring', widths: [1920, 1440, 900], coast: 'menjangan', alt: 'A natural hot spring pool at sunset on the Menjangan lagoon' },
  { name: 'hero-tulamben-wreck', widths: [1920, 1440, 900], coast: 'tulamben', alt: 'A diver among soft corals on the USAT Liberty wreck, Tulamben' },
];

// Where the stone drops for the water transition (frame fractions from the top-left): the coast's
// side of the photo, alternating high and low, so no two changes in a row look the same.
const DROPS = { menjangan: [[0.28, 0.38], [0.18, 0.62]], tulamben: [[0.72, 0.36], [0.82, 0.6]] };
const WATER_DUR = 2.2;
// No-WebGL fallback: where the small island first appears (frame fractions) for each coast.
const START = { menjangan: [0.24, 0.3], tulamben: [0.74, 0.3] };
const S_END = 34; // final island scale: far larger than the frame, so the photo is uncovered
const HOLD = 6500;
const DUR = 1.9;

export default function Hero() {
  const root = useRef(null);
  const clip = useRef(null);
  const canvas = useRef(null);
  const { prefill } = useSite();

  useGSAP(() => {
    const el = root.current;
    const frames = gsap.utils.toArray('.hero-frame', el);
    const zooms = frames.map((f) => f.querySelector('.hero-zoom'));
    const imgs = frames.map((f) => f.querySelector('img'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let current = 0;
    let busy = false;
    let changes = 0;
    let timer = 0;
    const kb = [];

    const kenBurns = (i) => {
      kb[i]?.kill();
      if (reduce) return;
      kb[i] = gsap.fromTo(zooms[i], { scale: 1 }, { scale: 1.035, duration: 9, ease: 'sine.inOut', force3D: true });
    };

    gsap.set(frames, { opacity: 0, zIndex: 1 });
    gsap.set(frames[0], { opacity: 1, zIndex: 2 });
    kenBurns(0);

    const ripple = createHeroRipple({
      host: el,
      canvas: canvas.current,
      getSource: () => ({ img: imgs[current], scale: Number(gsap.getProperty(zooms[current], 'scale')) || 1 }),
    });

    const setIsland = (p, v, A, k) => {
      const s = Math.exp(p * Math.log(S_END));
      const x = v.sx + (0.5 - v.sx) * p;
      const y = v.sy + (0.5 - v.sy) * p + Math.sin(Math.PI * p) * v.bend;
      const r = v.rot * (1 - p);
      // Work in a uniform space (y measured in frame widths), then stretch back to the frame box.
      clip.current.setAttribute(
        'transform',
        `scale(1 ${A}) translate(${x} ${y / A}) rotate(${r}) scale(${v.m * k * s} ${k * s}) translate(${-v.ax} ${-v.ay})`,
      );
    };

    const finish = (next) => {
      frames[next].style.clipPath = 'none';
      gsap.set(frames[current], { opacity: 0, zIndex: 1 });
      gsap.set(frames[next], { zIndex: 2 });
      kb[current]?.kill();
      current = next;
      busy = false;
      schedule();
    };

    const go = async (next) => {
      if (busy || next === current) return;
      busy = true;
      const inc = frames[next];
      try { await imgs[next].decode(); } catch { /* already decoded or not decodable: show anyway */ }

      // Primary: the water transition. The next photo spreads out from a dropped stone.
      if (ripple) {
        const n = changes;
        const coast = SLIDES[next].coast;
        kenBurns(next);
        const ok = ripple.transition({
          img: imgs[next],
          getScale: () => Number(gsap.getProperty(zooms[next], 'scale')) || 1,
          origin: DROPS[coast][Math.floor(n / 2) % 2],
          seed: n * 2.3,
          duration: WATER_DUR,
          onDone: () => {
            gsap.set(inc, { opacity: 1 });
            finish(next);
          },
        });
        if (ok) { changes++; return; }
      }

      if (reduce) {
        gsap.set(inc, { zIndex: 3, opacity: 0 });
        gsap.to(inc, { opacity: 1, duration: 0.6, ease: 'sine.inOut', onComplete: () => finish(next) });
        return;
      }

      const box = el.getBoundingClientRect();
      const A = box.width / box.height;
      const k = (A >= 1 ? 0.34 : 0.62) / BALI_BOX.w;
      const coast = SLIDES[next].coast;
      const [ax, ay] = RESORT_POINTS[coast].anchor;
      const [sx, sy] = START[coast];
      const n = changes++;
      const v = {
        ax, ay, sx, sy,
        rot: n % 2 ? -4 : 5, // rotation alternates
        m: n % 4 >= 2 ? -1 : 1, // mirrored on the 3rd and 4th change of each cycle
        bend: n % 2 ? 0.1 : -0.1, // the flight path bends down, then up
      };
      setIsland(0, v, A, k);
      inc.style.clipPath = 'url(#hero-island)';
      gsap.set(inc, { opacity: 1, zIndex: 3 });
      kenBurns(next);
      const st = { p: 0 };
      gsap.to(st, {
        p: 1, duration: DUR, ease: 'power3.inOut',
        onUpdate: () => setIsland(st.p, v, A, k),
        onComplete: () => finish(next),
      });
    };

    function schedule() {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (document.hidden) { schedule(); return; }
        go((current + 1) % SLIDES.length);
      }, HOLD);
    }
    schedule();

    return () => {
      clearTimeout(timer);
      kb.forEach((t) => t?.kill());
      ripple?.destroy();
    };
  }, { scope: root });

  return (
    <section className="hero" id="top" ref={root} aria-label="Mimpi Resorts Bali">
      <svg className="sr-svg" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="hero-island" clipPathUnits="objectBoundingBox">
            <path ref={clip} d={BALI_PATH} />
          </clipPath>
        </defs>
      </svg>

      {SLIDES.map((s, i) => (
        <div className="hero-frame" key={s.name} aria-hidden={i === 0 ? undefined : 'true'}>
          <div className="hero-zoom">
            <img
              src={img(s.name, s.widths[0])}
              srcSet={srcSet(s.name, s.widths)}
              sizes="100vw"
              alt={i === 0 ? s.alt : ''}
              fetchPriority={i === 0 ? 'high' : 'low'}
              loading={i === 0 ? 'eager' : 'lazy'}
              decoding="async"
              draggable="false"
            />
          </div>
        </div>
      ))}
      <canvas ref={canvas} className="hero-ripple" aria-hidden="true" />
      <div className="hero-shade" aria-hidden="true" />

      <div className="hero-copy wrap">
        <h1>Mimpi Resorts Bali</h1>
        <p className="lead">
          Family-owned boutique dive and hot spring resorts in Bali’s best hidden corners. Wrecks and macro in Tulamben. Walls and hot springs in Menjangan.
        </p>
        <div className="btn-row">
          <a className="btn btn-gold" href="#book" onClick={() => prefill('Room rates')}>Check rates</a>
          <a className="btn btn-ghost-light" href="#coasts">Compare the two coasts</a>
        </div>
      </div>

      <ul className="hero-facts" aria-label="Key facts">
        <li>Menjangan since 1998</li>
        <li>Tulamben since 1994</li>
        <li>A PADI dive centre at each resort</li>
        <li>Breakfast included</li>
        <li>Save at least 5% when you book direct</li>
      </ul>
    </section>
  );
}
