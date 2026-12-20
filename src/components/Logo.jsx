// Small logo mark: two letter tiles and an arrow between them.
export default function Logo({ className = "h-8 w-8" }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="2" y="2" width="14" height="14" rx="4" fill="#12A594" />
      <rect x="16" y="16" width="14" height="14" rx="4" fill="#0B2530" />
      <text x="9" y="12.5" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="10" fill="#fff">A</text>
      <text x="23" y="26.5" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="10" fill="#fff">B</text>
      <path d="M18 8h5.5a2 2 0 0 1 2 2v3" fill="none" stroke="#12A594" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M23.5 11.5l2 2 2-2" fill="none" stroke="#12A594" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
