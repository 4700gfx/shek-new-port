import Link from 'next/link';
import PageHero from '@/components/PageHero';
import SectionHeader from '@/components/SectionHeader';
import ArchBand from '@/components/ArchBand';
import ContactBand from '@/components/ContactBand';
import { principles } from '@/content/approach';

export const metadata = {
  title: 'About',
  description: 'Shekelton Jean is a Miami full-stack developer who co-founded a record label in 2017, managed 100+ hospitality accounts, supports 50+ court cases a week and runs 4700 GFX Studios.',
  alternates: { canonical: '/about' },
};

const path = [
  { y: '2014', h: 'Engineering program', p: 'Graduated from North Miami Senior High’s engineering program.' },
  { y: '2017', h: 'Co-founded 4700 Enterprises', p: 'Started a South Florida record label and creative services company with my co-founder, leading production, engineering and technology.' },
  { y: '2022', h: 'Founded 4700 GFX Studios', p: 'Started designing and building websites and web apps for clients, and kept learning through courses in JavaScript, React and web design.' },
  { y: '2023', h: 'Account Manager, FOH Worldwide', p: 'Managed 100+ hospitality accounts, from SAP order entry to returns, credits, logistics and reporting.' },
  { y: '2026', h: "Legal Assistant III, State Attorney's Office", p: 'Joined the Child Support Division, supporting 50+ cases a week from document preparation through court filing.' },
  { y: '2027', h: 'Computer Science, Miami Dade College', p: 'Starting an Associate of Arts in Computer Science in the fall.' },
];

export default function About() {
  return (
    <>
      <PageHero index="02" label="About" lines={['I’ve done the work', 'software is meant', 'to make easier.']}
        lead="I’m Shekelton Jean, a full-stack developer in Miami. My path runs through a record label, a hospitality account desk and a courthouse, and every stop shows up in how I build." />

      <section className="rule-b py-16 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="idx mb-8" data-reveal>The short version</p>
            <blockquote className="display-sm t-3 max-w-[18ch] text-[color:var(--color-accent)] lg:sticky lg:top-32" data-reveal>Operations taught me how work breaks down. Development taught me how to build the fix.</blockquote>
          </div>
          <div className="lg:col-span-8 prose-sj text-[1.1rem]" data-reveal>
            <p>For three years I was the person hospitality clients called when an order had to be right. I managed more than 100 accounts at FOH Worldwide, entering orders in SAP and working with Finance and the warehouse to fix returns, credits and shipments before they became problems.</p>
            <p>Today I work in the Child Support Division of the Miami-Dade State Attorney’s Office, where accuracy is not optional. I draft motions, e-file them, submit orders and keep case records straight across CORTS, CAMS and Odyssey for more than 50 cases a week.</p>
            <p>Alongside both jobs I built 4700 GFX Studios, the web studio I founded in 2022. It’s where I design and develop sites and apps in React, Next.js and Supabase, and where I learned to own a project from the first question to the launch.</p>
            <p>Before any of that, in 2017, I co-founded 4700 Enterprises, a South Florida record label and creative services company, where I still lead production, engineering and technology. It taught me to start things from nothing and keep them running.</p>
          </div>
        </div>
      </section>

      <ArchBand caption="Miami, FL" height="h-[34vh] min-h-[220px] max-h-[420px]" />

      <section className="rule-b py-16 sm:py-24">
        <div className="wrap">
          <SectionHeader index="02.1" label="Path" title="How I got here" />
          <ol className="mt-12 rule-t" data-stagger>
            {path.map((s) => (
              <li key={s.y} className="grid gap-3 rule-b py-7 sm:grid-cols-12">
                <span className="display text-[1.6rem] sm:col-span-2 text-[color:var(--color-accent)]">{s.y}</span>
                <h3 className="display-sm text-[1.2rem] sm:col-span-4">{s.h}</h3>
                <p className="muted sm:col-span-6">{s.p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="rule-b py-16 sm:py-24">
        <div className="wrap">
          <SectionHeader index="02.2" label="Principles" title="How I work" />
          <div className="mt-12 grid gap-px bg-[color:var(--color-line)] border border-[color:var(--color-line)] sm:grid-cols-2" data-stagger>
            {principles.map(([h, p]) => (
              <div key={h} className="bg-[color:var(--color-bg)] p-7 sm:p-9">
                <h3 className="display-sm t-3">{h}</h3>
                <p className="mt-3 muted">{p}</p>
              </div>
            ))}
          </div>
          <p className="mt-10" data-reveal><Link href="/approach" className="link-u">See the full approach</Link></p>
        </div>
      </section>

      <section className="rule-b py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4"><p className="idx" data-reveal>02.3 / Right now</p></div>
          <div className="lg:col-span-8 prose-sj text-[1.1rem]" data-reveal>
            <p>I’m building Shelf, a full-stack book tracker, to deepen my back-end skills in Node.js, Express and PostgreSQL, and I’m preparing to start my Computer Science degree at Miami Dade College in fall 2027.</p>
            <p>I’m open to front-end and full-stack roles, legal-tech and operations-tech teams, and freelance projects through 4700 GFX Studios.</p>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
