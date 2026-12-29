import PageHero from '@/components/PageHero';
import { summary, roles, education, certifications, skillGroups } from '@/content/resume';

export const metadata = {
  title: 'Resume',
  description: 'Resume of Shekelton Jean, full-stack developer with legal and business operations experience. Download the PDF.',
  alternates: { canonical: '/resume' },
};

const pdfs = [
  { href: '/resume/Shekelton-Jean-Resume.pdf', label: 'Download resume (PDF)', note: 'Full version: development, legal and business operations' },
  { href: '/resume/Shekelton-Jean-Resume-Front-End.pdf', label: 'Front-end version (PDF)', note: 'For developer roles' },
];

export default function Resume() {
  return (
    <>
      <PageHero index="06" label="Resume" lines={['Resume.']} lead="Full-Stack Developer | Legal & Business Operations | React · JavaScript · Node.js · SQL">
        <div className="mt-10 flex flex-wrap gap-3" data-reveal data-delay="0.3">
          {pdfs.map((p, i) => <a key={p.href} href={p.href} download className={`btn ${i ? 'btn-secondary' : 'btn-primary'}`}>{p.label}</a>)}
        </div>
        <p className="mono mt-4 text-[12px] muted" data-reveal>{pdfs.map((p) => p.note).join(' / ')}</p>
      </PageHero>

      <div className="wrap py-16 sm:py-24 space-y-16 max-w-[1100px]">
        <section className="grid gap-6 lg:grid-cols-4" aria-labelledby="r-sum">
          <h2 id="r-sum" className="idx lg:pt-1">Professional summary</h2>
          <p className="lg:col-span-3 text-[1.1rem] leading-relaxed" data-reveal>{summary}</p>
        </section>

        <section className="grid gap-6 lg:grid-cols-4" aria-labelledby="r-exp">
          <h2 id="r-exp" className="idx lg:pt-1">Experience</h2>
          <div className="lg:col-span-3 space-y-12">
            {roles.map((r) => (
              <article key={r.id} data-reveal>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="display-sm t-3">{r.title}</h3>
                  <span className="mono text-[13px] muted">{r.dates}</span>
                </div>
                <p className="mt-1 muted">{r.org}{r.place ? `, ${r.place}` : ''}</p>
                <ul className="prose-sj mt-4">{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-4" aria-labelledby="r-proj">
          <h2 id="r-proj" className="idx lg:pt-1">Projects</h2>
          <div className="lg:col-span-3 space-y-6" data-reveal>
            <div><h3 className="display-sm text-[1.15rem]">Shelf <span className="muted font-normal text-[15px]">Full-stack book-tracking app (in progress)</span></h3>
              <p className="mt-1 muted text-[15px]">React, Vite, Tailwind CSS, Node.js, Express, PostgreSQL</p>
              <p className="mt-2">Building a web app for readers to track and organize their books, with an Express REST API and a PostgreSQL database written in raw SQL.</p></div>
            <div><h3 className="display-sm text-[1.15rem]">4700 GFX Studios website <span className="muted font-normal text-[15px]">4700gfx.org</span></h3>
              <p className="mt-1 muted text-[15px]">Next.js, Tailwind CSS, Vercel</p>
              <p className="mt-2">Designing and building the studio’s site on its own design system, covering services, portfolio and client inquiries.</p></div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-4" aria-labelledby="r-edu">
          <h2 id="r-edu" className="idx lg:pt-1">Education and certifications</h2>
          <div className="lg:col-span-3 grid gap-8 sm:grid-cols-2" data-reveal>
            <ul className="space-y-4">{education.map((e) => <li key={e.title}><p className="font-medium">{e.title}</p><p className="muted text-[15px]">{e.org}, {e.place} / {e.dates}</p></li>)}</ul>
            <ul className="space-y-4">{certifications.map((c) => <li key={c.title}><p className="font-medium">{c.title}</p><p className="muted text-[15px]">{c.org} / {c.date}</p></li>)}</ul>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-4" aria-labelledby="r-skills">
          <h2 id="r-skills" className="idx lg:pt-1">Skills</h2>
          <dl className="lg:col-span-3 rule-t" data-reveal>
            {skillGroups.map((g) => (
              <div key={g.name} className="grid gap-2 rule-b py-4 sm:grid-cols-3">
                <dt className="font-medium">{g.name}</dt><dd className="m-0 sm:col-span-2 muted text-[15px]">{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
