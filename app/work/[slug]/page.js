import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Lines from '@/components/Lines';
import DeviceMock from '@/components/DeviceMock';
import ContactBand from '@/components/ContactBand';
import Arrow from '@/components/Arrow';
import Magnetic from '@/components/Magnetic';
import { projects, getProject } from '@/content/projects';

export const dynamicParams = false;
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }) {
  const { slug } = await params; const p = getProject(slug);
  if (!p) return {};
  return { title: `${p.title} case study`, description: p.summary, alternates: { canonical: `/work/${p.slug}` }, openGraph: { title: `${p.title} | Case study`, description: p.summary } };
}

const toc = (p) => [
  ['overview', 'Overview'], ['problem', 'Problem'], ['objectives', 'Objectives'], ['approach', 'Approach'],
  ['decisions', 'Design decisions'], ...(p.challenges.length ? [['challenges', 'Challenges and solutions']] : []),
  ['features', 'Key functionality'], ...(p.schema ? [['schema', 'Data model']] : []), ...(p.gallery ? [['screens', 'Screens']] : []), ['results', 'Results'],
];

const Block = ({ id, n, title, children }) => (
  <section id={id} className="scroll-mt-28 rule-t py-12 sm:py-14" aria-labelledby={`${id}-h`}>
    <div className="grid gap-6 md:grid-cols-[9rem_1fr]">
      <p className="idx pt-2">{n}</p>
      <div data-reveal>
        <h2 id={`${id}-h`} className="display-sm t-3 mb-6">{title}</h2>
        {children}
      </div>
    </div>
  </section>
);

