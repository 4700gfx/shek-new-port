import Link from 'next/link';
import Mark from './Mark';
import { site, nav } from '@/content/site';

export default function Footer() {
  return (
    <footer className="rule-t mt-0">
      <div className="wrap grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Mark className="h-10 w-auto" />
          <p className="mt-5 max-w-sm muted">{site.headline}. Based in Miami, working with teams anywhere.</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <p className="idx mb-3">Pages</p>
          <ul className="grid grid-cols-2 gap-y-2 text-[15px]">
            {nav.map((i) => <li key={i.href}><Link className="muted hover:text-[color:var(--color-ink)] no-underline" href={i.href}>{i.label}</Link></li>)}
            <li><Link className="muted hover:text-[color:var(--color-ink)] no-underline" href="/contact">Contact</Link></li>
          </ul>
        </nav>
        <div className="md:col-span-4">
          <p className="idx mb-3">Elsewhere</p>
          <ul className="space-y-2 text-[15px]">
            <li><a className="link-u" href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a className="link-u" href={site.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a className="link-u" href={site.links.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a className="link-u" href={site.links.studio} target="_blank" rel="noopener noreferrer">4700 GFX Studios</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-3 rule-t py-5 mono text-[12px] muted">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>{site.coords}</span>
      </div>
    </footer>
  );
}
