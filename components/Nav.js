'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Mark from './Mark';
import Magnetic from './Magnetic';
import { nav, site } from '@/content/site';

const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bar, setBar] = useState({ x: 0, w: 0, on: false });
  const list = useRef(null);
  const active = (href) => path === href || path.startsWith(href + '/');

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  // The indicator rests under the current page and slides to whatever item is hovered or focused.
  const moveTo = (el) => {
    if (!el || !list.current) return setBar((b) => ({ ...b, on: false }));
    const a = list.current.getBoundingClientRect(), r = el.getBoundingClientRect();
    setBar({ x: r.left - a.left, w: r.width, on: true });
  };
  const rest = () => moveTo(list.current?.querySelector('[aria-current="page"] [data-label]'));
  useIso(() => { rest(); }, [path]);
  useEffect(() => { addEventListener('resize', rest); return () => removeEventListener('resize', rest); });

  return (
    <header className={`sticky top-0 z-50 transition-[background-color,border-color] duration-500 border-b ${scrolled || open ? 'bg-[color:var(--color-basalt)]/88 backdrop-blur-md border-[color:var(--color-line)]' : 'bg-transparent border-transparent'}`}>
      <div className="progress" data-progress aria-hidden="true" />
      <div className="wrap flex h-[76px] items-center justify-between gap-6">
        <Link href="/" className="shrink-0" aria-label={`${site.name}, home`}><Mark className="h-8 w-auto" /></Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul ref={list} className="relative flex gap-8 text-[14px]" onMouseLeave={rest} onBlur={rest}>
            {nav.map((i) => (
              <li key={i.href}>
                <Link href={i.href} aria-current={active(i.href) ? 'page' : undefined}
                  onMouseEnter={(e) => moveTo(e.currentTarget.querySelector('[data-label]'))}
                  onFocus={(e) => moveTo(e.currentTarget.querySelector('[data-label]'))}
                  className={`inline-flex items-baseline gap-1.5 py-3 no-underline transition-colors duration-300 ${active(i.href) ? 'text-[color:var(--color-ink)]' : 'text-[color:var(--color-muted)] hover:text-[color:var(--color-ink)]'}`}>
                  <span className="mono text-[10.5px] text-[color:var(--color-accent)]">{i.n}</span>
                  <span data-label>{i.label}</span>
                </Link>
              </li>
            ))}
            <span aria-hidden="true" className="pointer-events-none absolute bottom-1 left-0 h-px bg-[color:var(--color-accent)] transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(.2,.7,.1,1)]"
              style={{ width: bar.w, transform: `translateX(${bar.x}px)`, opacity: bar.on ? 1 : 0 }} />
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <Magnetic strength={0.25} className="hidden sm:inline-block">
            <Link href="/contact" className="btn btn-secondary !min-h-[44px] !px-5" aria-current={active('/contact') ? 'page' : undefined}>
              <span className="dot" style={{ '--c': 'var(--color-patina)' }} aria-hidden="true" />Contact
            </Link>
          </Magnetic>
          <button type="button" className="lg:hidden inline-flex h-11 w-11 items-center justify-center border border-[color:var(--color-line-strong)]"
            aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
            <span aria-hidden="true" className="relative block h-[2px] w-5 bg-[color:var(--color-ink)] transition-transform duration-300"
              style={{ boxShadow: open ? 'none' : '0 6px 0 var(--color-ink)', transform: open ? 'rotate(45deg)' : 'translateY(-3px)' }} />
          </button>
        </div>
      </div>
      <div id="mobile-menu" hidden={!open} className="lg:hidden fixed inset-x-0 top-[76px] bottom-0 z-40 overflow-y-auto bg-[color:var(--color-basalt)]">
        <div className="grid-lines" aria-hidden="true" />
        <nav aria-label="Mobile" className="wrap relative py-8">
          <ul className="flex flex-col">
            {[...nav, { n: '07', label: 'Contact', href: '/contact' }].map((i, k) => (
              <li key={i.href} className="rule-b menu-item" style={{ animationDelay: `${k * 45}ms` }}>
                <Link href={i.href} aria-current={active(i.href) ? 'page' : undefined} className="flex items-baseline justify-between gap-4 py-5 no-underline">
                  <span className="display text-[2.1rem]">{i.label}</span>
                  <span className="mono text-[12px] text-[color:var(--color-accent)]">{i.n}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="idx mt-8">{site.location} / {site.coords}</p>
        </nav>
      </div>
    </header>
  );
}
