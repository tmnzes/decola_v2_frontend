export default function Banner({ className = '' }) {
  return (
    <svg
      className={`${className} text-accent`}
      viewBox="0 0 1280 768"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Fundo em gradiente da cor da classe (ex.: text-accent) */}
      <defs>
        <linearGradient id="banner-gradiente" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <rect width="1280" height="768" fill="url(#banner-gradiente)" />

      {/* Nuvens decorativas */}
      <circle cx="1140" cy="140" r="300" fill="white" opacity="0.06" />
      <circle cx="140" cy="660" r="240" fill="white" opacity="0.05" />

      {/* Pontos de estrelas */}
      <g fill="white">
        <circle cx="200" cy="180" r="6" opacity="0.35" />
        <circle cx="390" cy="110" r="4" opacity="0.25" />
        <circle cx="1080" cy="260" r="5" opacity="0.3" />
        <circle cx="1180" cy="560" r="6" opacity="0.25" />
        <circle cx="120" cy="420" r="4" opacity="0.2" />
        <circle cx="560" cy="640" r="4" opacity="0.2" />
      </g>

      {/* Linhas de voo */}
      <g stroke="white" strokeLinecap="round">
        <line x1="180" y1="620" x2="300" y2="500" strokeWidth="4" strokeDasharray="6 16" opacity="0.3" />
        <line x1="290" y1="680" x2="400" y2="570" strokeWidth="3" strokeDasharray="6 16" opacity="0.2" />
        <line x1="100" y1="560" x2="210" y2="450" strokeWidth="3" strokeDasharray="6 16" opacity="0.15" />
      </g>

      {/* Avião em branco (sempre legível sobre o fundo) */}
      <g transform="translate(640, 370) rotate(-32)">
        <ellipse cx="0" cy="0" rx="205" ry="42" fill="white" />
        <path d="M205,-14 Q265,0 205,14 Z" fill="white" />
        <path d="M-25,-42 L55,-185 L145,-185 L45,-34 Z" fill="white" />
        <path d="M-25,42 L55,185 L145,185 L45,34 Z" fill="white" />
        <path d="M-185,-30 L-265,-18 L-265,18 L-185,30 Z" fill="white" />
        <path d="M-180,-32 L-225,-95 L-180,-12 Z" fill="white" />
      </g>
    </svg>
  )
}
