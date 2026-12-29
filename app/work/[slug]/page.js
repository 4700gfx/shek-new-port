import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Lines from '@/components/Lines';
import ProjectPlate from '@/components/ProjectPlate';
import ContactBand from '@/components/ContactBand';
import { projects, getProject } from '@/content/projects';

export const dynamicParams = false;
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params; const p = getProject(slug);
  if (!p) return {};
  return { title: `${p.title} case study`, description: p.summary, alternates: { canonical: `/work/${p.slug}` } };
}

export default async function CaseStudy({ params }) {
  const { slug } = await params; const p = getProject(slug);
  if (!p) notFound();
  const i = projects.indexOf(p); const next = projects[(i + 1) % projects.length];
  return (
    <article>
      <section className="relative rule-b">
        <div className="grid-lines" />
        <div className="wrap relative py-14 sm:py-20">
          <nav aria-label="Breadcrumb" className="mono text-[12px] muted mb-8"><Link href="/work" className="link-u">Work</Link> <span aria-hidden="true">/</span> {p.title}</nav>
          <p className="idx mb-5" data-reveal>Sheet {String(i + 1).padStart(2, '0')} of {String(projects.length).padStart(2, '0')} / {p.kind} / {p.status}</p>
          <Lines className="display h-1 max-w-[16ch]" lines={[p.title]} />
          <p className="lead mt-6" data-reveal data-delay="0.2">{p.summary}</p>
          {p.links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3" data-reveal data-delay="0.3">
              {p.links.map((l, j) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={`btn ${j ? 'btn-secondary' : 'btn-primary'}`}>{l.label}<span className="sr-only"> (opens in a new tab)</span></a>)}
            </div>
          )}
        </div>
      </section>

      <section className="rule-b">
        <div className="wrap py-10">
          <div className="relative aspect-[16/8] overflow-hidden border border-[color:var(--color-line)]" data-reveal>
            {p.image ? <Image src={p.image} alt={`${p.title} screenshot`} fill sizes="100vw" className="object-cover object-top" priority /> : <ProjectPlate project={p} index={i} large />}
          </div>
        </div>
      </section>

      <section className="rule-b">
        <div className="wrap py-10">
          <dl className="grid gap-px bg-[color:var(--color-line)] border border-[color:var(--color-line)] sm:grid-cols-2 lg:grid-cols-4">
            {p.facts.map(([k, v]) => (
              <div key={k} className="bg-[color:var(--color-bg)] p-5">
                <dt className="idx mb-2">{k}</dt><dd className="m-0 text-[15px]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="idx mb-3">Contents</p>
              <ol className="space-y-2 text-[14px]">
                {p.sections.map((s, j) => <li key={s.h}><a className="muted hover:text-[color:var(--color-ink)] no-underline" href={`#s${j}`}><span className="mono text-[11px] text-[color:var(--color-accent)] mr-2">{String(j + 1).padStart(2, '0')}</span>{s.h}</a></li>)}
              </ol>
              <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tools">{p.tags.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
            </div>
          </aside>
          <div className="lg:col-span-8 lg:col-start-5 space-y-14">
            {p.sections.map((s, j) => (
              <section key={s.h} id={`s${j}`} className="prose-sj" data-reveal>
                <p className="idx mb-3">{String(j + 1).padStart(2, '0')}</p>
                <h2 className="display-sm h-2 mb-5">{s.h}</h2>
                {s.p?.map((t) => <p key={t}>{t}</p>)}
                {s.list && <ul>{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
                {j === 1 && p.schema && (
                  <figure className="mt-8">
                    <div className="grid gap-px bg-[color:var(--color-line)] border border-[color:var(--color-line)] sm:grid-cols-5">
                      {p.schema.map((t) => (
                        <div key={t.t} className="bg-[color:var(--color-surface)] p-4">
                          <p className="mono text-[13px] text-[color:var(--color-accent)]">{t.t}</p>
                          <p className="mt-2 text-[13px] muted leading-snug">{t.c}</p>
                        </div>
                      ))}
                    </div>
                    <figcaption className="mt-3 mono text-[12px] muted">The five tables, left to right: each shelf item links a user to a book; sessions and reviews hang off the shelf item.</figcaption>
                  </figure>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>

      <section className="rule-t">
        <Link href={`/work/${next.slug}`} className="wrap group flex flex-wrap items-center justify-between gap-6 py-14 no-underline" data-hot>
          <div><p className="idx mb-3">Next case study</p><p className="display h-2 transition-colors group-hover:text-[color:var(--color-accent)]">{next.title}</p></div>
          <span className="link-u">Read it</span>
        </Link>
      </section>
      <ContactBand />
    </article>
  );
}