export default async function CaseStudy({ params }) {
  const { slug } = await params;
  const p = getProject(slug); if (!p) notFound();
  const i = projects.indexOf(p); const next = projects[(i + 1) % projects.length];
  const items = toc(p); const num = (id) => String(items.findIndex(([k]) => k === id) + 1).padStart(2, '0');

  const ld = { '@context': 'https://schema.org', '@type': 'CreativeWork', name: p.title, description: p.summary, dateCreated: p.year,
    author: { '@type': 'Person', name: 'Shekelton Jean' }, ...(p.live ? { url: p.live } : {}) };

  return (
    <>
      <article>
        <header className="relative -mt-[76px] overflow-hidden pt-[76px]">
          <div className="grid-lines" aria-hidden="true" />
          <div aria-hidden="true" className="glow drift left-[30%] top-[-30%] h-[60vh] w-[50vw] bg-[color:var(--color-accent)]/15" />
          <div className="wrap relative pb-14 pt-14 sm:pt-20">
            <nav aria-label="Breadcrumb" className="mono mb-10 text-[12px] muted" data-reveal>
              <Link href="/work" className="link-u">Work</Link><span className="mx-2">/</span><span aria-current="page">{p.title}</span>
            </nav>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="idx mb-5" data-reveal>{String(i + 1).padStart(2, '0')} / {p.category}</p>
                <Lines className="display t-hero" lines={[p.title]} />
                <p className="lead mt-8" data-reveal data-delay="0.2">{p.summary}</p>
              </div>
              <div className="flex flex-wrap items-end gap-3 lg:col-span-4 lg:justify-end" data-reveal data-delay="0.3">
                {p.live && <Magnetic><a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Visit the live site <Arrow /></a></Magnetic>}
                {p.repo && <Magnetic><a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">View on GitHub</a></Magnetic>}
              </div>
            </div>
            <dl className="mt-14 grid grid-cols-2 gap-px bg-[color:var(--color-line)] border border-[color:var(--color-line)] lg:grid-cols-4" data-stagger>
              <div className="bg-[color:var(--color-bg)] p-5"><dt className="mono text-[11px] muted">Role</dt><dd className="m-0 mt-2 text-[15px]">{p.role}</dd></div>
              <div className="bg-[color:var(--color-bg)] p-5"><dt className="mono text-[11px] muted">Year</dt><dd className="m-0 mt-2 text-[15px]">{p.year}</dd></div>
              <div className="bg-[color:var(--color-bg)] p-5"><dt className="mono text-[11px] muted">Status</dt><dd className="m-0 mt-2 flex items-center gap-2 text-[15px]"><span className="dot" style={{ '--c': p.status === 'Live' ? 'var(--color-patina)' : 'var(--color-ember)' }} aria-hidden="true" />{p.status}</dd></div>
              <div className="bg-[color:var(--color-bg)] p-5 col-span-2 lg:col-span-1"><dt className="mono text-[11px] muted">Stack</dt><dd className="m-0 mt-2 text-[14px] ink-2">{p.stack.join(', ')}</dd></div>
            </dl>
          </div>
        </header>

        <div className="wrap pb-8" data-reveal="clip"><div className="mx-auto max-w-[1120px]"><DeviceMock project={p} index={i} size="lg" priority /></div></div>

        <div className="wrap grid gap-12 pb-20 pt-10 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <nav aria-label="On this page" className="sticky top-28">
              <p className="idx mb-4">Contents</p>
              <ol className="space-y-2 text-[14px]">
                {items.map(([id, label], k) => (
                  <li key={id}><a href={`#${id}`} className="group flex gap-3 no-underline muted hover:text-[color:var(--color-ink)]"><span className="mono text-[11px] text-[color:var(--color-faint)] pt-[3px]">{String(k + 1).padStart(2, '0')}</span>{label}</a></li>
                ))}
              </ol>
            </nav>
          </aside>
          <div className="lg:col-span-9">
            <Block id="overview" n={num('overview')} title="Overview"><p className="text-[1.12rem] ink-2 max-w-[62ch]">{p.overview}</p></Block>
            <Block id="problem" n={num('problem')} title="The problem"><p className="text-[clamp(1.2rem,1.9vw,1.55rem)] leading-[1.45] max-w-[40ch]">{p.problem}</p></Block>
            <Block id="objectives" n={num('objectives')} title="Objectives">
              <ol className="grid gap-px bg-[color:var(--color-line)] sm:grid-cols-2 xl:grid-cols-3">
                {p.objectives.map((o, k) => <li key={o} className="bg-[color:var(--color-surface)] p-5"><span className="idx-patina block mb-3">{String(k + 1).padStart(2, '0')}</span><span className="text-[15px]">{o}</span></li>)}
              </ol>
            </Block>
            <Block id="approach" n={num('approach')} title="Approach">
              <ol className="relative space-y-6 border-l border-[color:var(--color-line-strong)] pl-6">
                {p.approach.map((a, k) => <li key={a} className="relative"><span aria-hidden="true" className="absolute -left-[29px] top-2 h-[9px] w-[9px] rotate-45 bg-[color:var(--color-accent)]" /><span className="mono mr-3 text-[11px] text-[color:var(--color-faint)]">Step {k + 1}</span><span className="ink-2">{a}</span></li>)}
              </ol>
            </Block>
            <Block id="decisions" n={num('decisions')} title="Design decisions">
              <dl className="space-y-0">
                {p.decisions.map(([d, why]) => <div key={d} className="grid gap-2 border-t border-[color:var(--color-line)] py-5 first:border-t-0 first:pt-0 sm:grid-cols-[14rem_1fr] sm:gap-8"><dt className="display-sm text-[1.02rem]">{d}</dt><dd className="m-0 text-[15px] ink-2">{why}</dd></div>)}
              </dl>
            </Block>
            {p.challenges.length > 0 && (
              <Block id="challenges" n={num('challenges')} title="Challenges and solutions">
                <dl className="grid gap-px bg-[color:var(--color-line)] md:grid-cols-2">
                  {p.challenges.map(([c, s]) => (
                    <div key={c} className="contents">
                      <dt className="bg-[color:var(--color-surface)] p-5 text-[15px] ink-2"><span className="mono mb-2 block text-[11px] text-[color:var(--color-ember)]">Challenge</span>{c}</dt>
                      <dd className="m-0 bg-[color:var(--color-surface)] p-5 text-[15px]"><span className="mono mb-2 block text-[11px] text-[color:var(--color-patina)]">Solution</span>{s}</dd>
                    </div>
                  ))}
                </dl>
              </Block>
            )}
            <Block id="features" n={num('features')} title="Key functionality">
              <ul className="prose-sj grid gap-x-10 sm:grid-cols-2">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            </Block>
            {p.schema && (
              <Block id="schema" n={num('schema')} title="Data model">
                <figure className="surface plate-bg p-5 sm:p-8">
                  <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {p.schema.map((t) => <li key={t.t} className="border border-[color:var(--color-line-strong)] bg-[color:var(--color-bg)]/80"><p className="mono border-b border-[color:var(--color-line-strong)] px-4 py-2 text-[12px] text-[color:var(--color-accent)]">{t.t}</p><p className="px-4 py-3 text-[14px] muted">{t.c}</p></li>)}
                  </ul>
                  <figcaption className="mono mt-5 text-[11px] muted">Five PostgreSQL tables, written as raw SQL migrations.</figcaption>
                </figure>
              </Block>
            )}
            {p.gallery && (
              <Block id="screens" n={num('screens')} title="Screens">
                <ul className="grid gap-6 sm:grid-cols-2">{p.gallery.map((g) => <li key={g.src}><figure className="browser"><div className="relative aspect-[16/10]"><Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-top" /></div></figure></li>)}</ul>
                <p className="mono mt-4 text-[11px] muted">Captured from the project’s latest code in December 2026.</p>
              </Block>
            )}
            <Block id="results" n={num('results')} title="Results">
              <ul className="prose-sj">{p.results.map((r) => <li key={r} className="text-[1.06rem]">{r}</li>)}</ul>
            </Block>
          </div>
        </div>
      </article>

      <Link href={`/work/${next.slug}`} className="group block rule-t no-underline" data-cursor="Next">
        <div className="wrap flex flex-wrap items-end justify-between gap-6 py-16 sm:py-24">
          <div>
            <p className="idx mb-4">Next case study</p>
            <p className="display t-1 transition-colors group-hover:text-[color:var(--color-accent)]">{next.title}</p>
          </div>
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[color:var(--color-line-strong)] transition-all duration-500 group-hover:border-[color:var(--color-accent)] group-hover:bg-[color:var(--color-accent)] group-hover:text-[color:var(--color-bg)]"><Arrow /></span>
        </div>
      </Link>
      <ContactBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
