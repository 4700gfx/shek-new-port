import Link from 'next/link';
import Image from 'next/image';
import ProjectPlate from './ProjectPlate';

export default function ProjectCard({ project, index }) {
  return (
    <Link href={`/work/${project.slug}`} className="card-project group" data-hot>
      <div className="shot">
        {project.image ? <Image src={project.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top" /> : <ProjectPlate project={project} index={index} />}
      </div>
      <div className="p-5 sm:p-6">
        <p className="idx mb-2">{String(index + 1).padStart(2, '0')} / {project.kind} / {project.status}</p>
        <h3 className="display-sm h-3">{project.title}</h3>
        <p className="mt-2 muted text-[15px]">{project.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tools">{project.tags.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
        <span className="mt-5 inline-block link-u text-[15px]">Read the case study</span>
      </div>
    </Link>
  );
}
