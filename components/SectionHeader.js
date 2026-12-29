export default function SectionHeader({ index, label, title, lead, as: Tag = 'h2', className = '' }) {
  return (
    <div className={className}>
      <p className="idx mb-4" data-reveal>{index} / {label}</p>
      <Tag className="display h-2 max-w-[22ch]" data-reveal>{title}</Tag>
      {lead && <p className="lead mt-5" data-reveal data-delay="0.08">{lead}</p>}
    </div>
  );
}
