export default function Mark({ className = 'h-7 w-auto', title = 'Shekelton Jean' }) {
  return (
    <svg className={className} viewBox="0 0 120 80" fill="none" role="img" aria-label={title}>
      <path d="M2 16V2h14M104 2h14v14M118 64v14h-14M16 78H2V64" stroke="#D9C9A8" strokeWidth="3" />
      <text x="60" y="56" textAnchor="middle" fill="#EFEBE4" fontSize="44" fontWeight="800" letterSpacing="-2"
        style={{ fontFamily: 'var(--font-archivo), Arial, sans-serif', fontStretch: '110%' }}>SJ</text>
    </svg>
  );
}
