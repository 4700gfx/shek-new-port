import Link from 'next/link';
import PageHero from '@/components/PageHero';
import ContactBand from '@/components/ContactBand';
import { experience } from '@/content/experience';
import { education, certifications } from '@/content/resume';

export const metadata = {
  title: 'Experience',
  description: 'Four roles in detail: founder of 4700 GFX Studios, Legal Assistant III at the Miami-Dade State Attorney’s Office, Account Manager at FOH Worldwide, and co-founder of 4700 Enterprises.',
  alternates: { canonical: '/experience' },
};

const Part = ({ n, title, children, wide }) => (
  <div className={`rule-t pt-6 ${wide ? 'md:col-span-2' : ''}`} data-reveal>
    <p className="idx-patina mb-3">{n} / {title}</p>
    {children}
  </div>
);

export default function ExperiencePage() {
  return (
    <>
      <PageHero index="03" label="Experience" lines={['Four fields,', 'one working', 'record.']}
        lead="Software engineering, legal operations, business operations, and music and entertainment. Here is what each role involved, how I worked, and what came of it." >
        <nav aria-label="Roles" className="mt-12">
          <ol className="grid gap-px bg-[color:var(--color-line)] sm:grid-cols-2 lg:grid-cols-4" data-stagger>
            {experience.map((r, i) => (
              <li key={r.id} className="bg-[color:var(--color-bg)]">
                <a href={`#${r.id}`} className="group block p-5 no-underline transition-colors hover:bg-[color:var(--color-surface)]">
                  <p className="idx mb-3">{String(i + 1).padStart(2, '0')} / {r.dates}</p>
                  <p className="display-sm text-[1.05rem] group-hover:text-[color:var(--color-accent)] transition-colors">{r.org}</p>
                  <p className="mt-1 text-[14px] muted">{r.title}</p>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </PageHero>

      <div className="wrap relative" data-timeline>
        <span aria-hidden="true" className="absolute bottom-0 left-[calc(var(--gutter)+5px)] top-0 w-px bg-[color:var(--color-line)]" />
        <span aria-hidden="true" data-timeline-bar className="absolute bottom-0 left-[calc(var(--gutter)+5px)] top-0 w-px origin-top bg-[color:var(--color-accent)]" />
        {experience.map((r, i) => (
          <article key={r.id} id={r.id} data-timeline-item className="tl-item relative scroll-mt-24 py-20 sm:py-28" aria-labelledby={`${r.id}-h`}>
            <div className="grid gap-12 pl-8 sm:pl-12 lg:grid-cols-12 lg:pl-0">
              <span aria-hidden="true" className="tl-node absolute left-0 top-[5.4rem] h-[11px] w-[11px] rotate-45 border border-[color:var(--color-line-strong)] bg-[color:var(--color-bg)] sm:top-[7.4rem]" />
              <header className="lg:col-span-4 lg:pl-14">
                <div className="lg:sticky lg:top-28">
                  <p className="idx mb-4">{String(i + 1).padStart(2, '0')} / {r.discipline}</p>
                  <h2 id={`${r.id}-h`} className="display t-2">{r.org}</h2>
                  <p className="mt-3 text-[1.05rem]">{r.title}</p>
                  {r.unit && <p className="mt-1 text-[15px] muted">{r.unit}</p>}
                  <p className="mt-4 mono text-[12px] muted">{r.dates}{r.place ? ` / ${r.place}` : ''}</p>
                  <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tools and systems">
                    {r.tools.map((t) => <li key={t} className="tag">{t}</li>)}
                  </ul>
                </div>
              </header>
              <div className="lg:col-span-8">
                <p className="overview max-w-[40ch]" data-reveal>{r.overview}</p>
                <div className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2">
                  <Part n="01" title="Responsibilities" wide>
                    <ul className="prose-sj grid gap-x-10 md:grid-cols-2">{r.responsibilities.map((x) => <li key={x}>{x}</li>)}</ul>
                  </Part>
                  <Part n="02" title="Processes and systems">
                    <ul className="prose-sj">{r.systems.map((x) => <li key={x}>{x}</li>)}</ul>
                  </Part>
                  <Part n="03" title="Skills developed">
                    <ul className="flex flex-wrap gap-2">{r.skills.map((x) => <li key={x} className="tag">{x}</li>)}</ul>
                  </Part>
                  <Part n="04" title="Problems and solutions" wide>
                    <dl className="grid gap-px bg-[color:var(--color-line)] md:grid-cols-[1fr_1fr]">
                      {r.problems.map(([p, s]) => (
                        <div key={p} className="contents">
                          <dt className="bg-[color:var(--color-surface)] p-5 text-[15px] ink-2"><span className="mono mb-2 block text-[11px] text-[color:var(--color-ember)]">Problem</span>{p}</dt>
                          <dd className="m-0 bg-[color:var(--color-surface)] p-5 text-[15px]"><span className="mono mb-2 block text-[11px] text-[color:var(--color-patina)]">What I did</span>{s}</dd>
                        </div>
                      ))}
                    </dl>
                  </Part>
                  <Part n="05" title="Efficiency">
                    <p className="text-[15px] ink-2">{r.efficiency}</p>
                  </Part>
                  <Part n="06" title="Documented results">
                    <ul className="prose-sj">{r.results.map((x) => <li key={x}>{x}</li>)}</ul>
                  </Part>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="section rule-t">
        <div className="wrap grid gap-12 md:grid-cols-2">
          <div data-reveal>
            <p className="idx mb-5">Education</p>
            <ul className="space-y-6">
              {education.map((e) => (
                <li key={e.org}><p className="display-sm text-[1.15rem]">{e.org}</p><p className="mt-1 muted">{e.title} / {e.dates}</p></li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <p className="idx mb-5">Certifications</p>
            <ul className="space-y-3">{certifications.map((c) => <li key={c.title} className="text-[15px]"><span className="ink-2">{c.title}</span><span className="muted"> / {c.org} / {c.date}</span></li>)}</ul>
            <Link href="/resume" className="btn btn-secondary mt-10">Download the resume</Link>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
