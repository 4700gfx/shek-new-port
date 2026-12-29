import Link from 'next/link';
import PageHero from '@/components/PageHero';
import DeviceMock from '@/components/DeviceMock';
import ContactBand from '@/components/ContactBand';
import Arrow from '@/components/Arrow';
import { projects } from '@/content/projects';

export const metadata = {
  title: 'Work',
  description: 'Case studies by Shekelton Jean: the 4700 GFX Studios site, a portfolio for the photographer Tate, Shelf, a full-stack book tracker, and a parlay generator built with a colleague.',
  alternates: { canonical: '/work' },
};

export default function WorkPage() {
  return (
    <>
      <PageHero index="01" label="Work" lines={['Case studies,', 'start to finish.']}
        lead="A studio site in production, a client portfolio, a full-stack app I’m building to learn the back end, and a collaboration. Each one shows the problem, the decisions and what came of it." />
      <section className="py-8 sm:py-16">
        <ol className="wrap">
          {projects.map((p, i) => (
            <li key={p.slug} className="rule-b py-16 sm:py-24">
              <Link href={`/work/${p.slug}`} className="group grid gap-10 no-underline lg:grid-cols-12 lg:items-center" data-cursor="Open">
                <div className={`lg:col-span-7 ${i % 2 ? 'lg:order-2 lg:col-start-6' : ''}`} data-reveal="clip">
                  <div className="transition-transform duration-700 ease-[cubic-bezier(.2,.7,.1,1)] group-hover:-translate-y-1.5"><DeviceMock project={p} index={i} size="lg" /></div>
                </div>
                <div className={`lg:col-span-4 ${i % 2 ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-9'}`} data-reveal>
                  <p className="idx mb-4">{String(i + 1).padStart(2, '0')} / {p.category}</p>
                  <h2 className="display t-2 transition-colors group-hover:text-[color:var(--color-accent)]">{p.title}</h2>
                  <p className="mt-5 ink-2">{p.summary}</p>
                  <dl className="mt-8 grid grid-cols-2 gap-4 rule-t pt-5 text-[14px]">
                    <div><dt className="mono text-[11px] muted">Role</dt><dd className="m-0 mt-1">{p.role}</dd></div>
                    <div><dt className="mono text-[11px] muted">Status</dt><dd className="m-0 mt-1 flex items-center gap-2"><span className="dot" style={{ '--c': p.status === 'Live' ? 'var(--color-patina)' : 'var(--color-ember)' }} aria-hidden="true" />{p.status} / {p.year}</dd></div>
                  </dl>
                  <span className="mt-8 inline-flex items-center gap-3 text-[15px]"><span className="link-u">Read the case study</span><Arrow /></span>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <ContactBand />
    </>
  );
}
