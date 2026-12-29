'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reduce = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = () => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

export default function Motion() {
  const path = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    if (reduce()) { root.classList.remove('is-motion'); return; }
    root.classList.add('is-motion');
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.vline').forEach((el) => gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, duration: 1.1, ease: 'power3.out', delay: 0.2 }));
      gsap.utils.toArray('[data-lines]').forEach((el) => {
        gsap.to(el.querySelectorAll('.ln > span'), { y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
      });
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.to(el, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', delay: Number(el.dataset.delay || 0),
          scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
      });
      gsap.utils.toArray('[data-stagger]').forEach((el) => {
        gsap.fromTo(el.children, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
      });
      gsap.utils.toArray('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count); const from = end > 1000 ? end - 30 : 0; const o = { v: from };
        el.textContent = String(from);
        gsap.to(o, { v: end, duration: 1.4, ease: 'power2.out', onUpdate: () => (el.textContent = String(Math.round(o.v))),
          scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
      });
      gsap.utils.toArray('[data-timeline]').forEach((el) => {
        const bar = el.querySelector('[data-timeline-bar]');
        if (bar) gsap.fromTo(bar, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 70%', end: 'bottom 60%', scrub: true } });
      });
      if (!coarse()) {
        gsap.utils.toArray('[data-parallax]').forEach((el) => {
          gsap.fromTo(el, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
        });
      }
    });
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { clearTimeout(t); ctx.revert(); };
  }, [path]);
  return null;
}
