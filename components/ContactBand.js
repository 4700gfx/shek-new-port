import Link from 'next/link';
import Magnetic from './Magnetic';
import Arrow from './Arrow';
import Words from './Words';
import { site } from '@/content/site';

export default function ContactBand({ index = '07' }) {
  return (
    <section className="relative overflow-hidden bg-[color:var(--color-light)] text-[color:var(--color-on-light)]">
      <div aria-hidden="true" className="absolute inset-0 opacity-[.5]" style={{ background: 'repeating-linear-gradient(90deg, rgba(26,24,21,.06) 0 1px, transparent 1px calc(100%/12))' }} />
      <div className="wrap relative grid gap-10 py-20 sm:py-28 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="mono mb-6 text-[12px] opacity-70">{index} / Contact</p>
          <Words as="h2" className="display t-1 max-w-[16ch]" text="Have a role or a project in mind? Let’s talk." />
        </div>
        <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:items-end">
          <Magnetic><Link href="/contact" className="btn btn-on-light !min-h-[60px] !px-8 text-[16px]" data-cursor="Write">Start a conversation <Arrow /></Link></Magnetic>
          <a href={`mailto:${site.email}`} className="link-u mono text-[13px]">{site.email}</a>
        </div>
      </div>
    </section>
  );
}
