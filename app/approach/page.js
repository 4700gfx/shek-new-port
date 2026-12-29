import PageHero from '@/components/PageHero';
import ContactBand from '@/components/ContactBand';
import { stages, principles } from '@/content/approach';

export const metadata = {
  title: 'Approach',
  description: 'How Shekelton Jean solves problems, in seven stages from discovery to continuous improvement, with examples from legal operations, business operations and software development.',
  alternates: { canonical: '/approach' },
};

export default function Approach() {
  return (
    <>
      <PageHero index="05" label="Approach" lines={['Seven stages,', 'three kinds', 'of work.']}
        lead="The same process runs through a court filing, a client order and a software release. Here is what each stage looks like in all three." />
      <section className="section" data-steps>
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block" aria-hidden="true">
            <ol className="sticky top-32 space-y-3">
              {stages.map((s, i) => (
                <li key={s.n} data-step-mark className={`step-mark flex items-center gap-4 mono text-[12px] ${i === 0 ? 'is-on' : ''}`}><span className="h-px w-8 bg-current" />{s.n} {s.name}</li>
              ))}
            </ol>
          </aside>
          <ol className="lg:col-span-9">
            {stages.map((s) => (
              <li key={s.n} data-step className="rule-t py-12 sm:py-16">
                <div className="grid gap-6 md:grid-cols-[6rem_1fr]">
                  <p className="display t-2 text-[color:var(--color-line-strong)]" aria-hidden="true">{s.n}</p>
                  <div>
                    <h2 className="display-sm t-3" data-reveal>{s.name}</h2>
                    <p className="mt-3 max-w-[52ch] text-[1.08rem] ink-2" data-reveal>{s.p}</p>
                    <dl className="mt-8 grid gap-px bg-[color:var(--color-line)] border border-[color:var(--color-line)] md:grid-cols-3" data-stagger>
                      {s.ex.map(([k, v]) => (
                        <div key={k} className="bg-[color:var(--color-surface)] p-5">
                          <dt className="mono mb-2 text-[11.5px] text-[color:var(--color-accent)]">{k}</dt>
                          <dd className="m-0 text-[15px]">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section bg-[color:var(--color-light)] text-[color:var(--color-on-light)]">
        <div className="wrap">
          <p className="mono mb-5 text-[12px] opacity-70">Principles</p>
          <h2 className="display t-2 max-w-[18ch]">What stays the same, whatever the job.</h2>
          <div className="mt-12 grid gap-px bg-[color:var(--color-on-light)]/15 sm:grid-cols-2" data-stagger>
            {principles.map(([h, p]) => (
              <div key={h} className="bg-[color:var(--color-light)] p-7 sm:p-9">
                <h3 className="display-sm t-3">{h}</h3>
                <p className="mt-3 opacity-75">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
