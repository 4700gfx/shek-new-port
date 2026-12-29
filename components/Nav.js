'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Mark from './Mark';
import { nav } from '@/content/site';

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  const active = (href) => path === href || path.startsWith(href + '/');

  return (
    <header className="sticky top-0 z-50 rule-b bg-[color:var(--color-bg)]/92 backdrop-blur-sm">
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="shrink-0" aria-label="Shekelton Jean, home"><Mark className="h-8 w-auto" /></Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-7 text-[14px]">
            {nav.map((i) => (
              <li key={i.href}>
                <Link href={i.href} aria-current={active(i.href) ? 'page' : undefined}
                  className={`group inline-flex items-baseline gap-1.5 py-2 no-underline transition-colors ${active(i.href) ? 'text-[color:var(--color-ink)]' : 'text-[color:var(--color-muted)] hover:text-[color:var(--color-ink)]'}`}>
                  <span className="mono text-[11px] text-[color:var(--color-accent)]">{i.n}</span>
                  <span className={`border-b pb-0.5 ${active(i.href) ? 'border-[color:var(--color-accent)]' : 'border-transparent group-hover:border-[color:var(--color-line-strong)]'}`}>{i.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/contact" className="btn btn-secondary hidden sm:inline-flex !min-h-[42px]">Contact</Link>
          <button type="button" className="lg:hidden inline-flex h-11 w-11 items-center justify-center border border-[color:var(--color-line-strong)]"
            aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((o) => !o)}>
            <span aria-hidden="true" className="relative block h-[2px] w-5 bg-[color:var(--color-ink)] transition-transform" style={{ boxShadow: open ? 'none' : '0 6px 0 var(--color-ink)', transform: open ? 'rotate(45deg)' : 'translateY(-3px)' }} />
          </button>
        </div>
      </div>
      <div id="mobile-menu" hidden={!open} className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 z-40 bg-[color:var(--color-bg)] overflow-y-auto">
        <nav aria-label="Mobile" className="wrap py-8">
          <ul className="flex flex-col">
            {[...nav, { n: '07', label: 'Contact', href: '/contact' }].map((i) => (
              <li key={i.href} className="rule-b">
                <Link href={i.href} aria-current={active(i.href) ? 'page' : undefined} className="flex items-baseline gap-4 py-5 no-underline">
                  <span className="mono text-[12px] text-[color:var(--color-accent)]">{i.n}</span>
                  <span className="display text-[2rem]">{i.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="idx mt-8">Miami, FL / N 25.76 / W 80.19</p>
        </nav>
      </div>
    </header>
  );
}
