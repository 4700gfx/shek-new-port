import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import { site } from '@/content/site';

export const metadata = {
  title: 'Contact',
  description: 'Contact Shekelton Jean about developer roles, operations-tech work or a web project through 4700 GFX Studios.',
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  return (
    <>
      <PageHero index="07" label="Contact" lines={['Let’s talk', 'about the work.']}
        lead="Recruiters, hiring managers and business owners are all welcome. Send a note about a role or a project, and I’ll reply by email." />
      <section className="py-16 sm:py-24">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7"><ContactForm email={site.email} /></div>
          <aside className="lg:col-span-4 lg:col-start-9 space-y-8">
            <div><p className="idx mb-2">Email</p><a className="link-u text-[1.05rem]" href={`mailto:${site.email}`}>{site.email}</a></div>
            <div><p className="idx mb-2">LinkedIn</p><a className="link-u" href={site.links.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/shekelton-jean</a></div>
            <div><p className="idx mb-2">GitHub</p><a className="link-u" href={site.links.github} target="_blank" rel="noopener noreferrer">github.com/4700gfx</a></div>
            <div><p className="idx mb-2">Studio</p><a className="link-u" href={site.links.studio} target="_blank" rel="noopener noreferrer">4700gfx.org</a></div>
            <div><p className="idx mb-2">Based in</p><p>Miami, FL <span className="mono text-[12px] muted">/ {site.coords}</span></p></div>
          </aside>
        </div>
      </section>
    </>
  );
}
