import Lines from './Lines';

export default function PageHero({ index, label, lines, lead, children, aside }) {
  return (
    <section className="relative -mt-[76px] overflow-hidden pt-[76px] rule-b">
      <div className="grid-lines" aria-hidden="true" />
      <div aria-hidden="true" className="glow drift right-[-10%] top-[-30%] h-[60vh] w-[50vw] bg-[color:var(--color-accent)]/15" />
      <div className="wrap relative grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:py-28">
        <div className={aside ? 'lg:col-span-8' : 'lg:col-span-12'}>
          <p className="idx mb-6" data-reveal>{index} / {label}</p>
          <Lines className="display t-1 max-w-[16ch]" lines={lines} />
          {lead && <p className="lead mt-8" data-reveal data-delay="0.25">{lead}</p>}
        </div>
        {aside && <div className="lg:col-span-4 lg:self-end" data-reveal data-delay="0.3">{aside}</div>}
        {children && <div className="lg:col-span-12">{children}</div>}
      </div>
    </section>
  );
}
