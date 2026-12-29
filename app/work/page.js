import PageHero from '@/components/PageHero';
import ProjectCard from '@/components/ProjectCard';
import ContactBand from '@/components/ContactBand';
import { projects } from '@/content/projects';

export const metadata = {
  title: 'Work',
  description: 'Case studies by Shekelton Jean: the 4700 GFX Studios website, a portfolio for photographer Tate, the Shelf book tracker and a parlay generator app.',
  alternates: { canonical: '/work' },
};

export default function Work() {
  return (
    <>
      <PageHero index="01" label="Work" lines={['Systems, sites', 'and tools I’ve built']}
        lead="Four projects, from a live studio site to a full-stack app still in progress. Each one shows the problem, the thinking and what shipped." />
      <section className="py-16 sm:py-24">
        <div className="wrap grid gap-6 md:grid-cols-2" data-stagger>
          {projects.map((p, i) => <ProjectCard key={p.slug} project={p} index={i} />)}
        </div>
      </section>
      <ContactBand />
    </>
  );
}
