import Link from 'next/link';
import Words from '@/components/Words';
import Magnetic from '@/components/Magnetic';
import Arrow from '@/components/Arrow';
import SystemMap from '@/components/SystemMap';
import DeviceMock from '@/components/DeviceMock';
import ContactBand from '@/components/ContactBand';
import { site, disciplines, stats } from '@/content/site';
import { projects } from '@/content/projects';
import { stages } from '@/content/approach';

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative -mt-[76px] overflow-hidden pt-[76px]">
        <div className="grid-lines" aria-hidden="true" />
        <div aria-hidden="true" className="glow drift left-[-10%] top-[-20%] h-[60vh] w-[60vw] bg-[color:var(--color-accent)]/20" />
        <div aria-hidden="true" className="glow drift right-[-15%] top-[30%] h-[50vh] w-[40vw] bg-[color:var(--color-patina)]/15" style={{ animationDelay: '-8s' }} />
        <div className="wrap relative grid gap-14 pb-20 pt-14 sm:pt-20 lg:min-h-[calc(100svh-76px)] lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-24">
          <div className="lg:col-span-7">
            <p className="idx mb-8 flex flex-wrap items-center gap-x-4 gap-y-2" data-reveal>
              <span className="dot" style={{ '--c': 'var(--color-patina)' }} aria-hidden="true" />
              <span>{site.name}</span><span className="text-[color:var(--color-faint)]">/</span><span>{site.location}</span>
            </p>
            <Words as="h1" className="display text-[clamp(2.6rem,6.2vw,6.1rem)] max-w-[14ch]" text={site.statement} accent={[6]} />
            <p className="lead mt-8" data-reveal data-delay="0.35">{site.intro}</p>
            <div className="mt-10 flex flex-wrap gap-3" data-reveal data-delay="0.45">
              <Magnetic><Link href="/work" className="btn btn-primary" data-cursor="View">See my work <Arrow /></Link></Magnetic>
              <Magnetic><Link href="/resume" className="btn btn-secondary">Get my resume</Link></Magnetic>
            </div>
          </div>
          <div className="lg:col-span-5" data-reveal data-delay="0.3">
            <SystemMap />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="rule-t rule-b bg-[color:var(--color-basalt)]/60">
        <ul className="wrap grid grid-cols-2 lg:grid-cols-4" data-stagger>
          {stats.map((s, i) => (
            <li key={s.label} className={`border-[color:var(--color-line)] py-10 pr-4 ${i % 2 ? 'border-l pl-5 sm:pl-8' : ''} ${i === 2 ? 'max-lg:border-t lg:border-l lg:pl-8' : ''} ${i === 3 ? 'max-lg:border-t' : ''}`}>
              <p className="display t-2"><span data-count={s.value}>{s.value}</span>{s.suffix}</p>
              <p className="mt-2 max-w-[24ch] text-[14px] muted">{s.label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Disciplines: sticky split */}
      <section className="section relative" data-steps>
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <p className="idx mb-5" data-reveal>01 / What I bring</p>
              <Words as="h2" className="display t-1 max-w-[12ch]" text="Four disciplines. One way of working." />
              <p className="lead mt-6" data-reveal>Each field taught me something the others rely on: accuracy from the court, ownership from accounts, shipping from the studio, and making something from nothing at the label.</p>
              <ol className="mt-10 hidden space-y-3 lg:block" aria-hidden="true">
                {disciplines.map((d, i) => (
                  <li key={d.key} data-step-mark className={`step-mark flex items-center gap-4 mono text-[12px] ${i === 0 ? 'is-on' : ''}`}>
                    <span className="h-px w-8 bg-current" />{d.n} {d.name}
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {disciplines.map((d) => (
              <li key={d.key} data-step className="rule-t py-12 lg:min-h-[42vh] lg:py-16">
                <div data-reveal>
                  <p className="idx-patina mb-6">{d.n} / {d.when}</p>
                  <h3 className="display t-2">{d.name}</h3>
                  <p className="mt-2 mono text-[13px] text-[color:var(--color-accent)]">{d.where}</p>
                  <p className="mt-6 max-w-[46ch] text-[1.08rem] ink-2">{d.line}</p>
                  <Link href={`/experience#${d.key === 'dev' ? 'gfx' : d.key === 'legal' ? 'sao' : d.key === 'biz' ? 'foh' : 'ent'}`} className="mt-8 inline-flex items-center gap-2 link-u text-[15px]">Read the full role</Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Work: pinned horizontal on desktop */}
      <section className="relative rule-t bg-[color:var(--color-basalt)]" data-pin-x aria-labelledby="work-h">
        <div className="wrap pt-20 sm:pt-24 lg:pt-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="idx mb-5">02 / Selected work</p>
              <h2 id="work-h" className="display t-1 max-w-[14ch]">Four projects, each a different kind of build.</h2>
            </div>
            <Link href="/work" className="btn btn-secondary">All case studies <Arrow /></Link>
          </div>
        </div>
        <div className="overflow-x-auto snap-x snap-mandatory scroll-px-[var(--gutter)] lg:snap-none [scrollbar-width:none]">
          <ul data-pin-track className="flex w-max gap-6 px-[var(--gutter)] py-14 lg:gap-10 lg:py-20">
            {projects.map((p, i) => (
              <li key={p.slug} className="w-[86vw] snap-start sm:w-[64vw] lg:w-[54vw] xl:w-[46vw]">
                <Link href={`/work/${p.slug}`} className="group block no-underline" data-cursor="Open">
                  <div className="transition-transform duration-700 ease-[cubic-bezier(.2,.7,.1,1)] group-hover:-translate-y-1.5"><DeviceMock project={p} index={i} /></div>
                  <div className="mt-6 grid gap-3 sm:grid-cols-[auto_1fr] sm:gap-8">
                    <p className="idx pt-1">{String(i + 1).padStart(2, '0')}</p>
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                        <h3 className="display-sm t-3 group-hover:text-[color:var(--color-accent)] transition-colors">{p.title}</h3>
                        <p className="mono text-[12px] muted">{p.category} / {p.status}</p>
                      </div>
                      <p className="mt-3 max-w-[56ch] text-[15px] muted">{p.summary}</p>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Approach: light section */}
      <section className="section relative overflow-hidden bg-[color:var(--color-light)] text-[color:var(--color-on-light)]">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="mono mb-5 text-[12px] opacity-70">03 / Approach</p>
            <Words as="h2" className="display t-2 max-w-[12ch]" text="The same seven steps, in every field." />
            <Link href="/approach" className="btn btn-on-light mt-10">How I work <Arrow /></Link>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6" data-stagger>
            {stages.map((s) => (
              <li key={s.n} className="grid grid-cols-[3.2rem_1fr] gap-4 border-t border-[color:var(--color-on-light)]/15 py-5 sm:grid-cols-[4rem_14rem_1fr] sm:gap-6">
                <span className="mono text-[12px] opacity-60 pt-1">{s.n}</span>
                <span className="display-sm text-[1.1rem]">{s.name}</span>
                <span className="col-start-2 text-[15px] opacity-75 sm:col-start-3">{s.p}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ContactBand index="04" />
    </>
  );
}
