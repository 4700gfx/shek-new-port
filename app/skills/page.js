import PageHero from '@/components/PageHero';
import ContactBand from '@/components/ContactBand';
import SkillsMap from '@/components/SkillsMap';
import { operations } from '@/content/skills';

export const metadata = {
  title: 'Skills',
  description: 'Shekelton Jean’s technical skills in React, Next.js, Node.js, PostgreSQL and Supabase, plus legal, business and music operations, each tied to the project or role where he used it.',
  alternates: { canonical: '/skills' },
};

export default function Skills() {
  return (
    <>
      <PageHero index="04" label="Skills" lines={['What I work with,', 'and where I used it.']}
        lead="No percentages and no skill bars. Pick a project to see what it was built with, or open a skill to see where I used it." />
      <section className="section !pt-14">
        <div className="wrap"><SkillsMap /></div>
      </section>
      <section className="section rule-t bg-[color:var(--color-basalt)]/60">
        <div className="wrap">
          <p className="idx mb-5" data-reveal>Beyond the code</p>
          <h2 className="display t-2 max-w-[20ch]" data-reveal>Operations skills from three other fields.</h2>
          <div className="mt-12 grid gap-px bg-[color:var(--color-line)] border border-[color:var(--color-line)] lg:grid-cols-3" data-stagger>
            {operations.map((o) => (
              <section key={o.name} className="bg-[color:var(--color-bg)] p-7 sm:p-9" aria-label={o.name}>
                <h3 className="display-sm t-3">{o.name}</h3>
                <p className="mono mt-2 text-[12px] text-[color:var(--color-accent)]">{o.where}</p>
                <ul className="prose-sj mt-6 text-[15px]">{o.items.map((x) => <li key={x}>{x}</li>)}</ul>
              </section>
            ))}
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
