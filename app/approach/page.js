import PageHero from '@/components/PageHero';
import ContactBand from '@/components/ContactBand';
import { stages } from '@/content/approach';

export const metadata = {
  title: 'Approach',
  description: 'How Shekelton Jean approaches problems, in seven stages from discovery to continuous improvement, across legal operations, business operations and development.',
  alternates: { canonical: '/approach' },
};

export default function Approach() {
  return (
    <>
      <PageHero index="05" label="Approach" lines={['Seven stages,', 'three kinds of work']}
        lead="The same process runs through a court filing, a client order and a software release. Here’s what each stage looks like in all three." />
      <section className="py-16 sm:py-24">
        <div className="wrap">
          <ol className="rule-t">
            {stages.map((s) => (
              <li key={s.n} className="grid gap-8 rule-b py-12 lg:grid-cols-12">
                <div className="lg:col-span-4" data-reveal>
                  <p className="idx mb-3">{s.n}</p>
                  <h2 className="display-sm h-2">{s.name}</h2>
                  <p className="mt-4 muted">{s.p}</p>
                </div>
                <dl className="lg:col-span-8 grid gap-px bg-[color:var(--color-line)] border border-[color:var(--color-line)] md:grid-cols-3" data-stagger>
                  {s.ex.map(([k, v]) => (
                    <div key={k} className="bg-[color:var(--color-bg)] p-5">
                      <dt className="mono text-[12px] text-[color:var(--color-accent)] mb-2">{k}</dt>
                      <dd className="m-0 text-[15px]">{v}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
