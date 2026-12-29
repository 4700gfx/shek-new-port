'use client';
import { useEffect, useRef } from 'react';

// Stone ring that trails the pointer, grows over links, and shows a word over elements with data-cursor.
export default function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current, label = el.querySelector('b'); let x = -100, y = -100, cx = x, cy = y, raf;
    const move = (e) => {
      x = e.clientX; y = e.clientY; el.classList.add('on');
      const t = e.target.closest('a, button, [data-cursor], input, select, textarea, label');
      const word = t?.closest('[data-cursor]')?.dataset.cursor;
      el.classList.toggle('hot', !!t && !t.matches('input, select, textarea'));
      el.classList.toggle('label', !!word); label.textContent = word || '';
    };
    const leave = () => el.classList.remove('on');
    const tick = () => { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`; raf = requestAnimationFrame(tick); };
    addEventListener('pointermove', move, { passive: true }); document.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); };
  }, []);
  return <div ref={ref} className="cursor-ring" aria-hidden="true"><b /></div>;
}
