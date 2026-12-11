'use client';
import { RESORTS } from '@/lib/content';
import DreamLine from './DreamLine';
import { useSite } from './SiteState';

// One switch, shared state: changing it here changes the coast in every section.
export default function CoastSwitch({ tone = 'light', label = 'Choose a coast' }) {
  const { coast, setCoast } = useSite();
  return (
    <div className={`coast-switch tone-${tone}`} role="group" aria-label={label}>
      {Object.values(RESORTS).map((r) => (
        <button
          key={r.key}
          type="button"
          aria-pressed={coast === r.key}
          onClick={() => setCoast(r.key)}
        >
          {r.short}
          {coast === r.key && <DreamLine key={coast} className="is-drawn" />}
        </button>
      ))}
    </div>
  );
}
