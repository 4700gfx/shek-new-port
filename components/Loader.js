'use client';
import { useEffect, useState } from 'react';
import Mark from './Mark';

// Shown once per browser session, never under reduced motion.
export default function Loader() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem('sj-loaded') === '1'; sessionStorage.setItem('sj-loaded', '1'); } catch {}
    if (seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setShow(true);
    const t = setTimeout(() => setShow(false), 950);
    return () => clearTimeout(t);
  }, []);
  if (!show) return null;
  return (
    <div className="loader" aria-hidden="true">
      <Mark className="h-16 w-auto" />
      <span className="bar"><i /></span>
    </div>
  );
}
