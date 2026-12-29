import Words from './Words';

export default function SectionHeader({ index, label, title, lead, as = 'h2', className = '' }) {
  return (
    <div className={className}>
      <p className="idx mb-5" data-reveal>{index} / {label}</p>
      <Words as={as} className="display t-2 max-w-[20ch]" text={title} />
      {lead && <p className="lead mt-5" data-reveal data-delay="0.1">{lead}</p>}
    </div>
  );
}
