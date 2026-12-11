'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { OFFERS, RESORTS, RATINGS, ROOMS } from '@/lib/content';
import { useSite } from './SiteState';

gsap.registerPlugin(useGSAP);

const today = () => new Date().toISOString().slice(0, 10);

export default function Book() {
  const root = useRef(null);
  const topicRef = useRef(null);
  const { coast, setCoast, enquiry, prefill } = useSite();
  const offers = useMemo(() => OFFERS.filter((o) => o.coast === coast), [coast]);
  const [order, setOrder] = useState(() => offers.map((_, i) => i));
  const [form, setForm] = useState({ topic: '', checkin: '', checkout: '', adults: '2', children: '0', name: '', message: '' });
  const anim = useRef(false);
  const drag = useRef(null);
  const resort = RESORTS[coast];

  useEffect(() => { setOrder(offers.map((_, i) => i)); }, [offers]);
  useEffect(() => {
    if (enquiry.stamp) setForm((f) => ({ ...f, topic: enquiry.topic }));
  }, [enquiry]);

  const { contextSafe } = useGSAP(() => {}, { scope: root });

  const next = contextSafe((dir = -1) => {
    if (anim.current || order.length < 2) return;
    const top = root.current.querySelector('.ticket.is-top');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    anim.current = true;
    const rotate = () => { setOrder((o) => [...o.slice(1), o[0]]); anim.current = false; };
    if (reduce || !top) { rotate(); return; }
    gsap.to(top, {
      x: `${dir * 115}%`, rotation: dir * 7, opacity: 0, duration: 0.45, ease: 'power2.in',
      onComplete: () => { gsap.set(top, { clearProps: 'all' }); rotate(); },
    });
  });

  const onDown = (e) => {
    if (e.target.closest('a, button')) return;
    drag.current = { x: e.clientX, t: performance.now(), el: e.currentTarget };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    gsap.set(drag.current.el, { x: dx, rotation: dx / 40 });
  };
  const onUp = (e) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    const { el, t } = drag.current;
    drag.current = null;
    const speed = Math.abs(dx) / Math.max(1, performance.now() - t);
    if (Math.abs(dx) > 80 || (Math.abs(dx) > 20 && speed > 0.11)) next(dx < 0 ? -1 : 1);
    else gsap.to(el, { x: 0, rotation: 0, duration: 0.35, ease: 'power3.out' });
  };

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const message = () => {
    const lines = [
      `Hello ${resort.name},`,
      form.topic && `I am interested in: ${form.topic}`,
      (form.checkin || form.checkout) && `Dates: ${form.checkin || '?'} to ${form.checkout || '?'}`,
      `Guests: ${form.adults} adult(s), ${form.children} child(ren)`,
      form.message,
      form.name && `Name: ${form.name}`,
    ].filter(Boolean);
    return lines.join('\n');
  };

  const sendWhatsApp = (e) => {
    e.preventDefault();
    window.open(`https://wa.me/${resort.whatsapp}?text=${encodeURIComponent(message())}`, '_blank', 'noopener');
  };
  const mailto = `mailto:${resort.email}?cc=info@mimpi.com&subject=${encodeURIComponent(`Enquiry: ${form.topic || 'Room rates'}`)}&body=${encodeURIComponent(message())}`;

  return (
    <section className="screen book" id="book" ref={root} aria-labelledby="book-title">
      <div className="book-grid wrap">
        <div className="book-offers">
          <h2 id="book-title">Book direct with Mimpi</h2>
          <p>Our lowest rates and the special offers below are only here and with our reservations team. Swipe or tap through the current {resort.short} offers.</p>
          <div className="ticket-stack" aria-live="polite">
            {order.slice(0, 3).map((idx, pos) => {
              const o = offers[idx];
              if (!o) return null;
              return (
                <article
                  key={`${coast}-${o.name}`}
                  className={`ticket pos-${pos}${pos === 0 ? ' is-top' : ''}`}
                  aria-hidden={pos === 0 ? undefined : 'true'}
                  onPointerDown={pos === 0 ? onDown : undefined}
                  onPointerMove={pos === 0 ? onMove : undefined}
                  onPointerUp={pos === 0 ? onUp : undefined}
                  onPointerCancel={pos === 0 ? onUp : undefined}
                >
                  <h3>{o.name}</h3>
                  <p className="ticket-detail">{o.detail}</p>
                  <p className="ticket-price">{o.price}{o.alt && <span>{o.alt}</span>}</p>
                  {pos === 0 && (
                    <div className="ticket-actions">
                      <a className="btn btn-gold btn-sm" href="#enquiry" onClick={() => { prefill(o.name, o.coast); topicRef.current?.focus({ preventScroll: true }); }}>Ask about this offer</a>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => next(-1)}>Next offer</button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
          <ol className="ticket-dots" aria-hidden="true">
            {offers.map((o, i) => <li key={o.name} className={order[0] === i ? 'is-on' : ''} />)}
          </ol>
          <p className="ratings">
            {RATINGS.filter(([n]) => coast === 'menjangan' || n !== 'Agoda').map(([n, s]) => (
              <span key={n}><strong>{s}</strong> {n}</span>
            ))}
          </p>
        </div>

        <div className="book-form-wrap">
          <form className="enquiry" id="enquiry" onSubmit={sendWhatsApp} aria-label={`Enquiry to ${resort.name}`}>
            <div className="field field-resort">
              <span className="label" id="resort-label">Resort</span>
              <div className="seg" role="group" aria-labelledby="resort-label">
                {Object.values(RESORTS).map((r) => (
                  <button key={r.key} type="button" aria-pressed={coast === r.key} onClick={() => setCoast(r.key)}>{r.short}</button>
                ))}
              </div>
            </div>
            <label className="field field-topic">
              <span className="label">Interested in</span>
              <input ref={topicRef} list="topics" value={form.topic} onChange={set('topic')} placeholder="Room rates, an offer, a dive course…" />
              <datalist id="topics">
                {['Room rates', ...ROOMS[coast].map((r) => r.name), ...offers.map((o) => o.name), 'Dive package', 'Wedding', 'Group or retreat booking', 'Airport transfer'].map((t) => <option key={t} value={t} />)}
              </datalist>
            </label>
            <label className="field">
              <span className="label">Check-in</span>
              <input type="date" min={today()} value={form.checkin} onChange={set('checkin')} />
            </label>
            <label className="field">
              <span className="label">Check-out</span>
              <input type="date" min={form.checkin || today()} value={form.checkout} onChange={set('checkout')} />
            </label>
            <label className="field">
              <span className="label">Adults</span>
              <input type="number" min="1" max="12" inputMode="numeric" value={form.adults} onChange={set('adults')} />
            </label>
            <label className="field">
              <span className="label">Children</span>
              <input type="number" min="0" max="12" inputMode="numeric" value={form.children} onChange={set('children')} />
            </label>
            <label className="field field-full">
              <span className="label">Your name</span>
              <input autoComplete="name" value={form.name} onChange={set('name')} />
            </label>
            <label className="field field-msg">
              <span className="label">Message</span>
              <textarea rows="2" value={form.message} onChange={set('message')} placeholder="Anything we should know?" />
            </label>
            <div className="form-actions field-full">
              <button type="submit" className="btn btn-green">Send on WhatsApp</button>
              <a className="btn btn-ghost" href={mailto}>Send by email</a>
              <p className="fine">Opens WhatsApp ({resort.whatsappLabel}) or your email app with the message ready to send.</p>
            </div>
          </form>

          <div className="book-benefits">
            <p className="benefits-title">Book direct at {resort.short} and get</p>
            <ul className="ticks">{resort.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
