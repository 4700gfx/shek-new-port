import PageHero from '@/components/PageHero';
import ContactBand from '@/components/ContactBand';

export const metadata = {
  title: 'Skills and expertise',
  description: 'Shekelton Jean’s skills in React, Next.js, Node.js, SQL and Supabase, plus legal operations and business operations, each tied to where he used it.',
  alternates: { canonical: '/skills' },
};

const groups = [
  { name: 'Technology and development', where: '4700 GFX Studios, Shelf, client sites',
    items: [['React and Next.js', 'Client sites, Shelf and the 4700 GFX rebuild'], ['JavaScript (ES6+), HTML5, CSS3', 'Every project since 2022'], ['Tailwind CSS', 'Tate’s site, Shelf, this site'], ['Node.js and Express', 'Shelf’s API and session sign-in'], ['REST APIs and JSON', 'Authentication flows and third-party services'], ['Performance', 'Lazy loading, code splitting, image compression']] },
  { name: 'Data', where: 'Shelf, client apps',
    items: [['SQL and PostgreSQL', 'Shelf’s five-table schema in raw SQL'], ['Supabase', 'Database, Auth, Storage and row-level security'], ['Data integrity', 'Constraints, indexes and session storage']] },
  { name: 'Design and creative technology', where: '4700 GFX Studios',
    items: [['Figma', 'Interface design'], ['Design systems', 'The 4700 GFX Blueprint system'], ['Motion', 'GSAP and Framer Motion on client sites']] },
  { name: 'Legal operations', where: "Miami-Dade State Attorney's Office",
    items: [['Legal documentation', 'Drafting and formatting motions and proposed orders'], ['E-filing and court coordination', 'Filing on deadlines, scheduling with court staff'], ['Case systems', 'CORTS, CAMS and Odyssey'], ['Confidentiality', 'Child support case information under strict rules']] },
  { name: 'Business operations', where: 'FOH Worldwide',
    items: [['Account management', '100+ hospitality accounts'], ['Order management', 'SAP order entry and upkeep'], ['Returns and credits', 'With Finance'], ['Logistics', 'With the warehouse'], ['Operational reporting', 'Account and order reports']] },
  { name: 'Leadership and entrepreneurship', where: '4700 GFX Studios',
    items: [['Business management', 'Founded and run the studio since 2022'], ['Project coordination', 'Scoping through handoff'], ['Client communication', 'Every client project']] },
  { name: 'Tools', where: 'Daily',
    items: [['Git and GitHub', 'Branches, pull requests, hooks'], ['Vercel', 'Preview and production deploys'], ['VS Code, Postman, npm', 'Daily development']] },
];

export default function Skills() {
  return (
    <>
      <PageHero index="04" label="Skills" lines={['What I work with,', 'and where I used it']}
        lead="No percentages or skill bars. Every skill here points to the job or project where I used it." />
      <section className="py-16 sm:py-24">
        <div className="wrap space-y-16">
          {groups.map((g, i) => (
            <section key={g.name} className="grid gap-8 lg:grid-cols-12" aria-labelledby={`g${i}`}>
              <div className="lg:col-span-4" data-reveal>
                <p className="idx mb-3">{String(i + 1).padStart(2, '0')}</p>
                <h2 id={`g${i}`} className="display-sm h-2">{g.name}</h2>
                <p className="mono mt-3 text-[12.5px] muted">{g.where}</p>
              </div>
              <ul className="lg:col-span-8 rule-t" data-stagger>
                {g.items.map(([s, w]) => (
                  <li key={s} className="grid gap-1 rule-b py-4 sm:grid-cols-2 sm:gap-6">
                    <span className="font-medium">{s}</span><span className="muted text-[15px]">{w}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
      <ContactBand />
    </>
  );
}
