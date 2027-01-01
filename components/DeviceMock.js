import Image from 'next/image';
import ProjectPlate from './ProjectPlate';

// A browser frame with an optional phone in front. Real screenshots go in project.image and project.mobileImage.
export default function DeviceMock({ project, index = 0, phone = true, size = 'md', priority = false }) {
  const host = project.live ? project.live.replace(/^https?:\/\//, '') : project.repo ? project.repo.replace(/^https?:\/\//, '') : 'In progress';
  return (
    <div className={`relative ${phone ? 'sm:pb-[9%] sm:pr-[7%]' : ''}`}>
      <div className="browser">
        <div className="browser-bar"><i /><i /><i /><span>{host}</span></div>
        <div className="relative aspect-[16/10] overflow-hidden">
          {project.image
            ? <Image src={project.image} alt={project.imageAlt || `${project.title} on desktop`} fill priority={priority} sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover object-top" />
            : <ProjectPlate project={project} index={index} size={size} />}
        </div>
      </div>
      {phone && (
        <div className="phone absolute bottom-0 right-0 hidden w-[24%] sm:block">
          <div className="aspect-[9/19]">
            {project.mobileImage
              ? <Image src={project.mobileImage} alt={`${project.imageAlt || project.title}, on a phone`} fill sizes="200px" className="object-cover object-top" />
              : <ProjectPlate project={project} index={index} size="sm" />}
          </div>
        </div>
      )}
    </div>
  );
}
