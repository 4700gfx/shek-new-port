import PageHero from '@/components/PageHero';
import ContactBand from '@/components/ContactBand';
import { roles } from '@/content/resume';

export const metadata = {
  title: 'Experience',
  description: 'Shekelton Jean’s experience: founder and full-stack developer at 4700 GFX Studios, Legal Assistant III at the Miami-Dade State Attorney’s Office, and Account Manager at FOH Worldwide.',
  alternates: { canonical: '/experience' },
};

export default function Experience() {
  return (
    <>
      <PageHero index="03" label="Experience" lines={['Where I’ve', 'done the work']}
        lead="Three roles across development, legal operations and business operations. The details below match my resume." />
      <section className="py-16 sm:py-24">
        <div className="wrap relative" data-timeline>
          <div className="absolute left-[calc(clamp(16px,4vw,40px)+5px)] top-2 bottom-2 w-px bg-[color:var(--color-line)] md:left-[calc(clamp(16px,4vw,40px)+25%)]" aria-hidden="true">
            <div data-timeline-bar className="h-full w-full origin-top bg-[color:var(--color-accent)]" />
          </div>
          <ol className="space-y-16">
            {roles.map((r) => (
              <li key={r.id} id={r.id} className="relative grid gap-6 pl-8 md:grid-cols-4 md:pl-0 scroll-mt-28">
                <span aria-hidden="true" className="absolute left-0 top-2 h-[11px] w-[11px] bg-[color:var(--color-accent)] md:left-[calc(25%-5px)]" />
                <div className="md:pr-10" data-reveal>
                  <p className="idx">{r.discipline}</p>
                  <p className="mono mt-2 text-[13px] muted">{r.dates}</p>
                </div>
                <div className="md:col-span-3 md:pl-10" data-reveal>
                  <h2 className="display-sm h-2">{r.title}</h2>
                  <p className="mt-2 text-[1.05rem]">{r.org}{r.place ? `, ${r.place}` : ''}</p>
                  <p className="mt-5 lead">{r.overview}</p>
                  <h3 className="idx mt-8 mb-3">Responsibilities and results</h3>
                  <ul className="prose-sj">{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Competencies">{r.skills.map((s) => <li key={s} className="tag">{s}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
