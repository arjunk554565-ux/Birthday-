export default function Crown({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="crownGold" x1="8" y1="4" x2="56" y2="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFE59A" />
          <stop offset="0.45" stopColor="#FFC107" />
          <stop offset="1" stopColor="#D99B00" />
        </linearGradient>
      </defs>
      <path
        d="M4 44 8.5 16l12.2 10L32 8l11.3 18 12.2-10L60 44H4Z"
        fill="url(#crownGold)"
        stroke="#111111"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect x="6" y="44" width="52" height="8" rx="4" fill="url(#crownGold)" stroke="#111111" strokeWidth="2.2" />
      <circle cx="32" cy="32" r="3" fill="#FFF8E7" stroke="#111111" strokeWidth="1.4" />
      <circle cx="14" cy="38" r="2.2" fill="#7FC8F8" stroke="#111111" strokeWidth="1.2" />
      <circle cx="50" cy="38" r="2.2" fill="#7FC8F8" stroke="#111111" strokeWidth="1.2" />
    </svg>
  );
}
