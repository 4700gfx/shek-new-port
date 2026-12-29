import Link from 'next/link';
import Lines from '@/components/Lines';
import SectionHeader from '@/components/SectionHeader';
import ArchBand from '@/components/ArchBand';
import ProjectCard from '@/components/ProjectCard';
import ContactBand from '@/components/ContactBand';
import { site, disciplines, stats } from '@/content/site';
import { projects } from '@/content/projects';

export const metadata = { alternates: { canonical: '/' } };

const bring = [
  { h: 'Development', p: 'React, Next.js, Node.js, Supabase and SQL, shipped through GitHub and Vercel.', href: '/skills' },
  { h: 'Legal operations', p: 'Motions, e-filing and case records across CORTS, CAMS and Odyssey, on court deadlines.', href: '/experience#sao' },
  { h: 'Business operations', p: 'Account management, SAP order entry, returns and credits, logistics and reporting.', href: '/experience#foh' },
];

export default function Home() {
  return (
    <>
      <section className="relative rule-b">
        <div className="grid-lines" />
        <span className="vline hidden lg:block" style={{ left: 'calc(58.333% )' }} />
        <div className="wrap relative grid lg:grid-cols-12">
          <div className="py-16 sm:py-24 lg:col-span-7 lg:pr-12">
            <p className="idx mb-6" data-reveal>{site.name} / {site.location}</p>
            <Lines className="display h-hero" lines={['I build software', 'for the way work', 'actually gets done.']} />
            <p className="lead mt-8" data-reveal data-delay="0.3">{site.intro}</p>
            <div className="mt-10 flex flex-wrap gap-3" data-reveal data-delay="0.4">
              <Link href="/work" className="btn btn-primary">View case studies</Link>
              <Link href="/resume" className="btn btn-secondary">Resume</Link>
            </div>
          </div>
          <div className="pb-14 lg:col-span-5 lg:py-24 lg:pl-12">
            <ul className="mono text-[14px]" data-stagger aria-label="Backgrounds">
              {disciplines.map((d) => (
                <li key={d.name} className="flex flex-wrap items-baseline justify-between gap-2 rule-b py-5">
                  <span className="text-[color:var(--color-ink)]">{d.name}</span>
                  <span className="muted text-[12.5px] text-right">{d.where}, {d.when}</span>
                </li>
              ))}
            </ul>
            <p className="idx mt-6" data-reveal>Scroll for selected work</p>
          </div>
        </div>
      </section>

      <ArchBand caption="Miami, FL" />

      <section className="rule-b py-20 sm:py-28">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeader index="01" label="Selected work" title="Systems, sites and tools I’ve built" />
            <Link href="/work" className="link-u" data-reveal>All case studies</Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2" data-stagger>
            {projects.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
          </div>
        </div>
      </section>

      <section className="rule-b">
        <div className="wrap grid sm:grid-cols-3">
          {stats.map((s, i) => (
            <div key={s.label} className={`py-12 sm:py-16 ${i ? 'rule-t sm:border-t-0 sm:border-l sm:border-[color:var(--color-line)] sm:pl-8' : ''}`}>
              <p className="display text-[clamp(3rem,6vw,4.75rem)] leading-none">
                <span data-count={s.value}>{s.value}</span>{s.suffix && <span className="text-[color:var(--color-accent)]">{s.suffix}</span>}
              </p>
              <p className="mt-3 muted text-[15px] max-w-[26ch]">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rule-b py-20 sm:py-28">
        <div className="wrap">
          <SectionHeader index="02" label="What I bring" title="Three backgrounds, one way of working"
            lead="I’ve managed the accounts, filed the motions and written the code, so I build tools around how work really moves." />
          <div className="mt-12 grid rule-t md:grid-cols-3" data-stagger>
            {bring.map((b, i) => (
              <Link key={b.h} href={b.href} className={`group block py-8 no-underline md:pr-8 ${i ? 'rule-t md:border-t-0 md:border-l md:border-[color:var(--color-line)] md:pl-8' : ''}`}>
                <h3 className="display-sm h-3">{b.h}</h3>
                <p className="mt-3 muted">{b.p}</p>
                <span className="mt-5 inline-block link-u text-[15px]">Learn more</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="rule-b py-20 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5"><SectionHeader index="03" label="About" title="From the client side to the codebase" /></div>
          <div className="lg:col-span-7 prose-sj lead !max-w-none" data-reveal>
            <p>I spent three years managing more than 100 hospitality accounts at FOH Worldwide, and today I support the Child Support Division at the Miami-Dade State Attorney’s Office. In 2022 I founded 4700 GFX Studios, where I design and build websites and web apps.</p>
            <p>That mix is the point: I know what it takes to keep an order, a case or a launch on track, and I build software with that in mind.</p>
            <Link href="/about" className="link-u text-[16px] text-[color:var(--color-ink)]">More about me</Link>
          </div>
        </div>
      </section>

      <ContactBand index="04" />
    </>
  );
}
