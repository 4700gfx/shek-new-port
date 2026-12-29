import Lines from './Lines';

export default function PageHero({ index, label, lines, lead, children }) {
  return (
    <section className="relative rule-b">
      <div className="grid-lines" />
      <div className="wrap relative py-16 sm:py-24">
        <p className="idx mb-6" data-reveal>{index} / {label}</p>
        <Lines className="display h-1 max-w-[18ch]" lines={lines} />
        {lead && <p className="lead mt-8" data-reveal data-delay="0.25">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
