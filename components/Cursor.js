'use client';
import { useEffect, useRef } from 'react';

export default function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;
    const el = ref.current; let x = 0, y = 0, cx = 0, cy = 0, raf;
    const move = (e) => { x = e.clientX; y = e.clientY; el.classList.add('on');
      el.classList.toggle('hot', !!e.target.closest('a, button, [data-hot]')); };
    const leave = () => el.classList.remove('on');
    const tick = () => { cx += (x - cx) * 0.22; cy += (y - cy) * 0.22; el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`; raf = requestAnimationFrame(tick); };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); };
  }, []);
  return <div ref={ref} className="cursor-ring" aria-hidden="true" />;
}
