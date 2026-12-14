'use client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// Text and image reveals: one choreographed timeline per section, played once when the section
// arrives (by scroll or by a nav jump).
//   heading  lines rise out of a mask (SplitText); the split is reverted afterwards for React
//   text     supporting copy and controls fade up in reading order
//   images   a clip-path wipe uncovers each photo while the photo settles from a slight zoom;
//            wipe directions differ per section (and alternate in the experiences mosaic)
//   rest     the remaining parts ease up with a short stagger
// The hero plays on load: the first photo opens out from an inset window, then the copy rises
// (hidden before first paint by the `motion-ok` class from the inline script in layout.js).
// Failsafe: any section on screen that has not played is played at 2s, after every scroll stop
// and after nav jumps. Reduced motion: nothing is hidden or moved.

const WIPE = {
  up: 'inset(100% 0% 0% 0%)', // rises from the bottom edge
  down: 'inset(0% 0% 100% 0%)', // drops from the top edge
  left: 'inset(0% 0% 0% 100%)', // opens from the right edge towards the left
  right: 'inset(0% 100% 0% 0%)', // opens from the left edge towards the right
};
const OPEN = 'inset(0% 0% 0% 0%)';

const SECTIONS = [
  {
    id: 'coasts',
    text: ['.split-head p'],
    images: [['.coast-panels', 'right']],
    rest: ['.coast-card', '.coast-foot'],
    fade: ['.coast-map'], // positioned by a transform, so opacity only
  },
  {
    id: 'stay',
    text: ['.stay-head p', '.stay-head .coast-switch'],
    images: [['.room', 'up']],
  },
  {
    id: 'springs',
    text: ['.springs-fact'],
    rest: ['.spring-list li'],
    images: [['.spring-frame', 'left'], ['.spring-inset', 'up']],
  },
  {
    id: 'dive',
    text: ['.dive-switch', '.dive-title', '.dive-facts li'],
    images: [['.dive-photo', 'down']],
    rest: ['.gauge', '.sites-head', '.site-row', '.courses-head', '.courses li', '.reviews > *'],
  },
  {
    id: 'experiences',
    text: ['.exp-head p', '.exp-tools'],
    images: [['.tile', 'alt']],
  },
  {
    id: 'book',
    text: ['.book-offers > p'],
    images: [['.ticket-stack', 'right'], ['.enquiry', 'up']],
    rest: ['.ticket-dots', '.book-offers .ratings', '.benefits-title', '.book-benefits .ticks li'],
  },
];

const splitLines = (el) => SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line' });

function sectionTimeline(section, cfg) {
  const q = (sel) => gsap.utils.toArray(section.querySelectorAll(sel));
  const tl = gsap.timeline({ paused: true });

  const h2 = section.querySelector('h2');
  const split = h2 ? splitLines(h2) : null;
  if (split) tl.from(split.lines, { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.1 }, 0);

  const text = (cfg.text || []).flatMap(q);
  if (text.length) tl.from(text, { opacity: 0, y: 22, duration: 0.7, ease: 'power3.out', stagger: 0.07, clearProps: 'transform,opacity' }, 0.18);

  let at = 0.25;
  const wiped = [];
  (cfg.images || []).forEach(([sel, dir]) => {
    const els = q(sel);
    wiped.push(...els);
    els.forEach((el, i) => {
      const d = dir === 'alt' ? (i % 2 ? 'down' : 'up') : dir;
      const start = at + i * 0.09;
      tl.fromTo(el, { clipPath: WIPE[d] }, { clipPath: OPEN, duration: 1.15, ease: 'expo.inOut', clearProps: 'clipPath' }, start);
      const imgs = el.querySelectorAll('img');
      if (imgs.length) tl.from(imgs, { scale: 1.22, duration: 1.5, ease: 'expo.out', clearProps: 'transform' }, start + 0.1);
    });
    at += 0.2 + els.length * 0.03;
  });

  const rest = (cfg.rest || []).flatMap(q);
  if (rest.length) tl.from(rest, { opacity: 0, y: 18, duration: 0.6, ease: 'power3.out', stagger: 0.035, clearProps: 'transform,opacity' }, 0.5);
  const fade = (cfg.fade || []).flatMap(q);
  if (fade.length) tl.from(fade, { opacity: 0, duration: 0.8, ease: 'power2.out', clearProps: 'opacity' }, 0.9);

  if (split) tl.call(() => split.revert()); // give React its text nodes back
  // Final state guaranteed: if any tween was interrupted (for example by a hover tween on the same
  // element), nothing may stay clipped, shifted or faded once the section has played.
  tl.call(() => {
    gsap.set(wiped, { clearProps: 'clipPath' });
    wiped.forEach((el) => gsap.set(el.querySelectorAll('img'), { clearProps: 'transform' }));
    gsap.set([...text, ...rest], { clearProps: 'transform,opacity' });
    gsap.set(fade, { clearProps: 'opacity' });
  });
  return tl;
}

function heroTimeline() {
  const hero = document.getElementById('top');
  if (!hero) return;
  const frame = hero.querySelector('.hero-frame');
  const h1 = hero.querySelector('h1');
  const split = splitLines(h1);
  gsap.timeline({ delay: 0.1 })
    .fromTo(frame, { clipPath: 'inset(7% 6% 7% 6% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.5, ease: 'expo.inOut' }, 0)
    .set(frame, { clipPath: 'none' })
    .call(() => hero.classList.add('is-open')) // the water ripple may show from now on
    .set(h1, { opacity: 1 }, 0)
    .from(split.lines, { yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.12 }, 0.55)
    // fromTo: these start hidden by CSS, so a plain from() would animate to the hidden value
    .fromTo('.hero-copy .lead', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', clearProps: 'transform' }, 0.8)
    .set('.hero-copy .btn-row', { opacity: 1 }, 0.95)
    .fromTo('.hero-copy .btn-row .btn', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08, clearProps: 'transform,opacity' }, 0.95)
    .fromTo('.hero-facts li', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.06, clearProps: 'transform' }, 1.05)
    .call(() => split.revert());
}

export default function Motion() {
  useGSAP(() => {
    if (!window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    let alive = true;
    let ctx = null;
    let t = 0;
    let idle = 0;
    const timelines = [];
    const played = new Set();

    const showVisible = () => {
      timelines.forEach(({ section, play }) => {
        const r = section.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.9 && r.bottom > 0) play();
      });
    };
    const onScroll = () => { clearTimeout(idle); idle = setTimeout(showVisible, 400); };

    // Wait for the web fonts so heading lines are measured in the real typeface.
    document.fonts.ready.then(() => {
      if (!alive) return;
      ctx = gsap.context(() => {
        heroTimeline();
        SECTIONS.forEach((cfg) => {
          const section = document.getElementById(cfg.id);
          if (!section) return;
          const tl = sectionTimeline(section, cfg);
          const play = () => { if (!played.has(tl)) { played.add(tl); tl.play(); } };
          timelines.push({ section, play });
          ScrollTrigger.create({ trigger: section, start: 'top 75%', once: true, onEnter: play });
        });
      });
      t = setTimeout(showVisible, 2000);
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('hashchange', showVisible);
    });

    return () => {
      alive = false;
      clearTimeout(t);
      clearTimeout(idle);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', showVisible);
      ctx?.revert();
    };
  });
  return null;
}
