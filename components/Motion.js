'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

// One place for scroll motion. Elements opt in with data attributes; nothing here runs under reduced motion.
export default function Motion() {
  const path = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { root.classList.remove('is-motion'); return; }
    root.classList.add('is-motion');
    const once = (el, start = 'top 88%') => ({ trigger: el, start, once: true });
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.vline').forEach((el) => gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, duration: 1.2, ease: 'power3.out', delay: 0.25 }));
      gsap.utils.toArray('[data-lines]').forEach((el) =>
        gsap.to(el.querySelectorAll('.ln > span'), { y: 0, duration: 1, ease: 'power4.out', stagger: 0.09, scrollTrigger: once(el) }));
      gsap.utils.toArray('[data-words]').forEach((el) =>
        gsap.to(el.querySelectorAll('.w > span'), { y: 0, duration: 0.9, ease: 'power4.out', stagger: 0.035, delay: Number(el.dataset.delay || 0), scrollTrigger: once(el, 'top 92%') }));
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        const kind = el.dataset.reveal;
        const to = kind === 'clip' ? { clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'power4.inOut' }
          : { opacity: 1, x: 0, y: 0, duration: 0.8, ease: 'power3.out' };
        gsap.to(el, { ...to, delay: Number(el.dataset.delay || 0), scrollTrigger: once(el, 'top 90%') });
      });
      gsap.utils.toArray('[data-stagger]').forEach((el) =>
        gsap.fromTo(el.children, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.07, scrollTrigger: once(el) }));
      gsap.utils.toArray('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count); const from = end > 1000 ? end - 30 : 0; const o = { v: from };
        el.textContent = String(from);
        gsap.to(o, { v: end, duration: 1.6, ease: 'power2.out', onUpdate: () => (el.textContent = String(Math.round(o.v))), scrollTrigger: once(el, 'top 94%') });
      });
      gsap.utils.toArray('[data-timeline]').forEach((el) => {
        const bar = el.querySelector('[data-timeline-bar]');
        if (bar) gsap.fromTo(bar, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 70%', end: 'bottom 70%', scrub: 0.4 } });
        el.querySelectorAll('[data-timeline-item]').forEach((item) =>
          ScrollTrigger.create({ trigger: item, start: 'top 72%', end: 'bottom 72%', toggleClass: { targets: item, className: 'is-on' } }));
      });
      const prog = document.querySelector('[data-progress]');
      if (prog) gsap.to(prog, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.2 } });
      // Sticky lists: the panel in view lights its matching index.
      gsap.utils.toArray('[data-steps]').forEach((wrap) => {
        const marks = wrap.querySelectorAll('[data-step-mark]');
        wrap.querySelectorAll('[data-step]').forEach((panel, i) =>
          ScrollTrigger.create({ trigger: panel, start: 'top 55%', end: 'bottom 55%',
            onToggle: (s) => { if (s.isActive) marks.forEach((m, j) => m.classList.toggle('is-on', i === j)); } }));
      });
    });

    mm.add('(min-width: 1024px) and (pointer: fine)', () => {
      gsap.utils.toArray('[data-parallax]').forEach((el) =>
        gsap.fromTo(el, { yPercent: -Number(el.dataset.parallax || 8) }, { yPercent: Number(el.dataset.parallax || 8), ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
      // Pinned horizontal showcase.
      gsap.utils.toArray('[data-pin-x]').forEach((section) => {
        const track = section.querySelector('[data-pin-track]'); if (!track) return;
        const dist = () => Math.max(0, track.scrollWidth - section.clientWidth);
        gsap.to(track, { x: () => -dist(), ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 } });
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    const t = setTimeout(refresh, 450);
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    return () => { clearTimeout(t); window.removeEventListener('load', refresh); mm.revert(); ctx.revert(); };
  }, [path]);
  return null;
}
