'use client';
import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const Ctx = createContext(null);

export function SiteStateProvider({ children }) {
  const [coast, setCoast] = useState('menjangan');
  const [enquiry, setEnquiry] = useState({ topic: '', stamp: 0 });

  // Called by any "Check rates / Ask about this" link before it scrolls to #book.
  const prefill = useCallback((topic, nextCoast) => {
    if (nextCoast) setCoast(nextCoast);
    setEnquiry({ topic: topic || '', stamp: Date.now() });
  }, []);

  const value = useMemo(() => ({ coast, setCoast, enquiry, prefill }), [coast, enquiry, prefill]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useSite = () => useContext(Ctx);
